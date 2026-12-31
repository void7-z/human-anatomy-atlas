/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 🩸 ANIMATED ARTERIAL BLOOD FLOW PULSE & HEMODYNAMICS ENGINE
 * ───────────────────────────────────────────────────────────────────────────────
 * Simulates physiological pulsatile hemodynamics across the systemic arterial tree:
 * - Systolic ejection rush (fast pressure wavefront, arterial flash)
 * - Diastolic runoff & Windkessel elastic arterial compliance expansion
 * - Downstream propagation along TubeGeometry longitudinal coordinates (uv.x)
 * - Real-time synchronization with cardiac cycle (BPM, Wiggers diagram)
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

export class ArterialPulseEngine {
  /**
   * Initializes the Arterial Pulse & Hemodynamics Engine.
   * @param {Object} options
   * @param {THREE.Scene} [options.scene] - Active Three.js scene
   * @param {Object} [options.layers] - Layer collection { vessels, skeleton, muscles, ... }
   * @param {THREE.MeshPhysicalMaterial} [options.arteryMaterial] - Base arterial material (mats.artery)
   * @param {number} [options.bpm=75] - Initial heart rate in beats per minute
   * @param {number} [options.pulseIntensity=1.0] - Intensity multiplier (0.0 to 2.0)
   * @param {number} [options.windkesselCompliance=0.08] - Radial arterial dilation factor
   * @param {Object} [options.THREE] - Injected Three.js reference
   */
  constructor(options = {}) {
    this.THREE = getThree(options.THREE);
    this.scene = options.scene || null;
    this.layers = options.layers || null;
    this.arteryMaterial = options.arteryMaterial || null;

    // Physiological Parameters
    this.bpm = options.bpm || 75;
    this.pulseIntensity = options.pulseIntensity ?? 1.0;
    this.windkesselCompliance = options.windkesselCompliance ?? 0.0006;
    this.pulseWaveVelocity = 5.2; // m/s (physiological PWV in young healthy aorta)

    // Internal Timing & State
    this.running = true;
    this.cycleTime = 0.0;
    this.totalTime = 0.0;
    this.cyclePhase = 0.0; // 0.0 to 1.0 in cardiac cycle
    this.cardiacState = 'diastole'; // 'systole' | 'diastole'
    this.lastBeatTime = 0.0;

    // Pulse Waveform Constants (Wiggers Profile)
    // At 75 BPM, period = 0.8s. Systole = ~0.25s (31.25%), Diastole = ~0.55s (68.75%)
    this.systoleRatio = 0.3125;

    // Color definitions
    this.baseColorHex = 0xb91c1c;      // Deep oxygenated red baseline
    this.systoleFlashHex = 0xff3333;   // Intense radiant arterial scarlet during ejection peak
    this.baseEmissiveHex = 0x220202;   // Baseline faint perfusion glow
    this.peakEmissiveHex = 0xff1e1e;   // Peak systolic radiant luminescence

    // Shader Uniforms Collection
    this.uniforms = {
      uPulseTime: { value: 0.0 },
      uPulseWaveSpeed: { value: 1.25 },
      uPulseIntensity: { value: this.pulseIntensity },
      uWindkesselExpansion: { value: this.windkesselCompliance },
      uColorBase: { value: new this.THREE.Color(this.baseColorHex) },
      uColorSystole: { value: new this.THREE.Color(this.systoleFlashHex) },
      uEmissiveBase: { value: new this.THREE.Color(this.baseEmissiveHex) },
      uEmissivePeak: { value: new this.THREE.Color(this.peakEmissiveHex) }
    };

    // Meshes registered for pulse animation
    this.arteryMeshes = new Set();

    // Event listeners
    this._listeners = new Map();

    // Inject Shader into Artery Material
    if (this.arteryMaterial) {
      this.injectArteryShader(this.arteryMaterial);
    }

    // Auto-discover artery meshes in layers or scene
    if (this.layers?.vessels || this.scene) {
      this.discoverArteryMeshes();
    }
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     1. SHADER INJECTION & GPU HEMODYNAMICS PIPELINE
     ───────────────────────────────────────────────────────────────────────────── */
  /**
   * Injects the dynamic systolic pulse wave and Windkessel radial compliance
   * directly into the Three.js arterial material via onBeforeCompile.
   * @param {THREE.Material} material
   */
  injectArteryShader(material) {
    if (!material) return;

    // Cache original hook
    const prevCompile = material.onBeforeCompile;

    // Ensure unique shader program cache key so injected shaders never collide
    material.customProgramCacheKey = () => 'arterial-pulse-v2';

    material.onBeforeCompile = (shader, renderer) => {
      if (typeof prevCompile === 'function') {
        prevCompile(shader, renderer);
      }

      // 1. Share uniforms
      Object.assign(shader.uniforms, this.uniforms);

      // 2. Vertex Shader Injection: Longitudinal Pulse Wave & Windkessel Expansion
      shader.vertexShader = shader.vertexShader.replace(
        '#include <uv_pars_vertex>',
        `
        #include <uv_pars_vertex>
        uniform float uPulseTime;
        uniform float uPulseIntensity;
        uniform float uWindkesselExpansion;
        varying float vPulseWave;
        `
      );

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        // In Three.js TubeGeometry, uv.x runs longitudinally (0 -> 1 from heart to periphery)
        // while uv.y wraps around the circumference.
        float longitudinalDist = uv.x;
        float wavePhase = fract(uPulseTime - longitudinalDist * 1.15);

        // Asymmetric pulse wave: sharp systolic rise (0.0 -> 0.15), gradual diastolic runoff (0.15 -> 0.70)
        float systolicRise = smoothstep(0.0, 0.15, wavePhase);
        float diastolicRunoff = 1.0 - smoothstep(0.15, 0.70, wavePhase);
        float pulseFactor = systolicRise * diastolicRunoff;

        // Realistic Windkessel elastic arterial dilation along vertex normals (~12-15% of arterial caliber)
        transformed += normal * (pulseFactor * uWindkesselExpansion * uPulseIntensity);

        vPulseWave = pulseFactor;
        `
      );

      // 3. Fragment Shader Injection: Radiant Arterial Flash & Emissive Luminescence
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <uv_pars_fragment>',
        `
        #include <uv_pars_fragment>
        uniform float uPulseIntensity;
        uniform vec3 uColorBase;
        uniform vec3 uColorSystole;
        uniform vec3 uEmissiveBase;
        uniform vec3 uEmissivePeak;
        varying float vPulseWave;
        `
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        // Dynamic emissive flash surge during systolic wavefront
        vec3 pulseEmissive = mix(uEmissiveBase, uEmissivePeak * 0.75, vPulseWave * uPulseIntensity);
        totalEmissiveRadiance += pulseEmissive;

        // Dynamic base color arterial oxygenation flash (crimson -> radiant scarlet)
        diffuseColor.rgb = mix(uColorBase, uColorSystole, vPulseWave * 0.50 * uPulseIntensity);
        `
      );
    };

    material.needsUpdate = true;
  }

