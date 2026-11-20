import os, re

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Update createMuscleTexture
old_tex_func = """function createMuscleTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#851c1c');
  grad.addColorStop(0.5, '#6e1414');
  grad.addColorStop(1, '#932020');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Longitudinal fibrous muscle striations
  ctx.strokeStyle = 'rgba(255, 160, 160, 0.16)';
  ctx.lineWidth = 1.2;
  for (let y = 0; y < 256; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.1) * 2);
    ctx.lineTo(256, y + Math.sin(y * 0.08) * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(50, 4, 4, 0.28)';
  ctx.lineWidth = 2.0;
  for (let y = 0; y < 256; y += 7) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}"""

new_tex_func = """function createMuscleTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#be2825');
  grad.addColorStop(0.5, '#a81c19');
  grad.addColorStop(1, '#b82320');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Longitudinal fibrous muscle striations
  ctx.strokeStyle = 'rgba(255, 180, 180, 0.24)';
  ctx.lineWidth = 1.2;
  for (let y = 0; y < 256; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.1) * 2);
    ctx.lineTo(256, y + Math.sin(y * 0.08) * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(100, 12, 12, 0.32)';
  ctx.lineWidth = 2.0;
  for (let y = 0; y < 256; y += 7) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}"""

assert old_tex_func in text, "Missing old_tex_func"
text = text.replace(old_tex_func, new_tex_func, 1)

# 2. Update createMuscleNormalMap
old_norm_func = """function createMuscleNormalMap() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 512; y += 4) {
    const r = Math.floor(128 + Math.sin(y * 0.4) * 35);
    const g = Math.floor(128 + Math.cos(y * 0.3) * 25);
    ctx.fillStyle = `rgb(${r}, ${g}, 245)`;
    ctx.fillRect(0, y, 512, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}"""

new_norm_func = """function createMuscleNormalMap() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    const r = Math.floor(128 + Math.sin(y * 0.4) * 30);
    const g = Math.floor(128 + Math.cos(y * 0.3) * 20);
    ctx.fillStyle = `rgb(${r}, ${g}, 245)`;
    ctx.fillRect(0, y, 256, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}"""

assert old_norm_func in text, "Missing old_norm_func"
text = text.replace(old_norm_func, new_norm_func, 1)

# 3. Update mats.muscle
old_muscle_mat = """  // Striated Crimson Muscle PBR with Moist Perimysium Sheen
  muscle: new THREE.MeshPhysicalMaterial({
    map: texMuscle,
    normalMap: normMuscle,
    normalScale: new THREE.Vector2(0.35, 0.35),
    color: 0x9e201d,
    roughness: 0.34,
    metalness: 0.02,
    clearcoat: 0.65, // Moist living biological tissue sheen!
    clearcoatRoughness: 0.18,
    sheen: 0.5,
    sheenColor: 0xffaaaa,
    side: THREE.DoubleSide
  }),"""

new_muscle_mat = """  // Striated Crimson Muscle PBR with Natural Biological Fascial Sheen
  muscle: new THREE.MeshPhysicalMaterial({
    map: texMuscle,
    normalMap: normMuscle,
    normalScale: new THREE.Vector2(0.18, 0.18),
    color: 0xffffff, // White so the rich crimson texture is displayed at 100% full saturation
    roughness: 0.46, // Natural soft diffuse organic tissue (eliminates metallic chrome reflections)
    metalness: 0.0,  // ZERO metalness
    clearcoat: 0.28, // Natural biological fascial moisture sheen
    clearcoatRoughness: 0.32, // Soft biological specular spread (no chrome reflection)
    sheen: 0.45,
    sheenColor: 0xd94444, // Warm crimson rim scatter
    side: THREE.DoubleSide
  }),"""

assert old_muscle_mat in text, "Missing old_muscle_mat"
text = text.replace(old_muscle_mat, new_muscle_mat, 1)

# 4. Update envCanvas & lights
old_env = """const envGrad = envCtx.createLinearGradient(0, 0, 0, 256);
envGrad.addColorStop(0, '#586b88');
envGrad.addColorStop(0.35, '#252d3d');
envGrad.addColorStop(0.65, '#151a24');
envGrad.addColorStop(1, '#090b10');
envCtx.fillStyle = envGrad;
envCtx.fillRect(0, 0, 512, 256);

// Studio Softbox Radiance Spots
envCtx.fillStyle = '#ffffff';
envCtx.beginPath();
envCtx.ellipse(180, 50, 75, 30, 0, 0, Math.PI * 2);
envCtx.fill();

envCtx.fillStyle = '#90cdf4';
envCtx.beginPath();
envCtx.ellipse(360, 70, 55, 25, 0, 0, Math.PI * 2);
envCtx.fill();"""

new_env = """const envGrad = envCtx.createLinearGradient(0, 0, 0, 256);
envGrad.addColorStop(0, '#32363e');
envGrad.addColorStop(0.5, '#1e2126');
envGrad.addColorStop(1, '#0c0e12');
envCtx.fillStyle = envGrad;
envCtx.fillRect(0, 0, 512, 256);

// Studio Softbox Radiance Spots (warm natural tones)
envCtx.fillStyle = '#fff7ed';
envCtx.beginPath();
envCtx.ellipse(180, 50, 75, 30, 0, 0, Math.PI * 2);
envCtx.fill();

envCtx.fillStyle = '#fed7aa';
envCtx.beginPath();
envCtx.ellipse(360, 70, 55, 25, 0, 0, Math.PI * 2);
envCtx.fill();"""

assert old_env in text, "Missing old_env"
text = text.replace(old_env, new_env, 1)

# 5. Update lights & exposure
old_lights = """// Studio 3-Point Anatomical Lighting
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.4);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
keyLight.position.set(2.5, 4.0, 3.5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.width = 1024;
keyLight.shadow.mapSize.height = 1024;
keyLight.shadow.bias = -0.0003;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x94a3b8, 1.2);
fillLight.position.set(-2.5, 1.5, 2.5);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.8);
rimLight.position.set(0, 3.0, -3.5);
scene.add(rimLight);"""

new_lights = """// Studio 3-Point Anatomical Lighting (balanced warm illumination)
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x241e1c, 1.1);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff5eb, 1.8);
keyLight.position.set(2.5, 4.0, 3.5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.width = 1024;
keyLight.shadow.mapSize.height = 1024;
keyLight.shadow.bias = -0.0003;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xa8a29e, 0.9);
fillLight.position.set(-2.5, 1.5, 2.5);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xffe4e6, 0.8);
rimLight.position.set(0, 3.0, -3.5);
scene.add(rimLight);"""

assert old_lights in text, "Missing old_lights"
text = text.replace(old_lights, new_lights, 1)

# Update toneMappingExposure from 1.25 to 1.05
text = text.replace("renderer.toneMappingExposure = 1.25;", "renderer.toneMappingExposure = 1.05;")

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'w', encoding='utf-8') as f:
    f.write(text)

print("Applied rich biological muscle coloration fixes to generator!")
