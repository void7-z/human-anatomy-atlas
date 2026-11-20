import os, re

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'r', encoding='utf-8') as f:
    text = f.read()

# 1. ADD ATLAS_DB entry for small_intestine
db_anchor = "  colon: {"
small_intestine_entry = """  small_intestine: {
    name: 'Small Intestine (Intestinum Tenue: Jejunum & Ileum)',
    system: 'Digestive System',
    type: 'visceral',
    latin: 'Intestinum tenue (Jejunum et Ileum)',
    artery: 'Superior Mesenteric Artery (Jejunal and Ileal branches via arterial arcades & vasa recta)',
    vein: 'Superior Mesenteric Vein (draining into Hepatic Portal Vein)',
    nerve: 'Celiac and Superior Mesenteric Plexuses (Sympathetic T8-T10, Parasympathetic Vagus X)',
    action: 'Primary site of enzymatic chemical digestion and nutrient absorption; circular mucosal folds (plicae circulares) expand absorptive surface area.'
  },
  colon: {"""

assert db_anchor in text, "Missing colon anchor in ATLAS_DB"
text = text.replace(db_anchor, small_intestine_entry, 1)

# 2. EXPAND PROCEDURAL TEXTURES
old_tex_block = """const texMuscle = createMuscleTexture();
const normMuscle = createMuscleNormalMap();
const texBone = createBoneTexture();
const texLung = createLungTexture();
const texLiver = createLiverTexture();"""

