import os, re

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'r', encoding='utf-8') as f:
    text = f.read()

# 1. ADD PROCEDURAL TEXTURES FOR MULTI-SHADE MUSCLES AND TENDONS
old_tex_point = "const texMuscle = createMuscleTexture();"

new_tex_functions = """// 1b. Deep Postural Muscle Texture (Rich Oxblood / Deep Myoglobin Burgundy)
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
const texTendon = createTendonTexture();"""

assert old_tex_point in text, "Missing old_tex_point"
text = text.replace(old_tex_point, new_tex_functions, 1)

# 2. UPDATE MATS TO INCLUDE ALL 4 MUSCLE/TENDON PBR MATERIALS
old_muscle_mat = """  // Striated Crimson Muscle PBR with Natural Biological Fascial Sheen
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

new_muscle_mats = """  // 1. Superficial Power / Locomotor Muscles (Vibrant Carmine Crimson)
  muscleSuperficial: new THREE.MeshPhysicalMaterial({
    map: texMuscle,
    normalMap: normMuscle,
    normalScale: new THREE.Vector2(0.18, 0.18),
    color: 0xffffff,
    roughness: 0.46,
    metalness: 0.0,
    clearcoat: 0.28,
    clearcoatRoughness: 0.32,
    sheen: 0.45,
    sheenColor: 0xd94444,
    side: THREE.DoubleSide
  }),
  // 2. Deep Postural / Type I Slow-Twitch Muscles (Deep Oxblood / Mahogany Burgundy)
  muscleDeep: new THREE.MeshPhysicalMaterial({
    map: texMuscleDeep,
    normalMap: normMuscle,
    normalScale: new THREE.Vector2(0.20, 0.20),
    color: 0xffffff,
    roughness: 0.42,
    metalness: 0.0,
    clearcoat: 0.30,
    clearcoatRoughness: 0.30,
    sheen: 0.40,
    sheenColor: 0x991b1b,
    side: THREE.DoubleSide
  }),
  // 3. Fascial / Mimetic & Flat Sheet Muscles (Warm Rose-Crimson / Salmon-Red)
  muscleSheet: new THREE.MeshPhysicalMaterial({
    map: texMuscleSheet,
    normalMap: normMuscle,
    normalScale: new THREE.Vector2(0.16, 0.16),
    color: 0xffffff,
    roughness: 0.48,
    metalness: 0.0,
    clearcoat: 0.25,
    clearcoatRoughness: 0.35,
    sheen: 0.42,
    sheenColor: 0xe05555,
    side: THREE.DoubleSide
  }),
  // 4. Tendons, Aponeuroses, Tendon Sheaths & Bursae (Pearly Glistening Pinkish-Ivory Collagen)
  tendon: new THREE.MeshPhysicalMaterial({
    map: texTendon,
    normalMap: normMuscle,
    normalScale: new THREE.Vector2(0.12, 0.12),
    color: 0xffffff,
    roughness: 0.26,
    metalness: 0.0,
    clearcoat: 0.72,           // Pearly glistening moist collagen sheen
    clearcoatRoughness: 0.18,
    sheen: 0.60,
    sheenColor: 0xffeef0,
    side: THREE.DoubleSide
  }),
  muscle: null,"""

assert old_muscle_mat in text, "Missing old_muscle_mat"
text = text.replace(old_muscle_mat, new_muscle_mats, 1)

text = text.replace("Object.values(layers).forEach(g => scene.add(g));",
                    "mats.muscle = mats.muscleSuperficial;\nObject.values(layers).forEach(g => scene.add(g));")

# 3. REGEXES AND CLASSIFICATION IN loadBodyModel
old_regex_anchor = "const intermediateRegex = /pectoralis minor|internal abdominal oblique|rhomboid|serratus|brachialis|pronator teres|flexor carpi|extensor carpi|vastus lateralis|vastus medialis|semitendinosus|semimembranosus|soleus|extensor digitorum|fibularis|peroneus|gluteus medius/i;"
new_regex_anchor = """const intermediateRegex = /pectoralis minor|internal abdominal oblique|rhomboid|serratus|brachialis|pronator teres|flexor carpi|extensor carpi|vastus lateralis|vastus medialis|semitendinosus|semimembranosus|soleus|extensor digitorum|fibularis|peroneus|gluteus medius/i;

