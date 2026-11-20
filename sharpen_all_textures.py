import os, re

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Update renderer.setPixelRatio to 2.0 (native retina 1:1 razor-sharp resolution)
assert "renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));" in text
text = text.replace("renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));",
                    "renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.0));")

# 2. Add maxAnisotropy and sharpenTexture helper function right after renderer initialization
renderer_init_anchor = "container.appendChild(renderer.domElement);"
assert renderer_init_anchor in text, "Missing renderer_init_anchor"

sharpen_helper = """container.appendChild(renderer.domElement);

// Maximum Anisotropic Texture Filtering for razor-sharp textures at all angles
const maxAnisotropy = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 8;

function sharpenTexture(tex, repeatX = 1, repeatY = 1) {
  if (!tex) return tex;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = maxAnisotropy;
  tex.generateMipmaps = true;
  if (repeatX > 1 || repeatY > 1) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}"""

text = text.replace(renderer_init_anchor, sharpen_helper, 1)

# 3. UPGRADE ALL PROCEDURAL TEXTURES TO 1024x1024 WITH SHARP ANISOTROPIC FILTERING
old_textures_block = """// 1. Striated Muscle Fiber Fascicle Texture
function createMuscleTexture() {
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
}

// 1b. Deep Postural Muscle Texture (Rich Oxblood / Deep Myoglobin Burgundy)
function createMuscleDeepTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#851618');
  grad.addColorStop(0.5, '#6e1012');
  grad.addColorStop(1, '#7a1416');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(235, 140, 140, 0.20)';
  ctx.lineWidth = 1.2;
  for (let y = 0; y < 256; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.1) * 2);
    ctx.lineTo(256, y + Math.sin(y * 0.08) * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(60, 6, 8, 0.35)';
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
}

// 1c. Thin Sheet / Fascial / Mimetic Muscle Texture (Warm Rose-Crimson / Salmon Red)
function createMuscleSheetTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#c73a36');
  grad.addColorStop(0.5, '#b42f2b');
  grad.addColorStop(1, '#c23531');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255, 195, 195, 0.26)';
  ctx.lineWidth = 1.1;
  for (let y = 0; y < 256; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.12) * 1.8);
    ctx.lineTo(256, y + Math.sin(y * 0.09) * 1.8);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(120, 18, 16, 0.28)';
  ctx.lineWidth = 1.8;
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
}

// 1d. Tendons, Aponeuroses & Bursae Texture (Pearly Glistening Pinkish-Ivory Collagen)
function createTendonTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#f2cbd0');
  grad.addColorStop(0.5, '#eec5cb');
  grad.addColorStop(1, '#f7d5d9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.50)';
  ctx.lineWidth = 1.0;
  for (let y = 0; y < 256; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.15) * 1.5);
    ctx.lineTo(256, y + Math.sin(y * 0.12) * 1.5);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(200, 145, 150, 0.26)';
  ctx.lineWidth = 1.5;
  for (let y = 0; y < 256; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

const texMuscle = createMuscleTexture();
const texMuscleDeep = createMuscleDeepTexture();
const texMuscleSheet = createMuscleSheetTexture();
const texTendon = createTendonTexture();

// 2. Striated Muscle Normal Bump Map
function createMuscleNormalMap() {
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
}

// 3. Cortical Bone Osteon Micro-Grain Texture
function createBoneTexture() {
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
}

// 4. Spongy Alveolar Lung Texture
function createLungTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b8424a';
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = 'rgba(70, 15, 20, 0.35)';
  for (let i = 0; i < 600; i++) {
    const x = Math.random() * 512, y = Math.random() * 512, r = 2 + Math.random() * 6;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

// 5. Hepatic Glisson Capsule Texture
function createLiverTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#78231c';
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = 'rgba(110, 30, 25, 0.4)';
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * 512, y = Math.random() * 512, r = 4 + Math.random() * 8;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}"""

