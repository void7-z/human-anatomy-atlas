/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 🫀🧠 NEUROVASCULAR SYSTEM MODULE (Three.js r160)
 * ───────────────────────────────────────────────────────────────────────────────
 * Anatomically accurate, skeletal-aligned 3D Vascular & Nervous System
 * calibrated directly to measured `body.glb` world coordinates:
 *   - Right side: side = -1 (x < 0)
 *   - Left side:  side = +1 (x > 0)
 *   - Heart center: (0.015, 1.295, 0.022)
 *
 * Features:
 *   - Tapered variable-radius TubeGeometry builder (`buildTaperedTube`)
 *     supporting linear taper and custom radius profile functions (e.g. spinal
 *     cord cervical & lumbar enlargements)
 *   - Reuses `mats.artery` so ArterialPulseEngine animates all systemic arteries
 *   - Distinct materials for pulmonary arteries/veins, hepatic portal, CNS,
 *     PNS, and autonomic systems
 *   - Animated Neural Action Potential Impulse GLSL shader (`motor` / `sensory`
 *     / `off`) injected via `onBeforeCompile`
 *   - Sub-layer visibility management, deduplicated search indexing, and 6
 *     curated clinical camera presets
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import { buildOrganicTube } from './geometry_smoother.js?v=3.0';

export const NEUROVASCULAR_SUBLAYERS = [
  { id: 'arteries',  group: 'vascular', label: 'Systemic Arteries',    color: '#dc2626', defaultVisible: true },
  { id: 'pulmonary', group: 'vascular', label: 'Pulmonary Circuit',    color: '#4f46e5', defaultVisible: true },
  { id: 'veins',     group: 'vascular', label: 'Systemic Veins',       color: '#2563eb', defaultVisible: true },
  { id: 'portal',    group: 'vascular', label: 'Hepatic Portal System',color: '#7c3aed', defaultVisible: true },
  { id: 'cns',       group: 'nervous',  label: 'CNS & Cranial Nerves', color: '#eab308', defaultVisible: true },
  { id: 'pns',       group: 'nervous',  label: 'Peripheral & Plexuses',color: '#f59e0b', defaultVisible: true },
  { id: 'autonomic', group: 'nervous',  label: 'Autonomic / Sympathetic', color: '#14b8a6', defaultVisible: true }
];

// Measured `body.glb` skeletal & visceral landmarks (meters, Y-up, +Z anterior)
const LANDMARKS = {
  heart: [0.015, 1.295, 0.022],
  parietal: [0.034, 1.648, -0.030],
  frontal: [0.0, 1.646, 0.052],
  occipital: [0.0, 1.603, -0.046],
  temporal: [0.041, 1.586, -0.003],
  sphenoid: [0.0, 1.586, 0.029],
  cerebralBase: [0.0, 1.592, -0.002],
  atlas: [0.0, 1.543, -0.021],
  axis: [0.0, 1.530, -0.026],
  mandible: [0.0, 1.538, 0.043],
  hyoid: [0.0, 1.501, 0.021],
  clavicle: [0.083, 1.407, -0.001],
  manubrium: [0.0, 1.377, 0.058],
  sternumBody: [0.0, 1.299, 0.091],
  xiphoid: [0.0, 1.232, 0.104],
  scapula: [0.117, 1.336, -0.056],
  humerus: [0.197, 1.246, -0.028],
  ulna: [0.230, 0.983, -0.018],
  radius: [0.258, 0.974, -0.008],
  scaphoid: [0.270, 0.854, 0.018],
  capitate: [0.265, 0.844, 0.018],
  hamate: [0.252, 0.841, 0.022],
  pisiform: [0.244, 0.846, 0.032],
  hip: [0.069, 0.905, -0.015],
  femur: [0.091, 0.657, -0.020],
  patella: [0.084, 0.443, 0.007],
  tibia: [0.076, 0.253, -0.029],
  fibula: [0.107, 0.236, -0.043],
  talus: [0.075, 0.067, -0.037],
  calcaneus: [0.078, 0.037, -0.053],
  liver: [-0.045, 1.205, 0.018],
  stomach: [0.042, 1.170, 0.020],
  spleen: [0.078, 1.185, -0.015],
  rightKidney: [-0.055, 1.085, -0.035],
  leftKidney: [0.055, 1.108, -0.035],
  lungs: [0.0, 1.305, -0.008]
};

// Vertebral body centers from C1 through Coccyx
const SPINE = {
  C1: [0, 1.543, -0.021], C2: [0, 1.530, -0.026],
  C3: [0, 1.506, -0.027], C4: [0, 1.493, -0.026], C5: [0, 1.480, -0.030],
  C6: [0, 1.466, -0.035], C7: [0, 1.452, -0.042],
  T1: [0, 1.438, -0.047], T2: [0, 1.420, -0.053], T3: [0, 1.399, -0.062],
  T4: [0, 1.376, -0.065], T5: [0, 1.347, -0.066], T6: [0, 1.314, -0.067],
  T7: [0, 1.286, -0.065], T8: [0, 1.251, -0.064], T9: [0, 1.228, -0.059],
  T10: [0, 1.197, -0.053], T11: [0, 1.169, -0.045], T12: [0, 1.139, -0.037],
  L1: [0, 1.104, -0.029], L2: [0, 1.075, -0.024], L3: [0, 1.043, -0.023],
  L4: [0, 1.015, -0.024], L5: [0, 0.983, -0.029],
  S1: [0, 0.955, -0.039], S2: [0, 0.928, -0.049], S3: [0, 0.901, -0.058],
  Sacrum: [0, 0.923, -0.049], Coccyx: [0, 0.846, -0.077]
};

/**
 * Generates a smooth, twist-free, capped variable-radius tubular BufferGeometry
 * using centripetal Catmull-Rom + Bishop parallel-transport frames (via shared
 * `geometry_smoother.js`), preserving uv.x (0->1 along curve) for both the
 * ArterialPulseEngine and Neural Action Potential shaders.
 */
function buildTaperedTube(THREE, points, rStart, rEnd, tubularSegs = 16, radialSegs = 10, radiusFn = null) {
  // Smooth organic tessellation upgrade: eliminates faceted stripes on major trunks & cranial nerves
  const smoothRadial = Math.max(10, Math.min(20, radialSegs >= 10 ? radialSegs + 6 : radialSegs + 4));
  const smoothTubular = Math.max(16, Math.round(tubularSegs * 1.4));
  return buildOrganicTube(THREE, points, {
    rStart,
    rEnd,
    tubularSegs: smoothTubular,
    radialSegs: smoothRadial,
    radiusFn,
    capStart: true,
    capEnd: true,
    capRings: 3,
    curveType: 'centripetal',
    tension: 0.5,
    recomputeNormals: !!radiusFn
  });
}

/**
 * Injects traveling electrical action potential shader into nerve materials.
 * Uses a custom `varying float vNeuralU` copied from `uv.x` so it works
 * reliably in Three.js r160 even when no texture map is attached.
 */