// Anatomical tissue categorization regexes
const tendonRegex = /tendon|aponeuro|bursa|sheath|linea alba|ring|tarsus|fascia|retinac|ligament|tract/i;
const deepMuscleRegex = /multifi|rotator|interspin|intertrans|spinalis|longissimus|iliocost|semispin|psoas|iliacus|piriform|obturat|gemell|quadratus fem|pectineus|subscapul|infraspin|supraspin|teres minor|soleus|intercost|levator.*cost|longus colli|longus cap|scalene|transvers.*thorac|diaphragm/i;
const sheetMuscleRegex = /oblique|transverse abdom|pyramidal|frontalis|occipitalis|orbicularis|zygomatic|buccinat|risorius|depressor|levator labii|mentalis|nasalis|procerus|platysma|sternohyoid|sternothyr|omohyoid|thyrohyoid|lumbrical|interossei|thenar|hypothenar|pronator quadr|serratus|pectoralis minor/i;"""

assert old_regex_anchor in text, "Missing old_regex_anchor"
text = text.replace(old_regex_anchor, new_regex_anchor, 1)

# 4. ASSIGN MULTI-SHADE MATERIALS IN child.userData
old_user_data = """      child.userData = {
        id: child.uuid,
        name: fullName || (isBone ? 'Bone Structure' : 'Muscle Structure'),
        type: isBone ? 'bone' : 'muscle',
        isBone: isBone,
        layer: muscleLayer,
        isSuperficialSheet: /pectoralis|platysma|rectus abdominis|external abdominal oblique|internal abdominal oblique|transversus abdominis|linea alba/i.test(combinedName),
        originalPosition: child.position.clone(),
        outwardVector: outwardVector,
        isFloatingIndividually: false,
        description: extras.description || (isBone ? 'Articulated skeletal framework.' : 'High-fidelity skeletal muscle belly.'),
        wikiLink: extras.wikiLink || '',
        originalMaterial: isBone ? mats.bone.clone() : mats.muscle.clone()
      };"""

new_user_data = """      let chosenMat = mats.bone;
      let tissueSubtype = 'Cortical Bone Framework';

      if (!isBone) {
        if (tendonRegex.test(combinedName)) {
          chosenMat = mats.tendon;
          tissueSubtype = 'Tendon / Aponeurosis (Glistening Collagen)';
        } else if (deepMuscleRegex.test(combinedName)) {
          chosenMat = mats.muscleDeep;
          tissueSubtype = 'Deep Postural Muscle (Type I Red Myoglobin)';
        } else if (sheetMuscleRegex.test(combinedName)) {
          chosenMat = mats.muscleSheet;
          tissueSubtype = 'Fascial / Mimetic Sheet Muscle';
        } else {
          chosenMat = mats.muscleSuperficial;
          tissueSubtype = 'Superficial Locomotor Muscle';
        }
      }

      child.userData = {
        id: child.uuid,
        name: fullName || (isBone ? 'Bone Structure' : 'Muscle Structure'),
        type: isBone ? 'bone' : 'muscle',
        subtype: tissueSubtype,
        isBone: isBone,
        layer: muscleLayer,
        isSuperficialSheet: /pectoralis|platysma|rectus abdominis|external abdominal oblique|internal abdominal oblique|transversus abdominis|linea alba/i.test(combinedName),
        originalPosition: child.position.clone(),
        outwardVector: outwardVector,
        isFloatingIndividually: false,
        description: extras.description || (isBone ? 'Articulated skeletal framework.' : 'High-fidelity skeletal muscle belly.'),
        wikiLink: extras.wikiLink || '',
        originalMaterial: chosenMat.clone()
      };"""

assert old_user_data in text, "Missing old_user_data"
text = text.replace(old_user_data, new_user_data, 1)

# 5. UPDATE SELECTION HUD
old_hud_text = "hudSelMeta.textContent = data.type === 'muscle' ? `Muscular System • Layer ${data.layer} • Click Float or Isolate` : `${data.type || 'Anatomy'} • Click Isolate or Hide`;"
new_hud_text = "hudSelMeta.textContent = data.type === 'muscle' ? `${data.subtype || 'Muscular System'} • Layer ${data.layer} • Click Float or Isolate` : `${data.type || 'Anatomy'} • Click Isolate or Hide`;"

assert old_hud_text in text, "Missing old_hud_text"
text = text.replace(old_hud_text, new_hud_text, 1)

with open('/Users/maou007/human anatomy /generate_photorealistic_atlas.py', 'w', encoding='utf-8') as f:
    f.write(text)

print("Successfully updated generator with multi-shade muscles and pinkish tendons!")