new_tex_block = """// 6. High-Definition Cerebral Cortex Procedural Texture
function createBrainTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(512, 512, 100, 512, 512, 512);
  grad.addColorStop(0, '#ebc8c2');
  grad.addColorStop(0.7, '#dfb4ad');
  grad.addColorStop(1, '#c99a92');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Deep sulcal crevices
  ctx.strokeStyle = '#5a1914';
  ctx.lineWidth = 14;
  for (let i = 0; i < 48; i++) {
    ctx.beginPath();
    let x = (i % 8) * 130 + (Math.sin(i * 1.7) * 30);
    let y = Math.floor(i / 8) * 170 + 40;
    ctx.moveTo(x, y);
    for (let step = 0; step < 5; step++) {
      x += (Math.sin(i * 3 + step * 1.5) * 60);
      y += 35 + Math.cos(i + step) * 20;
      ctx.quadraticCurveTo(x + 25, y - 10, x, y);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = '#3d0c09';
  ctx.lineWidth = 7;
  for (let i = 0; i < 48; i++) {
    ctx.beginPath();
    let x = (i % 8) * 130 + (Math.sin(i * 1.7) * 30);
    let y = Math.floor(i / 8) * 170 + 40;
    ctx.moveTo(x, y);
    for (let step = 0; step < 5; step++) {
      x += (Math.sin(i * 3 + step * 1.5) * 60);
      y += 35 + Math.cos(i + step) * 20;
      ctx.quadraticCurveTo(x + 25, y - 10, x, y);
    }
    ctx.stroke();
  }

  // Gyral crest highlights
  ctx.fillStyle = 'rgba(255, 230, 225, 0.35)';
  for (let i = 0; i < 200; i++) {
    const gx = Math.random() * 1024, gy = Math.random() * 1024;
    ctx.beginPath();
    ctx.ellipse(gx, gy, 18 + Math.random() * 25, 8 + Math.random() * 14, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pial micro-vessels
  ctx.strokeStyle = 'rgba(180, 20, 20, 0.45)';
  ctx.lineWidth = 2.0;
  for (let v = 0; v < 36; v++) {
    let vx = Math.random() * 1024, vy = Math.random() * 1024;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 4; s++) {
      vx += (Math.random() - 0.48) * 55;
      vy += (Math.random() - 0.48) * 55;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 1.5);
  return tex;
}

function createBrainNormalMap() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 1024, 1024);

  for (let i = 0; i < 48; i++) {
    let x = (i % 8) * 130 + (Math.sin(i * 1.7) * 30);
    let y = Math.floor(i / 8) * 170 + 40;
    for (let step = 0; step < 5; step++) {
      const nx = x + (Math.sin(i * 3 + step * 1.5) * 60);
      const ny = y + 35 + Math.cos(i + step) * 20;
      const grad = ctx.createLinearGradient(x - 15, y, x + 15, y);
      grad.addColorStop(0, 'rgb(80, 128, 240)');
      grad.addColorStop(0.5, 'rgb(128, 80, 220)');
      grad.addColorStop(1, 'rgb(180, 128, 240)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      x = nx; y = ny;
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 1.5);
  return tex;
}

// 7. Large Intestine Colonic Haustra Texture
function createColonTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9e4d3b';
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = 'rgba(60, 15, 10, 0.45)';
  for (let y = 0; y < 512; y += 32) {
    ctx.fillRect(0, y, 512, 10);
  }
  // Longitudinal Taenia Coli ivory ribbon
  ctx.fillStyle = 'rgba(245, 235, 220, 0.55)';
  ctx.fillRect(230, 0, 52, 512);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.fillRect(245, 0, 22, 512);

  // Subserosal capillaries
  ctx.strokeStyle = 'rgba(160, 25, 20, 0.4)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 20; i++) {
    let vx = Math.random() * 512, vy = Math.random() * 512;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 4; s++) {
      vx += (Math.random() - 0.5) * 40;
      vy += (Math.random() - 0.2) * 30;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 4);
  return tex;
}

function createColonNormalMap() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 32) {
    const grad = ctx.createLinearGradient(0, y, 0, y + 32);
    grad.addColorStop(0, 'rgb(128, 70, 240)');
    grad.addColorStop(0.5, 'rgb(128, 128, 255)');
    grad.addColorStop(1, 'rgb(128, 190, 240)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, 512, 32);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 4);
  return tex;
}

// 8. Pancreatic Glandular Cobblestone Lobules Texture
function createPancreasTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d97b29';
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = '#e89443';
  for (let i = 0; i < 450; i++) {
    const x = Math.random() * 512, y = Math.random() * 512, r = 5 + Math.random() * 9;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(110, 40, 10, 0.4)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 350; i++) {
    const x = Math.random() * 512, y = Math.random() * 512, r = 6 + Math.random() * 8;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createPancreasNormalMap() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * 512, y = Math.random() * 512, r = 6 + Math.random() * 8;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgb(128, 128, 255)');
    grad.addColorStop(0.7, 'rgb(150, 150, 230)');
    grad.addColorStop(1, 'rgb(100, 100, 200)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

// 9. Small Intestine Mucosal Plicae Circulares Texture
function createSmallIntestineTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b84e40';
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = 'rgba(235, 140, 125, 0.45)';
  for (let y = 0; y < 512; y += 14) {
    ctx.fillRect(0, y, 512, 5);
  }
  ctx.fillStyle = 'rgba(80, 20, 15, 0.4)';
  for (let y = 0; y < 512; y += 14) {
    ctx.fillRect(0, y + 5, 512, 3);
  }

  ctx.strokeStyle = 'rgba(210, 30, 20, 0.45)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 30; i++) {
    let vx = Math.random() * 512, vy = Math.random() * 512;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 3; s++) {
      vx += (Math.random() - 0.5) * 35;
      vy += (Math.random() - 0.3) * 25;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 8);
  return tex;
}

const texMuscle = createMuscleTexture();
const normMuscle = createMuscleNormalMap();
const texBone = createBoneTexture();
const texLung = createLungTexture();
const texLiver = createLiverTexture();
const texBrain = createBrainTexture();
const normBrain = createBrainNormalMap();
const texColon = createColonTexture();
const normColon = createColonNormalMap();
const texPancreas = createPancreasTexture();
const normPancreas = createPancreasNormalMap();
const texSmallIntestine = createSmallIntestineTexture();"""

assert old_tex_block in text, "Missing old_tex_block anchor"
text = text.replace(old_tex_block, new_tex_block, 1)

# 3. UPGRADE loadOrganModels TO PRESERVE EMBEDDED GLTF TEXTURES & NORMAL MAPS
old_load_organs_pattern = re.search(r'function loadOrganModels\(\) \{[\s\S]*?finishSceneLoading\(\);\s*\}\s*\}, undefined, err => \{', text)
assert old_load_organs_pattern is not None, "Missing loadOrganModels pattern"