function createNeuralImpulseController(THREE, materialList) {
  let mode = 'motor'; // 'off' | 'motor' | 'sensory'

  const uniforms = {
    uImpulseTime: { value: 0.0 },
    uImpulseActive: { value: 1.0 },
    uImpulseDir: { value: 1.0 }, // +1 motor (0->1), -1 sensory (1->0)
    uImpulseMotorColor: { value: new THREE.Color(0x38bdf8) },
    uImpulseSensoryColor: { value: new THREE.Color(0x34d399) },
    uImpulseCoreColor: { value: new THREE.Color(0xfef08a) }
  };

  materialList.forEach(({ material, key }) => {
    const prevCompile = material.onBeforeCompile;
    material.customProgramCacheKey = () => `neural-impulse-v1-${key}`;
    material.onBeforeCompile = (shader, renderer) => {
      if (typeof prevCompile === 'function') {
        prevCompile(shader, renderer);
      }
      Object.assign(shader.uniforms, uniforms);

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `
          #include <common>
          varying float vNeuralU;
          `
        )
        .replace(
          '#include <begin_vertex>',
          `
          #include <begin_vertex>
          vNeuralU = uv.x;
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `
          #include <common>
          uniform float uImpulseTime;
          uniform float uImpulseActive;
          uniform float uImpulseDir;
          uniform vec3 uImpulseMotorColor;
          uniform vec3 uImpulseSensoryColor;
          uniform vec3 uImpulseCoreColor;
          varying float vNeuralU;
          `
        )
        .replace(
          '#include <emissivemap_fragment>',
          `
          #include <emissivemap_fragment>
          if (uImpulseActive > 0.01) {
            float travel = fract(vNeuralU * 2.15 - uImpulseTime * uImpulseDir * 1.15);
            float pulse = exp(-pow((travel - 0.5) * 9.5, 2.0));
            float trail = exp(-pow((travel - 0.42) * 4.2, 2.0)) * 0.45;
            vec3 bandCol = uImpulseDir > 0.0 ? uImpulseMotorColor : uImpulseSensoryColor;
            vec3 waveCol = mix(bandCol, uImpulseCoreColor, smoothstep(0.45, 0.95, pulse));
            totalEmissiveRadiance += waveCol * (pulse * 1.35 + trail) * uImpulseActive;
          }
          `
        );
    };
    material.needsUpdate = true;
  });

  return {
    uniforms,
    setMode(nextMode) {
      if (nextMode !== 'off' && nextMode !== 'motor' && nextMode !== 'sensory') return;
      mode = nextMode;
      if (mode === 'off') {
        uniforms.uImpulseActive.value = 0.0;
      } else if (mode === 'motor') {
        uniforms.uImpulseActive.value = 1.0;
        uniforms.uImpulseDir.value = 1.0;
      } else {
        uniforms.uImpulseActive.value = 1.0;
        uniforms.uImpulseDir.value = -1.0;
      }
    },
    getMode() {
      return mode;
    },
    update(dt) {
      if (mode === 'off') return;
      const clamped = Math.min(Math.max(dt || 0, 0), 0.1);
      uniforms.uImpulseTime.value = (uniforms.uImpulseTime.value + clamped) % 1000.0;
    }
  };
}

/**
 * Returns 6 curated clinical neurovascular camera presets.
 */
export function getNeurovascularPresets() {
  return {
    circle_of_willis: {
      label: 'Circle of Willis',
      cameraPos: [0.16, 1.66, 0.22],
      target: [0.0, 1.595, 0.008],
      enableLayers: ['vessels', 'nerves', 'skeleton'],
      showSubLayers: ['arteries', 'veins', 'cns'],
      ghostOthers: true
    },
    coronary_heart: {
      label: 'Coronary & Pulmonary',
      cameraPos: [0.16, 1.35, 0.24],
      target: [0.015, 1.295, 0.022],
      enableLayers: ['vessels', 'organs'],
      showSubLayers: ['arteries', 'pulmonary', 'veins'],
      ghostOthers: true
    },
    hepatic_portal: {
      label: 'Hepatic Portal System',
      cameraPos: [0.18, 1.22, 0.30],
      target: [0.005, 1.185, 0.012],
      enableLayers: ['vessels', 'organs'],
      showSubLayers: ['portal', 'arteries', 'veins'],
      ghostOthers: true
    },
    brachial_plexus: {
      label: 'Brachial Plexus',
      cameraPos: [0.30, 1.44, 0.32],
      target: [0.125, 1.365, -0.006],
      enableLayers: ['nerves', 'vessels', 'skeleton'],
      showSubLayers: ['cns', 'pns', 'arteries', 'veins'],
      ghostOthers: true
    },
    lumbosacral: {
      label: 'Lumbosacral & Sciatic',
      cameraPos: [0.28, 1.04, 0.42],
      target: [0.0, 0.96, -0.02],
      enableLayers: ['nerves', 'vessels', 'skeleton'],
      showSubLayers: ['cns', 'pns', 'arteries', 'veins'],
      ghostOthers: true
    },
    spinal_autonomic: {
      label: 'Spinal & Sympathetic Chain',
      cameraPos: [0.42, 1.36, -0.34],
      target: [0.0, 1.28, -0.04],
      enableLayers: ['nerves', 'skeleton'],
      showSubLayers: ['cns', 'autonomic', 'pns'],
      ghostOthers: true
    }
  };
}

/**
 * Builds the complete skeletal-aligned Neurovascular System and attaches it
 * to `layers.vessels` and `layers.nerves`, registering interactive meshes and
 * deduplicated searchable items.
 */
export function buildNeurovascularSystem({
  THREE,
  layers,
  mats,
  allInteractiveMeshes = [],
  searchableItems = []
}) {
  // Shared high-quality materials (minimal draw calls / shader programs)
  const materials = {
    artery: mats.artery,
    pulmArtery: new THREE.MeshPhysicalMaterial({
      color: 0x3b4db8,
      roughness: 0.30,
      metalness: 0.04,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
      emissive: 0x0c0e30
    }),
    pulmVein: new THREE.MeshPhysicalMaterial({
      color: 0xdc2626,
      roughness: 0.28,
      metalness: 0.02,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      emissive: 0x260404
    }),
    vein: mats.vein,
    portal: new THREE.MeshPhysicalMaterial({
      color: 0x7c3aed,
      roughness: 0.30,
      metalness: 0.04,
      clearcoat: 0.82,
      clearcoatRoughness: 0.14,
      emissive: 0x1e0a3c
    }),
    cns: mats.nerve,
    pns: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.32,
      metalness: 0.02,
      emissive: 0x291602
    }),
    autonomic: new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      roughness: 0.30,
      metalness: 0.04,
      emissive: 0x042420
    })
  };

  // Inject animated Action Potential shader onto CNS, PNS, and Autonomic mats
  const neuralImpulse = createNeuralImpulseController(THREE, [
    { material: materials.cns, key: 'cns' },
    { material: materials.pns, key: 'pns' },
    { material: materials.autonomic, key: 'autonomic' }
  ]);

  // Organize meshes into sub-layer registries
  const subGroups = {
    arteries: [],
    pulmonary: [],
    veins: [],
    portal: [],
    cns: [],
    pns: [],
    autonomic: []
  };

  const seenSearchKeys = new Set();
  for (const item of searchableItems) {
    if (item && item.name) seenSearchKeys.add(`${item.name}|${item.system || ''}`);
  }

  // Helper to attach, tag, and index any mesh
  function registerMesh(mesh, meta) {
    const isVascular =
      meta.subLayer === 'arteries' ||
      meta.subLayer === 'pulmonary' ||
      meta.subLayer === 'veins' ||
      meta.subLayer === 'portal';

    const type = isVascular ? 'vessel' : 'nerve';
    const system = isVascular ? 'Cardiovascular System' : 'Nervous System';
    const parentLayer = isVascular ? layers.vessels : layers.nerves;

    mesh.name = meta.name;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.userData = {
      name: meta.name,
      type,
      subLayer: meta.subLayer,
      side: meta.side || 'center',
      system,
      region: meta.region || 'Systemic',
      description: meta.description || meta.name,
      originalMaterial: mesh.material
    };

    if (parentLayer) parentLayer.add(mesh);
    subGroups[meta.subLayer].push(mesh);
    allInteractiveMeshes.push(mesh);

    const searchKey = `${meta.name}|${system}`;
    if (!seenSearchKeys.has(searchKey)) {
      seenSearchKeys.add(searchKey);
      searchableItems.push({
        name: meta.name,
        system,
        type,
        subLayer: meta.subLayer,
        region: meta.region || 'Systemic',
        mesh
      });
    }
    return mesh;
  }

  // Track endpoints so we can fuse bifurcations/confluences with smooth spherical fillets
  const junctionRecords = [];

  // Shorthand for tapered tubes
  function addTube(pts, rStart, rEnd, mat, meta, tubularSegs = 14, radialSegs = 8, radiusFn = null) {
    const geo = buildTaperedTube(THREE, pts, rStart, rEnd, tubularSegs, radialSegs, radiusFn);
    const mesh = new THREE.Mesh(geo, mat);
    if (pts.length >= 2 && meta?.subLayer) {
      const toArr = p => (p.isVector3 ? [p.x, p.y, p.z] : p);
      const p0 = toArr(pts[0]);
      const p1 = toArr(pts[pts.length - 1]);
      junctionRecords.push({ pos: p0, r: radiusFn ? radiusFn(0) : rStart, mat, subLayer: meta.subLayer });
      junctionRecords.push({ pos: p1, r: radiusFn ? radiusFn(1) : rEnd, mat, subLayer: meta.subLayer });
    }
    return registerMesh(mesh, meta);
  }

  // Shorthand for mirrored bilateral structures (side: -1 = Right, +1 = Left)
  function bothSides(fn) {
    for (const s of [-1, 1]) {
      const label = s === -1 ? 'Right' : 'Left';
      const sideName = s === -1 ? 'right' : 'left';
      fn(s, label, sideName);
    }
  }

  const mirrorPts = (pts, s) => pts.map(([x, y, z]) => [x * s, y, z]);
  const [hx, hy, hz] = LANDMARKS.heart;

  // Shared smooth ganglion sphere geometry for the Autonomic sympathetic chain
  const ganglionGeo = new THREE.SphereGeometry(0.003, 14, 12);
  // Shared unit sphere for seamless vascular/neural junction fillets
  const filletUnitGeo = new THREE.SphereGeometry(1, 14, 10);

  /* ═══════════════════════════════════════════════════════════════════════════
     1. SYSTEMIC ARTERIES (`subLayer: 'arteries'`, animated by ArterialPulseEngine)
     ═══════════════════════════════════════════════════════════════════════════ */
  const A = materials.artery;

  // Aorta (Ascending -> Arch -> Descending Thoracic -> Abdominal)
  addTube(
    [[hx - 0.006, hy + 0.015, hz + 0.004], [0.004, 1.338, 0.022], [-0.004, 1.364, 0.014]],
    0.0115, 0.011, A,
    { name: 'Ascending Aorta', subLayer: 'arteries', region: 'Thorax', description: 'Emerges from left ventricle giving rise to right and left coronary arteries.' },
    10, 10
  );

  addTube(
    [[-0.004, 1.364, 0.014], [-0.002, 1.384, 0.002], [0.008, 1.386, -0.018], [0.014, 1.368, -0.036]],
    0.011, 0.0102, A,
    { name: 'Aortic Arch', subLayer: 'arteries', region: 'Thorax', description: 'Curves posteriorly and left over the pulmonary trunk; gives brachiocephalic, L common carotid, and L subclavian.' },
    14, 10
  );

  addTube(
    [[0.014, 1.368, -0.036], [0.013, 1.320, -0.044], [0.010, 1.265, -0.042], [0.006, 1.210, -0.035], [0.003, 1.150, -0.022]],
    0.0102, 0.0088, A,
    { name: 'Descending Thoracic Aorta', subLayer: 'arteries', region: 'Thorax', description: 'Courses anterior-left of thoracic vertebrae T4-T12 through the aortic hiatus.' },
    18, 10
  );

  addTube(
    [[0.003, 1.150, -0.022], [0.002, 1.104, -0.015], [0.002, 1.060, -0.010], [0.002, 1.015, -0.009]],
    0.0088, 0.0074, A,
    { name: 'Abdominal Aorta', subLayer: 'arteries', region: 'Abdomen', description: 'Extends from T12 aortic hiatus to L4 bifurcation into common iliac arteries.' },
    16, 10
  );

  // Coronary Arteries hugging heart surface
  addTube(
    [[hx - 0.008, hy + 0.016, hz + 0.018], [hx - 0.022, hy + 0.006, hz + 0.024], [hx - 0.028, hy - 0.014, hz + 0.018], [hx - 0.012, hy - 0.030, hz - 0.004]],
    0.0020, 0.0011, A,
    { name: 'Right Coronary Artery (RCA)', subLayer: 'arteries', side: 'right', region: 'Heart', description: 'Follows right atrioventricular groove supplying SA node, RV, and inferior LV.' },
    14, 8
  );
  addTube(
    [[hx + 0.002, hy + 0.016, hz + 0.016], [hx + 0.014, hy + 0.014, hz + 0.022]],
    0.0022, 0.0020, A,
    { name: 'Left Main Coronary Artery (LCA)', subLayer: 'arteries', side: 'left', region: 'Heart', description: 'Short trunk bifurcating into LAD and LCx coronary arteries.' },
    8, 8
  );
  addTube(
    [[hx + 0.014, hy + 0.014, hz + 0.022], [hx + 0.022, hy - 0.006, hz + 0.030], [hx + 0.026, hy - 0.026, hz + 0.028], [hx + 0.022, hy - 0.042, hz + 0.020]],
    0.0019, 0.0009, A,
    { name: 'Left Anterior Descending Artery (LAD)', subLayer: 'arteries', side: 'left', region: 'Heart', description: 'Runs in anterior interventricular sulcus supplying anterior LV and septum.' },
    14, 8
  );
  addTube(
    [[hx + 0.014, hy + 0.014, hz + 0.022], [hx + 0.030, hy + 0.006, hz + 0.010], [hx + 0.032, hy - 0.010, hz - 0.010], [hx + 0.016, hy - 0.020, hz - 0.022]],
    0.0017, 0.0009, A,
    { name: 'Left Circumflex Artery (LCx)', subLayer: 'arteries', side: 'left', region: 'Heart', description: 'Curves around left atrioventricular groove supplying lateral and posterior LV.' },
    14, 8
  );

  // Great Vessels of Aortic Arch
  addTube(
    [[-0.002, 1.383, 0.004], [-0.014, 1.402, 0.004], [-0.024, 1.418, 0.002]],
    0.0052, 0.0045, A,
    { name: 'Brachiocephalic Trunk', subLayer: 'arteries', side: 'right', region: 'Thorax', description: 'First branch of aortic arch; splits into right subclavian and right common carotid.' },
    10, 8
  );

  bothSides((s, label, sideName) => {
    // Subclavian Artery
    const subStart = s === -1 ? [-0.024, 1.418, 0.002] : [0.011, 1.384, -0.014];
    addTube(
      [subStart, [s * 0.056, 1.422, -0.004], [s * 0.102, 1.408, -0.008], [s * 0.145, 1.386, -0.014]],
      0.0042, 0.0034, A,
      { name: `${label} Subclavian Artery`, subLayer: 'arteries', side: sideName, region: 'Thorax / Neck', description: 'Courses beneath clavicle supplying head (via vertebral), thorax, and upper limb.' },
      14, 8
    );

    // Internal Thoracic (Mammary) Artery
    addTube(
      [[s * 0.044, 1.414, 0.006], [s * 0.026, 1.375, 0.048], [s * 0.018, 1.300, 0.080], [s * 0.016, 1.230, 0.092]],
      0.0018, 0.0012, A,
      { name: `${label} Internal Thoracic Artery`, subLayer: 'arteries', side: sideName, region: 'Thorax', description: 'Descends deep to anterior chest wall lateral to sternum.' },
      14, 8
    );

    // Common Carotid Artery
    const ccStart = s === -1 ? [-0.024, 1.418, 0.002] : [0.002, 1.386, -0.002];
    addTube(
      [ccStart, [s * 0.026, 1.452, 0.002], [s * 0.028, 1.488, 0.006], [s * 0.028, 1.512, 0.008]],
      0.0038, 0.0032, A,
      { name: `${label} Common Carotid Artery`, subLayer: 'arteries', side: sideName, region: 'Neck', description: 'Ascends in carotid sheath to bifurcate near C4/hyoid into ICA and ECA.' },
      12, 8
    );

    // Internal Carotid Artery -> Circle of Willis
    addTube(
      [[s * 0.028, 1.512, 0.008], [s * 0.026, 1.545, 0.004], [s * 0.020, 1.572, 0.006], [s * 0.013, 1.592, 0.011]],
      0.0026, 0.0020, A,
      { name: `${label} Internal Carotid Artery`, subLayer: 'arteries', side: sideName, region: 'Head & Neck', description: 'Enters carotid canal to supply anterior and middle cerebral circulation.' },
      14, 8
    );

    // External Carotid Artery + Facial & Superficial Temporal branches
    addTube(
      [[s * 0.028, 1.512, 0.008], [s * 0.033, 1.538, 0.014], [s * 0.038, 1.565, 0.006]],
      0.0023, 0.0017, A,
      { name: `${label} External Carotid Artery`, subLayer: 'arteries', side: sideName, region: 'Head & Neck', description: 'Supplies superficial structures of face, scalp, and neck.' },
      10, 8
    );
    addTube(
      [[s * 0.033, 1.532, 0.014], [s * 0.031, 1.540, 0.036], [s * 0.020, 1.566, 0.048]],
      0.0012, 0.0007, A,
      { name: `${label} Facial Artery`, subLayer: 'arteries', side: sideName, region: 'Head & Neck', description: 'Crosses mandible anteriorly to supply superficial face and lips.' },
      10, 8
    );
    addTube(
      [[s * 0.038, 1.565, 0.006], [s * 0.044, 1.594, -0.001], [s * 0.040, 1.636, -0.012]],
      0.0013, 0.0007, A,
      { name: `${label} Superficial Temporal Artery`, subLayer: 'arteries', side: sideName, region: 'Head & Neck', description: 'Terminal branch of external carotid ascending across temporal scalp.' },
      10, 8
    );

    // Vertebral Artery ascending C6 -> C1 -> foramen magnum
    addTube(
      [[s * 0.042, 1.418, -0.008], [s * 0.018, 1.466, -0.032], [s * 0.017, 1.506, -0.026], [s * 0.019, 1.543, -0.022], [s * 0.010, 1.564, -0.018], [0, 1.572, -0.009]],
      0.0020, 0.0016, A,
      { name: `${label} Vertebral Artery`, subLayer: 'arteries', side: sideName, region: 'Neck / Cranium', description: 'Ascends through C6-C1 transverse foramina to join basilar artery.' },
      16, 8
    );

    // Upper Limb: Axillary -> Brachial -> Radial / Ulnar -> Superficial Palmar Arch
    addTube(
      [[s * 0.145, 1.386, -0.014], [s * 0.172, 1.350, -0.018], [s * 0.184, 1.292, -0.020], [s * 0.194, 1.222, -0.016], [s * 0.214, 1.152, -0.010], [s * 0.236, 1.095, -0.004]],
      0.0034, 0.0024, A,
      { name: `${label} Axillary & Brachial Artery`, subLayer: 'arteries', side: sideName, region: 'Upper Limb', description: 'Main arterial trunk of upper arm running medial to humerus into cubital fossa.' },
      20, 8
    );
    addTube(
      [[s * 0.236, 1.095, -0.004], [s * 0.252, 1.028, 0.000], [s * 0.264, 0.946, 0.006], [s * 0.270, 0.858, 0.022]],
      0.0018, 0.0012, A,
      { name: `${label} Radial Artery`, subLayer: 'arteries', side: sideName, region: 'Upper Limb', description: 'Descends along lateral forearm past radius to wrist radial pulse site.' },
      16, 8
    );
    addTube(
      [[s * 0.236, 1.095, -0.004], [s * 0.228, 1.024, -0.008], [s * 0.234, 0.944, 0.004], [s * 0.246, 0.852, 0.030]],
      0.0019, 0.0013, A,
      { name: `${label} Ulnar Artery`, subLayer: 'arteries', side: sideName, region: 'Upper Limb', description: 'Descends along medial forearm past ulna entering hand via Guyon canal.' },
      16, 8
    );
    addTube(
      [[s * 0.246, 0.852, 0.030], [s * 0.256, 0.822, 0.034], [s * 0.276, 0.816, 0.034], [s * 0.282, 0.834, 0.028], [s * 0.270, 0.858, 0.022]],
      0.0011, 0.0009, A,
      { name: `${label} Superficial Palmar Arch`, subLayer: 'arteries', side: sideName, region: 'Hand', description: 'Anastomotic arterial arch formed mainly by ulnar artery anastomosing with radial.' },
      12, 8
    );
  });

  // Basilar Artery (anterior to pons/brainstem)
  addTube(
    [[0, 1.572, -0.009], [0, 1.582, -0.004], [0, 1.592, -0.001]],
    0.0020, 0.0017, A,
    { name: 'Basilar Artery', subLayer: 'arteries', region: 'Cranium', description: 'Formed by union of vertebral arteries; supplies brainstem, cerebellum, and posterior cerebrum.' },
    10, 8
  );

  // Complete Circle of Willis (around sphenoid floor & cerebral base)
  addTube(
    [[-0.008, 1.600, 0.024], [0.0, 1.601, 0.026], [0.008, 1.600, 0.024]],
    0.0009, 0.0009, A,
    { name: 'Anterior Communicating Artery (ACom)', subLayer: 'arteries', region: 'Cranium', description: 'Bridges left and right anterior cerebral arteries anteriorly in Circle of Willis.' },
    8, 8
  );

  bothSides((s, label, sideName) => {
    // Posterior Cerebral Artery (PCA)
    addTube(
      [[0, 1.592, -0.001], [s * 0.011, 1.593, -0.003], [s * 0.022, 1.595, -0.016], [s * 0.016, 1.599, -0.036]],
      0.0014, 0.0009, A,
      { name: `${label} Posterior Cerebral Artery (PCA)`, subLayer: 'arteries', side: sideName, region: 'Cranium', description: 'Terminal branch of basilar artery supplying occipital lobe and medial temporal lobe.' },
      12, 8
    );
    // Posterior Communicating Artery (PCom)
    addTube(
      [[s * 0.013, 1.592, 0.011], [s * 0.012, 1.592, 0.004], [s * 0.011, 1.593, -0.003]],
      0.0009, 0.0008, A,
      { name: `${label} Posterior Communicating Artery (PCom)`, subLayer: 'arteries', side: sideName, region: 'Cranium', description: 'Links internal carotid artery with posterior cerebral artery.' },
      8, 8
    );
    // Middle Cerebral Artery (MCA)
    addTube(
      [[s * 0.013, 1.592, 0.011], [s * 0.026, 1.596, 0.012], [s * 0.039, 1.606, 0.006], [s * 0.044, 1.622, -0.006]],
      0.0016, 0.0010, A,
      { name: `${label} Middle Cerebral Artery (MCA)`, subLayer: 'arteries', side: sideName, region: 'Cranium', description: 'Supplies lateral cerebral cortex including motor/sensory and speech areas.' },
      12, 8
    );
    // Anterior Cerebral Artery (ACA)
    addTube(
      [[s * 0.013, 1.592, 0.011], [s * 0.008, 1.600, 0.024], [s * 0.006, 1.616, 0.038], [s * 0.005, 1.636, 0.030]],
      0.0013, 0.0008, A,
      { name: `${label} Anterior Cerebral Artery (ACA)`, subLayer: 'arteries', side: sideName, region: 'Cranium', description: 'Supplies medial frontal and parietal cerebral cortex.' },
      12, 8
    );
  });

  // Visceral Branches of Abdominal Aorta
  addTube(
    [[0.003, 1.158, -0.022], [0.002, 1.162, 0.000]],
    0.0040, 0.0036, A,
    { name: 'Celiac Trunk', subLayer: 'arteries', region: 'Abdomen', description: 'Major foregut arterial trunk dividing into splenic, common hepatic, and left gastric arteries.' },
    8, 8
  );
  addTube(
    [[0.002, 1.162, 0.000], [0.026, 1.170, -0.008], [0.056, 1.179, -0.012], [0.078, 1.185, -0.015]],
    0.0028, 0.0018, A,
    { name: 'Splenic Artery', subLayer: 'arteries', side: 'left', region: 'Abdomen', description: 'Tortuous celiac branch coursing left to the spleen and pancreas.' },
    14, 8
  );
  addTube(
    [[0.002, 1.162, 0.000], [-0.020, 1.176, 0.010], [-0.038, 1.196, 0.016], [-0.048, 1.208, 0.018]],
    0.0028, 0.0018, A,
    { name: 'Common Hepatic Artery', subLayer: 'arteries', side: 'right', region: 'Abdomen', description: 'Supplies liver hilum, gallbladder, stomach, and duodenum.' },
    12, 8
  );
  addTube(
    [[0.002, 1.162, 0.000], [0.020, 1.180, 0.016], [0.042, 1.174, 0.020]],
    0.0018, 0.0011, A,
    { name: 'Left Gastric Artery', subLayer: 'arteries', side: 'left', region: 'Abdomen', description: 'Smallest celiac branch supplying lesser curvature of stomach.' },
    10, 8
  );
  addTube(
    [[0.002, 1.132, -0.018], [0.005, 1.116, 0.008], [0.012, 1.070, 0.022], [0.018, 1.012, 0.018]],
    0.0036, 0.0016, A,
    { name: 'Superior Mesenteric Artery (SMA)', subLayer: 'arteries', region: 'Abdomen', description: 'Supplies midgut: distal duodenum, jejunum, ileum, and proximal colon.' },
    14, 8
  );
  addTube(
    [[0.004, 1.044, -0.009], [0.014, 1.024, 0.006], [0.022, 0.985, 0.008], [0.008, 0.946, -0.008]],
    0.0022, 0.0012, A,
    { name: 'Inferior Mesenteric Artery (IMA)', subLayer: 'arteries', side: 'left', region: 'Abdomen', description: 'Supplies hindgut: descending colon, sigmoid colon, and proximal rectum.' },
    14, 8
  );

  // Paired Renal & Gonadal Arteries + Pelvic / Lower Limb Arterial Tree
  bothSides((s, label, sideName) => {
    const kidneyPt = s === -1 ? LANDMARKS.rightKidney : LANDMARKS.leftKidney;
    addTube(
      [[0.002, kidneyPt[1] + 0.002, -0.015], [s * 0.030, kidneyPt[1] + 0.001, -0.026], [kidneyPt[0], kidneyPt[1], kidneyPt[2]]],
      0.0029, 0.0024, A,
      { name: `${label} Renal Artery`, subLayer: 'arteries', side: sideName, region: 'Abdomen', description: 'Delivers ~20% of cardiac output directly from abdominal aorta to the kidney.' },
      10, 8
    );

    addTube(
      [[s * 0.004, 1.062, -0.010], [s * 0.022, 1.010, -0.004], [s * 0.038, 0.940, 0.006], [s * 0.044, 0.870, 0.020]],
      0.0012, 0.0008, A,
      { name: `${label} Gonadal Artery`, subLayer: 'arteries', side: sideName, region: 'Abdomen / Pelvis', description: 'Descends retroperitoneally toward pelvic brim to supply gonads.' },
      12, 8
    );

    // Common Iliac
    addTube(
      [[0.002, 1.015, -0.009], [s * 0.026, 0.985, -0.009], [s * 0.048, 0.952, -0.008]],
      0.0056, 0.0046, A,
      { name: `${label} Common Iliac Artery`, subLayer: 'arteries', side: sideName, region: 'Pelvis', description: 'Terminal aortic bifurcation trunk splitting into internal and external iliac arteries.' },
      10, 8
    );
    // Internal Iliac
    addTube(
      [[s * 0.048, 0.952, -0.008], [s * 0.042, 0.916, -0.024], [s * 0.030, 0.876, -0.026]],
      0.0032, 0.0018, A,
      { name: `${label} Internal Iliac Artery`, subLayer: 'arteries', side: sideName, region: 'Pelvis', description: 'Primary arterial supply to pelvic viscera, pelvic wall, and gluteal muscles.' },
      10, 8
    );
    // External Iliac
    addTube(
      [[s * 0.048, 0.952, -0.008], [s * 0.068, 0.916, 0.006], [s * 0.082, 0.872, 0.018]],
      0.0042, 0.0036, A,
      { name: `${label} External Iliac Artery`, subLayer: 'arteries', side: sideName, region: 'Pelvis', description: 'Passes beneath inguinal ligament to become the femoral artery.' },
      10, 8
    );
    // Femoral Artery
    addTube(
      [[s * 0.082, 0.872, 0.018], [s * 0.080, 0.785, 0.014], [s * 0.072, 0.680, 0.004], [s * 0.066, 0.565, -0.014], [s * 0.074, 0.495, -0.030]],
      0.0036, 0.0029, A,
      { name: `${label} Femoral Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb', description: 'Main artery of lower limb coursing anteromedially through femoral triangle and adductor canal.' },
      18, 8
    );
    // Profunda Femoris
    addTube(
      [[s * 0.080, 0.790, 0.014], [s * 0.096, 0.720, -0.006], [s * 0.104, 0.625, -0.022], [s * 0.100, 0.555, -0.028]],
      0.0025, 0.0012, A,
      { name: `${label} Profunda Femoris Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb', description: 'Deep artery of the thigh supplying quadriceps, hamstrings, and adductors.' },
      14, 8
    );
    // Popliteal Artery
    addTube(
      [[s * 0.074, 0.495, -0.030], [s * 0.078, 0.443, -0.038], [s * 0.078, 0.390, -0.038]],
      0.0029, 0.0024, A,
      { name: `${label} Popliteal Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb', description: 'Traverses posterior knee fossa; divides into anterior and posterior tibial arteries.' },
      10, 8
    );
    // Anterior Tibial -> Dorsalis Pedis
    addTube(
      [[s * 0.078, 0.390, -0.038], [s * 0.086, 0.352, -0.012], [s * 0.084, 0.240, -0.008], [s * 0.078, 0.115, -0.012], [s * 0.078, 0.056, 0.008], [s * 0.084, 0.038, 0.046]],
      0.0019, 0.0010, A,
      { name: `${label} Anterior Tibial & Dorsalis Pedis Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb / Foot', description: 'Supplies anterior leg compartment and continues onto dorsum of foot as dorsalis pedis.' },
      18, 8
    );
    // Posterior Tibial
    addTube(
      [[s * 0.078, 0.390, -0.038], [s * 0.074, 0.285, -0.044], [s * 0.070, 0.165, -0.044], [s * 0.068, 0.068, -0.042], [s * 0.074, 0.036, -0.020]],
      0.0020, 0.0012, A,
      { name: `${label} Posterior Tibial Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb / Foot', description: 'Passes behind medial malleolus through tarsal tunnel to form plantar arch.' },
      16, 8
    );
    // Fibular (Peroneal) Artery
    addTube(
      [[s * 0.076, 0.345, -0.042], [s * 0.098, 0.270, -0.048], [s * 0.104, 0.165, -0.050], [s * 0.102, 0.072, -0.048]],
      0.0015, 0.0009, A,
      { name: `${label} Fibular (Peroneal) Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb', description: 'Descends along medial aspect of fibula supplying lateral leg compartment.' },
      14, 8
    );
    // Plantar Arch
    addTube(
      [[s * 0.074, 0.036, -0.020], [s * 0.076, 0.028, 0.018], [s * 0.096, 0.027, 0.036], [s * 0.112, 0.028, 0.026]],
      0.0011, 0.0007, A,
      { name: `${label} Plantar Arch`, subLayer: 'arteries', side: sideName, region: 'Foot', description: 'Deep arterial arch across sole supplying metatarsals and digits.' },
      10, 8
    );
  });

  /* ═══════════════════════════════════════════════════════════════════════════
     2. PULMONARY CIRCUIT (`subLayer: 'pulmonary'`)
     ═══════════════════════════════════════════════════════════════════════════ */
  addTube(
    [[hx + 0.004, hy + 0.016, hz + 0.014], [0.020, 1.338, 0.022], [0.016, 1.356, 0.008]],
    0.0102, 0.0096, materials.pulmArtery,
    { name: 'Pulmonary Trunk', subLayer: 'pulmonary', region: 'Thorax', description: 'Carries deoxygenated blood from right ventricle to pulmonary bifurcation.' },
    10, 10
  );
  addTube(
    [[0.016, 1.356, 0.008], [-0.016, 1.352, 0.004], [-0.056, 1.338, -0.004], [-0.088, 1.326, -0.008]],
    0.0072, 0.0052, materials.pulmArtery,
    { name: 'Right Pulmonary Artery', subLayer: 'pulmonary', side: 'right', region: 'Thorax', description: 'Courses posteriorly behind ascending aorta to right lung hilum.' },
    12, 8
  );
  addTube(
    [[0.016, 1.356, 0.008], [0.044, 1.350, 0.000], [0.072, 1.336, -0.006], [0.092, 1.326, -0.008]],
    0.0072, 0.0052, materials.pulmArtery,
    { name: 'Left Pulmonary Artery', subLayer: 'pulmonary', side: 'left', region: 'Thorax', description: 'Short horizontal trunk entering left lung hilum below aortic arch.' },
    12, 8
  );

  // 4 Oxygenated Pulmonary Veins (bright coral-crimson, NOT pulsed by Windkessel)
  bothSides((s, label, sideName) => {
    const la = [0.010 + s * 0.012, 1.300, -0.004];
    addTube(
      [[s * 0.086, 1.316, -0.010], [s * 0.056, 1.310, -0.008], la],
      0.0046, 0.0050, materials.pulmVein,
      { name: `${label} Superior Pulmonary Vein`, subLayer: 'pulmonary', side: sideName, region: 'Thorax', description: 'Returns oxygenated blood from upper lung lobe(s) to left atrium.' },
      10, 8
    );
    addTube(
      [[s * 0.084, 1.278, -0.014], [s * 0.052, 1.286, -0.010], [la[0], la[1] - 0.008, la[2] - 0.004]],
      0.0044, 0.0048, materials.pulmVein,
      { name: `${label} Inferior Pulmonary Vein`, subLayer: 'pulmonary', side: sideName, region: 'Thorax', description: 'Returns oxygenated blood from lower lung lobe to left atrium.' },
      10, 8
    );
  });

  /* ═══════════════════════════════════════════════════════════════════════════
     3. SYSTEMIC VEINS & DURAL SINUSES (`subLayer: 'veins'`)
     ═══════════════════════════════════════════════════════════════════════════ */
  const V = materials.vein;

  // Superior & Inferior Vena Cava
  addTube(
    [[-0.024, 1.392, 0.014], [-0.020, 1.352, 0.014], [-0.014, 1.312, 0.014]],
    0.0095, 0.0105, V,
    { name: 'Superior Vena Cava (SVC)', subLayer: 'veins', side: 'right', region: 'Thorax', description: 'Drains head, neck, upper limbs, and thorax into right atrium.' },
    10, 10
  );
  addTube(
    [[-0.014, 1.015, -0.008], [-0.018, 1.085, -0.014], [-0.022, 1.158, -0.012], [-0.022, 1.218, -0.004], [-0.014, 1.268, 0.008]],
    0.0100, 0.0112, V,
    { name: 'Inferior Vena Cava (IVC)', subLayer: 'veins', side: 'right', region: 'Abdomen / Thorax', description: 'Major venous trunk right of aorta returning lower body blood to right atrium.' },
    18, 10
  );

  // Brachiocephalic Veins (Left crosses obliquely anterior to arch branches)
  addTube(
    [[-0.036, 1.428, 0.008], [-0.030, 1.410, 0.012], [-0.024, 1.392, 0.014]],
    0.0068, 0.0074, V,
    { name: 'Right Brachiocephalic Vein', subLayer: 'veins', side: 'right', region: 'Thorax', description: 'Formed by union of right internal jugular and right subclavian veins.' },
    8, 8
  );
  addTube(
    [[0.036, 1.428, 0.008], [0.012, 1.414, 0.020], [-0.010, 1.402, 0.020], [-0.024, 1.392, 0.014]],
    0.0064, 0.0072, V,
    { name: 'Left Brachiocephalic Vein', subLayer: 'veins', side: 'left', region: 'Thorax', description: 'Crosses midline obliquely anterior to aortic arch branches to join SVC.' },
    12, 8
  );

  // Azygos & Hemiazygos Veins
  addTube(
    [[-0.014, 1.160, -0.034], [-0.016, 1.260, -0.044], [-0.018, 1.352, -0.040], [-0.020, 1.372, -0.008], [-0.020, 1.366, 0.012]],
    0.0028, 0.0036, V,
    { name: 'Azygos Vein', subLayer: 'veins', side: 'right', region: 'Thorax', description: 'Ascends right side of thoracic vertebrae arching anteriorly into posterior SVC.' },
    16, 8
  );
  addTube(
    [[0.018, 1.155, -0.034], [0.018, 1.225, -0.044], [0.002, 1.260, -0.044], [-0.016, 1.262, -0.044]],
    0.0022, 0.0024, V,
    { name: 'Hemiazygos Vein', subLayer: 'veins', side: 'left', region: 'Thorax', description: 'Drains lower left posterior thoracic wall across spine into azygos vein.' },
    12, 8
  );

  // Superior Sagittal Sinus (smooth midline dural venous sinus arch)
  addTube(
    [
      [0, 1.646, 0.052],
      [0, 1.668, 0.032],
      [0, 1.681, 0.004],
      [0, 1.678, -0.025],
      [0, 1.656, -0.046],
      [0, 1.628, -0.052],
      [0, 1.608, -0.048]
    ],
    0.0022, 0.0036, V,
    { name: 'Superior Sagittal Sinus', subLayer: 'veins', region: 'Cranium', description: 'Midline dural venous sinus draining superior cerebral hemispheres to confluence of sinuses.' },
    22, 10
  );

  bothSides((s, label, sideName) => {
    // Transverse & Sigmoid Sinuses -> jugular foramen
    addTube(
      [[0, 1.608, -0.048], [s * 0.024, 1.604, -0.042], [s * 0.038, 1.596, -0.024], [s * 0.034, 1.576, -0.014], [s * 0.036, 1.552, -0.004]],
      0.0030, 0.0028, V,
      { name: `${label} Transverse & Sigmoid Sinus`, subLayer: 'veins', side: sideName, region: 'Cranium', description: 'Dural venous sinuses conveying blood laterally from confluence into internal jugular vein.' },
      14, 8
    );
    // Internal Jugular Vein
    addTube(
      [[s * 0.036, 1.552, -0.004], [s * 0.037, 1.495, 0.004], [s * 0.036, 1.428, 0.008]],
      0.0036, 0.0046, V,
      { name: `${label} Internal Jugular Vein`, subLayer: 'veins', side: sideName, region: 'Neck', description: 'Principal deep venous drainage of brain, face, and neck within carotid sheath.' },
      12, 8
    );
    // External Jugular Vein
    addTube(
      [[s * 0.044, 1.552, 0.008], [s * 0.048, 1.492, 0.012], [s * 0.056, 1.426, 0.008]],
      0.0020, 0.0022, V,
      { name: `${label} External Jugular Vein`, subLayer: 'veins', side: sideName, region: 'Neck', description: 'Superficial neck vein draining scalp and face into subclavian vein.' },
      10, 8
    );
    // Subclavian Vein
    addTube(
      [[s * 0.148, 1.384, -0.004], [s * 0.104, 1.408, 0.006], [s * 0.056, 1.426, 0.008], [s * 0.036, 1.428, 0.008]],
      0.0040, 0.0048, V,
      { name: `${label} Subclavian Vein`, subLayer: 'veins', side: sideName, region: 'Thorax', description: 'Continues axillary vein anterior to subclavian artery beneath clavicle.' },
      12, 8
    );
    // Hepatic Veins
    addTube(
      [[-0.045 + s * 0.008, 1.216, 0.014], [-0.022, 1.218, -0.004]],
      0.0028, 0.0036, V,
      { name: `${label} Hepatic Vein`, subLayer: 'veins', side: sideName, region: 'Abdomen', description: 'Short trunks returning processed liver blood directly into IVC.' },
      8, 8
    );
    // Renal Veins (Left explicitly crosses ANTERIOR to abdominal aorta!)
    const kidneyPt = s === -1 ? LANDMARKS.rightKidney : LANDMARKS.leftKidney;
    const rvPts = s === -1
      ? [[kidneyPt[0], kidneyPt[1] - 0.004, kidneyPt[2] + 0.006], [-0.036, kidneyPt[1] - 0.003, -0.016], [-0.018, kidneyPt[1], -0.012]]
      : [[kidneyPt[0], kidneyPt[1] - 0.004, kidneyPt[2] + 0.006], [0.026, kidneyPt[1] - 0.003, 0.000], [0.002, kidneyPt[1] - 0.002, 0.004], [-0.018, kidneyPt[1] - 0.001, -0.012]];
    addTube(
      rvPts,
      0.0032, 0.0038, V,
      { name: `${label} Renal Vein`, subLayer: 'veins', side: sideName, region: 'Abdomen', description: s === 1 ? 'Crosses anterior to abdominal aorta (nutcracker angle) to enter IVC.' : 'Short direct venous trunk draining right kidney into IVC.' },
      12, 8
    );
    // Iliac Veins
    addTube(
      [[s * 0.042, 0.946, -0.012], [s * 0.016, 0.982, -0.012], [-0.014, 1.015, -0.008]],
      0.0048, 0.0058, V,
      { name: `${label} Common Iliac Vein`, subLayer: 'veins', side: sideName, region: 'Pelvis', description: 'Drains lower limb and pelvic veins into inferior vena cava.' },
      10, 8
    );
    addTube(
      [[s * 0.074, 0.870, 0.016], [s * 0.060, 0.912, 0.004], [s * 0.042, 0.946, -0.012]],
      0.0040, 0.0046, V,
      { name: `${label} External Iliac Vein`, subLayer: 'veins', side: sideName, region: 'Pelvis', description: 'Continuation of femoral vein ascending along pelvic brim.' },
      10, 8
    );
    addTube(
      [[s * 0.026, 0.874, -0.028], [s * 0.036, 0.914, -0.026], [s * 0.042, 0.946, -0.012]],
      0.0024, 0.0032, V,
      { name: `${label} Internal Iliac Vein`, subLayer: 'veins', side: sideName, region: 'Pelvis', description: 'Drains pelvic venous plexuses into common iliac vein.' },
      10, 8
    );

    // Upper Limb Deep & Superficial Veins
    addTube(
      [[s * 0.242, 1.092, 0.000], [s * 0.218, 1.150, -0.006], [s * 0.198, 1.224, -0.010], [s * 0.186, 1.294, -0.012], [s * 0.172, 1.350, -0.010], [s * 0.148, 1.384, -0.004]],
      0.0025, 0.0038, V,
      { name: `${label} Axillary & Brachial Vein`, subLayer: 'veins', side: sideName, region: 'Upper Limb', description: 'Deep paired venous drainage accompanying brachial and axillary arteries.' },
      18, 8
    );
    addTube(
      [[s * 0.278, 0.862, 0.026], [s * 0.272, 0.960, 0.016], [s * 0.258, 1.090, 0.012], [s * 0.232, 1.210, 0.006], [s * 0.204, 1.320, 0.008], [s * 0.168, 1.376, 0.004]],
      0.0014, 0.0020, V,
      { name: `${label} Cephalic Vein`, subLayer: 'veins', side: sideName, region: 'Upper Limb', description: 'Superficial lateral vein ascending deltopectoral groove to axillary vein.' },
      18, 8
    );
    addTube(
      [[s * 0.240, 0.858, 0.026], [s * 0.222, 0.960, 0.010], [s * 0.214, 1.088, 0.006], [s * 0.192, 1.188, -0.002], [s * 0.186, 1.260, -0.008]],
      0.0014, 0.0021, V,
      { name: `${label} Basilic Vein`, subLayer: 'veins', side: sideName, region: 'Upper Limb', description: 'Superficial medial vein piercing deep fascia to join brachial vein.' },
      16, 8
    );
    addTube(
      [[s * 0.258, 1.080, 0.014], [s * 0.236, 1.098, 0.016], [s * 0.214, 1.106, 0.010]],
      0.0015, 0.0015, V,
      { name: `${label} Median Cubital Vein`, subLayer: 'veins', side: sideName, region: 'Upper Limb', description: 'Oblique superficial vein in cubital fossa connecting cephalic and basilic veins.' },
      8, 8
    );

    // Lower Limb Deep & Superficial Veins
    addTube(
      [[s * 0.084, 0.390, -0.042], [s * 0.084, 0.443, -0.042], [s * 0.080, 0.495, -0.034]],
      0.0026, 0.0031, V,
      { name: `${label} Popliteal Vein`, subLayer: 'veins', side: sideName, region: 'Lower Limb', description: 'Runs superficial to popliteal artery behind knee before becoming femoral vein.' },
      10, 8
    );
    addTube(
      [[s * 0.080, 0.495, -0.034], [s * 0.072, 0.570, -0.016], [s * 0.068, 0.680, 0.000], [s * 0.074, 0.785, 0.012], [s * 0.074, 0.870, 0.016]],
      0.0031, 0.0040, V,
      { name: `${label} Femoral Vein`, subLayer: 'veins', side: sideName, region: 'Lower Limb', description: 'Primary deep venous trunk of the thigh medial to femoral artery.' },
      16, 8
    );
    addTube(
      [[s * 0.064, 0.064, -0.008], [s * 0.058, 0.210, -0.010], [s * 0.056, 0.390, -0.010], [s * 0.050, 0.540, 0.006], [s * 0.054, 0.710, 0.018], [s * 0.072, 0.840, 0.022]],
      0.0014, 0.0022, V,
      { name: `${label} Great Saphenous Vein`, subLayer: 'veins', side: sideName, region: 'Lower Limb', description: 'Longest superficial vein ascending medial leg and thigh to saphenous opening.' },
      22, 8
    );
    addTube(
      [[s * 0.106, 0.054, -0.048], [s * 0.094, 0.200, -0.064], [s * 0.088, 0.330, -0.060], [s * 0.084, 0.415, -0.044]],
      0.0012, 0.0017, V,
      { name: `${label} Small Saphenous Vein`, subLayer: 'veins', side: sideName, region: 'Lower Limb', description: 'Superficial vein ascending posterior calf to drain into popliteal vein.' },
      14, 8
    );
  });

  /* ═══════════════════════════════════════════════════════════════════════════
     4. HEPATIC PORTAL SYSTEM (`subLayer: 'portal'`, royal purple)
     ═══════════════════════════════════════════════════════════════════════════ */
  const P = materials.portal;

  addTube(
    [[-0.006, 1.132, 0.006], [-0.018, 1.164, 0.012], [-0.032, 1.196, 0.016], [-0.046, 1.210, 0.016]],
    0.0056, 0.0048, P,
    { name: 'Hepatic Portal Vein', subLayer: 'portal', side: 'right', region: 'Abdomen', description: 'Delivers nutrient-rich venous blood from GI tract and spleen to liver sinusoids.' },
    12, 10
  );
  addTube(
    [[0.006, 1.015, 0.022], [0.004, 1.072, 0.020], [-0.002, 1.110, 0.012], [-0.006, 1.132, 0.006]],
    0.0032, 0.0046, P,
    { name: 'Superior Mesenteric Vein (SMV)', subLayer: 'portal', region: 'Abdomen', description: 'Drains small intestine and proximal colon right of SMA to form hepatic portal vein.' },
    14, 8
  );
  addTube(
    [[0.078, 1.185, -0.015], [0.052, 1.168, -0.008], [0.022, 1.148, 0.000], [-0.006, 1.132, 0.006]],
    0.0026, 0.0038, P,
    { name: 'Splenic Vein', subLayer: 'portal', side: 'left', region: 'Abdomen', description: 'Drains spleen, pancreas, and stomach posterior to pancreas into portal confluence.' },
    14, 8
  );
  addTube(
    [[0.028, 0.960, 0.004], [0.032, 1.045, 0.004], [0.028, 1.118, 0.002], [0.022, 1.148, 0.000]],
    0.0020, 0.0026, P,
    { name: 'Inferior Mesenteric Vein (IMV)', subLayer: 'portal', side: 'left', region: 'Abdomen', description: 'Drains distal colon and rectum superiorly into splenic vein.' },
    14, 8
  );
  addTube(
    [[0.036, 1.178, 0.016], [0.016, 1.174, 0.014], [-0.018, 1.164, 0.012]],
    0.0018, 0.0022, P,
    { name: 'Left Gastric Vein', subLayer: 'portal', side: 'left', region: 'Abdomen', description: 'Drains lesser curvature of stomach into hepatic portal vein (portosystemic shunt site).' },
    10, 8
  );

  /* ═══════════════════════════════════════════════════════════════════════════
     5. CNS, SPINAL CORD & CRANIAL NERVES (`subLayer: 'cns'`)
     ═══════════════════════════════════════════════════════════════════════════ */
  const C = materials.cns;

  // Spinal Cord following exact C1 -> L1/L2 vertebral curve with cervical & lumbar enlargements
  const cordPts = [
    SPINE.C1, SPINE.C2, SPINE.C3, SPINE.C4, SPINE.C5, SPINE.C6, SPINE.C7,
    SPINE.T1, SPINE.T2, SPINE.T3, SPINE.T4, SPINE.T5, SPINE.T6, SPINE.T7,
    SPINE.T8, SPINE.T9, SPINE.T10, SPINE.T11, SPINE.T12, SPINE.L1, [0, 1.085, -0.026]
  ].map(([x, y, z]) => [x, y, z - 0.011]); // posterior to vertebral body inside vertebral canal

  const spinalRadiusFn = (t) => {
    const base = 0.0046;
    const cervical = 0.0018 * Math.exp(-Math.pow((t - 0.20) / 0.09, 2)); // C5-T1 enlargement
    const lumbar = 0.0015 * Math.exp(-Math.pow((t - 0.84) / 0.08, 2));   // T11-L1 enlargement
    const conus = t > 0.92 ? 1.0 - ((t - 0.92) / 0.08) * 0.72 : 1.0;     // conus medullaris taper
    return (base + cervical + lumbar) * conus;
  };

  addTube(
    cordPts, 0.005, 0.0015, C,
    { name: 'Spinal Cord (Medulla Spinalis)', subLayer: 'cns', region: 'Spine / CNS', description: 'Follows cervical lordosis and thoracic kyphosis from C1 to conus medullaris (L1-L2) with cervical and lumbar enlargements.' },
    28, 10, spinalRadiusFn
  );

  // Brainstem anchor connecting cerebral base -> Atlas C1
  addTube(
    [[0, 1.592, -0.008], [0, 1.576, -0.014], [0, 1.558, -0.022], [0, 1.543, -0.032]],
    0.0085, 0.0052, C,
    { name: 'Brainstem (Midbrain, Pons & Medulla)', subLayer: 'cns', region: 'Cranium', description: 'Central relay connecting cerebrum with spinal cord and housing cranial nerve nuclei.' },
    10, 10
  );

  // Cauda Equina (6 fanning roots L2-S5 down into sacral canal)
  const caudaDefs = [
    { side: -1, dx: -0.008, endY: 0.955, endZ: -0.044, name: 'Right Cauda Equina Root (L2-L3)' },
    { side:  1, dx:  0.008, endY: 0.955, endZ: -0.044, name: 'Left Cauda Equina Root (L2-L3)' },
    { side: -1, dx: -0.006, endY: 0.915, endZ: -0.056, name: 'Right Cauda Equina Root (L4-L5)' },
    { side:  1, dx:  0.006, endY:  0.915, endZ: -0.056, name: 'Left Cauda Equina Root (L4-L5)' },
    { side: -1, dx: -0.003, endY: 0.875, endZ: -0.068, name: 'Right Cauda Equina Root (S1-S5)' },
    { side:  1, dx:  0.003, endY: 0.875, endZ: -0.068, name: 'Left Cauda Equina Root (S1-S5)' }
  ];
  for (const r of caudaDefs) {
    addTube(
      [[r.side * 0.002, 1.090, -0.036], [r.dx * 0.9, (1.090 + r.endY) * 0.5, -0.040], [r.dx, r.endY, r.endZ]],
      0.0014, 0.0007, C,
      { name: r.name, subLayer: 'cns', side: r.side === -1 ? 'right' : 'left', region: 'Lumbosacral Spine', description: 'Descending lumbosacral nerve roots fanning inferior to conus medullaris.' },
      12, 6
    );
  }

  // Paired Spinal Nerve Roots: C3-C8, T2/4/6/8/10/12, L1-L5, S1-S3
  const rootLevels = [
    'C3', 'C4', 'C5', 'C6', 'C7', 'C8',
    'T2', 'T4', 'T6', 'T8', 'T10', 'T12',
    'L1', 'L2', 'L3', 'L4', 'L5',
    'S1', 'S2', 'S3'
  ];
  bothSides((s, label, sideName) => {
    for (const lvl of rootLevels) {
      const sp = SPINE[lvl === 'C8' ? 'C7' : lvl];
      const yOff = lvl === 'C8' ? -0.008 : 0.0;
      const startY = lvl.startsWith('L') && lvl !== 'L1' ? 1.095 : lvl.startsWith('S') ? 1.088 : sp[1] + yOff;
      const startZ = lvl.startsWith('L') && lvl !== 'L1' ? -0.038 : lvl.startsWith('S') ? -0.038 : sp[2] - 0.011;
      const outX = lvl.startsWith('C') ? 0.028 : lvl.startsWith('T') ? 0.032 : 0.030;
      addTube(
        [[s * 0.003, startY, startZ], [s * (outX * 0.55), (startY + sp[1]) * 0.5 + yOff, sp[2] - 0.008], [s * outX, sp[1] + yOff - 0.006, sp[2] + 0.002]],
        0.0014, 0.0010, C,
        { name: `${label} ${lvl} Spinal Nerve Root`, subLayer: 'cns', side: sideName, region: 'Spine / CNS', description: `Mixed sensory/motor spinal nerve root exiting intervertebral foramen at ${lvl}.` },
        8, 6
      );
    }
  });

  // Optic Chiasm (CN II prominent midline crossing above sphenoid)
  addTube(
    [[-0.018, 1.596, 0.044], [-0.007, 1.596, 0.028], [0.0, 1.596, 0.024], [0.007, 1.596, 0.028], [0.018, 1.596, 0.044]],
    0.0021, 0.0021, C,
    { name: 'Optic Chiasm & Optic Nerves (CN II)', subLayer: 'cns', region: 'Cranium', description: 'Partial decussation of medial retinal fibers above sphenoid sella turcica.' },
    12, 8
  );

  // 12 Cranial Nerve Root Trunks (bilateral) + full descending Vagus CN X
  const cranialTrunks = [
    { cn: 'CN I',   name: 'Olfactory Tract',        pts: [[0.006, 1.606, 0.016], [0.007, 1.604, 0.044]], r0: 0.0014, r1: 0.0011 },
    { cn: 'CN II',  name: 'Optic Tract',            pts: [[0.006, 1.596, 0.024], [0.016, 1.594, 0.008]], r0: 0.0018, r1: 0.0015 },
    { cn: 'CN III', name: 'Oculomotor Nerve',       pts: [[0.004, 1.590, 0.000], [0.014, 1.590, 0.028]], r0: 0.0012, r1: 0.0009 },
    { cn: 'CN IV',  name: 'Trochlear Nerve',        pts: [[0.005, 1.588, -0.008], [0.018, 1.588, 0.022]], r0: 0.0008, r1: 0.0007 },
    { cn: 'CN V',   name: 'Trigeminal Nerve',       pts: [[0.008, 1.580, -0.004], [0.024, 1.576, 0.014], [0.036, 1.564, 0.034]], r0: 0.0024, r1: 0.0014 },
    { cn: 'CN VI',  name: 'Abducens Nerve',         pts: [[0.003, 1.576, -0.002], [0.014, 1.580, 0.026]], r0: 0.0009, r1: 0.0007 },
    { cn: 'CN VII', name: 'Facial Nerve',           pts: [[0.009, 1.572, -0.006], [0.028, 1.566, 0.006], [0.040, 1.556, 0.022]], r0: 0.0018, r1: 0.0011 },
    { cn: 'CN VIII',name: 'Vestibulocochlear Nerve',pts: [[0.010, 1.572, -0.010], [0.030, 1.570, -0.006]], r0: 0.0016, r1: 0.0011 },
    { cn: 'CN IX',  name: 'Glossopharyngeal Nerve', pts: [[0.009, 1.564, -0.012], [0.024, 1.546, 0.004]], r0: 0.0011, r1: 0.0008 },
    { cn: 'CN XI',  name: 'Accessory Nerve',        pts: [[0.008, 1.552, -0.020], [0.032, 1.510, -0.018], [0.056, 1.460, -0.026]], r0: 0.0012, r1: 0.0009 },
    { cn: 'CN XII', name: 'Hypoglossal Nerve',      pts: [[0.006, 1.560, -0.010], [0.018, 1.538, 0.024]], r0: 0.0012, r1: 0.0009 }
  ];

  bothSides((s, label, sideName) => {
    for (const tr of cranialTrunks) {
      addTube(
        mirrorPts(tr.pts, s), tr.r0, tr.r1, C,
        { name: `${label} ${tr.name} (${tr.cn})`, subLayer: 'cns', side: sideName, region: 'Cranium / CNS', description: `Cranial nerve trunk (${tr.cn}) emerging from brainstem/cerebral base.` },
        8, 6
      );
    }
    // CN V2/V3 small rami hints for prominent Trigeminal profile
    addTube(
      mirrorPts([[0.024, 1.576, 0.014], [0.032, 1.552, 0.038]], s), 0.0013, 0.0009, C,
      { name: `${label} Mandibular Division (CN V3)`, subLayer: 'cns', side: sideName, region: 'Head & Neck', description: 'Largest division of trigeminal nerve supplying mandible and mastication muscles.' },
      8, 6
    );
    // Full descending Vagus Nerve (CN X) neck -> thorax -> esophageal hiatus
    addTube(
      [
        [s * 0.009, 1.562, -0.012],
        [s * 0.032, 1.516, 0.004],
        [s * 0.032, 1.448, 0.004],
        [s * 0.024, 1.380, -0.004],
        [s * 0.014, 1.310, -0.022],
        [s * 0.008, 1.240, -0.026],
        [s * 0.006, 1.196, -0.020]
      ],
      0.0019, 0.0012, C,
      { name: `${label} Vagus Nerve (CN X)`, subLayer: 'cns', side: sideName, region: 'Neck / Thorax / Abdomen', description: 'Primary parasympathetic cranial nerve descending within carotid sheath to heart, lungs, and GI tract through esophageal hiatus.' },
      22, 8
    );
  });

  /* ═══════════════════════════════════════════════════════════════════════════
     6. PERIPHERAL NERVES & PLEXUSES (`subLayer: 'pns'`, warm amber)
     ═══════════════════════════════════════════════════════════════════════════ */
  const N = materials.pns;

  bothSides((s, label, sideName) => {
    // Cervical Plexus & Phrenic Nerve (C3-C5 -> diaphragm)
    addTube(
      [[s * 0.028, 1.500, -0.025], [s * 0.034, 1.472, -0.016], [s * 0.032, 1.430, -0.006]],
      0.0014, 0.0013, N,
      { name: `${label} Cervical Plexus (C1-C4)`, subLayer: 'pns', side: sideName, region: 'Neck', description: 'Ventral rami plexus supplying neck skin, strap muscles, and origin of phrenic nerve.' },
      10, 6
    );
    addTube(
      [[s * 0.032, 1.490, -0.018], [s * 0.030, 1.430, 0.004], [s * 0.032, 1.350, 0.012], [s * 0.038, 1.280, 0.016], [s * 0.044, 1.228, 0.018]],
      0.0013, 0.0010, N,
      { name: `${label} Phrenic Nerve (C3-C5)`, subLayer: 'pns', side: sideName, region: 'Neck / Thorax', description: 'Sole motor supply to the ipsilateral hemidiaphragm ("C3, 4, 5 keeps the diaphragm alive").' },
      16, 6
    );

    // Brachial Plexus (C5-T1 roots/trunks/cords in supraclavicular-axillary tunnel)
    addTube(
      [[s * 0.028, 1.480, -0.028], [s * 0.072, 1.436, -0.016], [s * 0.122, 1.396, -0.014], [s * 0.160, 1.364, -0.016]],
      0.0020, 0.0024, N,
      { name: `${label} Brachial Plexus (Upper Trunk C5-C6)`, subLayer: 'pns', side: sideName, region: 'Neck / Shoulder', description: 'Upper trunk and lateral cord of brachial plexus traversing interscalene triangle.' },
      12, 8
    );
    addTube(
      [[s * 0.028, 1.452, -0.038], [s * 0.076, 1.422, -0.020], [s * 0.124, 1.390, -0.016], [s * 0.160, 1.364, -0.016]],
      0.0019, 0.0022, N,
      { name: `${label} Brachial Plexus (Middle/Lower Trunk C7-T1)`, subLayer: 'pns', side: sideName, region: 'Neck / Shoulder', description: 'Middle and lower trunks passing over first rib toward axillary cords.' },
      12, 8
    );

    // Upper Limb Terminal Branches
    addTube(
      [[s * 0.160, 1.364, -0.016], [s * 0.188, 1.352, -0.034], [s * 0.214, 1.342, -0.028]],
      0.0015, 0.0010, N,
      { name: `${label} Axillary Nerve`, subLayer: 'pns', side: sideName, region: 'Shoulder', description: 'Wraps around surgical neck of humerus supplying deltoid and teres minor.' },
      10, 6
    );
    addTube(
      [[s * 0.160, 1.364, -0.016], [s * 0.184, 1.298, -0.008], [s * 0.208, 1.210, -0.002], [s * 0.238, 1.124, 0.002]],
      0.0016, 0.0010, N,
      { name: `${label} Musculocutaneous Nerve`, subLayer: 'pns', side: sideName, region: 'Upper Limb', description: 'Pierces coracobrachialis supplying anterior arm flexors (biceps, brachialis).' },
      12, 6
    );
    addTube(
      [[s * 0.160, 1.364, -0.016], [s * 0.190, 1.280, -0.016], [s * 0.208, 1.190, -0.012], [s * 0.234, 1.096, -0.002], [s * 0.246, 0.990, 0.004], [s * 0.264, 0.848, 0.025], [s * 0.268, 0.812, 0.033]],
      0.0019, 0.0012, N,
      { name: `${label} Median Nerve`, subLayer: 'pns', side: sideName, region: 'Upper Limb / Hand', description: 'Passes through carpal tunnel into palm; supplies lateral flexors and thenar muscles.' },
      20, 8
    );
    addTube(
      [[s * 0.160, 1.364, -0.016], [s * 0.182, 1.278, -0.024], [s * 0.198, 1.178, -0.028], [s * 0.214, 1.092, -0.032], [s * 0.228, 0.985, -0.008], [s * 0.244, 0.845, 0.030], [s * 0.246, 0.810, 0.032]],
      0.0018, 0.0011, N,
      { name: `${label} Ulnar Nerve`, subLayer: 'pns', side: sideName, region: 'Upper Limb / Hand', description: 'Curves posterior to medial epicondyle and enters hand via Guyon canal.' },
      20, 8
    );
    addTube(
      [[s * 0.160, 1.364, -0.016], [s * 0.192, 1.292, -0.044], [s * 0.218, 1.212, -0.044], [s * 0.236, 1.118, -0.020], [s * 0.256, 1.005, -0.018], [s * 0.266, 0.892, -0.004]],
      0.0020, 0.0011, N,
      { name: `${label} Radial Nerve`, subLayer: 'pns', side: sideName, region: 'Upper Limb', description: 'Runs in humeral spiral groove supplying posterior arm and forearm extensor muscles.' },
      18, 8
    );

    // Intercostal Nerves (T3, T5, T7, T9, T11)
    const intercostals = [
      { lvl: 'T3',  y: 1.399, z: -0.062, r: 0.088 },
      { lvl: 'T5',  y: 1.347, z: -0.066, r: 0.104 },
      { lvl: 'T7',  y: 1.286, z: -0.065, r: 0.114 },
      { lvl: 'T9',  y: 1.228, z: -0.059, r: 0.116 },
      { lvl: 'T11', y: 1.169, z: -0.045, r: 0.106 }
    ];
    for (const ic of intercostals) {
      addTube(
        [
          [s * 0.026, ic.y, ic.z + 0.004],
          [s * (ic.r * 0.72), ic.y - 0.012, ic.z + 0.020],
          [s * ic.r, ic.y - 0.028, 0.008],
          [s * (ic.r * 0.62), ic.y - 0.042, 0.078],
          [s * 0.016, ic.y - 0.046, 0.094]
        ],
        0.0012, 0.0008, N,
        { name: `${label} ${ic.lvl} Intercostal Nerve`, subLayer: 'pns', side: sideName, region: 'Thorax', description: `Anterior ramus of ${ic.lvl} curving anteriorly within intercostal neurovascular groove.` },
        12, 6
      );
    }

    // Lumbar & Sacral Plexus trunks
    addTube(
      [[s * 0.026, 1.075, -0.028], [s * 0.044, 1.022, -0.018], [s * 0.066, 0.954, -0.008]],
      0.0024, 0.0026, N,
      { name: `${label} Lumbar Plexus (L1-L4)`, subLayer: 'pns', side: sideName, region: 'Abdomen / Pelvis', description: 'Ventral rami plexus inside psoas major giving femoral and obturator nerves.' },
      10, 8
    );
    addTube(
      [[s * 0.026, 0.983, -0.032], [s * 0.042, 0.930, -0.046], [s * 0.062, 0.878, -0.046]],
      0.0032, 0.0038, N,
      { name: `${label} Sacral Plexus (L4-S3)`, subLayer: 'pns', side: sideName, region: 'Pelvis', description: 'Anterior sacral plexus converging to form the large sciatic nerve.' },
      10, 8
    );

    // Femoral & Obturator Nerves
    addTube(
      [[s * 0.066, 0.954, -0.008], [s * 0.092, 0.872, 0.018], [s * 0.098, 0.765, 0.022], [s * 0.096, 0.650, 0.014], [s * 0.088, 0.540, 0.010]],
      0.0022, 0.0012, N,
      { name: `${label} Femoral Nerve`, subLayer: 'pns', side: sideName, region: 'Lower Limb', description: 'Supplies anterior thigh quadriceps and medial leg skin via saphenous branch.' },
      14, 6
    );
    addTube(
      [[s * 0.056, 0.946, -0.012], [s * 0.048, 0.865, -0.002], [s * 0.054, 0.765, -0.002], [s * 0.056, 0.655, -0.006]],
      0.0016, 0.0010, N,
      { name: `${label} Obturator Nerve`, subLayer: 'pns', side: sideName, region: 'Lower Limb', description: 'Traverses obturator canal to supply medial thigh adductor compartment.' },
      12, 6
    );

    // Sciatic Nerve (thickest nerve in human body!)
    addTube(
      [[s * 0.062, 0.878, -0.046], [s * 0.092, 0.818, -0.056], [s * 0.098, 0.710, -0.052], [s * 0.096, 0.585, -0.048], [s * 0.090, 0.495, -0.046]],
      0.0044, 0.0036, N,
      { name: `${label} Sciatic Nerve`, subLayer: 'pns', side: sideName, region: 'Lower Limb', description: 'Largest nerve in the body (L4-S3); descends posterior thigh before dividing into tibial and common fibular nerves.' },
      18, 8
    );

    // Tibial Nerve -> tarsal tunnel -> plantar foot
    addTube(
      [[s * 0.090, 0.495, -0.046], [s * 0.086, 0.440, -0.048], [s * 0.080, 0.310, -0.054], [s * 0.072, 0.175, -0.050], [s * 0.066, 0.068, -0.044], [s * 0.078, 0.032, 0.006]],
      0.0024, 0.0012, N,
      { name: `${label} Tibial Nerve`, subLayer: 'pns', side: sideName, region: 'Lower Limb / Foot', description: 'Supplies posterior calf flexors and passes through tarsal tunnel into sole.' },
      18, 8
    );

    // Common Fibular (Peroneal) -> wraps fibular neck
    addTube(
      [[s * 0.090, 0.495, -0.046], [s * 0.106, 0.442, -0.046], [s * 0.118, 0.405, -0.036]],
      0.0021, 0.0018, N,
      { name: `${label} Common Fibular (Peroneal) Nerve`, subLayer: 'pns', side: sideName, region: 'Lower Limb', description: 'Wraps laterally around fibular neck before dividing into deep and superficial fibular nerves.' },
      10, 6
    );
    // Deep Fibular
    addTube(
      [[s * 0.118, 0.405, -0.036], [s * 0.098, 0.340, -0.008], [s * 0.088, 0.215, -0.004], [s * 0.082, 0.085, 0.000], [s * 0.084, 0.036, 0.046]],
      0.0013, 0.0008, N,
      { name: `${label} Deep Fibular Nerve`, subLayer: 'pns', side: sideName, region: 'Lower Limb / Foot', description: 'Supplies anterior leg dorsiflexors and webspace between hallux and 2nd toe.' },
      14, 6
    );
    // Superficial Fibular
    addTube(
      [[s * 0.118, 0.405, -0.036], [s * 0.120, 0.285, -0.026], [s * 0.114, 0.145, -0.016], [s * 0.104, 0.044, 0.032]],
      0.0012, 0.0008, N,
      { name: `${label} Superficial Fibular Nerve`, subLayer: 'pns', side: sideName, region: 'Lower Limb / Foot', description: 'Supplies fibularis longus/brevis and cutaneous sensation over dorsum of foot.' },
      14, 6
    );
    // Sural Nerve
    addTube(
      [[s * 0.088, 0.395, -0.056], [s * 0.098, 0.255, -0.068], [s * 0.108, 0.115, -0.060], [s * 0.112, 0.038, 0.010]],
      0.0012, 0.0007, N,
      { name: `${label} Sural Nerve`, subLayer: 'pns', side: sideName, region: 'Lower Limb / Foot', description: 'Cutaneous sensory nerve descending posterolateral calf behind lateral malleolus.' },
      14, 6
    );
  });

  /* ═══════════════════════════════════════════════════════════════════════════
     7. AUTONOMIC / SYMPATHETIC CHAIN (`subLayer: 'autonomic'`, surgical teal)
     ═══════════════════════════════════════════════════════════════════════════ */
  const AU = materials.autonomic;
  const ganglionLevels = [
    ['Superior Cervical', [0.019, 1.525, -0.021]],
    ['Middle Cervical',   [0.019, 1.486, -0.026]],
    ['Stellate (C7-T1)',  [0.020, 1.445, -0.041]],
    ['T2',  [0.020, 1.420, -0.049]],
    ['T3',  [0.020, 1.399, -0.057]],
    ['T4',  [0.020, 1.376, -0.060]],
    ['T5',  [0.021, 1.347, -0.061]],
    ['T6',  [0.021, 1.314, -0.062]],
    ['T7',  [0.021, 1.286, -0.060]],
    ['T8',  [0.021, 1.251, -0.059]],
    ['T9',  [0.021, 1.228, -0.054]],
    ['T10', [0.020, 1.197, -0.048]],
    ['T11', [0.020, 1.169, -0.040]],
    ['T12', [0.019, 1.139, -0.032]],
    ['L1',  [0.019, 1.104, -0.024]],
    ['L2',  [0.019, 1.075, -0.019]],
    ['L3',  [0.019, 1.043, -0.018]],
    ['L4',  [0.019, 1.015, -0.019]],
    ['L5',  [0.019, 0.983, -0.024]]
  ];

  bothSides((s, label, sideName) => {
    const chainPts = ganglionLevels.map(([, p]) => [p[0] * s, p[1], p[2]]);
    addTube(
      chainPts, 0.0014, 0.0012, AU,
      { name: `${label} Sympathetic Chain (Trunk)`, subLayer: 'autonomic', side: sideName, region: 'Paravertebral', description: 'Paired paravertebral autonomic trunk extending from superior cervical ganglion through L5.' },
      28, 6
    );

    // Beaded paravertebral ganglion spheres (shared geometry & material)
    for (const [gName, p] of ganglionLevels) {
      const sph = new THREE.Mesh(ganglionGeo, AU);
      sph.position.set(p[0] * s, p[1], p[2]);
      registerMesh(sph, {
        name: `${label} ${gName} Sympathetic Ganglion`,
        subLayer: 'autonomic',
        side: sideName,
        region: 'Paravertebral',
        description: `Paravertebral autonomic relay ganglion (${gName}) along the ${label.toLowerCase()} sympathetic trunk.`
      });
    }

    // Greater Splanchnic Nerve (T5-T9 -> celiac ganglion)
    addTube(
      [
        [s * 0.021, 1.347, -0.061],
        [s * 0.020, 1.280, -0.056],
        [s * 0.016, 1.210, -0.036],
        [s * 0.010, 1.164, -0.002]
      ],
      0.0012, 0.0010, AU,
      { name: `${label} Greater Splanchnic Nerve (T5-T9)`, subLayer: 'autonomic', side: sideName, region: 'Thorax / Abdomen', description: 'Pre-ganglionic sympathetic fibers from T5-T9 descending to the celiac ganglion.' },
      12, 6
    );
  });

  // Smooth spherical bifurcation & confluence fillets (auto-clusters shared endpoints)
  const filletClusters = new Map();
  for (const rec of junctionRecords) {
    const k = `${rec.subLayer}|${Math.round(rec.pos[0] * 250)},${Math.round(rec.pos[1] * 250)},${Math.round(rec.pos[2] * 250)}`;
    let cl = filletClusters.get(k);
    if (!cl) {
      cl = { count: 0, sx: 0, sy: 0, sz: 0, maxR: 0, mat: rec.mat, subLayer: rec.subLayer };
      filletClusters.set(k, cl);
    }
    cl.count++;
    cl.sx += rec.pos[0];
    cl.sy += rec.pos[1];
    cl.sz += rec.pos[2];
    if (rec.r > cl.maxR) cl.maxR = rec.r;
  }

  // Also explicitly fillet key mid-segment T-junctions (portal, IMV, aortic visceral roots, etc.)
  const explicitFillets = [
    { pos: [0.022, 1.148, 0.000], r: 0.0036, mat: materials.portal, subLayer: 'portal' },    // IMV -> Splenic
    { pos: [-0.018, 1.164, 0.012], r: 0.0052, mat: materials.portal, subLayer: 'portal' },   // L Gastric -> Portal
    { pos: [-0.006, 1.132, 0.006], r: 0.0058, mat: materials.portal, subLayer: 'portal' },   // Portal confluence
    { pos: [0.002, 1.162, 0.000], r: 0.0040, mat: materials.artery, subLayer: 'arteries' },  // Celiac trifurcation
    { pos: [-0.022, 1.218, -0.004], r: 0.0110, mat: materials.vein, subLayer: 'veins' },     // Hepatic -> IVC
    { pos: [0, 1.608, -0.048], r: 0.0040, mat: materials.vein, subLayer: 'veins' }           // Confluence of sinuses
  ];

  const addFilletMesh = (x, y, z, r, mat, subLayer) => {
    const f = new THREE.Mesh(filletUnitGeo, mat);
    f.position.set(x, y, z);
    // Slightly nested (0.96) inside the meeting hemispherical caps to eliminate coplanar z-fighting during pulse waves
    f.scale.setScalar(r * 0.96);
    f.castShadow = false;
    f.receiveShadow = true;
    f.userData = { isFillet: true, subLayer, originalMaterial: mat };
    const parentLayer =
      subLayer === 'arteries' || subLayer === 'pulmonary' || subLayer === 'veins' || subLayer === 'portal'
        ? layers.vessels
        : layers.nerves;
    if (parentLayer) parentLayer.add(f);
    subGroups[subLayer].push(f);
  };

  filletClusters.forEach(cl => {
    if (cl.count >= 2 && cl.maxR > 0.0006) {
      addFilletMesh(cl.sx / cl.count, cl.sy / cl.count, cl.sz / cl.count, cl.maxR, cl.mat, cl.subLayer);
    }
  });
  for (const ef of explicitFillets) {
    addFilletMesh(ef.pos[0], ef.pos[1], ef.pos[2], ef.r, ef.mat, ef.subLayer);
  }

  // Visibility toggle helper
  function setSubLayerVisibility(subLayerId, visible) {
    const list = subGroups[subLayerId];
    if (!list) return;
    for (const mesh of list) {
      mesh.visible = Boolean(visible);
    }
  }

  // Stats summary (counts anatomical structures, excluding visual junction fillets)
  const countReal = (arr) => arr.reduce((acc, m) => acc + (m.userData?.isFillet ? 0 : 1), 0);
  const stats = {
    arteries: countReal(subGroups.arteries),
    pulmonary: countReal(subGroups.pulmonary),
    veins: countReal(subGroups.veins),
    portal: countReal(subGroups.portal),
    cns: countReal(subGroups.cns),
    pns: countReal(subGroups.pns),
    autonomic: countReal(subGroups.autonomic),
    total: 0
  };
  stats.total =
    stats.arteries + stats.pulmonary + stats.veins + stats.portal +
    stats.cns + stats.pns + stats.autonomic;

  return {
    subGroups,
    materials,
    neuralImpulse,
    stats,
    setSubLayerVisibility,
    getPresets: getNeurovascularPresets
  };
}
