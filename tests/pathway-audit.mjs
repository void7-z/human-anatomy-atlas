// Run with node tests/pathway-audit.mjs. Uses the browser's bundled Three.js,
// since the project's small Node math stub cannot exercise tube generation.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from '../assets/three.module.min.js';
import { buildNeurovascularSystem, NEUROVASCULAR_SUBLAYERS } from '../neurovascular_system.js';

const layers = { vessels: new THREE.Group(), nerves: new THREE.Group() };
const mats = {
  vein: new THREE.MeshPhysicalMaterial(),
  artery: new THREE.MeshPhysicalMaterial(),
  nerve: new THREE.MeshStandardMaterial()
};
const allInteractiveMeshes = [];
const searchableItems = [];
const model = buildNeurovascularSystem({ THREE, layers, mats, allInteractiveMeshes, searchableItems });
const { pathways, stats, subGroups } = model;
assert.ok(pathways, 'Missing pathway graph');
const { nodes, links } = pathways;
const groups = new Map(NEUROVASCULAR_SUBLAYERS.map(s => [s.id, s.group]));
const errors = [];
const check = (ok, message) => { if (!ok) errors.push(message); };
const xyz = p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
const byName = new Map(nodes.map(n => [n.name, n]));
const meshes = new Map(allInteractiveMeshes.map(m => [m.name, m]));
const search = new Map(searchableItems.map(item => [item.name, item]));
const lookup = new Map(byName);
const parents = new Map(nodes.map(n => [n.name, new Set()]));
const physicalParents = new Map(nodes.map(n => [n.name, new Set()]));
assert.equal(byName.size, nodes.length, 'Duplicate node names');
assert.equal(meshes.size, allInteractiveMeshes.length, 'Duplicate mesh names');
assert.equal(search.size, searchableItems.length, 'Duplicate search names');
assert.equal(nodes.length, stats.total);
assert.equal(allInteractiveMeshes.length, nodes.length);

for (const id of groups.keys()) {
  const count = nodes.filter(n => n.subLayer === id).length;
  check(count > 0 && count === stats[id], 'Wrong count for ' + id);
  for (const visible of [false, true]) {
    model.setSubLayerVisibility(id, visible);
    check(subGroups[id].every(m => m.visible === visible), 'Visibility mismatch in ' + id);
  }
}
for (const preset of Object.values(model.getPresets())) {
  check(xyz(preset.cameraPos) && xyz(preset.target) && preset.showSubLayers.every(id => groups.has(id)),
    'Invalid camera preset ' + preset.label);
}

// Tube UVs run 0..1 around each cross-section. Average the ring vertices,
// excluding the duplicated seam, to test the actual rendered centerline.
function checkGeometry(mesh, node) {
  const { position, normal, uv } = mesh.geometry.attributes;
  for (const attribute of [position, normal, uv]) {
    check(attribute.count === position.count && attribute.array.every(Number.isFinite),
      'Invalid vertex data on ' + mesh.name);
  }
  const indices = mesh.geometry.index.array;
  check(indices.length > 0 && indices.length % 3 === 0 && indices.every(i => i < position.count),
    'Invalid triangle indices on ' + mesh.name);
  if (node.points.length === 1) {
    check(mesh.position.distanceTo(new THREE.Vector3(...node.points[0])) < 1e-6, 'Misplaced ganglion ' + mesh.name);
    return;
  }
  const centers = [];
  let center = new THREE.Vector3();
  let count = 0;
  for (let i = 0; i < position.count; i++) {
    if (uv.getY(i) === 1) {
      centers.push(center.divideScalar(count));
      center = new THREE.Vector3();
      count = 0;
    } else {
      center.x += position.getX(i);
      center.y += position.getY(i);
      center.z += position.getZ(i);
      count++;
    }
  }
  for (const [i, p] of node.points.entries()) {
    const knot = new THREE.Vector3(...p);
    check(centers.some(c => c.distanceTo(knot) < 1e-6), 'Missing rendered knot ' + mesh.name + ' #' + i);
  }
}