new_load_organs = """function loadOrganModels() {
  loadMsg.textContent = 'Rendering High-Definition Visceral Organs...';
  let loadedCount = 0;

  organConfigs.forEach(cfg => {
    gltfLoader.load(`./models/${cfg.file}?v=${Date.now()}`, gltf => {
      const rawModel = gltf.scene;

      if (cfg.rot) rawModel.rotation.copy(cfg.rot);
      rawModel.updateMatrixWorld(true);

      const box = new THREE.Box3().setFromObject(rawModel);
      const center = new THREE.Vector3();
      box.getCenter(center);

      if (cfg.centerOffset) {
        rawModel.position.sub(cfg.centerOffset);
      } else {
        rawModel.position.sub(center);
      }

      const wrapper = new THREE.Group();
      wrapper.add(rawModel);

      const scale = cfg.exactScale;
      wrapper.scale.set(cfg.scaleInvertX ? -scale : scale, scale, scale);
      wrapper.position.copy(cfg.targetPos);

      // Upgrade organ materials to photorealistic Physical Shaders PRESERVING ALL 2K/4K EMBEDDED TEXTURES & NORMAL MAPS!
      rawModel.traverse(child => {
        if (child.isMesh) {
          child.geometry.computeVertexNormals();
          child.castShadow = true;
          child.receiveShadow = true;

          const origMat = Array.isArray(child.material) ? child.material[0] : child.material;

          // Preserve existing embedded textures, normal maps, roughness maps, metalness maps, and vertex colors!
          const physMat = new THREE.MeshPhysicalMaterial({
            map: origMat.map || null,
            normalMap: origMat.normalMap || null,
            normalScale: origMat.normalScale ? origMat.normalScale.clone() : new THREE.Vector2(1.2, 1.2),
            roughnessMap: origMat.roughnessMap || null,
            metalnessMap: origMat.metalnessMap || null,
            aoMap: origMat.aoMap || null,
            color: origMat.map ? new THREE.Color(0xffffff) : (origMat.color ? origMat.color.clone() : new THREE.Color(0xffffff)),
            vertexColors: !!child.geometry.attributes.color,
            roughness: origMat.roughness !== undefined && origMat.roughness > 0.05 ? Math.min(origMat.roughness, 0.42) : 0.32,
            metalness: 0.04,
            clearcoat: 0.85,           // Moist biological peritoneal/epicardial glistening sheen
            clearcoatRoughness: 0.16,  // Sharp specular biological reflections
            sheen: 0.35,
            sheenColor: new THREE.Color(0xffaaaa),
            envMapIntensity: 1.4
          });

          if (physMat.map) {
            physMat.map.colorSpace = THREE.SRGBColorSpace;
            physMat.map.needsUpdate = true;
          }
          if (physMat.normalMap) {
            physMat.normalMap.needsUpdate = true;
          }

          // Specific fine-tuning per organ:
          if (cfg.id === 'liver') {
            if (/gallbladder/i.test(child.name)) {
              physMat.clearcoat = 0.95;
              physMat.clearcoatRoughness = 0.12;
              physMat.roughness = 0.22;
            } else if (/vena cava|vein/i.test(child.name)) {
              physMat.roughness = 0.28;
              physMat.clearcoat = 0.80;
            }
          } else if (cfg.id === 'heart') {
            physMat.clearcoat = 0.90;
            physMat.clearcoatRoughness = 0.14;
            physMat.sheen = 0.45;
            physMat.sheenColor = new THREE.Color(0xff8888);
          } else if (cfg.id === 'stomach') {
            physMat.clearcoat = 0.85;
            physMat.clearcoatRoughness = 0.15;
            physMat.roughness = 0.30;
          } else if (cfg.id === 'kidney') {
            physMat.clearcoat = 0.85;
            physMat.clearcoatRoughness = 0.15;
            physMat.vertexColors = true; // Crucial for internal renal pyramids and cortex!
          }

          child.material = physMat;

          child.userData = {
            id: child.uuid,
            atlasKey: cfg.id,
            name: ATLAS_DB[cfg.id]?.name || cfg.id,
            type: 'organ',
            originalMaterial: child.material
          };
          allOrganMeshes.push(child);
          allInteractiveMeshes.push(child);
        }
      });

      if (cfg.id === 'heart') beatingHeartGroup = wrapper;

      layers.organs.add(wrapper);
      searchableItems.push({ name: ATLAS_DB[cfg.id]?.name || cfg.id, system: 'Visceral Organs', type: 'organ', mesh: rawModel, atlasKey: cfg.id });

      // Left Kidney in left renal bed (T12-L3)
      if (cfg.id === 'kidney') {
        const leftKidneyWrap = wrapper.clone();
        leftKidneyWrap.position.set(0.055, 1.108, -0.035);
        leftKidneyWrap.scale.x = -wrapper.scale.x;
        layers.organs.add(leftKidneyWrap);

        leftKidneyWrap.traverse(child => {
          if (child.isMesh) {
            child.userData = { id: child.uuid, atlasKey: 'kidney', name: 'Left Kidney (Ren Sinister)', type: 'organ', originalMaterial: child.material };
            allOrganMeshes.push(child);
            allInteractiveMeshes.push(child);
          }
        });
        searchableItems.push({ name: 'Left Kidney (Ren Sinister)', system: 'Visceral Organs', type: 'organ', mesh: leftKidneyWrap, atlasKey: 'kidney' });
      }

      loadedCount++;
      loadBar.style.width = `${70 + Math.round((loadedCount / organConfigs.length) * 20)}%`;
      if (loadedCount >= organConfigs.length) {
        buildSculptedVisceralOrgans();
        finishSceneLoading();
      }
    }, undefined, err => {"""

