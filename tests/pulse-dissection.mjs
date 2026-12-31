// Exercise the same Three.js classes used by the viewer.
import assert from 'node:assert/strict';
import * as THREE from '../assets/three.module.min.js';
import { ArterialPulseEngine } from '../arterial_pulse_engine.js';
import { SurgicalScalpelEngine } from '../surgical_scalpel_engine.js';

const scene = new THREE.Scene();
const arteryMaterial = new THREE.MeshPhysicalMaterial();
const pulse = new ArterialPulseEngine({ THREE, scene, arteryMaterial, bpm: 75 });
const events = [];
for (const phase of ['systole', 'diastole', 'beat']) pulse.on(phase, () => events.push(phase));
pulse.update(0);
assert.equal(pulse.totalTime, 0);
pulse.update(0.1);
assert.equal(pulse.cardiacState, 'systole');
pulse.update(0.25);
assert.equal(pulse.cardiacState, 'diastole');
pulse.update(0.5);
assert.deepEqual(events, ['systole', 'diastole', 'beat', 'systole']);
assert.ok(Math.abs(pulse.totalTime - 0.85) < 1e-9);
pulse.stop();
const stoppedAt = pulse.totalTime;
pulse.update(0.2);
assert.equal(pulse.totalTime, stoppedAt);
pulse.start();
pulse.update(90);
assert.ok(Math.abs(pulse.totalTime - stoppedAt - 1) < 1e-9);
pulse.dispose();

const muscle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.05), new THREE.MeshStandardMaterial());
muscle.userData = { name: 'Pectoralis Major', type: 'muscle', layer: 3 };
scene.add(muscle);
const scalpel = new SurgicalScalpelEngine({
  THREE, scene, allInteractiveMeshes: [muscle], camera: new THREE.PerspectiveCamera(),
  renderer: { domElement: { style: {}, addEventListener() {}, removeEventListener() {} } }
});
const pivot = scalpel.scalpelGroup.getObjectByName('ScalpelPivot');
for (const part of ['ScalpelBlade_No10', 'ScalpelHandle_No3']) {
  assert.ok(pivot.getObjectByName(part).children.some(child => child.isMesh));
}
scalpel.enable();
assert.equal(scalpel.scalpelGroup.visible, true);
scalpel.hasSurfaceContact = true;
scalpel.currentHoverMesh = muscle;
scalpel.targetSurfacePoint.set(0.05, 1.25, 0.1);
scalpel.targetSurfaceNormal.set(0, 0, 1);
scalpel.startIncision();
scalpel._recordIncisionPoint(new THREE.Vector3(0.06, 1.25, 0.1));
assert.ok(Math.abs(scalpel.getIncisionLength() - 0.01) < 1e-9);
assert.equal(muscle.visible, true);
// Crossing 20 mm excises one layer immediately and clears the stroke.
scalpel._recordIncisionPoint(new THREE.Vector3(0.071, 1.25, 0.1));
assert.equal(scalpel.isCutting, false);
assert.equal(scalpel.getIncisionLength(), 0);
assert.equal(scalpel.dissectionHistory.length, 1);
scalpel.endIncision();
assert.equal(muscle.visible, false);
assert.equal(scalpel.dissectionHistory[0].name, muscle.userData.name);
scalpel.undoIncision();
assert.equal(muscle.visible, true);
scalpel.currentHoverMesh = muscle;
scalpel.dissectCurrentStructure();
assert.equal(muscle.visible, false);
scalpel.restitchAll();
assert.equal(muscle.visible, true);
assert.equal(scalpel.dissectionHistory.length, 0);
scalpel.disable();
assert.equal(scalpel.scalpelGroup.visible, false);
scalpel.dispose();
console.log('Pulse timing, scalpel assembly, incisions, undo and restitch passed.');