for (const node of nodes) {
  const { name, subLayer, side, points } = node;
  const mesh = meshes.get(name);
  const item = search.get(name);
  check(groups.has(subLayer), 'Unknown group on ' + name);
  check([name, node.region, node.description].every(s => typeof s === 'string' && s.trim()), 'Incomplete metadata on ' + name);
  check(['left', 'right', 'center'].includes(side), 'Invalid side for ' + name);
  const prefix = name.match(/^(Left|Right) /)?.[1]?.toLowerCase();
  if (prefix) check(prefix === side, 'Side mismatch on ' + name);
  check(points.length > 0 && points.every(xyz), 'Invalid centerline on ' + name);
  check(points.every(([x,y,z]) => Math.abs(x) < .5 && y > -.08 && y < 1.8 && Math.abs(z) < .35),
    'Outside model bounds ' + name);
  check(points.every((p,i) => !i || p.some((v,j) => v !== points[i-1][j])), 'Coincident consecutive points on ' + name);
  for (const alias of node.aliases ?? []) {
    check(!lookup.has(alias), 'Ambiguous alias ' + alias);
    lookup.set(alias, node);
  }
  const isVessel = groups.get(subLayer) === 'vascular';
  check(model.index.get(name)?.node === node, 'Inspector lookup mismatch for ' + name);
  for (const alias of node.aliases) {
    check(model.index.get(alias)?.node === node && item?.aliases?.includes(alias),
      'Missing search or inspector alias ' + alias);
  }
  check(mesh?.parent === (isVessel ? layers.vessels : layers.nerves), 'Wrong layer for ' + name);
  check(item?.mesh === mesh && item?.type === (isVessel ? 'vessel' : 'nerve') && item?.subLayer === subLayer,
    'Search mismatch for ' + name);
  if (mesh) {
    check(mesh.userData.name === name && mesh.userData.originalMaterial === mesh.material &&
      mesh.userData.subLayer === subLayer && subGroups[subLayer].includes(mesh), 'Mesh mismatch for ' + name);
    checkGeometry(mesh, node);
  }
}

// Captured from the original module's search registry before expansion.
const legacy = readFileSync(new URL('pathway-legacy.tsv', import.meta.url), 'utf8').trim().split('\n');
assert.equal(legacy.length, 291);
for (const row of legacy) {
  const [id, oldName] = row.split('\t');
  check(lookup.get(oldName)?.subLayer === id, 'Legacy name missing or reclassified: ' + oldName);
}

const seen = new Set();
for (const {child, parent, childIndex, parentIndex, functional} of links) {
  const a = byName.get(child), b = byName.get(parent);
  check(a && b && a !== b, 'Broken reference ' + child + ' -> ' + parent);
  if (!a || !b) continue;
  check(groups.get(a.subLayer) === groups.get(b.subLayer), 'Cross-system link ' + child + ' -> ' + parent);
  const key = JSON.stringify([child, parent, childIndex, parentIndex]);
  check(!seen.has(key), 'Repeated link ' + key);
  seen.add(key);
  parents.get(child).add(parent);
  if (functional) continue;
  physicalParents.get(child).add(parent);
  const point = a.points[childIndex], join = b.points[parentIndex];
  check(point && join && point.every((v,i) => v === join[i]), 'Disconnected junction ' + key);
}

// Follow every upstream path, allowing rings and dual supply, but rejecting
// disconnected cycles. A hierarchy link is not necessarily a flow direction.
function ancestors(name, adjacency = parents) {
  const reached = new Set([name]);
  for (const child of reached) {
    for (const parent of adjacency.get(child) || []) reached.add(parent);
  }
  return reached;
}
const roots = new Set([
  'Brainstem (Midbrain, Pons & Medulla)', 'Ascending Aorta', 'Pulmonary Trunk',
  'Superior Vena Cava (SVC)', 'Inferior Vena Cava (IVC)', 'Coronary Sinus',
  'Right Superior Pulmonary Vein', 'Left Superior Pulmonary Vein',
  'Right Inferior Pulmonary Vein', 'Left Inferior Pulmonary Vein'
]);
for (const name of roots) check(byName.has(name), 'Missing root ' + name);
for (const [name, upstream] of parents) {
  if (!upstream.size) check(roots.has(name), 'Orphan ' + name);
  check([...ancestors(name)].some(n => roots.has(n)), 'Cannot reach a root from ' + name);
  const expectedTrace = ancestors(name, physicalParents);
  const actualTrace = model.trace(name);
  check(actualTrace.size === expectedTrace.size && [...expectedTrace].every(n => actualTrace.has(n)),
    'Trace includes unrelated structures or skips a junction for ' + name);
  const { subLayer } = byName.get(name);
  if (subLayer === 'arteries') {
    check(expectedTrace.has('Ascending Aorta'), 'Missing systemic arterial origin for ' + name);
  } else if (subLayer === 'veins') {
    check(['Superior Vena Cava (SVC)', 'Inferior Vena Cava (IVC)', 'Coronary Sinus']
      .some(root => expectedTrace.has(root)), 'Missing systemic venous return for ' + name);
  } else if (subLayer === 'portal') {
    check(expectedTrace.has('Hepatic Portal Vein') && ancestors(name).has('Inferior Vena Cava (IVC)'),
      'Incomplete hepatic circulation for ' + name);
  }
}