text = text[:old_load_organs_pattern.start()] + new_load_organs + text[old_load_organs_pattern.end():]

# 4. OVERHAUL buildSculptedVisceralOrgans
old_sculpt_pattern = re.search(r'function buildSculptedVisceralOrgans\(\) \{[\s\S]*?searchableItems\.push\(\{ name: \'Large Intestine & Colon\', system: \'Digestive System\', type: \'organ\', mesh: colonMesh, atlasKey: \'colon\' \}\);\s*\}', text)
assert old_sculpt_pattern is not None, "Missing buildSculptedVisceralOrgans pattern"

new_sculpt_organs = """function buildSculptedVisceralOrgans() {
  // 1. BRAIN & CEREBELLUM (inside neurocranium, Y = 1.55 to 1.72)
  const brainGrp = new THREE.Group();
  const brainMat = new THREE.MeshPhysicalMaterial({
    map: texBrain,
    normalMap: normBrain,
    normalScale: new THREE.Vector2(0.95, 0.95),
    color: 0xffffff,
    roughness: 0.35,
    clearcoat: 0.85,           // Moist pia-arachnoid membrane sheen
    clearcoatRoughness: 0.16,
    sheen: 0.35,
    sheenColor: 0xffb5b5
  });

  // Sculpt Left and Right Cerebral Hemispheres with genuine 3D gyral convolutions & lobes
  [-1, 1].forEach(side => {
    const hemiGeo = new THREE.SphereGeometry(0.046, 64, 48);
    hemiGeo.scale(0.74, 0.96, 1.34);
    
    // Displace vertices to sculpt 3D cerebral gyri, sulci, and lobes
    const p = hemiGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i);
      let y = p.getY(i);
      let z = p.getZ(i);

      // Deep medial longitudinal fissure flattening
      if (side * x < 0.005) {
        x = side * Math.max(0.003, side * x * 0.4);
      }

      // Temporal lobe anterior-inferior projection
      if (y < 0 && z > -0.015 && side * x > 0.015) {
        y -= 0.006 * (1.0 + Math.sin(z * 40));
        z += 0.004;
      }

      // Harmonic gyral fold waves
      const gyri = 0.0024 * Math.sin(x * 65) * Math.cos(y * 55 + z * 35)
                 + 0.0016 * Math.sin(z * 70) * Math.cos(x * 60);
      
      p.setXYZ(i, x + gyri * 0.6, y + gyri * 0.8, z + gyri * 0.7);
    }
    hemiGeo.computeVertexNormals();

    const hemi = new THREE.Mesh(hemiGeo, brainMat);
    hemi.position.set(side * 0.026, 1.635, -0.012);
    hemi.castShadow = true;
    hemi.receiveShadow = true;
    brainGrp.add(hemi);

    // Cerebellar hemisphere with horizontal folia grooves
    const cerebGeo = new THREE.SphereGeometry(0.023, 48, 36);
    cerebGeo.scale(0.92, 0.78, 0.88);
    const cp = cerebGeo.attributes.position;
    for (let i = 0; i < cp.count; i++) {
      let cy = cp.getY(i);
      let folia = 0.0012 * Math.sin(cy * 180);
      cp.setY(i, cy + folia);
    }
    cerebGeo.computeVertexNormals();
    const cerebMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9b3b8,
      roughness: 0.38,
      clearcoat: 0.75,
      clearcoatRoughness: 0.18
    });
    const cereb = new THREE.Mesh(cerebGeo, cerebMat);
    cereb.position.set(side * 0.021, 1.580, -0.048);
    cereb.castShadow = true;
    brainGrp.add(cereb);
  });

  // Sculpted Brainstem: Midbrain, Pons bulge, and Medulla Oblongata
  const stemGrp = new THREE.Group();
  const stemMat = new THREE.MeshPhysicalMaterial({ color: 0xe8c7c0, roughness: 0.32, clearcoat: 0.75, clearcoatRoughness: 0.16 });
  const stemTubeGeo = new THREE.CylinderGeometry(0.009, 0.007, 0.048, 20);
  const stemTube = new THREE.Mesh(stemTubeGeo, stemMat);
  stemTube.position.set(0, 1.562, -0.026);
  stemGrp.add(stemTube);

  const ponsGeo = new THREE.SphereGeometry(0.011, 20, 16);
  ponsGeo.scale(1.2, 0.9, 0.85);
  const pons = new THREE.Mesh(ponsGeo, stemMat);
  pons.position.set(0, 1.572, -0.019);
  stemGrp.add(pons);
  brainGrp.add(stemGrp);

  brainGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'brain', name: 'Brain (Encephalon & Cerebrum)', system: 'Nervous System', type: 'organ', originalMaterial: c.material };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(brainGrp);
  searchableItems.push({ name: 'Brain (Encephalon)', system: 'Central Nervous System', type: 'organ', mesh: brainGrp, atlasKey: 'brain' });

  // 2. SPLEEN (Left hypochondrium with splenic notches, concave visceral hilum)
  const spleenGeo = new THREE.SphereGeometry(0.032, 36, 28);
  spleenGeo.scale(0.62, 1.28, 0.82);
  const spos = spleenGeo.attributes.position;
  for (let i = 0; i < spos.count; i++) {
    let x = spos.getX(i);
    let y = spos.getY(i);
    let z = spos.getZ(i);

    // Concave visceral surface on medial side
    if (x < 0) {
      x *= 0.65;
      if (Math.abs(y) < 0.02) x -= 0.004; // Hilum groove
    }
    // Anterior crenated border notches
    if (z > 0.01 && y > 0 && y < 0.025) {
      z -= 0.0035 * Math.pow(Math.sin(y * 220), 2);
    }
    spos.setXYZ(i, x, y, z);
  }
  spleenGeo.computeVertexNormals();

  const spleenMat = new THREE.MeshPhysicalMaterial({
    color: 0x4a1226,
    roughness: 0.28,
    clearcoat: 0.92,           // Glossy splenic capsule
    clearcoatRoughness: 0.12,
    sheen: 0.45,
    sheenColor: 0x7c1d3c
  });
  const spleenMesh = new THREE.Mesh(spleenGeo, spleenMat);
  spleenMesh.position.set(0.072, 1.205, -0.025);
  spleenMesh.rotation.set(0.24, -0.35, 0.42);
  spleenMesh.castShadow = true;
  spleenMesh.userData = { atlasKey: 'spleen', name: 'Spleen (Lien / Splen)', system: 'Lymphoid & Hemolymphatic System', type: 'organ', originalMaterial: spleenMat };
  layers.organs.add(spleenMesh);
  allOrganMeshes.push(spleenMesh);
  allInteractiveMeshes.push(spleenMesh);
  searchableItems.push({ name: 'Spleen (Lien)', system: 'Lymphoid System', type: 'organ', mesh: spleenMesh, atlasKey: 'spleen' });

  // 3. PANCREAS WITH DUODENAL C-LOOP
  const pancGrp = new THREE.Group();
  
  // Duodenal C-Loop framing pancreatic head
  const duodPts = [
    new THREE.Vector3(0.005, 1.165, 0.020),
    new THREE.Vector3(-0.026, 1.155, 0.022),
    new THREE.Vector3(-0.036, 1.120, 0.020),
    new THREE.Vector3(-0.022, 1.095, 0.016),
    new THREE.Vector3(0.005, 1.100, 0.014),
    new THREE.Vector3(0.016, 1.115, 0.012)
  ];
  const duodCurve = new THREE.CatmullRomCurve3(duodPts);
  const duodGeo = new THREE.TubeGeometry(duodCurve, 40, 0.0085, 16, false);
  const duodMat = new THREE.MeshPhysicalMaterial({
    map: texSmallIntestine,
    color: 0xffffff,
    roughness: 0.34,
    clearcoat: 0.85,
    clearcoatRoughness: 0.16
  });
  const duodMesh = new THREE.Mesh(duodGeo, duodMat);
  duodMesh.castShadow = true;
  pancGrp.add(duodMesh);

  // Pancreas: Head, Uncinate Process, Neck, Body, and Tail
  const pancMat = new THREE.MeshPhysicalMaterial({
    map: texPancreas,
    normalMap: normPancreas,
    normalScale: new THREE.Vector2(0.9, 0.9),
    color: 0xffffff,
    roughness: 0.36,
    clearcoat: 0.82,
    clearcoatRoughness: 0.17,
    sheen: 0.3,
    sheenColor: 0xffe0b2
  });

  const headGeo = new THREE.SphereGeometry(0.016, 24, 20);
  headGeo.scale(1.2, 1.1, 0.7);
  const headMesh = new THREE.Mesh(headGeo, pancMat);
  headMesh.position.set(-0.018, 1.125, 0.016);
  headMesh.castShadow = true;
  pancGrp.add(headMesh);

  const bodyPts = [
    new THREE.Vector3(-0.016, 1.130, 0.016),
    new THREE.Vector3(0.006, 1.145, 0.012),
    new THREE.Vector3(0.032, 1.162, -0.002),
    new THREE.Vector3(0.058, 1.182, -0.018)
  ];
  const bodyCurve = new THREE.CatmullRomCurve3(bodyPts);
  const bodyGeo = new THREE.TubeGeometry(bodyCurve, 32, 0.0090, 16, false);
  const bpos = bodyGeo.attributes.position;
  for (let i = 0; i < bpos.count; i++) {
    const u = Math.floor(i / 17) / 32;
    const taper = 1.1 - u * 0.45;
    bpos.setXYZ(i, bpos.getX(i) * taper + bodyCurve.getPointAt(Math.min(1, u)).x * (1 - taper),
                   bpos.getY(i) * taper + bodyCurve.getPointAt(Math.min(1, u)).y * (1 - taper),
                   bpos.getZ(i) * taper + bodyCurve.getPointAt(Math.min(1, u)).z * (1 - taper));
  }
  bodyGeo.computeVertexNormals();
  const bodyMesh = new THREE.Mesh(bodyGeo, pancMat);
  bodyMesh.castShadow = true;
  pancGrp.add(bodyMesh);

  pancGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'pancreas', name: 'Pancreas & Duodenum (Endocrine & Exocrine)', system: 'Digestive System', type: 'organ', originalMaterial: c.material };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(pancGrp);
  searchableItems.push({ name: 'Pancreas', system: 'Digestive System', type: 'organ', mesh: pancGrp, atlasKey: 'pancreas' });

  // 4. THYROID GLAND WITH TRACHEAL CARTILAGE RINGS
  const thyrGrp = new THREE.Group();
  const trachMat = new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, roughness: 0.30, clearcoat: 0.70 });
  const fibroMat = new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, roughness: 0.45 });
  for (let r = 0; r < 6; r++) {
    const ringGeo = new THREE.TorusGeometry(0.0095, 0.0022, 12, 24, Math.PI * 1.5);
    ringGeo.rotateX(Math.PI / 2);
    ringGeo.rotateZ(Math.PI * 0.25);
    const ringMesh = new THREE.Mesh(ringGeo, trachMat);
    ringMesh.position.set(0, 1.440 + r * 0.006, 0.018);
    thyrGrp.add(ringMesh);
  }
  const tubeGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.045, 18);
  const tubeMesh = new THREE.Mesh(tubeGeo, fibroMat);
  tubeMesh.position.set(0, 1.455, 0.018);
  thyrGrp.add(tubeMesh);

  const thyrMat = new THREE.MeshPhysicalMaterial({
    color: 0xb45309,
    roughness: 0.32,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    sheen: 0.35,
    sheenColor: 0xf59e0b
  });

  [-1, 1].forEach(side => {
    const lobeGeo = new THREE.ConeGeometry(0.011, 0.028, 20);
    lobeGeo.rotateX(Math.PI);
    lobeGeo.scale(0.85, 1.0, 0.70);
    const lobe = new THREE.Mesh(lobeGeo, thyrMat);
    lobe.position.set(side * 0.014, 1.458, 0.024);
    lobe.rotation.set(0.15, side * 0.2, side * -0.12);
    lobe.castShadow = true;
    thyrGrp.add(lobe);
  });

  const isthGeo = new THREE.CylinderGeometry(0.0042, 0.0042, 0.016, 16);
  isthGeo.rotateZ(Math.PI / 2);
  const isth = new THREE.Mesh(isthGeo, thyrMat);
  isth.position.set(0, 1.450, 0.027);
  isth.castShadow = true;
  thyrGrp.add(isth);

  const pyrGeo = new THREE.ConeGeometry(0.0035, 0.016, 12);
  const pyr = new THREE.Mesh(pyrGeo, thyrMat);
  pyr.position.set(-0.003, 1.464, 0.027);
  pyr.castShadow = true;
  thyrGrp.add(pyr);

  thyrGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'thyroid', name: 'Thyroid Gland (Glandula Thyroidea)', system: 'Endocrine System', type: 'organ', originalMaterial: c.material };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(thyrGrp);
  searchableItems.push({ name: 'Thyroid Gland', system: 'Endocrine System', type: 'organ', mesh: thyrGrp, atlasKey: 'thyroid' });

  // 5. URINARY BLADDER & BILATERAL URETERS
  const bladGrp = new THREE.Group();
  const bladGeo = new THREE.SphereGeometry(0.028, 32, 24);
  bladGeo.scale(1.15, 0.88, 1.05);
  const bpos = bladGeo.attributes.position;
  for (let i = 0; i < bpos.count; i++) {
    let y = bpos.getY(i);
    let z = bpos.getZ(i);
    if (y > 0 && z > 0) {
      bpos.setZ(i, z + 0.005 * (y / 0.025));
    }
  }
  bladGeo.computeVertexNormals();

  const bladMat = new THREE.MeshPhysicalMaterial({
    color: 0xc2410c,
    roughness: 0.30,
    clearcoat: 0.90,           // Glossy transitional urothelial fluid sheen
    clearcoatRoughness: 0.12,
    sheen: 0.4,
    sheenColor: 0xfb923c
  });
  const bladMesh = new THREE.Mesh(bladGeo, bladMat);
  bladMesh.position.set(0, 0.915, 0.030);
  bladMesh.castShadow = true;
  bladGrp.add(bladMesh);

  [-1, 1].forEach(side => {
    const ureterPts = [
      new THREE.Vector3(side * 0.052, 1.080, -0.034),
      new THREE.Vector3(side * 0.042, 1.025, -0.028),
      new THREE.Vector3(side * 0.032, 0.965, -0.008),
      new THREE.Vector3(side * 0.016, 0.922, 0.024)
    ];
    const ureterMesh = buildTube(ureterPts, 0.0024, bladMat);
    bladGrp.add(ureterMesh);
  });

  bladGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'bladder', name: 'Urinary Bladder & Ureters (Vesica Urinaria)', system: 'Urinary System', type: 'organ', originalMaterial: bladMat };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(bladGrp);
  searchableItems.push({ name: 'Urinary Bladder & Ureters', system: 'Urinary System', type: 'organ', mesh: bladGrp, atlasKey: 'bladder' });

  // 6. LARGE INTESTINE & COLON WITH HAUSTRATIONS & VERMIFORM APPENDIX
  const colonPts = [
    new THREE.Vector3(-0.065, 0.985, 0.022), // Cecum
    new THREE.Vector3(-0.068, 1.070, 0.016), // Ascending colon
    new THREE.Vector3(-0.055, 1.140, 0.015), // Hepatic flexure
    new THREE.Vector3(-0.025, 1.118, 0.038), // Transverse colon right
    new THREE.Vector3(0.000, 1.108, 0.042),  // Transverse colon midline catenary drop
    new THREE.Vector3(0.030, 1.122, 0.036),  // Transverse colon left
    new THREE.Vector3(0.058, 1.148, 0.012),  // Splenic flexure
    new THREE.Vector3(0.066, 1.050, 0.014),  // Descending colon
    new THREE.Vector3(0.048, 0.970, 0.012),  // Iliac colon
    new THREE.Vector3(0.022, 0.935, 0.000),  // Sigmoid colon loop
    new THREE.Vector3(0.000, 0.915, -0.018)  // Rectosigmoid junction
  ];
  const colonCurve = new THREE.CatmullRomCurve3(colonPts);
  const colonGeo = new THREE.TubeGeometry(colonCurve, 140, 0.0140, 24, false);

  // Modulate TubeGeometry to sculpt genuine 3D Haustral pouches & Taeniae Coli indents!
  const cpos = colonGeo.attributes.position;
  const tubularSegs = 140;
  const radialSegs = 24;

  for (let j = 0; j <= tubularSegs; j++) {
    const u = j / tubularSegs;
    const haustraWave = Math.sin(u * Math.PI * 32);
    const pouchScale = 1.0 + Math.pow(Math.max(0, haustraWave), 0.65) * 0.42 - Math.pow(Math.max(0, -haustraWave), 0.65) * 0.16;
    const centerPt = colonCurve.getPointAt(u);

    for (let i = 0; i <= radialSegs; i++) {
      const idx = j * (radialSegs + 1) + i;
      const vx = cpos.getX(idx);
      const vy = cpos.getY(idx);
      const vz = cpos.getZ(idx);

      const dx = vx - centerPt.x;
      const dy = vy - centerPt.y;
      const dz = vz - centerPt.z;
      const origR = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (origR > 0.0001) {
        const theta = (i / radialSegs) * Math.PI * 2;
        const taeniaIndent = 1.0 - 0.22 * Math.pow(Math.cos(1.5 * theta), 2);
        const finalR = origR * pouchScale * taeniaIndent;
        const factor = finalR / origR;

        cpos.setXYZ(idx, centerPt.x + dx * factor, centerPt.y + dy * factor, centerPt.z + dz * factor);
      }
    }
  }
  colonGeo.computeVertexNormals();

  const colonMat = new THREE.MeshPhysicalMaterial({
    map: texColon,
    normalMap: normColon,
    normalScale: new THREE.Vector2(0.8, 0.8),
    color: 0xffffff,
    roughness: 0.32,
    clearcoat: 0.85,
    clearcoatRoughness: 0.15,
    sheen: 0.3,
    sheenColor: 0xffbbbb
  });
  const colonMesh = new THREE.Mesh(colonGeo, colonMat);
  colonMesh.castShadow = true;
  colonMesh.receiveShadow = true;

  const cecumGeo = new THREE.SphereGeometry(0.019, 24, 20);
  cecumGeo.scale(1.15, 1.25, 1.1);
  const cecumMesh = new THREE.Mesh(cecumGeo, colonMat);
  cecumMesh.position.set(-0.065, 0.985, 0.022);
  cecumMesh.castShadow = true;

  const appPts = [
    new THREE.Vector3(-0.065, 0.970, 0.020),
    new THREE.Vector3(-0.060, 0.952, 0.024),
    new THREE.Vector3(-0.054, 0.942, 0.022),
    new THREE.Vector3(-0.052, 0.934, 0.016)
  ];
  const appCurve = new THREE.CatmullRomCurve3(appPts);
  const appGeo = new THREE.TubeGeometry(appCurve, 20, 0.0035, 12, false);
  const appMat = new THREE.MeshPhysicalMaterial({ color: 0x9e3c2c, roughness: 0.35, clearcoat: 0.80 });
  const appMesh = new THREE.Mesh(appGeo, appMat);
  appMesh.castShadow = true;

  const fullColonGrp = new THREE.Group();
  fullColonGrp.add(colonMesh);
  fullColonGrp.add(cecumMesh);
  fullColonGrp.add(appMesh);

  fullColonGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'colon', name: 'Large Intestine & Colon (Intestinum Crassum)', system: 'Digestive System', type: 'organ', originalMaterial: c.material };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(fullColonGrp);
  searchableItems.push({ name: 'Large Intestine & Colon', system: 'Digestive System', type: 'organ', mesh: fullColonGrp, atlasKey: 'colon' });

  // 7. SMALL INTESTINE (JEJUNOILEAL LOOPS)
  const siPts = [
    new THREE.Vector3(-0.018, 1.115, 0.015),
    new THREE.Vector3(-0.038, 1.100, 0.024),
    new THREE.Vector3(-0.042, 1.065, 0.028),
    new THREE.Vector3(-0.020, 1.075, 0.032),
    new THREE.Vector3(0.012, 1.085, 0.028),
    new THREE.Vector3(0.035, 1.060, 0.022),
    new THREE.Vector3(0.038, 1.025, 0.025),
    new THREE.Vector3(0.015, 1.035, 0.034),
    new THREE.Vector3(-0.015, 1.040, 0.032),
    new THREE.Vector3(-0.035, 1.015, 0.028),
    new THREE.Vector3(-0.032, 0.985, 0.026),
    new THREE.Vector3(-0.005, 0.995, 0.032),
    new THREE.Vector3(0.025, 0.980, 0.028),
    new THREE.Vector3(0.028, 0.950, 0.022),
    new THREE.Vector3(0.005, 0.960, 0.028),
    new THREE.Vector3(-0.022, 0.965, 0.026),
    new THREE.Vector3(-0.052, 0.980, 0.024)
  ];
  const siCurve = new THREE.CatmullRomCurve3(siPts);
  const siGeo = new THREE.TubeGeometry(siCurve, 180, 0.0078, 16, false);
  const siMat = new THREE.MeshPhysicalMaterial({
    map: texSmallIntestine,
    color: 0xffffff,
    roughness: 0.32,
    clearcoat: 0.88,
    clearcoatRoughness: 0.16,
    sheen: 0.35,
    sheenColor: 0xffaaaa
  });
  const siMesh = new THREE.Mesh(siGeo, siMat);
  siMesh.castShadow = true;
  siMesh.receiveShadow = true;
  siMesh.userData = { atlasKey: 'small_intestine', name: 'Small Intestine (Intestinum Tenue: Jejunum & Ileum)', system: 'Digestive System', type: 'organ', originalMaterial: siMat };
  layers.organs.add(siMesh);
  allOrganMeshes.push(siMesh);
  allInteractiveMeshes.push(siMesh);
  searchableItems.push({ name: 'Small Intestine (Jejunum & Ileum)', system: 'Digestive System', type: 'organ', mesh: siMesh, atlasKey: 'small_intestine' });
}"""

text = text[:old_sculpt_pattern.start()] + new_sculpt_organs + text[old_sculpt_pattern.end():]

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'w', encoding='utf-8') as f:
    f.write(text)

print("Updated generate_photorealistic_atlas.py! New length:", len(text))
