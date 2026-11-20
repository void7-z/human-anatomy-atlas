import os, re

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Pixel Ratio capping to 1.25
assert "renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));" in text
text = text.replace("renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));",
                    "renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));")

assert "renderer.setSize(window.innerWidth, window.innerHeight);\n});" in text
text = text.replace("renderer.setSize(window.innerWidth, window.innerHeight);\n});",
                    "renderer.setSize(window.innerWidth, window.innerHeight);\n  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));\n});")

# 2. Shadow Map resolution optimization (2048 -> 1024)
assert "keyLight.shadow.mapSize.width = 2048;" in text
text = text.replace("keyLight.shadow.mapSize.width = 2048;\nkeyLight.shadow.mapSize.height = 2048;\nkeyLight.shadow.bias = -0.0001;",
                    "keyLight.shadow.mapSize.width = 1024;\nkeyLight.shadow.mapSize.height = 1024;\nkeyLight.shadow.bias = -0.0003;")

# 3. Optimize Bone Texture generation (fast dots instead of 262k pixel scan)
old_bone_tex = """function createBoneTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#eae2d3';
  ctx.fillRect(0, 0, 512, 512);
  const imgData = ctx.getImageData(0, 0, 512, 512);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const noise = (Math.random() - 0.5) * 16;
    d[i] = Math.min(255, Math.max(0, d[i] + noise));
    d[i+1] = Math.min(255, Math.max(0, d[i+1] + noise));
    d[i+2] = Math.min(255, Math.max(0, d[i+2] + noise * 0.8));
  }
  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}"""

new_bone_tex = """function createBoneTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#eae2d3';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgba(180, 170, 155, 0.25)';
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * 256, y = Math.random() * 256;
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}"""

assert old_bone_tex in text, "Missing old_bone_tex"
text = text.replace(old_bone_tex, new_bone_tex, 1)

# 4. Optimize Muscle Canvas sizes (512 -> 256)
text = text.replace("c.width = 512; c.height = 512;\n  const ctx = c.getContext('2d');\n  const grad = ctx.createLinearGradient(0, 0, 512, 512);",
                    "c.width = 256; c.height = 256;\n  const ctx = c.getContext('2d');\n  const grad = ctx.createLinearGradient(0, 0, 256, 256);")
text = text.replace("ctx.fillRect(0, 0, 512, 512);", "ctx.fillRect(0, 0, 256, 256);")
text = text.replace("for (let y = 0; y < 512; y += 3)", "for (let y = 0; y < 256; y += 3)")
text = text.replace("for (let y = 0; y < 512; y += 7)", "for (let y = 0; y < 256; y += 7)")
text = text.replace("ctx.lineTo(512, y", "ctx.lineTo(256, y")

# 5. Optimize Brain Canvas (1024 -> 512 for fast load & 75% memory drop)
text = text.replace("c.width = 1024; c.height = 1024;", "c.width = 512; c.height = 512;")
text = text.replace("createRadialGradient(512, 512, 100, 512, 512, 512)", "createRadialGradient(256, 256, 50, 256, 256, 256)")
text = text.replace("Math.random() * 1024", "Math.random() * 512")

# 6. Replace ?v=${Date.now()} with cached ?v=2.2
text = text.replace("./models/body.glb?v=${Date.now()}", "./models/body.glb?v=2.2")
text = text.replace("./models/${cfg.file}?v=${Date.now()}", "./models/${cfg.file}?v=2.2")

# 7. In loadBodyModel, only compute vertex normals if missing
assert "rawMeshes.forEach(child => {\n      child.geometry.computeVertexNormals();" in text
text = text.replace("rawMeshes.forEach(child => {\n      child.geometry.computeVertexNormals();",
                    "rawMeshes.forEach(child => {\n      if (!child.geometry.attributes.normal) child.geometry.computeVertexNormals();")

# 8. Progressive Loading: immediately render body.glb, stream in organs
old_load_flow = """    console.log(`Loaded complete anatomy: ${allBoneMeshes.length} bones, ${allMuscleMeshes.length} muscles.`);
    loadOrganModels();
  }, progress => {"""

new_load_flow = """    console.log(`Loaded complete anatomy: ${allBoneMeshes.length} bones, ${allMuscleMeshes.length} muscles.`);
    loadBar.style.width = '100%';
    
    // Instantly reveal the full 3D interactive human body!
    finishSceneLoading();

    // Asynchronously stream in visceral organs without blocking user interaction!
    loadOrganModels();
  }, progress => {"""

assert old_load_flow in text, "Missing old_load_flow"
text = text.replace(old_load_flow, new_load_flow, 1)

# In loadBodyModel start, mount procedural organs & cardiovascular trees immediately
old_body_start = """function loadBodyModel() {
  loadMsg.textContent = 'Mounting 826 Photorealistic Anatomical Structures...';
  loadBar.style.width = '35%';"""

new_body_start = """function loadBodyModel() {
  loadMsg.textContent = 'Mounting 826 Photorealistic Anatomical Structures...';
  loadBar.style.width = '35%';

  // Mount sculpted visceral organs (Brain, Colon, Small Intestine, Pancreas, Spleen, Thyroid, Bladder)
  // and full cardiovascular trees immediately so they are available right away!
  buildSculptedVisceralOrgans();
  buildCirculationAndNerves();"""

assert old_body_start in text, "Missing old_body_start"
text = text.replace(old_body_start, new_body_start, 1)

# In loadOrganModels, remove blocking finishSceneLoading logic since it's already finished
old_organ_finish = """      loadedCount++;
      loadBar.style.width = `${70 + Math.round((loadedCount / organConfigs.length) * 20)}%`;
      if (loadedCount >= organConfigs.length) {
        buildSculptedVisceralOrgans();
        finishSceneLoading();
      }
    }, undefined, err => {"""

new_organ_finish = """      loadedCount++;
    }, undefined, err => {"""

assert old_organ_finish in text, "Missing old_organ_finish"
text = text.replace(old_organ_finish, new_organ_finish, 1)

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'w', encoding='utf-8') as f:
    f.write(text)

print("Performance & RAM optimizations applied to generator! New size:", len(text))
