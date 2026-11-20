import os, json, struct
from io import BytesIO
from PIL import Image

def optimize_glb(src_path, dst_path):
    print(f"--- Optimizing {os.path.basename(src_path)} ---")
    with open(src_path, 'rb') as f:
        magic, ver, total_len = struct.unpack('<4sII', f.read(12))
        chunk_len, chunk_type = struct.unpack('<II', f.read(8))
        data = json.loads(f.read(chunk_len).decode('utf-8'))
        f.seek(12 + 8 + chunk_len)
        bin_len, bin_type = struct.unpack('<II', f.read(8))
        bin_data = f.read(bin_len)

    if not data.get('images'):
        print(f"No images in {src_path}, skipping.")
        return

    # Identify material usage for each image
    img_roles = {}
    for mat in data.get('materials', []):
        pbr = mat.get('pbrMetallicRoughness', {})
        if 'baseColorTexture' in pbr:
            tex_idx = pbr['baseColorTexture']['index']
            img_idx = data['textures'][tex_idx]['source']
            img_roles[img_idx] = 'diffuse'
        if 'metallicRoughnessTexture' in pbr:
            tex_idx = pbr['metallicRoughnessTexture']['index']
            img_idx = data['textures'][tex_idx]['source']
            img_roles[img_idx] = 'roughness'
        if 'normalTexture' in mat:
            tex_idx = mat['normalTexture']['index']
            img_idx = data['textures'][tex_idx]['source']
            img_roles[img_idx] = 'normal'
        if 'occlusionTexture' in mat:
            tex_idx = mat['occlusionTexture']['index']
            img_idx = data['textures'][tex_idx]['source']
            img_roles[img_idx] = 'roughness'

    bv_new_data = {}
    for img_idx, img in enumerate(data.get('images', [])):
        bv_idx = img['bufferView']
        bv = data['bufferViews'][bv_idx]
        offset = bv.get('byteOffset', 0)
        raw_bytes = bin_data[offset:offset+bv['byteLength']]
        im = Image.open(BytesIO(raw_bytes))
        
        role = img_roles.get(img_idx, 'diffuse')
        max_dim = 1024 if role in ['diffuse', 'normal'] else 512
        
        w, h = im.size
        if max(w, h) > max_dim:
            scale = max_dim / max(w, h)
            new_size = (int(w * scale), int(h * scale))
            im_resized = im.resize(new_size, Image.LANCZOS)
        else:
            im_resized = im
            
        out = BytesIO()
        orig_mime = img.get('mimeType', 'image/png')
        if 'jpeg' in orig_mime.lower() or im.format == 'JPEG':
            im_resized.save(out, format='JPEG', quality=85, optimize=True)
            img['mimeType'] = 'image/jpeg'
        else:
            im_resized.save(out, format='PNG', optimize=True)
            img['mimeType'] = 'image/png'
            
        bv_new_data[bv_idx] = out.getvalue()
        print(f"  Img {img_idx} ({role}): {w}x{h} -> {im_resized.size[0]}x{im_resized.size[1]} ({len(raw_bytes)//1024} KB -> {len(out.getvalue())//1024} KB)")

    for idx, bv in enumerate(data.get('bufferViews', [])):
        if idx not in bv_new_data:
            offset = bv.get('byteOffset', 0)
            bv_new_data[idx] = bin_data[offset:offset+bv['byteLength']]

    new_bin_bytes = bytearray()
    for idx, bv in enumerate(data.get('bufferViews', [])):
        while len(new_bin_bytes) % 4 != 0:
            new_bin_bytes.append(0)
            
        new_offset = len(new_bin_bytes)
        chunk = bv_new_data[idx]
        bv['byteOffset'] = new_offset
        bv['byteLength'] = len(chunk)
        new_bin_bytes.extend(chunk)

    while len(new_bin_bytes) % 4 != 0:
        new_bin_bytes.append(0)
        
    data['buffers'][0]['byteLength'] = len(new_bin_bytes)
    
    new_json_bytes = json.dumps(data, separators=(',', ':')).encode('utf-8')
    while len(new_json_bytes) % 4 != 0:
        new_json_bytes += b' '
        
    total_length = 12 + 8 + len(new_json_bytes) + 8 + len(new_bin_bytes)
    
    with open(dst_path, 'wb') as f:
        f.write(struct.pack('<4sII', magic, ver, total_length))
        f.write(struct.pack('<II', len(new_json_bytes), 0x4E4F534A))
        f.write(new_json_bytes)
        f.write(struct.pack('<II', len(new_bin_bytes), 0x004E4942))
        f.write(new_bin_bytes)

    orig_size = os.path.getsize(src_path)
    new_size = os.path.getsize(dst_path)
    print(f"  Result: {orig_size/1024/1024:.2f} MB -> {new_size/1024/1024:.2f} MB ({new_size/orig_size*100:.1f}%)")

models_dir = '/Users/maou007/human anatomy /models'
for f in ['heart.glb', 'stomach.glb', 'lung.glb', 'liver.glb']:
    src = os.path.join(models_dir, f)
    bak = os.path.join(models_dir, f.replace('.glb', '_orig.glb'))
    if not os.path.exists(bak):
        import shutil
        shutil.copy2(src, bak)
        print(f"Backed up {f} -> {os.path.basename(bak)}")
    tmp_out = os.path.join(models_dir, f + '.opt')
    optimize_glb(src, tmp_out)
    os.replace(tmp_out, src)
    print(f"Replaced {f} with optimized version!")