// Anatomical regression samples. These test the modeled conventional pattern,
// not every anatomical variant. References (NCBI Bookshelf):
// NBK499911 aortic arch, NBK545255 SVC, NBK482353 IVC,
// NBK559056 spinal cord, NBK526056 upper limb nerves, NBK554335 plexuses,
// NBK542218 spinal nerves, NBK532291 dorsal root ganglia, NBK554589 portal system,
// NBK538298 renal veins, NBK549786 cardiac veins, NBK545205 pulmonary veins.
function via(descendant, ancestor) {
  const child = lookup.get(descendant), parent = lookup.get(ancestor);
  check(child && parent && ancestors(child.name).has(parent.name), descendant + ' must connect via ' + ancestor);
}
via('Aortic Arch', 'Ascending Aorta');
via('Descending Thoracic Aorta', 'Aortic Arch');
via('Abdominal Aorta', 'Descending Thoracic Aorta');
via('Brachiocephalic Trunk', 'Aortic Arch');
for (const branch of ['Great', 'Middle', 'Small']) via(branch + ' Cardiac Vein', 'Coronary Sinus');
for (const tributary of ['Superior Mesenteric Vein (SMV)', 'Splenic Vein', 'Inferior Mesenteric Vein (IMV)']) {
  via(tributary, 'Hepatic Portal Vein');
  check(!model.trace(tributary).has('Inferior Vena Cava (IVC)'), 'Portal-to-caval shortcut at ' + tributary);
}
for (const side of ['Left', 'Right']) {
  for (const [part,count] of Object.entries({ C:8, T:12, L:5, S:5, Co:1 })) {
    for (let i=1; i<=count; i++) {
      const prefix = side + ' ' + part + i + ' ';
      const mixed = prefix + 'Spinal Nerve Root';
      via(mixed, 'Spinal Cord (Medulla Spinalis)');
      via(mixed, prefix + 'Ventral Root');
      via(prefix + 'Ventral Ramus', mixed);
      via(prefix + 'Dorsal Ramus', mixed);
      if (part !== 'C' || i !== 1) {
        via(mixed, prefix + 'Dorsal Root');
        via(prefix + 'Dorsal Root Ganglion', prefix + 'Dorsal Root');
      }
    }
  }
  for (const cn of 'I II III IV V VI VII VIII IX X XI XII'.split(' ')) {
    check([...lookup.keys()].some(name => name.startsWith(side + ' ') && name.endsWith('(CN ' + cn + ')')),
      side + ' cranial nerve ' + cn + ' missing');
  }
  const archBranch = side === 'Right' ? 'Brachiocephalic Trunk' : 'Aortic Arch';
  via(side + ' Common Carotid Artery', archBranch);
  via(side + ' Subclavian Artery', archBranch);
  via(side + ' Radial Artery', side + ' Subclavian Artery');
  via(side + ' Popliteal Artery', side + ' Femoral Artery');
  via(side + ' Internal Jugular Vein', side + ' Brachiocephalic Vein');
  via(side + ' Brachiocephalic Vein', 'Superior Vena Cava (SVC)');
  via(side + ' Common Iliac Vein', 'Inferior Vena Cava (IVC)');
  via(side + ' Femoral Vein', side + ' Common Iliac Vein');
  via(side + ' Pulmonary Artery', 'Pulmonary Trunk');
  for (const lobe of side === 'Right' ? ['Upper', 'Middle', 'Lower'] : ['Upper', 'Lower']) {
    via(side + ' ' + lobe + ' Lobar Pulmonary Artery', side + ' Pulmonary Artery');
    const vein = lobe === 'Lower' ? 'Inferior' : 'Superior';
    via(side + ' ' + lobe + ' Lobe Pulmonary Venous Tributary', side + ' ' + vein + ' Pulmonary Vein');
  }
  for (const branch of ['Suprarenal Vein', 'Gonadal Vein']) {
    const vein = side + ' ' + branch;
    const outflow = side === 'Left' ? 'Left Renal Vein' : 'Inferior Vena Cava (IVC)';
    check(physicalParents.get(vein)?.has(outflow), 'Unexpected venous outflow for ' + vein);
  }
  for (const branch of ['Femoral Vein', 'Femoral Artery']) {
    via(side + ' ' + branch, side + ' External Iliac ' + branch.split(' ')[1]);
  }
  for (const nerve of ['Radial', 'Axillary']) via(side + ' ' + nerve + ' Nerve', side + ' Posterior Cord of Brachial Plexus');
  via(side + ' Ulnar Nerve', side + ' Medial Cord of Brachial Plexus');
  via(side + ' Musculocutaneous Nerve', side + ' Lateral Cord of Brachial Plexus');
  via(side + ' Tibial Nerve', side + ' Sciatic Nerve');
  via(side + ' Deep Fibular Nerve', side + ' Common Fibular (Peroneal) Nerve');
}
console.log(stats, links.length + ' links, ' + links.filter(l => l.functional).length + ' functional');
if (errors.length) {
  console.error(errors.slice(0, 60).join('\n'));
  throw new Error(errors.length + ' pathway audit failures');
}
console.log('Pathway audit passed, including ' + legacy.length + ' legacy names.');
