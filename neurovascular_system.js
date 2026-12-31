/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 🫀🧠 NEUROVASCULAR SYSTEM MODULE (Three.js r160)
 * ───────────────────────────────────────────────────────────────────────────────
 * Schematic, skeletal-aligned 3D Vascular & Nervous System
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

import { buildOrganicTube } from './geometry_smoother.js?v=4';
import { collectPathways, indexPathways } from './pathway_graph.js';
import { mapNeural } from './neural_pathways.js';
import { mapVascular } from './vascular_pathways.js';

export const NEUROVASCULAR_SUBLAYERS = [
  { id: 'arteries',  group: 'vascular', label: 'Systemic Arteries',    color: '#dc2626', defaultVisible: true },
  { id: 'pulmonary', group: 'vascular', label: 'Pulmonary Circuit',    color: '#4f46e5', defaultVisible: true },
  { id: 'veins',     group: 'vascular', label: 'Systemic Veins',       color: '#2563eb', defaultVisible: true },
  { id: 'portal',    group: 'vascular', label: 'Hepatic Portal System',color: '#7c3aed', defaultVisible: true },
  { id: 'cns',       group: 'nervous',  label: 'CNS & Cranial Nerves', color: '#eab308', defaultVisible: true },
  { id: 'pns',       group: 'nervous',  label: 'Peripheral & Plexuses',color: '#f59e0b', defaultVisible: true },
  { id: 'autonomic', group: 'nervous',  label: 'Autonomic pathways', color: '#14b8a6', defaultVisible: true }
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
  S4: [0, 0.880, -0.067], S5: [0, 0.862, -0.074], Co1: [0, 0.846, -0.077],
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
  const fine = Math.max(rStart, rEnd) <= 0.0015;
  const smoothRadial = fine ? 8 : Math.max(10, Math.min(20, radialSegs >= 10 ? radialSegs + 6 : radialSegs + 4));
  const smoothTubular = fine ? Math.max(6, tubularSegs) : Math.max(16, Math.round(tubularSegs * 1.4));
  return buildOrganicTube(THREE, points, {
    rStart,
    rEnd,
    tubularSegs: smoothTubular,
    radialSegs: smoothRadial,
    radiusFn,
    capStart: true,
    capEnd: true,
    pinKnots: true,
    capRings: fine ? 2 : 3,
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
  function attachMesh(mesh, meta) {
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
        aliases: meta.aliases,
        system,
        type,
        subLayer: meta.subLayer,
        region: meta.region || 'Systemic',
        mesh
      });
    }
    return mesh;
  }

  const graph = collectPathways(THREE);
  function addTube(pts, rStart, rEnd, mat, meta, tubularSegs = 14, radialSegs = 8, radiusFn = null) {
    graph.add(meta, pts, node => {
      const geo = buildTaperedTube(THREE, node.points, rStart, rEnd, tubularSegs, radialSegs, radiusFn);
      attachMesh(new THREE.Mesh(geo, mat), node);
    });
  }
  function registerMesh(mesh, meta) {
    graph.add(meta, [mesh.position], node => {
      mesh.position.fromArray(node.points[0]);
      attachMesh(mesh, node);
    });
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
  const context = {
    THREE, addTube, registerMesh, bothSides, mirrorPts, materials, ganglionGeo,
    SPINE, LANDMARKS, hx, hy, hz, link: graph.link
  };
  mapVascular(context);
  mapNeural(context);
  const pathways = graph.build();
  const {index, trace} = indexPathways(pathways);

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
    pathways, index, trace,
    subGroups,
    materials,
    neuralImpulse,
    stats,
    setSubLayerVisibility,
    getPresets: getNeurovascularPresets
  };
}
