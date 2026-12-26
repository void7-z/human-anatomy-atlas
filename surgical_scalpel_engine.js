/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 🩺 INTERACTIVE SURGICAL SCALPEL & PRECISION DISSECTION ENGINE
 * ───────────────────────────────────────────────────────────────────────────────
 * - Procedural 3D No. 10 Surgical Scalpel Model (Bard-Parker Handle & Blade)
 * - Real-time 3D Pointer Tracking & 45° Anatomical Surface Alignment
 * - Click & Drag Surgical Incision with Dynamic 3D Incision Path Tracing
 * - Procedural Web Audio API Surgical Incision & Tissue Parting Synthesizer (0 assets)
 * - Layer Dissection / Excision revealing deep skeleton, arteries, nerves & organs
 * - Incision History Stack with Undo & Restitch All Capabilities
 * - Floating Medical Dissection HUD
 *
 * @author Human Anatomy 3D Atlas Suite
 * @version 1.0.0
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import * as THREE_MODULE from 'three';

const getThree = (injectedThree) => {
  if (injectedThree) return injectedThree;
  if (typeof THREE_MODULE !== 'undefined' && Object.keys(THREE_MODULE).length > 0) return THREE_MODULE;
  if (typeof window !== 'undefined' && window.THREE) return window.THREE;
  return THREE_MODULE;
};

export class SurgicalScalpelEngine {
  /**
   * Initializes the Interactive Surgical Scalpel Engine.
   * @param {Object} options
   * @param {THREE.Scene} options.scene - Active Three.js scene
   * @param {THREE.Camera} options.camera - Active Three.js perspective camera
   * @param {THREE.WebGLRenderer} options.renderer - Active Three.js WebGL renderer
   * @param {Object} [options.layers] - Anatomy layers collection
   * @param {Array<THREE.Mesh>} [options.allInteractiveMeshes] - Array of interactive anatomy meshes
   * @param {Object} [options.THREE] - Injected Three.js reference
   */
  constructor(options = {}) {
    this.THREE = getThree(options.THREE);
    this.scene = options.scene || null;
    this.camera = options.camera || null;
    this.renderer = options.renderer || null;
    this.controls = options.controls || null;
    this.layers = options.layers || null;
    this.allInteractiveMeshes = options.allInteractiveMeshes || options.interactiveMeshes || [];
    this.onIncisionMade = options.onIncisionMade || null;
    this.onLayerExcised = options.onLayerExcised || null;
    this.onLayerRestored = options.onLayerRestored || null;
    this.onRestitchAll = options.onRestitchAll || null;

    // Engine State
    this.active = false;
    this.isCutting = false;
    this.soundEnabled = true;
    this.currentDepthMm = 12; // Standard skin/muscle incision depth in mm

    // Raycasting & Tracking
    this.raycaster = new this.THREE.Raycaster();
    this.pointer = new this.THREE.Vector2(-999, -999);
    this.targetSurfacePoint = new this.THREE.Vector3();
    this.targetSurfaceNormal = new this.THREE.Vector3(0, 1, 0);
    this.hasSurfaceContact = false;
    this.currentHoverMesh = null;

    // Incision Tracking
    this.currentIncisionPoints = [];
    this.incisionThresholdDist = 0.020; // 20mm drag threshold to trigger dissection
    this.incisionLine = null;
    this.dissectionHistory = []; // Stack of excised structures
    this.totalCutsPerformed = 0;
    this._fadeTimer = null;
    this._activePointerId = null;

    // Web Audio API Synthesizer Context
    this.audioCtx = null;

    // Create 3D Scalpel Model
    this.scalpelGroup = new this.THREE.Group();
    this.scalpelGroup.name = 'ProceduralSurgicalScalpel_No10';
    this.scalpelGroup.visible = false;
    this._buildProceduralScalpel();

    if (this.scene) {
      this.scene.add(this.scalpelGroup);
    }

    // Incision Line Dynamic Object
    this._initIncisionLine();

    // DOM HUD elements
    this.uiContainer = null;
    this.uiElements = null;

    // Event listeners map
    this._listeners = new Map();
    this._boundHandlers = {};
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     1. PROCEDURAL 3D SURGICAL SCALPEL MODEL (BARD-PARKER No. 10)
     ───────────────────────────────────────────────────────────────────────────── */
  _buildProceduralScalpel() {
    // Medical Stainless Steel Materials
    const handleMat = new this.THREE.MeshStandardMaterial({
      color: 0xcfd4dc,
      roughness: 0.28,
      metalness: 0.90
    });

    const bladeMat = new this.THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.12,
      metalness: 0.96
    });