new_textures_block = """// 1. Razor-Sharp Striated Muscle Fascicle Texture (1024x1024 High-Definition)
function createMuscleTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#be2825');
  grad.addColorStop(0.5, '#a81c19');
  grad.addColorStop(1, '#b82320');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Micro-fibril fascicular striations
  ctx.strokeStyle = 'rgba(255, 195, 195, 0.28)';
  ctx.lineWidth = 1.0;
  for (let y = 0; y < 1024; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.05) * 3);
    ctx.lineTo(1024, y + Math.sin(y * 0.04) * 3);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(90, 10, 10, 0.36)';
  ctx.lineWidth = 1.8;
  for (let y = 0; y < 1024; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 4, 4);
}

// 1b. Deep Postural Muscle Texture (1024x1024 Rich Oxblood / Mahogany Red)
function createMuscleDeepTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#851618');
  grad.addColorStop(0.5, '#6e1012');
  grad.addColorStop(1, '#7a1416');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.strokeStyle = 'rgba(240, 145, 145, 0.22)';
  ctx.lineWidth = 1.0;
  for (let y = 0; y < 1024; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.05) * 3);
    ctx.lineTo(1024, y + Math.sin(y * 0.04) * 3);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(55, 6, 8, 0.40)';
  ctx.lineWidth = 1.8;
  for (let y = 0; y < 1024; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 4, 4);
}

// 1c. Thin Sheet / Fascial / Mimetic Muscle Texture (1024x1024 Rose-Crimson / Salmon Red)
function createMuscleSheetTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#c73a36');
  grad.addColorStop(0.5, '#b42f2b');
  grad.addColorStop(1, '#c23531');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.strokeStyle = 'rgba(255, 205, 205, 0.30)';
  ctx.lineWidth = 1.0;
  for (let y = 0; y < 1024; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.06) * 2.5);
    ctx.lineTo(1024, y + Math.sin(y * 0.05) * 2.5);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(110, 16, 14, 0.32)';
  ctx.lineWidth = 1.8;
  for (let y = 0; y < 1024; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 4, 4);
}

// 1d. Tendons, Aponeuroses & Bursae Texture (1024x1024 Glistening Collagen Ivory-Pink)
function createTendonTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#f2cbd0');
  grad.addColorStop(0.5, '#eec5cb');
  grad.addColorStop(1, '#f7d5d9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 1.0;
  for (let y = 0; y < 1024; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.08) * 2);
    ctx.lineTo(1024, y + Math.sin(y * 0.06) * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(195, 140, 145, 0.30)';
  ctx.lineWidth = 1.6;
  for (let y = 0; y < 1024; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 3, 3);
}

const texMuscle = createMuscleTexture();
const texMuscleDeep = createMuscleDeepTexture();
const texMuscleSheet = createMuscleSheetTexture();
const texTendon = createTendonTexture();

// 2. Striated Muscle Normal Bump Map (1024x1024 Sharp Micro-Relief)
function createMuscleNormalMap() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 1024; y += 4) {
    const r = Math.floor(128 + Math.sin(y * 0.3) * 32);
    const g = Math.floor(128 + Math.cos(y * 0.2) * 22);
    ctx.fillStyle = `rgb(${r}, ${g}, 245)`;
    ctx.fillRect(0, y, 1024, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  return sharpenTexture(tex, 4, 4);
}

// 3. Cortical Bone Osteon Micro-Grain Texture (1024x1024 Sharp Micro-Canals)
function createBoneTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#eae2d3';
  ctx.fillRect(0, 0, 1024, 1024);
  
  // Concentric osteon Haversian canal rings
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024, r = 2 + Math.random() * 4;
    ctx.fillStyle = 'rgba(150, 140, 125, 0.35)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(210, 200, 185, 0.3)';
    ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.arc(x, y, r + 2, 0, Math.PI * 2); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  return sharpenTexture(tex, 4, 4);
}

// 4. Spongy Alveolar Lung Texture
function createLungTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b8424a';
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = 'rgba(70, 15, 20, 0.35)';
  for (let i = 0; i < 600; i++) {
    const x = Math.random() * 512, y = Math.random() * 512, r = 2 + Math.random() * 6;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  return sharpenTexture(tex, 3, 3);
}

// 5. Hepatic Glisson Capsule Texture
function createLiverTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#78231c';
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = 'rgba(110, 30, 25, 0.4)';
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * 512, y = Math.random() * 512, r = 4 + Math.random() * 8;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  return sharpenTexture(tex, 3, 3);
}"""