  /**
   * Scans the vessel layer and registers all arterial meshes.
   */
  discoverArteryMeshes() {
    const root = this.layers?.vessels || this.scene;
    if (!root) return;

    root.traverse(child => {
      if (child.isMesh) {
        const name = (child.name || child.userData?.name || '').toLowerCase();
        const subLayer = (child.userData?.subLayer || '').toLowerCase();
        const isNonSystemic = subLayer === 'pulmonary' || subLayer === 'portal' || subLayer === 'veins' || name.includes('pulmonary');
        const isArtery = child.material === this.arteryMaterial || (!isNonSystemic && (name.includes('artery') || name.includes('aorta')));
        const isVein = name.includes('vein') || name.includes('cava') || name.includes('sinus');

        if (isArtery && !isVein && !isNonSystemic) {
          this.registerArteryMesh(child);
        }
      }
    });
  }

  /**
   * Registers an individual arterial tube mesh for hemodynamics tracking.
   * @param {THREE.Mesh} mesh
   */
  registerArteryMesh(mesh) {
    if (!mesh || this.arteryMeshes.has(mesh)) return;
    this.arteryMeshes.add(mesh);

    // If mesh has custom material not yet injected, inject shader
    if (mesh.material && mesh.material !== this.arteryMaterial) {
      this.injectArteryShader(mesh.material);
    }
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     2. REAL-TIME HEMODYNAMICS LOOP & PHYSIOLOGY SYNCHRONIZATION
     ───────────────────────────────────────────────────────────────────────────── */
  /**
   * Updates arterial hemodynamics for the current frame.
   * Call this inside the main application render loop (e.g. animate()).
   * @param {number} [deltaTime=0.016] - Time delta in seconds
   */
  update(deltaTime = 0.016) {
    if (!this.running) return;

    // Preserve elapsed time on slow frames while bounding catch-up after a
    // suspended tab. Small steps keep heartbeat and phase events in order.
    const elapsed = Math.min(Math.max(Number(deltaTime) || 0, 0), 1);
    const steps = Math.ceil(elapsed / 0.05);
    for (let i = 0; i < steps && this.running; i++) {
      this._advanceCycle(elapsed / steps);
    }
  }

  _advanceCycle(dt) {
    // Cardiac period in seconds (e.g. 60 / 75 = 0.8s)
    const period = 60.0 / Math.max(20.0, this.bpm);

    this.totalTime += dt;
    this.cycleTime += dt;

    // Detect cardiac cycle reset (Heartbeat start)
    if (this.cycleTime >= period) {
      this.cycleTime = this.cycleTime % period;
      this.lastBeatTime = this.totalTime;
      this._dispatch('beat', { bpm: this.bpm, timestamp: this.totalTime });
    }

    // Normalized phase [0.0, 1.0]
    this.cyclePhase = this.cycleTime / period;

    // Systole vs Diastole state transition
    const isSystole = this.cyclePhase < this.systoleRatio;
    const previousState = this.cardiacState;
    this.cardiacState = isSystole ? 'systole' : 'diastole';

    if (previousState !== this.cardiacState) {
      this._dispatch(this.cardiacState, {
        phase: this.cyclePhase,
        cycleTime: this.cycleTime,
        period: period
      });
    }

    // Update Shader Uniforms
    // uPulseTime advances by one full wave cycle per heartbeat period
    this.uniforms.uPulseTime.value = (this.totalTime / period) * 1.0;
    this.uniforms.uPulseIntensity.value = this.pulseIntensity;
    this.uniforms.uWindkesselExpansion.value = this.windkesselCompliance;

    // CPU Fallback / Dynamic Emissive Modulation for standard materials without onBeforeCompile
    if (this.arteryMaterial && !this.arteryMaterial.onBeforeCompile) {
      this._updateCpuHemodynamics(this.cyclePhase);
    }
  }

  /**
   * CPU-level fallback updates for standard materials or headless environments.
   * @private
   */
  _updateCpuHemodynamics(phase) {
    const isSystole = phase < this.systoleRatio;
    let wave = 0.0;

    if (isSystole) {
      // Fast systolic ejection surge
      const t = phase / this.systoleRatio;
      wave = Math.sin(t * Math.PI);
    } else {
      // Exponential diastolic runoff
      const t = (phase - this.systoleRatio) / (1.0 - this.systoleRatio);
      wave = Math.exp(-t * 3.5) * 0.35;
    }

    const intensity = wave * this.pulseIntensity;
    if (this.arteryMaterial.emissive) {
      this.arteryMaterial.emissive.setHex(intensity > 0.4 ? this.systoleFlashHex : this.baseEmissiveHex);
      this.arteryMaterial.emissiveIntensity = 0.2 + intensity * 1.8;
    }
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     3. PUBLIC CONTROL METHODS
     ───────────────────────────────────────────────────────────────────────────── */
  /**
   * Starts or resumes arterial blood flow pulsing.
   */
  start() {
    this.running = true;
    this._dispatch('start', { running: true });
    return this;
  }

  /**
   * Pauses arterial blood flow pulsing.
   */
  stop() {
    this.running = false;
    // Reset emissive surge to baseline
    this.uniforms.uPulseIntensity.value = 0.0;
    if (this.arteryMaterial?.emissive) {
      this.arteryMaterial.emissive.setHex(this.baseEmissiveHex);
      this.arteryMaterial.emissiveIntensity = 0.2;
    }
    this._dispatch('stop', { running: false });
    return this;
  }

  /**
   * Toggles arterial pulsing state between running and stopped.
   * @returns {boolean} Whether pulse is now active
   */
  toggle() {
    if (this.running) {
      this.stop();
    } else {
      this.start();
    }
    return this.running;
  }

  /**
   * Sets heart rate in beats per minute (BPM).
   * @param {number} bpm - Standard range: 40 to 180 BPM
   */
  setBPM(bpm) {
    this.bpm = this.THREE.MathUtils.clamp(bpm, 30, 220);
    this._dispatch('bpmChange', { bpm: this.bpm });
    return this;
  }

  /**
   * Sets arterial pulse flash and expansion intensity.
   * @param {number} val - 0.0 (off) to 2.5 (strong hyperbolic surge)
   */
  setPulseIntensity(val) {
    this.pulseIntensity = Math.max(0.0, val);
    this.uniforms.uPulseIntensity.value = this.pulseIntensity;
    return this;
  }

  /**
   * Sets the Windkessel arterial compliance factor (radial dilation).
   * @param {number} val - Standard physiological range: 0.02 to 0.15
   */
  setWindkesselCompliance(val) {
    this.windkesselCompliance = Math.max(0.0, val);
    this.uniforms.uWindkesselExpansion.value = this.windkesselCompliance;
    return this;
  }

  /**
   * Returns instantaneous physiological hemodynamic metrics.
   * @returns {Object}
   */
  getHemodynamics() {
    const period = 60.0 / this.bpm;
    return {
      running: this.running,
      bpm: this.bpm,
      periodSeconds: Number(period.toFixed(3)),
      systoleDurationSeconds: Number((period * this.systoleRatio).toFixed(3)),
      diastoleDurationSeconds: Number((period * (1.0 - this.systoleRatio)).toFixed(3)),
      cardiacPhase: Number(this.cyclePhase.toFixed(3)),
      cardiacState: this.cardiacState,
      pulseIntensity: this.pulseIntensity,
      windkesselCompliance: this.windkesselCompliance,
      pulseWaveVelocityMps: this.pulseWaveVelocity,
      registeredArteryCount: this.arteryMeshes.size
    };
  }

  /**
   * Returns current cardiac contraction scale factor synchronized with arterial ejection.
   * @returns {number}
   */
  getCardiacScale() {
    if (!this.running) return 1.0;
    if (this.cyclePhase < this.systoleRatio) {
      const t = this.cyclePhase / this.systoleRatio;
      const contraction = Math.sin(t * Math.PI);
      return 1.0 - contraction * 0.045;
    } else {
      const t = (this.cyclePhase - this.systoleRatio) / (1.0 - this.systoleRatio);
      const rebound = Math.sin(Math.min(1.0, t * 2.2) * Math.PI) * 0.015;
      return 1.0 + rebound;
    }
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     4. EVENT DISPATCHER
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
        console.error(`[ArterialPulseEngine] Error in '${event}' event listener:`, err);
      }
    }
  }

  /* ─────────────────────────────────────────────────────────────────────────────
     5. CLEANUP & DISPOSAL
     ───────────────────────────────────────────────────────────────────────────── */
  dispose() {
    this.stop();
    this.arteryMeshes.clear();
    this._listeners.clear();
  }
}