    const gripRibMat = new this.THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.45,
      metalness: 0.85
    });

    const cuttingEdgeMat = new this.THREE.LineBasicMaterial({
      color: 0xffffff,
      linewidth: 2,
      transparent: true,
      opacity: 0.95
    });

    // 1. Blade No. 10 Geometry
    // Scale: scaled appropriately for a human model (blade length ~3.5cm, handle ~10.5cm)
    const bladeGroup = new this.THREE.Group();
    bladeGroup.name = 'ScalpelBlade_No10';

    // Blade Body (curved belly shape)
    const bladeShape = new this.THREE.Shape();
    bladeShape.moveTo(0.000, 0.000); // Tip apex
    bladeShape.quadraticCurveTo(-0.012, -0.008, -0.028, -0.007); // Curved belly
    bladeShape.lineTo(-0.038, -0.004); // Heel
    bladeShape.lineTo(-0.038, 0.004);  // Base
    bladeShape.lineTo(-0.020, 0.004);  // Spine
    bladeShape.quadraticCurveTo(-0.008, 0.003, 0.000, 0.000); // Taper to tip

    let bladeGeo;
    if (typeof this.THREE.ExtrudeGeometry === 'function') {
      bladeGeo = new this.THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.0007,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.0003,
        bevelThickness: 0.0003
      });
    } else {
      bladeGeo = new this.THREE.BoxGeometry(0.038, 0.008, 0.001);
    }

    const bladeMesh = new this.THREE.Mesh(bladeGeo, bladeMat);
    bladeMesh.castShadow = true;
    bladeGroup.add(bladeMesh);

    // Razor-sharp beveled cutting edge highlight
    const edgePoints = [
      new this.THREE.Vector3(0.000, 0.000, 0.0004),
      new this.THREE.Vector3(-0.012, -0.008, 0.0004),
      new this.THREE.Vector3(-0.028, -0.007, 0.0004),
      new this.THREE.Vector3(-0.038, -0.004, 0.0004)
    ];
    const edgeGeo = new this.THREE.BufferGeometry().setFromPoints(edgePoints);
    const edgeLine = new this.THREE.Line(edgeGeo, cuttingEdgeMat);
    bladeGroup.add(edgeLine);

    // 2. Handle (No. 3 Surgical Handle)
    const handleGroup = new this.THREE.Group();
    handleGroup.name = 'ScalpelHandle_No3';

    // Handle Shaft
    const handleBodyGeo = new this.THREE.BoxGeometry(0.105, 0.009, 0.0028);
    const handleBodyMesh = new this.THREE.Mesh(handleBodyGeo, handleMat);
    handleBodyMesh.position.set(-0.090, 0.001, 0.0004);
    handleBodyMesh.castShadow = true;
    handleGroup.add(handleBodyMesh);

    // Ergonomic Finger Grip Ribs (Knurling)
    for (let i = 0; i < 7; i++) {
      const ribGeo = new this.THREE.BoxGeometry(0.002, 0.0094, 0.0032);
      const ribMesh = new this.THREE.Mesh(ribGeo, gripRibMat);
      ribMesh.position.set(-0.065 - (i * 0.0045), 0.001, 0.0004);
      handleGroup.add(ribMesh);
    }

    // Distal Bayonet Blade-Mount Neck
    const neckGeo = new this.THREE.BoxGeometry(0.015, 0.005, 0.0024);
    const neckMesh = new this.THREE.Mesh(neckGeo, handleMat);
    neckMesh.position.set(-0.038, 0.001, 0.0004);
    handleGroup.add(neckMesh);

    // Assembly with pivot rotation so +Z axis points along handle
    const scalpelPivot = new this.THREE.Group();
    scalpelPivot.name = 'ScalpelPivot';
    scalpelPivot.add(bladeGroup);
    scalpelPivot.add(handleGroup);
    // Rotate 90 deg around Y so -X becomes +Z: tip stays at (0, 0, 0), handle points along +Z
    scalpelPivot.rotation.y = Math.PI / 2;
    this.scalpelGroup.add(scalpelPivot);

    this.scalpelGroup.renderOrder = 999;
    this.scalpelGroup.scale.set(1.2, 1.2, 1.2);
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     2. DYNAMIC 3D INCISION PATH LINE
     ───────────────────────────────────────────────────────────────────────────── */
  _initIncisionLine() {
    const lineMat = new this.THREE.LineBasicMaterial({
      color: 0xef4444, // Glowing surgical crimson
      linewidth: 3,
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    });

    const lineGeo = new this.THREE.BufferGeometry();
    this.incisionLine = new this.THREE.Line(lineGeo, lineMat);
    this.incisionLine.renderOrder = 998;
    this.incisionLine.visible = false;

    if (this.scene) {
      this.scene.add(this.incisionLine);
    }
  }

  _updateIncisionLine() {
    if (!this.incisionLine || this.currentIncisionPoints.length < 2) {
      if (this.incisionLine) this.incisionLine.visible = false;
      return;
    }

    // Offset slightly along normal to prevent z-fighting with the tissue surface
    const offsetPoints = this.currentIncisionPoints.map(p => {
      return p.clone().add(this.targetSurfaceNormal.clone().multiplyScalar(0.002));
    });

    this.incisionLine.geometry.dispose();
    this.incisionLine.geometry = new this.THREE.BufferGeometry().setFromPoints(offsetPoints);
    this.incisionLine.visible = true;
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     3. PROCEDURAL WEB AUDIO API SURGICAL INCISION SYNTHESIZER
     ───────────────────────────────────────────────────────────────────────────── */
  _initAudio() {
    if (this.audioCtx) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    } catch (e) {
      // Audio not supported in headless test environment
    }
  }

  /**
   * Synthesizes an authentic surgical scalpel tissue parting / fascia snip sound.
   * Completely procedural, zero audio files loaded.
   */
  playIncisionSound() {
    if (!this.soundEnabled) return;
    this._initAudio();
    if (!this.audioCtx) return;

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const t = this.audioCtx.currentTime;

    // 1. White Noise Buffer (tissue shearing friction)
    const bufferSize = Math.floor(this.audioCtx.sampleRate * 0.11);
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const noiseSource = this.audioCtx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    // Bandpass filter shaping (tissue resistance frequencies)
    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, t);
    filter.frequency.exponentialRampToValueAtTime(800, t + 0.10);
    filter.Q.setValueAtTime(3.5, t);

    // Noise Gain Envelope
    const noiseGain = this.audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.001, t);
    noiseGain.gain.linearRampToValueAtTime(0.35, t + 0.012);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.10);

    // 2. High-Frequency Harmonic Blade Slice Resonance
    const osc = this.audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(2800, t);
    osc.frequency.exponentialRampToValueAtTime(1400, t + 0.08);

    const oscGain = this.audioCtx.createGain();
    oscGain.gain.setValueAtTime(0.001, t);
    oscGain.gain.linearRampToValueAtTime(0.18, t + 0.008);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

    // Connect audio graph
    noiseSource.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.audioCtx.destination);

    osc.connect(oscGain);
    oscGain.connect(this.audioCtx.destination);

    noiseSource.start(t);
    noiseSource.stop(t + 0.11);
    osc.start(t);
    osc.stop(t + 0.09);
  }

  /**
   * Synthesizes a surgical restitch / healing chord.
   */
  playRestitchSound() {
    if (!this.soundEnabled) return;
    this._initAudio();
    if (!this.audioCtx) return;

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const t = this.audioCtx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12 / (idx + 1), t + 0.03 + (idx * 0.02));
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(t + (idx * 0.02));
      osc.stop(t + 0.48);
    });
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     4. POINTER FOLLOWING & 45° SURFACE ALIGNMENT
     ───────────────────────────────────────────────────────────────────────────── */
  /**
   * Updates pointer 3D raycasting and aligns scalpel along surface normal.
   * @param {number} clientX
   * @param {number} clientY
   */
  updatePointer(clientX, clientY) {
    if (!this.active || !this.camera || !this.renderer) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);

    // Filter interactive meshes for valid anatomical targets
    const targetPool = this.allInteractiveMeshes.filter(m => m.visible && m.parent);
    const intersects = this.raycaster.intersectObjects(targetPool, true);

    if (intersects.length > 0) {
      const hit = intersects[0];
      this.hasSurfaceContact = true;
      this.targetSurfacePoint.copy(hit.point);
      this.currentHoverMesh = hit.object;

      // Extract world surface normal
      if (hit.face) {
        this.targetSurfaceNormal.copy(hit.face.normal);
        if (hit.object.matrixWorld) {
          this.targetSurfaceNormal.transformDirection(hit.object.matrixWorld);
        }
      }

      // Position scalpel tip right at contact point
      this.scalpelGroup.position.copy(this.targetSurfacePoint);

      // Authentic 45° surgical cutting posture:
      // Orient scalpel along surface tangent, angled 45° to surface normal
      this._alignScalpelToSurface();

      // If dragging/cutting, record incision path
      if (this.isCutting) {
        this._recordIncisionPoint(hit.point.clone());
      }
    } else {
      this.hasSurfaceContact = false;
      this.currentHoverMesh = null;

      // Float near pointer plane
      const planeZ = new this.THREE.Vector3(this.pointer.x, this.pointer.y, 0.5);
      planeZ.unproject(this.camera);
      const dir = planeZ.sub(this.camera.position).normalize();
      this.scalpelGroup.position.copy(this.camera.position).add(dir.multiplyScalar(1.2));
      this.scalpelGroup.lookAt(this.camera.position);
    }

    this._updateHUD();
  }

  _alignScalpelToSurface() {
    if (!this.hasSurfaceContact) return;
    const normal = this.targetSurfaceNormal.clone().normalize();
    const viewDir = this.camera.position.clone().sub(this.targetSurfacePoint).normalize();

    // The handle (+Z) extends outward from the tissue surface and up towards the camera at a natural 45° angle
    const handleDir = normal.clone().multiplyScalar(0.70).add(viewDir.clone().multiplyScalar(0.55)).normalize();
    const target = this.targetSurfacePoint.clone().add(handleDir);
    this.scalpelGroup.lookAt(target);
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     5. PRECISION INCISION & DISSECTION MECHANICS
     ───────────────────────────────────────────────────────────────────────────── */
  startIncision() {
    if (!this.active || !this.hasSurfaceContact || !this.currentHoverMesh) return;
    if (this.currentHoverMesh.userData?.type === 'bone') return;

    if (this._fadeTimer) {
      clearTimeout(this._fadeTimer);
      this._fadeTimer = null;
    }

    this.isCutting = true;
    this.currentIncisionPoints = [this.targetSurfacePoint.clone()];
    this.playIncisionSound();

    // Pause OrbitControls so dragging slices the muscle rather than tumbling the camera
    if (this.controls) this.controls.enabled = false;

    if (typeof this.onIncisionMade === 'function') {
      this.onIncisionMade({ point: this.targetSurfacePoint.clone(), target: this.currentHoverMesh });
    }
    this._dispatch('incisionStart', { point: this.targetSurfacePoint.clone(), target: this.currentHoverMesh });
  }

  _recordIncisionPoint(point) {
    if (!this.isCutting) return;
    if (this.currentIncisionPoints.length === 0) {
      this.currentIncisionPoints.push(point);
      return;
    }

    const lastPoint = this.currentIncisionPoints[this.currentIncisionPoints.length - 1];
    const dist = lastPoint.distanceTo(point);

    // Sample points every 3mm
    if (dist >= 0.003) {
      this.currentIncisionPoints.push(point);
      this._updateIncisionLine();

      // Check total incision stroke length (20mm threshold)
      const totalStroke = this.getIncisionLength();
      if (totalStroke >= this.incisionThresholdDist && this.currentHoverMesh) {
        this.dissectCurrentStructure();
      }
    }
  }

  endIncision() {
    // Re-enable OrbitControls on pointer release
    if (this.controls) this.controls.enabled = true;
    if (!this.isCutting) return;
    this.isCutting = false;

    // Dissect structure if stroke was completed (>15mm)
    if (this.currentIncisionPoints.length >= 3 && this.getIncisionLength() >= 0.015 && this.currentHoverMesh) {
      this.dissectCurrentStructure();
    }

    // Fade temporary cut line after short delay
    if (this._fadeTimer) clearTimeout(this._fadeTimer);
    this._fadeTimer = setTimeout(() => {
      this._fadeTimer = null;
      if (!this.isCutting && this.incisionLine) {
        this.incisionLine.visible = false;
        this.currentIncisionPoints = [];
      }
    }, 450);

    this._dispatch('incisionEnd', { cutsTotal: this.totalCutsPerformed });
    this._updateHUD();
  }

  /**
   * Calculates the cumulative length of the current incision stroke in meters.
   * @returns {number}
   */
  getIncisionLength() {
    let len = 0;
    for (let i = 1; i < this.currentIncisionPoints.length; i++) {
      len += this.currentIncisionPoints[i - 1].distanceTo(this.currentIncisionPoints[i]);
    }
    return len;
  }

  /**
   * Dissects / excises the currently incised anatomical structure, revealing
   * deep musculoskeletal, vascular, nervous, and visceral layers beneath.
   */
  dissectCurrentStructure() {
    const mesh = this.currentHoverMesh;
    if (!mesh || !mesh.visible) return;

    const extras = mesh.userData || {};
    // Do not excise rigid cortical bones with a scalpel
    if (extras.type === 'bone') return;

    const name = (extras.name || mesh.name || 'Incised Muscle Layer').trim();
    const layer = extras.layer || (extras.isSuperficialSheet ? 3 : 2);

    // Record in dissection history stack
    this.dissectionHistory.push({
      mesh: mesh,
      name: name,
      layer: layer,
      originalVisible: true,
      originalScale: mesh.scale.clone(),
      timestamp: Date.now()
    });

    this.totalCutsPerformed++;

    // Hide excised muscle mesh
    mesh.visible = false;
    this.playIncisionSound();

    // Reset cutting state so one stroke excises one layer cleanly
    this.isCutting = false;
    this.currentIncisionPoints = [];
    if (this.incisionLine) this.incisionLine.visible = false;

    // Trigger external callback to add to application's hiddenMeshes
    if (typeof this.onLayerExcised === 'function') {
      this.onLayerExcised(mesh);
    }

    this._dispatch('dissect', {
      mesh,
      name,
      layer,
      historyCount: this.dissectionHistory.length
    });

    this._updateHUD();
  }

  /**
   * Undoes the most recent surgical incision, restitching the excised muscle.
   */
  undoIncision() {
    if (this.dissectionHistory.length === 0) return null;

    const record = this.dissectionHistory.pop();
    if (record && record.mesh) {
      record.mesh.visible = record.originalVisible;
      if (record.originalScale) {
        record.mesh.scale.copy(record.originalScale);
      }
      this.playRestitchSound();

      if (typeof this.onLayerRestored === 'function') {
        this.onLayerRestored(record.mesh);
      }

      this._dispatch('undo', { restored: record.name, mesh: record.mesh });
      this._updateHUD();
      return record;
    }
    return null;
  }

  /**
   * Restitches all incised anatomical structures back to pristine condition.
   */
  restitchAll() {
    if (this.dissectionHistory.length === 0) return;

    const restoredMeshes = [];
    while (this.dissectionHistory.length > 0) {
      const record = this.dissectionHistory.pop();
      if (record?.mesh) {
        record.mesh.visible = true;
        if (record.originalScale) {
          record.mesh.scale.copy(record.originalScale);
        }
        restoredMeshes.push(record.mesh);
      }
    }

    if (this.incisionLine) {
      this.incisionLine.visible = false;
      this.currentIncisionPoints = [];
    }

    this.playRestitchSound();

    if (typeof this.onRestitchAll === 'function') {
      this.onRestitchAll(restoredMeshes);
    }

    this._dispatch('restitchAll', { status: 'restored', count: restoredMeshes.length });
    this._updateHUD();
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     6. ACTIVATION & LIFECYCLE
     ───────────────────────────────────────────────────────────────────────────── */
  /**
   * Activates surgical scalpel mode.
   */
  enable() {
    this.active = true;
    this.scalpelGroup.visible = true;
    if (this.uiContainer) this.uiContainer.style.display = 'block';
    if (this.renderer?.domElement) {
      this.renderer.domElement.style.cursor = 'crosshair';
    }
    this._attachDOMListeners();
    this._dispatch('enable', { active: true });
    this._updateHUD();
    return this;
  }

  /**
   * Deactivates scalpel mode.
   */
  disable() {
    this.active = false;
    this.isCutting = false;
    if (this.controls) this.controls.enabled = true;
    this.scalpelGroup.visible = false;
    if (this.uiContainer) this.uiContainer.style.display = 'none';
    if (this.incisionLine) this.incisionLine.visible = false;
    if (this.renderer?.domElement) {
      this.renderer.domElement.style.cursor = 'default';
    }
    this._detachDOMListeners();
    this._dispatch('disable', { active: false });
    this._updateHUD();
    return this;
  }

  toggle() {
    return this.active ? this.disable() : this.enable();
  }

  /**
   * Frame update for surgical scalpel tracking (safe for animate loop).
   * @param {number} [deltaTime=0.016]
   */
  update(deltaTime = 0.016) {
    if (!this.active) return;
    if (this.hasSurfaceContact) {
      this._alignScalpelToSurface();
    }
  }

  /**
   * Alias for createUIElements for mounting the dissection HUD.
   * @param {HTMLElement} [parentContainer]
   * @returns {HTMLElement}
   */
  mountHUD(parentContainer) {
    return this.createUIElements(parentContainer);
  }

  _attachDOMListeners() {
    if (!this.renderer?.domElement) return;
    const dom = this.renderer.domElement;

    this._boundHandlers.move = (e) => {
      if (this._activePointerId !== null && e.pointerId !== this._activePointerId) return;
      this.updatePointer(e.clientX, e.clientY);
    };
    this._boundHandlers.down = (e) => {
      if (e.button === 0 && e.isPrimary !== false) {
        this._activePointerId = e.pointerId;
        this.updatePointer(e.clientX, e.clientY);
        if (this.hasSurfaceContact && this.currentHoverMesh && this.currentHoverMesh.userData?.type !== 'bone') {
          e.stopPropagation();
          if (typeof e.stopImmediatePropagation === 'function') {
            e.stopImmediatePropagation();
          }
          if (e.pointerType === 'touch') e.preventDefault();
          this.startIncision();
        }
      }
    };
    this._boundHandlers.up = (e) => {
      if (this._activePointerId !== null && e?.pointerId !== undefined && e.pointerId !== this._activePointerId) return;
      this._activePointerId = null;
      this.endIncision();
    };
    this._boundHandlers.cancel = () => {
      this._activePointerId = null;
      this.endIncision();
    };
    this._boundHandlers.leave = () => {
      if (this._activePointerId === null) this.endIncision();
    };

    dom.addEventListener('pointermove', this._boundHandlers.move, { passive: true });
    dom.addEventListener('pointerdown', this._boundHandlers.down, { capture: true, passive: false });
    if (typeof window !== 'undefined') {
      window.addEventListener('pointerup', this._boundHandlers.up, { capture: true });
      window.addEventListener('pointercancel', this._boundHandlers.cancel, { capture: true });
    }
    dom.addEventListener('pointerleave', this._boundHandlers.leave);
  }

  _detachDOMListeners() {
    if (!this.renderer?.domElement) return;
    const dom = this.renderer.domElement;
    this._activePointerId = null;

    if (this._boundHandlers.move) dom.removeEventListener('pointermove', this._boundHandlers.move);
    if (this._boundHandlers.down) dom.removeEventListener('pointerdown', this._boundHandlers.down, { capture: true });
    if (this._boundHandlers.up && typeof window !== 'undefined') {
      window.removeEventListener('pointerup', this._boundHandlers.up, { capture: true });
    }
    if (this._boundHandlers.cancel && typeof window !== 'undefined') {
      window.removeEventListener('pointercancel', this._boundHandlers.cancel, { capture: true });
    }
    if (this._boundHandlers.leave) dom.removeEventListener('pointerleave', this._boundHandlers.leave);
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     7. FLOATING SURGICAL DISSECTION HUD
     ───────────────────────────────────────────────────────────────────────────── */
  /**
   * Generates and mounts an interactive surgical incision HUD.
   * @param {HTMLElement} [parentContainer]
   * @returns {HTMLElement}
   */
  createUIElements(parentContainer) {
    if (typeof document === 'undefined') return null;
    const container = parentContainer || document.body;

    const existing = document.getElementById('scalpel-hud-panel');
    if (existing) existing.remove();

    this._injectStyles();

    const hud = document.createElement('div');
    hud.id = 'scalpel-hud-panel';
    hud.className = 'scalpel-hud';
    hud.style.display = this.active ? 'block' : 'none';
    hud.innerHTML = `
      <div class="scalpel-header">
        <div class="scalpel-title-box">
          <span class="scalpel-icon">🩺</span>
          <div>
            <div class="scalpel-title">SURGICAL SCALPEL & DISSECTION</div>
            <div class="scalpel-sub">No. 10 Blade • 45° Tissue Parting</div>
          </div>
        </div>
        <button class="scalpel-close-btn" id="scalpel-btn-close" title="Exit Scalpel Mode">✕</button>
      </div>

      <div class="scalpel-body">
        <!-- Target Tissue Inspector -->
        <div class="scalpel-target-box">
          <div class="scalpel-target-label">TARGET ANATOMY:</div>
          <div class="scalpel-target-name" id="scalpel-target-name">Hovering Over Tissue...</div>
          <div class="scalpel-badge-row">
            <span class="scalpel-badge" id="scalpel-layer-badge">Layer 3: Superficial</span>
            <span class="scalpel-badge depth" id="scalpel-depth-badge">12 mm Incision</span>
          </div>
        </div>

        <!-- Incision Stats -->
        <div class="scalpel-stats-grid">
          <div class="scalpel-stat">
            <div class="scalpel-stat-val" id="scalpel-stat-cuts">0</div>
            <div class="scalpel-stat-lbl">TISSUES EXCISED</div>
          </div>
          <div class="scalpel-stat">
            <div class="scalpel-stat-val" id="scalpel-stat-length">0.0 cm</div>
            <div class="scalpel-stat-lbl">CURRENT CUT</div>
          </div>
        </div>

        <!-- Surgical Action Buttons -->
        <div class="scalpel-btn-row">
          <button class="scalpel-action-btn undo" id="scalpel-btn-undo" title="Undo Last Incision (Restitch Tissue)">
            ↶ Undo Cut
          </button>
          <button class="scalpel-action-btn restitch" id="scalpel-btn-restitch" title="Restitch All Incised Layers">
            🩹 Restitch All
          </button>
        </div>

        <!-- Toggles -->
        <div class="scalpel-toggle-row">
          <button class="scalpel-tog-btn active" id="scalpel-tog-sound">
            🔊 Sound: ON
          </button>
          <span class="scalpel-hint">Drag scalpel across muscle to excise layer</span>
        </div>
      </div>
    `;

    container.appendChild(hud);
    this.uiContainer = hud;

    // Cache elements
    this.uiElements = {
      hud,
      targetName: hud.querySelector('#scalpel-target-name'),
      layerBadge: hud.querySelector('#scalpel-layer-badge'),
      depthBadge: hud.querySelector('#scalpel-depth-badge'),
      statCuts: hud.querySelector('#scalpel-stat-cuts'),
      statLength: hud.querySelector('#scalpel-stat-length'),
      btnUndo: hud.querySelector('#scalpel-btn-undo'),
      btnRestitch: hud.querySelector('#scalpel-btn-restitch'),
      togSound: hud.querySelector('#scalpel-tog-sound'),
      btnClose: hud.querySelector('#scalpel-btn-close')
    };

    this._attachUIEvents();
    this._updateHUD();
    return hud;
  }

  _attachUIEvents() {
    const el = this.uiElements;
    if (!el) return;

    el.btnUndo?.addEventListener('click', () => this.undoIncision());
    el.btnRestitch?.addEventListener('click', () => this.restitchAll());
    el.btnClose?.addEventListener('click', () => this.disable());

    el.togSound?.addEventListener('click', () => {
      this.soundEnabled = !this.soundEnabled;
      if (el.togSound) {
        el.togSound.classList.toggle('active', this.soundEnabled);
        el.togSound.textContent = this.soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
      }
    });
  }

  _updateHUD() {
    const el = this.uiElements;
    if (!el) return;

    if (this.currentHoverMesh) {
      const name = (this.currentHoverMesh.userData?.name || this.currentHoverMesh.name || 'Superficial Muscle').trim();
      const layer = this.currentHoverMesh.userData?.layer || 3;
      if (el.targetName) el.targetName.textContent = name;
      if (el.layerBadge) el.layerBadge.textContent = `Layer ${layer}: ${layer === 3 ? 'Superficial' : 'Intermediate'}`;
    } else {
      if (el.targetName) el.targetName.textContent = this.hasSurfaceContact ? 'Anatomical Tissue' : 'Pointer in Free Space';
      if (el.layerBadge) el.layerBadge.textContent = 'Ready to Incise';
    }

    if (el.statCuts) el.statCuts.textContent = `${this.dissectionHistory.length}`;
    if (el.statLength) {
      const cm = (this.getIncisionLength() * 100).toFixed(1);
      el.statLength.textContent = `${cm} cm`;
    }

    if (el.btnUndo) {
      el.btnUndo.disabled = this.dissectionHistory.length === 0;
      el.btnUndo.style.opacity = this.dissectionHistory.length === 0 ? '0.45' : '1.0';
    }
  }

  _injectStyles() {
    if (document.getElementById('scalpel-engine-styles')) return;

    const style = document.createElement('style');
    style.id = 'scalpel-engine-styles';
    style.textContent = `
      .scalpel-hud {
        position: absolute;
        bottom: 110px;
        left: 20px;
        width: 320px;
        background: rgba(15, 23, 42, 0.90);
        backdrop-filter: blur(24px) saturate(190%);
        -webkit-backdrop-filter: blur(24px) saturate(190%);
        border: 1px solid rgba(239, 68, 68, 0.35);
        border-radius: 14px;
        box-shadow: 0 16px 45px rgba(0, 0, 0, 0.75), 0 0 20px rgba(239, 68, 68, 0.15);
        color: #f8fafc;
        font-family: 'Inter', -apple-system, sans-serif;
        z-index: 99;
        overflow: hidden;
        user-select: none;
      }
      .scalpel-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px;
        background: rgba(239, 68, 68, 0.08);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .scalpel-title-box {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .scalpel-icon {
        font-size: 1.15rem;
      }
      .scalpel-title {
        font-size: 0.74rem;
        font-weight: 700;
        color: #fca5a5;
        letter-spacing: 0.04em;
      }
      .scalpel-sub {
        font-size: 0.64rem;
        color: #94a3b8;
      }
      .scalpel-close-btn {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 6px;
        color: #cbd5e1;
        width: 24px;
        height: 24px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.72rem;
      }
      .scalpel-close-btn:hover {
        background: rgba(239, 68, 68, 0.35);
        color: #fff;
      }
      .scalpel-body {
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .scalpel-target-box {
        background: rgba(0, 0, 0, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 8px;
        padding: 8px 10px;
      }
      .scalpel-target-label {
        font-size: 0.60rem;
        font-weight: 700;
        color: #64748b;
        letter-spacing: 0.05em;
      }
      .scalpel-target-name {
        font-size: 0.78rem;
        font-weight: 700;
        color: #f8fafc;
        margin: 2px 0 6px 0;
      }
      .scalpel-badge-row {
        display: flex;
        gap: 6px;
      }
      .scalpel-badge {
        background: rgba(56, 189, 248, 0.15);
        border: 1px solid rgba(56, 189, 248, 0.3);
        border-radius: 4px;
        padding: 2px 6px;
        font-size: 0.62rem;
        color: #38bdf8;
        font-weight: 600;
      }
      .scalpel-badge.depth {
        background: rgba(239, 68, 68, 0.15);
        border-color: rgba(239, 68, 68, 0.3);
        color: #fca5a5;
      }
      .scalpel-stats-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .scalpel-stat {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 6px;
        padding: 6px 8px;
        text-align: center;
      }
      .scalpel-stat-val {
        font-size: 0.85rem;
        font-weight: 700;
        font-family: 'JetBrains Mono', monospace;
        color: #f8fafc;
      }
      .scalpel-stat-lbl {
        font-size: 0.58rem;
        font-weight: 700;
        color: #64748b;
      }
      .scalpel-btn-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .scalpel-action-btn {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 6px;
        padding: 7px 8px;
        font-size: 0.70rem;
        font-weight: 600;
        color: #f8fafc;
        cursor: pointer;
        transition: all 0.15s;
      }
      .scalpel-action-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        border-color: #38bdf8;
      }
      .scalpel-action-btn.undo:hover {
        border-color: #f59e0b;
        color: #fcd34d;
      }
      .scalpel-action-btn.restitch:hover {
        border-color: #10b981;
        color: #6ee7b7;
      }
      .scalpel-toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .scalpel-tog-btn {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 4px;
        padding: 4px 8px;
        font-size: 0.62rem;
        color: #94a3b8;
        cursor: pointer;
      }
      .scalpel-tog-btn.active {
        color: #38bdf8;
        border-color: rgba(56, 189, 248, 0.4);
      }
      .scalpel-hint {
        font-size: 0.60rem;
        color: #64748b;
        font-style: italic;
      }
      @media (max-width: 768px) {
        .scalpel-hud {
          position: fixed;
          left: max(8px, env(safe-area-inset-left));
          right: max(8px, env(safe-area-inset-right));
          bottom: calc(max(10px, env(safe-area-inset-bottom)) + 58px);
          width: auto;
          border-radius: 16px;
          z-index: 65;
        }
        .scalpel-header {
          padding: 9px 12px;
        }
        .scalpel-body {
          padding: 10px 12px;
          gap: 8px;
        }
        .scalpel-action-btn {
          min-height: 40px;
          font-size: 0.76rem;
        }
        .scalpel-close-btn {
          width: 34px;
          height: 34px;
          font-size: 0.85rem;
        }
        .scalpel-tog-btn {
          min-height: 34px;
          padding: 6px 10px;
          font-size: 0.68rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     8. EVENT SYSTEM & CLEANUP
     ───────────────────────────────────────────────────────────────────────────── */
  on(event, callback) {
    if (!this._listeners.has(event)) {
      this._listeners.set(event, []);
    }
    this._listeners.get(event).push(callback);
    return () => this.off(event, callback);
  }

  off(event, callback) {
    if (!this._listeners.has(event)) return;
    const arr = this._listeners.get(event);
    const idx = arr.indexOf(callback);
    if (idx !== -1) arr.splice(idx, 1);
  }

  _dispatch(event, data) {
    if (!this._listeners.has(event)) return;
    const arr = this._listeners.get(event);
    for (let i = 0; i < arr.length; i++) {
      try {
        arr[i](data);
      } catch (err) {
        console.error(`[SurgicalScalpelEngine] Error in '${event}' event listener:`, err);
      }
    }
  }

  dispose() {
    this.disable();
    this.restitchAll();

    if (this.scalpelGroup && this.scene) {
      this.scene.remove(this.scalpelGroup);
    }
    if (this.incisionLine && this.scene) {
      this.scene.remove(this.incisionLine);
    }
    if (this.uiContainer) {
      this.uiContainer.remove();
      this.uiContainer = null;
    }

    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      try { this.audioCtx.close(); } catch (e) {}
    }

    this._listeners.clear();
  }
}