assert old_textures_block in text, "Missing old_textures_block"
text = text.replace(old_textures_block, new_textures_block, 1)

# 4. Sharpen Brain, Colon, Pancreas, Small Intestine Textures
text = text.replace("const tex = new THREE.CanvasTexture(c);\n  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;\n  tex.repeat.set(1.5, 1.5);\n  return tex;\n}\n\nfunction createBrainNormalMap",
                    "const tex = new THREE.CanvasTexture(c);\n  tex.colorSpace = THREE.SRGBColorSpace;\n  return sharpenTexture(tex, 1, 1);\n}\n\nfunction createBrainNormalMap")

text = text.replace("const tex = new THREE.CanvasTexture(c);\n  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;\n  tex.repeat.set(1.5, 1.5);\n  return tex;\n}\n\n// 7. Large Intestine",
                    "const tex = new THREE.CanvasTexture(c);\n  return sharpenTexture(tex, 1, 1);\n}\n\n// 7. Large Intestine")

text = text.replace("const tex = new THREE.CanvasTexture(c);\n  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;\n  tex.repeat.set(1, 4);\n  return tex;\n}\n\nfunction createColonNormalMap",
                    "const tex = new THREE.CanvasTexture(c);\n  tex.colorSpace = THREE.SRGBColorSpace;\n  return sharpenTexture(tex, 1, 4);\n}\n\nfunction createColonNormalMap")

text = text.replace("const tex = new THREE.CanvasTexture(c);\n  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;\n  tex.repeat.set(1, 4);\n  return tex;\n}\n\n// 8. Pancreatic",
                    "const tex = new THREE.CanvasTexture(c);\n  return sharpenTexture(tex, 1, 4);\n}\n\n// 8. Pancreatic")

text = text.replace("const tex = new THREE.CanvasTexture(c);\n  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;\n  tex.repeat.set(3, 3);\n  return tex;\n}\n\nfunction createPancreasNormalMap",
                    "const tex = new THREE.CanvasTexture(c);\n  tex.colorSpace = THREE.SRGBColorSpace;\n  return sharpenTexture(tex, 3, 3);\n}\n\nfunction createPancreasNormalMap")

text = text.replace("const tex = new THREE.CanvasTexture(c);\n  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;\n  tex.repeat.set(3, 3);\n  return tex;\n}\n\n// 9. Small Intestine",
                    "const tex = new THREE.CanvasTexture(c);\n  return sharpenTexture(tex, 3, 3);\n}\n\n// 9. Small Intestine")

text = text.replace("const tex = new THREE.CanvasTexture(c);\n  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;\n  tex.repeat.set(1, 8);\n  return tex;\n}\n\nconst texMuscle = createMuscleTexture();",
                    "const tex = new THREE.CanvasTexture(c);\n  tex.colorSpace = THREE.SRGBColorSpace;\n  return sharpenTexture(tex, 1, 6);\n}\n\nconst texMuscle = createMuscleTexture();")

# 5. Apply sharpenTexture in loadOrganModels to all gltf organ textures
old_organ_tex_block = """          if (physMat.map) {
            physMat.map.colorSpace = THREE.SRGBColorSpace;
            physMat.map.needsUpdate = true;
          }
          if (physMat.normalMap) {
            physMat.normalMap.needsUpdate = true;
          }"""

new_organ_tex_block = """          if (physMat.map) {
            physMat.map.colorSpace = THREE.SRGBColorSpace;
            sharpenTexture(physMat.map);
          }
          if (physMat.normalMap) {
            sharpenTexture(physMat.normalMap);
          }
          if (physMat.roughnessMap) {
            sharpenTexture(physMat.roughnessMap);
          }"""

assert old_organ_tex_block in text, "Missing old_organ_tex_block"
text = text.replace(old_organ_tex_block, new_organ_tex_block, 1)

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'w', encoding='utf-8') as f:
    f.write(text)

print("Applied texture sharpening, 1024x1024 canvas textures, and max anisotropic filtering to generator!")
