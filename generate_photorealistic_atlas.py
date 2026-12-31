from pathlib import Path

html_code = r'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#101821" />
<meta name="color-scheme" content="dark" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
<meta http-equiv="Pragma" content="no-cache" />
<meta http-equiv="Expires" content="0" />
<title>Anatomy Atlas — Interactive 3D Human Dissection Studio</title>

<link rel="icon" href="./assets/atlas.svg" />
<link rel="preload" href="./assets/inter.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="./atlas.css" />
<script type="importmap">
{"imports":{"three":"./assets/three.module.min.js"}}
</script>
</head>

<body>
<div id="canvas-container" aria-label="Interactive 3D anatomy">
  <div id="landmarks"><svg aria-hidden="true"></svg></div>
  <div id="empty-view" hidden>No layers visible<button id="restore-view">Show full body</button></div>
</div>
<div id="loader-overlay" role="status">
  <img src="./assets/atlas.svg" width="36" height="36" alt="">
  <strong>Anatomy Atlas</strong>
  <div class="loader-progress-track"><div id="load-bar"></div></div>
  <div id="load-msg">Preparing the 3D viewer…</div>
  <button id="reload-btn" hidden>Retry</button>
</div>
<script>
  function loadingError(message) {
    document.getElementById('load-msg').textContent = message;
    document.getElementById('reload-btn').hidden = false;
  }
  document.getElementById('reload-btn').onclick = () => location.reload();
  window.addEventListener('error', () => loadingError('Could not start the viewer. Check WebGL support and retry.'));
  setTimeout(() => {
    if (!document.getElementById('loader-overlay').classList.contains('hidden') && document.getElementById('reload-btn').hidden)
      loadingError('Loading is taking longer than usual. Keep waiting or retry.');
  }, 25000);
</script>
<header id="top-bar">
  <button id="brand-btn" title="Return to anterior view" aria-label="Anatomy Atlas, return to anterior view"><img src="./assets/atlas.svg" width="36" height="36" alt=""><span>Anatomy Atlas</span></button>
  <div id="search-container">
    <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#search"/></svg>
    <input id="search-input" placeholder="Search anatomy…" autocomplete="off" aria-label="Search anatomical structures" role="combobox" aria-controls="search-results" aria-autocomplete="list" aria-expanded="false">
    <kbd>⌘ K</kbd>
    <div id="search-results" role="listbox" aria-label="Matching structures" class="panel"></div>
  </div>
  <div id="top-right">
    <button id="saved-btn" title="Saved structures" aria-label="Saved structures" aria-controls="saved" aria-expanded="false"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#bookmark"/></svg><span>Saved</span></button>
    <div class="divider"></div>
    <button id="clean-view-btn" title="Focus mode" aria-label="Focus mode" ><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#maximize"/></svg></button>
    <button id="help-btn" title="Viewer guide" aria-label="Viewer guide" aria-haspopup="dialog"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#circle-help"/></svg></button>
  </div>
</header>
<aside id="sidebar" aria-label="Model controls">
  <section class="panel">
    <h2><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#layers"/></svg>Body systems<button id="collapse" title="Collapse controls" aria-label="Collapse controls" ><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#panel-left-close"/></svg></button></h2>
    <nav id="system-tabs" aria-label="Body systems">
      <div class="system">
        <button class="sys-tab active" data-system="composite"><span class="thumb"></span>Full body</button>
        <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#check"/></svg>
      </div>
      <div class="system">
        <button class="sys-tab" data-system="skeleton"><span class="thumb"></span>Skeletal</button>
        <button id="bones-eye" title="Toggle bones" aria-label="Toggle bones" class="sys-toggle-btn" data-layer="bones"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye"/></svg><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye-off"/></svg></button>
      </div>
      <div class="system">
        <button class="sys-tab" data-system="muscles"><span class="thumb"></span>Muscular</button>
        <button id="muscles-eye" title="Toggle muscles" aria-label="Toggle muscles" class="sys-toggle-btn" data-layer="muscles"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye"/></svg><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye-off"/></svg></button>
      </div>
      <div class="system">
        <button class="sys-tab" data-system="visceral"><span class="thumb"></span>Organs</button>
        <button id="organs-eye" title="Toggle organs" aria-label="Toggle organs" class="sys-toggle-btn" data-layer="organs"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye"/></svg><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye-off"/></svg></button>
      </div>
      <div class="system">
        <button class="sys-tab" data-system="vascular"><span class="thumb"></span>Vascular</button>
        <button id="vessels-eye" title="Toggle vessels" aria-label="Toggle vessels" class="sys-toggle-btn" data-layer="vessels"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye"/></svg><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye-off"/></svg></button>
      </div>
      <div class="system">
        <button class="sys-tab" data-system="nervous"><span class="thumb"></span>Nervous</button>
        <button id="nerves-eye" title="Toggle nerves" aria-label="Toggle nerves" class="sys-toggle-btn" data-layer="nerves"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye"/></svg><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye-off"/></svg></button>
      </div>
    </nav>
  </section>
  <section id="dissection" class="panel">
    <h2><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#sliders-horizontal"/></svg>Dissection<button id="reset-layers" title="Reset dissection and hidden structures" aria-label="Reset dissection and hidden structures" ><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#rotate-ccw"/></svg></button></h2>
    <label for="dissect-slider">Depth <output id="dissect-badge">Full muscle</output></label>
    <input type="range" id="dissect-slider" min="0" max="3" step="1" value="3">
    <label for="explode-slider">Explode <output id="explode-badge">0 cm</output></label>
    <input type="range" id="explode-slider" min="0" max="100" value="0">
    <hr>
    <button id="labels-btn" role="switch" aria-checked="true"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#tags"/></svg>Show labels<span></span></button>
  </section>
</aside>
<button id="expand" title="Open model controls" aria-label="Open model controls" class="panel"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#panel-left-open"/></svg><span>Systems</span></button>
<aside id="top-tools" class="panel" aria-label="Studio tools">
    <button id="pulse-btn" title="Toggle arterial pulse" aria-label="Toggle arterial pulse" class="tool-btn active"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#activity"/></svg>Pulse</button>
    <button id="scalpel-btn" title="Toggle surgical scalpel" aria-label="Toggle surgical scalpel" class="tool-btn"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#pen-line"/></svg>Scalpel</button>
    <button id="nv-panel-btn" title="Neurovascular map" aria-label="Neurovascular map" class="tool-btn"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#network"/></svg>Map</button>
    <button id="mpr-btn" title="CT / MRI slices" aria-label="CT / MRI slices" class="tool-btn"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#layers-2"/></svg>Slices</button>
    <hr>
    <button id="ghost-toggle-btn" title="Fade surrounding structures" aria-label="Fade surrounding structures" class="tool-btn"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#ghost"/></svg>Ghost</button>
    <button id="autorotate-btn" title="Auto-rotate model" aria-label="Auto-rotate model" class="tool-btn"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#orbit"/></svg>Orbit</button>
    <button id="unhide-all-btn" title="Restore hidden structures" aria-label="Restore hidden structures" class="tool-btn"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#eye"/></svg>Restore<span id="hidden-count-badge">0</span></button>
</aside>
<div id="zoom" class="panel" role="group" aria-label="Zoom">
  <button id="zoom-in" title="Zoom in" aria-label="Zoom in" ><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#plus"/></svg></button>
  <button id="zoom-out" title="Zoom out" aria-label="Zoom out" ><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#minus"/></svg></button>
  <hr>
  <button id="fit" title="Fit full body" aria-label="Fit full body" ><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#scan"/></svg></button>
</div>
<button id="orientation" title="Reset camera to anterior view" aria-label="Reset camera to anterior view">
  <span id="cube"><span>Front</span><span>Back</span><span>Left</span><span>Right</span><span>Top</span><span>Base</span></span>
</button>
<div id="angle-dock" class="panel" role="group" aria-label="Camera views">
  <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#box"/></svg>
  <button class="angle-btn active" data-cam="anterior">Anterior</button>
  <button class="angle-btn" data-cam="posterior">Posterior</button>
  <button class="angle-btn" data-cam="left">Left</button>
  <button class="angle-btn" data-cam="right">Right</button>
  <div class="divider"></div>
  <button id="regions-btn" aria-expanded="false" aria-controls="regions">Regions <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#chevron-up"/></svg></button>
  <div id="regions" class="panel" hidden>
    <button class="angle-btn" data-cam="head">Head</button>
    <button class="angle-btn" data-cam="thorax">Thorax</button>
    <button class="angle-btn" data-cam="abdomen">Abdomen</button>
    <button class="angle-btn" data-cam="pelvis">Pelvis</button>
  </div>
</div>
<div id="hints"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#mouse"/></svg> Drag to rotate <i></i> Scroll to zoom</div>
<aside id="saved" class="panel" aria-label="Saved structures" hidden>
  <h2><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#bookmark"/></svg>Saved structures<button id="close-saved" title="Close saved structures" aria-label="Close saved structures" ><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#x"/></svg></button></h2>
  <div id="saved-list"></div>
</aside>
<dialog id="guide" class="panel" aria-label="Viewer guide">
  <h2><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#circle-help"/></svg>Viewer guide<button id="close-guide" title="Close viewer guide" aria-label="Close viewer guide" ><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#x"/></svg></button></h2>
  <dl>
    <dt>Rotate</dt><dd>Drag the model</dd>
    <dt>Pan</dt><dd>Right-drag or drag with two fingers</dd>
    <dt>Zoom</dt><dd>Scroll, pinch or use + and −</dd>
    <dt>Inspect</dt><dd>Select a label or structure. Double-click to zoom in.</dd>
    <dt>Layers</dt><dd>Choose a system preset or use its eye to toggle one layer.</dd>
    <dt>Search</dt><dd>Press /, then use ↑ ↓ and Enter</dd>
    <dt>Dismiss</dt><dd>Press Escape to close a panel or exit focus mode</dd>
  </dl>
  <button id="reload-view"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#refresh-cw"/></svg>Reload atlas</button>
</dialog>
<div id="notice" role="status" hidden></div>
<button id="exit-clean-btn" title="Exit focus mode" aria-label="Exit focus mode" class="panel"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#minimize"/></svg>Exit focus mode</button>

<!-- CONTEXTUAL SELECTION BAR -->
<div id="selection-hud" role="region" aria-label="Selected structure actions">
  <div class="sel-title-group">
    <button id="clear-selection" aria-label="Clear selection" title="Clear selection"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#x"/></svg></button>
    <div class="sel-name" id="hud-sel-name">Structure</div>
    <div class="sel-meta" id="hud-sel-meta">Anatomical System</div>
  </div>
  <div class="sel-actions">
    <button id="save-selection" title="Save structure" aria-label="Save structure" class="sel-btn" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#bookmark"/></svg><span>Save</span></button>
    <button type="button" class="sel-btn float-btn" id="action-float-single" title="Float this muscle outward">Float Out</button>
    <button type="button" class="sel-btn accent" id="action-isolate" title="Isolate this structure">Isolate</button>
    <button type="button" class="sel-btn oi-btn" id="action-isolate-oi" style="display:none;" title="Isolate muscle with its Origin &amp; Insertion bones">O&amp;I Bones</button>
    <button type="button" class="sel-btn accent" id="action-trace-path" style="display:none;" title="Ghost surrounding anatomy to trace this vessel or nerve path">Trace Path</button>
    <button type="button" class="sel-btn" id="action-hide" title="Hide this structure">Hide</button>
    <button type="button" class="sel-btn" id="action-ghost" title="Fade surrounding anatomy">Ghost</button>
    <button type="button" class="sel-btn" id="action-showall" title="Restore all structures">Reset</button>
    <button type="button" class="sel-btn" id="action-info" title="Open clinical inspector">Inspector</button>
  </div>
</div>

<!-- MEDICAL INSPECTOR -->
<aside id="medical-inspector" aria-label="Medical inspector">
  <div class="insp-drag-handle" aria-hidden="true"></div>
  <div class="insp-header">
    <div class="insp-title-box">
      <div class="insp-latin" id="insp-latin">Terminologia Anatomica</div>
      <div class="insp-name" id="insp-name">Anatomical Structure</div>
      <div class="insp-badge-row">
        <span class="insp-badge system" id="insp-sys-badge">Muscular System</span>
        <span class="insp-badge region" id="insp-reg-badge">Thorax</span>
      </div>
    </div>
    <button type="button" class="insp-close" id="insp-close-btn" aria-label="Close inspector">
      <svg class="svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 6 6 18M6 6l12 12"/>
      </svg>
    </button>
  </div>
  <div class="insp-body" id="insp-body-content"></div>
</aside>

<div id="webgl-lost-banner">
  <div class="loader-title">3D View Paused</div>
  <div class="loader-subtitle">Graphics memory was reclaimed while this tab was inactive.</div>
  <button class="restore-btn" type="button" onclick="window.location.reload()">Restore 3D Atlas</button>
</div>

<!-- NEUROVASCULAR ATLAS STUDIO PANEL -->
<aside id="nv-hud-panel" aria-label="Neurovascular atlas controls">
  <div class="nv-header">
    <div class="nv-title-box">
      <span class="nv-icon" aria-hidden="true">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="19" r="2.2"/>
          <path d="M12 7.2V12m0 0L7 17.2m5-5.2 5 5.2"/>
        </svg>
      </span>
      <div>
        <div class="nv-title">Neurovascular Map</div>
        <div class="nv-sub" id="nv-stats-label">Preparing pathways…</div>
      </div>
    </div>
    <button type="button" class="insp-close" id="nv-btn-close" aria-label="Close neurovascular panel">
      <svg class="svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>
  </div>

  <div class="nv-body">
    <p class="nv-note">Select a structure to explore its connections. Routes and impulse animations are schematic.</p>
    <label class="nv-context"><input type="checkbox" id="nv-context" checked> Show organ outlines on full maps</label>
    <div>
      <div class="nv-sec-label"><span>Vascular Sub-Layers</span></div>
      <div class="nv-chip-grid" id="nv-vascular-chips"></div>
    </div>

    <div>
      <div class="nv-sec-label"><span>Nervous Sub-Layers</span></div>
      <div class="nv-chip-grid" id="nv-nervous-chips"></div>
    </div>

    <div class="nv-control-card">
      <div class="nv-sec-label" style="margin-bottom:0;">
        <span>Heart Rate</span>
        <span class="nv-bpm-readout" id="nv-bpm-val">75 BPM</span>
      </div>
      <input type="range" id="nv-bpm-slider" class="hud-slider" style="width:100%;" min="40" max="180" step="1" value="75" aria-label="Heart rate BPM" />
      <div class="nv-bpm-presets">
        <button type="button" class="nv-mini-btn" data-bpm="60">60</button>
        <button type="button" class="nv-mini-btn active" data-bpm="75">75</button>
        <button type="button" class="nv-mini-btn" data-bpm="120">120</button>
        <button type="button" class="nv-mini-btn" data-bpm="160">160</button>
      </div>
    </div>

    <div class="nv-control-card">
      <div class="nv-sec-label" style="margin-bottom:0;"><span>Impulse animation</span></div>
      <div class="nv-seg" role="group" aria-label="Neural action potential mode">
        <button type="button" class="nv-seg-btn" data-impulse="off">Off</button>
        <button type="button" class="nv-seg-btn active" data-impulse="motor">Forward →</button>
        <button type="button" class="nv-seg-btn" data-impulse="sensory">← Reverse</button>
      </div>
    </div>

    <div>
      <div class="nv-sec-label"><span>Clinical Focus Views</span></div>
      <div class="nv-chip-grid" id="nv-preset-chips"></div>
    </div>
  </div>
</aside>

<div id="hover-tooltip">
  <div id="tt-name">Structure</div>
  <div class="sys-sub" id="tt-sub">System</div>
</div>

<!-- THREE.JS 3D ATLAS IMPLEMENTATION -->
<script type="module">
import { setupStudio, notify, showPathway } from './atlas-ui.js?v=4';
import * as THREE from 'three';
import { OrbitControls, GLTFLoader, DRACOLoader } from './assets/three-addons.min.js';
import { getMuscleOI, getMusclesByBone } from './muscle_oi_module.js?v=3.0';
import { CrossSectionEngine } from './cross_section_engine.js?v=3.0';
import { ArterialPulseEngine } from './arterial_pulse_engine.js';
import { SurgicalScalpelEngine } from './surgical_scalpel_engine.js';
import { buildNeurovascularSystem, NEUROVASCULAR_SUBLAYERS } from './neurovascular_system.js?v=4';
import { 
  computeWeldedSmoothNormals, 
  taubinSmoothGeometry, 
  buildOrganicTube 
} from './geometry_smoother.js?v=4';
import { 
  resolveMedicalStructure, 
  BONE_ATLAS_DB, 
  VASCULAR_NEURAL_DB, 
  EXPANDED_MUSCLE_DB, 
  CARTILAGE_TENDON_DB 
} from './comprehensive_medical_atlas_db.js?v=3.0';

// Adaptive mobile & touch detection for optimal VRAM, FPS, and UX
const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
const isMobileViewport = () => window.innerWidth <= 768;
const isMobileDevice = isTouchDevice && Math.min(window.screen.width, window.screen.height) <= 900;
const TEX_SIZE = isMobileDevice ? 512 : 1024;
const MAX_PIXEL_RATIO = isMobileDevice ? 1.5 : 2.0;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function makeTexCanvas() {
  const c = document.createElement('canvas');
  c.width = TEX_SIZE;
  c.height = TEX_SIZE;
  const ctx = c.getContext('2d');
  if (TEX_SIZE !== 1024) {
    ctx.scale(TEX_SIZE / 1024, TEX_SIZE / 1024);
  }
  return { c, ctx };
}

/* ──────────────────────────────────────────────────────────────
   1. CLINICAL & USMLE ANATOMICAL DATABASE
   ────────────────────────────────────────────────────────────── */
const ATLAS_DB = {
  heart: {
    name: 'Heart & Great Vessels',
    latin: 'Cor / Apparatus Cardiovasculares',
    system: 'Cardiovascular System',
    region: 'Middle Mediastinum (T4-T8)',
    desc: 'Muscular four-chambered pump enclosed within fibroserous pericardium. Governs pulmonary and systemic hemodynamic circulation.',
    bloodSupply: 'Right and Left Coronary Arteries (RCA & LCA) originating from aortic sinuses of Valsalva.',
    venousDrainage: 'Coronary Sinus draining into the Right Atrium.',
    histology: 'Striated branching cardiomyocytes with intercalated discs, desmosomes, and gap junctions (connexin 43).',
    clinical: 'Myocardial Infarction (LAD occlusion = "widow maker"). Beck triad of cardiac tamponade (hypotension, JVD, muffled heart sounds).',
    wiki: 'https://en.wikipedia.org/wiki/Heart'
  },
  lungs: {
    name: 'Lungs & Tracheobronchial Tree',
    latin: 'Pulmones / Arbor Bronchialis',
    system: 'Respiratory System',
    region: 'Thoracic Cavity (Pleural Spaces)',
    desc: 'Paired respiratory organs. Right lung has 3 lobes; Left lung has 2 lobes with cardiac notch and lingula.',
    bloodSupply: 'Pulmonary Arteries (gas exchange) & Bronchial Arteries (nutritive systemic supply).',
    venousDrainage: '4 Pulmonary Veins into Left Atrium.',
    histology: 'Type I pneumocytes (gas exchange) and Type II pneumocytes (surfactant synthesis). Ciliated pseudostratified columnar epithelium in conduction tree.',
    clinical: 'Tension Pneumothorax (contralateral tracheal deviation). Pulmonary Embolism (DVT origin).',
    wiki: 'https://en.wikipedia.org/wiki/Lung'
  },
  liver: {
    name: 'Liver & Biliary Tree',
    latin: 'Hepar / Vesica Biliaris',
    system: 'Digestive & Metabolic System',
    region: 'Right Hypochondrium & Epigastrium',
    desc: 'Largest metabolic organ (~1.5 kg). Governs carbohydrate, lipid, and protein metabolism, bile synthesis, and drug detoxification.',
    bloodSupply: 'Dual supply: 75% Portal Vein and 25% Hepatic Artery Proper.',
    venousDrainage: 'Hepatic Veins into Inferior Vena Cava (IVC).',
    histology: 'Hexagonal lobules with central veins and portal triads. Kupffer macrophages and stellate Ito cells (vitamin A storage; fibrosis in cirrhosis).',
    clinical: 'Cirrhosis, Portal Hypertension (esophageal varices, caput medusae, hemorrhoids). Viral hepatitis.',
    wiki: 'https://en.wikipedia.org/wiki/Liver'
  },
  stomach: {
    name: 'Stomach & Distal Esophagus',
    latin: 'Gaster / Ventriculus',
    system: 'Digestive System',
    region: 'Left Hypochondrium & Epigastrium (T10-L1)',
    desc: 'J-shaped muscular organ between esophagus and duodenum. Cardia, Fundus, Body, Antrum, and Pylorus.',
    bloodSupply: 'Celiac Trunk branches: Left/Right Gastric, Left/Right Gastroepiploic, Short Gastrics.',
    venousDrainage: 'Portal vein and Splenic vein.',
    histology: 'Simple columnar epithelium with gastric pits. Parietal cells (HCl & Intrinsic Factor), Chief cells (pepsinogen).',
    clinical: 'Peptic Ulcer Disease (H. pylori, NSAIDs). Pernicious anemia from parietal cell autoantibodies.',
    wiki: 'https://en.wikipedia.org/wiki/Stomach'
  },
  kidney: {
    name: 'Kidneys & Suprarenal Glands',
    latin: 'Ren / Nephros (Dexter & Sinister)',
    system: 'Urinary & Endocrine System',
    region: 'Retroperitoneal Space (T12-L3)',
    desc: 'Paired bean-shaped organs filtering ~180 L of plasma/day to regulate fluid volume, electrolytes, and acid-base homeostasis.',
    bloodSupply: 'Renal Arteries arising directly from abdominal aorta at L1/L2 level.',
    venousDrainage: 'Left Renal Vein (crosses aorta under SMA) and Right Renal Vein into IVC.',
    histology: 'Cortical glomeruli and proximal convoluted tubules (brush border); medullary loops of Henle and collecting ducts.',
    clinical: 'Acute Tubular Necrosis (muddy brown casts). Renal Cell Carcinoma (VHL gene). Nephrolithiasis.',
    wiki: 'https://en.wikipedia.org/wiki/Kidney'
  },
  brain: {
    name: 'Brain (Cerebrum, Cerebellum & Brainstem)',
    latin: 'Encephalon / Cerebrum',
    system: 'Central Nervous System',
    region: 'Neurocranium (Cranial Fossa)',
    desc: 'Center of sensory integration, cognition, and motor control. Dual cerebral hemispheres, cerebellum, and brainstem (pons and medulla).',
    bloodSupply: 'Circle of Willis supplied by Internal Carotid Arteries and Vertebrobasilar system.',
    venousDrainage: 'Dural venous sinuses draining into Internal Jugular Veins.',
    histology: 'Neurons, oligodendrocytes (myelin), astrocytes (blood-brain barrier), and microglia.',
    clinical: 'Cerebrovascular Accident (MCA stroke). Berry aneurysm rupture causing subarachnoid hemorrhage.',
    wiki: 'https://en.wikipedia.org/wiki/Brain'
  },
  spleen: {
    name: 'Spleen',
    latin: 'Lien / Splen',
    system: 'Lymphoid & Hemolymphatic System',
    region: 'Left Hypochondrium (Ribs 9-11)',
    desc: 'Secondary lymphoid organ filtering circulating blood and eliminating aged red blood cells.',
    bloodSupply: 'Splenic Artery (largest branch of Celiac Trunk).',
    venousDrainage: 'Splenic Vein joining Superior Mesenteric Vein to form Portal Vein.',
    histology: 'Red pulp (RBC filtration in cords of Billroth) and White pulp (immune lymphoid follicles and PALS).',
    clinical: 'Splenic rupture in blunt trauma (Kehr sign). Asplenia increases risk of encapsulated sepsis.',
    wiki: 'https://en.wikipedia.org/wiki/Spleen'
  },
  pancreas: {
    name: 'Pancreas',
    latin: 'Pancreas (Caput, Corpus & Cauda)',
    system: 'Digestive & Endocrine System',
    region: 'Retroperitoneum (Transpyloric L1 Plane)',
    desc: 'Exocrine acini (digestive enzymes) and endocrine Islets of Langerhans (insulin and glucagon).',
    bloodSupply: 'Splenic Artery branches & Superior/Inferior Pancreaticoduodenal Arteries.',
    venousDrainage: 'Splenic Vein and Superior Mesenteric Vein into Portal Vein.',
    histology: 'Acinar enzyme-secreting cells; Islet beta cells (insulin) and alpha cells (glucagon).',
    clinical: 'Acute Pancreatitis. Pancreatic head adenocarcinoma causing painless obstructive jaundice.',
    wiki: 'https://en.wikipedia.org/wiki/Pancreas'
  },
  thyroid: {
    name: 'Thyroid Gland',
    latin: 'Glandula Thyroidea',
    system: 'Endocrine System',
    region: 'Anterior Neck (C5-T1)',
    desc: 'Bi-lobed endocrine gland across cervical trachea regulating systemic metabolic rate.',
    bloodSupply: 'Superior Thyroid Artery (External Carotid) & Inferior Thyroid Artery (Thyrocervical trunk).',
    venousDrainage: 'Superior, Middle, and Inferior Thyroid Veins.',
    histology: 'Colloid-filled follicles surrounded by follicular cells synthesizing T3/T4; Parafollicular C-cells (calcitonin).',
    clinical: 'Graves disease (anti-TSH receptor). Hashimoto thyroiditis. Recurrent laryngeal nerve protection.',
    wiki: 'https://en.wikipedia.org/wiki/Thyroid'
  },
  bladder: {
    name: 'Urinary Bladder & Ureters',
    latin: 'Vesica Urinaria / Ureteres',
    system: 'Urinary System',
    region: 'Lesser Pelvis',
    desc: 'Muscular urine reservoir with bilateral ureters entering posteroinferior trigone.',
    bloodSupply: 'Superior and Inferior Vesical Arteries (Internal Iliac).',
    venousDrainage: 'Vesical venous plexus draining into Internal Iliac Veins.',
    histology: 'Transitional urothelium with protective umbrella cells and thick detrusor smooth muscle.',
    clinical: 'Urothelial cell carcinoma (gross painless hematuria). Ureteral calculi renal colic.',
    wiki: 'https://en.wikipedia.org/wiki/Urinary_bladder'
  },
  small_intestine: {
    name: 'Small Intestine (Intestinum Tenue: Jejunum & Ileum)',
    system: 'Digestive System',
    type: 'visceral',
    latin: 'Intestinum tenue (Jejunum et Ileum)',
    artery: 'Superior Mesenteric Artery (Jejunal and Ileal branches via arterial arcades & vasa recta)',
    vein: 'Superior Mesenteric Vein (draining into Hepatic Portal Vein)',
    nerve: 'Celiac and Superior Mesenteric Plexuses (Sympathetic T8-T10, Parasympathetic Vagus X)',
    action: 'Primary site of enzymatic chemical digestion and nutrient absorption; circular mucosal folds (plicae circulares) expand absorptive surface area.'
  },
  colon: {
    name: 'Large Intestine & Colon',
    latin: 'Intestinum Crassum / Colon',
    system: 'Digestive System',
    region: 'Abdominal Frame & Pelvis',
    desc: 'Cecum, Appendix, Ascending, Transverse, Descending, Sigmoid Colon, and Rectum with haustra and taeniae coli.',
    bloodSupply: 'Superior Mesenteric Artery (SMA) & Inferior Mesenteric Artery (IMA).',
    venousDrainage: 'Portal venous drainage via SMV and IMV.',
    histology: 'Simple columnar epithelium with abundant mucin-secreting goblet cells and crypts of Lieberkühn.',
    clinical: 'Appendicitis (McBurney point). Diverticulitis (sigmoid). Colorectal cancer (adenoma-carcinoma).',
    wiki: 'https://en.wikipedia.org/wiki/Large_intestine'
  }
};

/* ──────────────────────────────────────────────────────────────
   2. THREE.JS VIEWPORT & CINEMATIC LIGHTING
   ────────────────────────────────────────────────────────────── */
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = null;

// Dynamic 3D Origin & Insertion Visual Attachment Markers
const markerGrp = new THREE.Group();
markerGrp.renderOrder = 999;
scene.add(markerGrp);

const originMarkerGeo = new THREE.SphereGeometry(0.0075, 24, 24);
const originMarkerMat = new THREE.MeshStandardMaterial({
  color: 0xef4444, // Red for Origin
  emissive: 0xef4444,
  emissiveIntensity: 0.95,
  roughness: 0.2,
  metalness: 0.1,
  depthTest: false,
  transparent: true
});
const originMarker = new THREE.Mesh(originMarkerGeo, originMarkerMat);
originMarker.visible = false;
markerGrp.add(originMarker);

const insertMarkerGeo = new THREE.SphereGeometry(0.0075, 24, 24);
const insertMarkerMat = new THREE.MeshStandardMaterial({
  color: 0x38bdf8, // Cyan / Blue for Insertion
  emissive: 0x38bdf8,
  emissiveIntensity: 0.95,
  roughness: 0.2,
  metalness: 0.1,
  depthTest: false,
  transparent: true
});
const insertMarker = new THREE.Mesh(insertMarkerGeo, insertMarkerMat);
insertMarker.visible = false;
markerGrp.add(insertMarker);

// Concentric pulsating rings for Origin and Insertion
const originRingGeo = new THREE.RingGeometry(0.010, 0.015, 32);
const originRingMat = new THREE.MeshBasicMaterial({
  color: 0xef4444,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.85,
  depthTest: false
});
const originRing = new THREE.Mesh(originRingGeo, originRingMat);
originRing.visible = false;
markerGrp.add(originRing);

const insertRingGeo = new THREE.RingGeometry(0.010, 0.015, 32);
const insertRingMat = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.85,
  depthTest: false
});
const insertRing = new THREE.Mesh(insertRingGeo, insertRingMat);
insertRing.visible = false;
markerGrp.add(insertRing);

// Animated dashed curved connection line between Origin and Insertion
const oiLineGeo = new THREE.BufferGeometry();
const oiLineMat = new THREE.LineDashedMaterial({
  color: 0x93c5fd,
  dashSize: 0.014,
  gapSize: 0.008,
  linewidth: 2,
  transparent: true,
  opacity: 0.90,
  depthTest: false
});
const oiLine = new THREE.Line(oiLineGeo, oiLineMat);
oiLine.visible = false;
markerGrp.add(oiLine);

function updateOiConnectingLine(originVec, insertVec, muscleMesh) {
  const p1 = new THREE.Vector3(...originVec);
  const p2 = new THREE.Vector3(...insertVec);
  const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
  const outward = (muscleMesh && muscleMesh.userData && muscleMesh.userData.outwardVector) ? muscleMesh.userData.outwardVector : new THREE.Vector3(0, 0.04, 0.04);
  mid.addScaledVector(outward, 0.05);

  const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
  const points = curve.getPoints(40);
  oiLineGeo.setFromPoints(points);
  if (typeof oiLine.computeLineDistances === 'function') {
    oiLine.computeLineDistances();
  }
  oiLine.visible = true;

  originRing.position.copy(p1);
  insertRing.position.copy(p2);
  originRing.visible = true;
  insertRing.visible = true;
}

function hideOiVisuals() {
  originMarker.visible = false;
  insertMarker.visible = false;
  originRing.visible = false;
  insertRing.visible = false;
  oiLine.visible = false;
}

const camera = new THREE.PerspectiveCamera(38, container.clientWidth / container.clientHeight, 0.005, 50);
camera.position.set(0, 0.99, 2.88);

const renderer = new THREE.WebGLRenderer({
  antialias: !isMobileDevice,
  alpha: true,
  powerPreference: isMobileDevice ? 'default' : 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
renderer.shadowMap.enabled = !isMobileDevice;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
container.appendChild(renderer.domElement);

// Handle mobile background GPU context reclamation gracefully
const webglLostBanner = document.getElementById('webgl-lost-banner');
renderer.domElement.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  if (webglLostBanner) webglLostBanner.classList.add('visible');
});
renderer.domElement.addEventListener('webglcontextrestored', () => {
  if (webglLostBanner) webglLostBanner.classList.remove('visible');
});

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = isMobileDevice ? 0.08 : 0.06;
controls.target.set(0, 0.86, 0);
controls.minDistance = 0.085;
controls.maxDistance = 6.0;
controls.maxPolarAngle = Math.PI * 0.95;
controls.touches = {
  ONE: THREE.TOUCH.ROTATE,
  TWO: THREE.TOUCH.DOLLY_PAN
};

// Cancel camera transition immediately if the user drags or pinches
let activeCamTweenId = null;
function cancelCameraTween() {
  if (activeCamTweenId !== null) {
    cancelAnimationFrame(activeCamTweenId);
    activeCamTweenId = null;
  }
}
controls.addEventListener('start', cancelCameraTween);
controls.addEventListener('start', () => {
  const start = controls.getAzimuthalAngle();
  function detectOrbit() {
    if (Math.abs(controls.getAzimuthalAngle() - start) > .02)
      document.querySelector('.angle-btn.active')?.classList.remove('active');
  }
  function done() {
    controls.removeEventListener('change', detectOrbit);
    controls.removeEventListener('end', done);
  }
  controls.addEventListener('change', detectOrbit);
  controls.addEventListener('end', done);
});

// Enable WebGL clipping planes for 3D CT/MRI Multi-Planar Reconstruction
renderer.localClippingEnabled = true;

const crossSectionEngine = new CrossSectionEngine({ scene, renderer, camera });
const mprHud = crossSectionEngine.createUIElements(document.body);
if (mprHud) mprHud.style.display = 'none';

function collapseMobileDock() {
  if (isMobileViewport()) studio.collapse(true);
}

// Tool panels share a single space with the inspector.
function closeCompetingPanels(keep) {
  collapseMobileDock();
  if (keep !== 'inspector') {
    const insp = document.getElementById('medical-inspector');
    if (insp) insp.classList.remove('visible');
  }
  if (keep !== 'mpr' && crossSectionEngine.enabled) {
    crossSectionEngine.disable();
    const mb = document.getElementById('mpr-btn');
    if (mb) mb.classList.remove('active');
    if (mprHud) mprHud.style.display = 'none';
  }
  if (keep !== 'scalpel' && surgicalScalpelEngine && surgicalScalpelEngine.active) {
    surgicalScalpelEngine.disable();
    const sb = document.getElementById('scalpel-btn');
    if (sb) sb.classList.remove('active');
  }
  if (keep !== 'nv') {
    const np = document.getElementById('nv-hud-panel');
    const nb = document.getElementById('nv-panel-btn');
    if (np) np.classList.remove('visible');
    if (nb) nb.classList.remove('active');
  }
}

const mprBtn = document.getElementById('mpr-btn');
if (mprBtn) {
  mprBtn.addEventListener('click', () => {
    if (crossSectionEngine.enabled) {
      crossSectionEngine.disable();
      mprBtn.classList.remove('active');
      if (mprHud) mprHud.style.display = 'none';
    } else {
      closeCompetingPanels('mpr');
      crossSectionEngine.enable('axial', 0.65);
      mprBtn.classList.add('active');
      if (mprHud) mprHud.style.display = 'block';
    }
  });

  crossSectionEngine.on('disable', () => {
    mprBtn.classList.remove('active');
    if (mprHud) mprHud.style.display = 'none';
  });
}

// ── Arterial Pulse & Surgical Scalpel Engine State ──
let arterialPulseEngine = null;
let surgicalScalpelEngine = null;
let neurovascularSystem = null;
let tracePathMode = false;
const nvSubLayerState = {
  arteries: true,
  pulmonary: true,
  veins: true,
  portal: true,
  cns: true,
  pns: true,
  autonomic: true
};

const scalpelBtn = document.getElementById('scalpel-btn');
if (scalpelBtn) {
  scalpelBtn.addEventListener('click', () => {
    if (!surgicalScalpelEngine) return;
    if (!surgicalScalpelEngine.active) {
      closeCompetingPanels('scalpel');
      const np = document.getElementById('nv-hud-panel'); if (np) np.classList.remove('visible');
      const nb = document.getElementById('nv-panel-btn'); if (nb) nb.classList.remove('active');
    }
    const isActive = surgicalScalpelEngine.toggle().active;
    scalpelBtn.classList.toggle('active', isActive);
    const hud = document.getElementById('scalpel-hud-panel');
    if (hud) hud.style.display = isActive ? 'block' : 'none';
  });
}

const pulseBtn = document.getElementById('pulse-btn');
if (pulseBtn) {
  pulseBtn.addEventListener('click', () => {
    if (!arterialPulseEngine) return;
    const isEnabled = (typeof arterialPulseEngine.toggle === 'function')
      ? arterialPulseEngine.toggle()
      : (arterialPulseEngine.running ? (arterialPulseEngine.stop(), false) : (arterialPulseEngine.start(), true));
    pulseBtn.classList.toggle('active', isEnabled);
  });
}

// Dynamic Studio IBL Environment Radiance Map
const pmremGenerator = new THREE.PMREMGenerator(renderer);
pmremGenerator.compileEquirectangularShader();

const envCanvas = document.createElement('canvas');
envCanvas.width = 512;
envCanvas.height = 256;
const envCtx = envCanvas.getContext('2d');
const envGrad = envCtx.createLinearGradient(0, 0, 0, 256);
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
envCtx.fill();

const envTexture = new THREE.CanvasTexture(envCanvas);
envTexture.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = pmremGenerator.fromEquirectangular(envTexture).texture;

// Studio 3-Point Anatomical Lighting (balanced warm illumination)
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x241e1c, 1.1);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff5eb, 1.8);
keyLight.position.set(2.5, 4.0, 3.5);
keyLight.castShadow = !isMobileDevice;
keyLight.shadow.mapSize.width = isMobileDevice ? 512 : 1024;
keyLight.shadow.mapSize.height = isMobileDevice ? 512 : 1024;
keyLight.shadow.bias = -0.0003;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xa8a29e, 0.9);
fillLight.position.set(-2.5, 1.5, 2.5);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xffe4e6, 0.8);
rimLight.position.set(0, 3.0, -3.5);
scene.add(rimLight);

/* ──────────────────────────────────────────────────────────────
   3. PROCEDURAL ULTRA-HIGH-DEFINITION ANATOMICAL TEXTURE MAPS (1024x1024)
   ────────────────────────────────────────────────────────────── */
const rawAnisotropy = renderer.capabilities.getMaxAnisotropy() || 8;
const maxAnisotropy = isMobileDevice ? Math.min(rawAnisotropy, 4) : Math.min(rawAnisotropy, 8);

function sharpenTexture(tex, repeatX, repeatY) {
  if (!tex) return tex;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = maxAnisotropy;
  tex.generateMipmaps = true;
  if (repeatX !== undefined && repeatY !== undefined) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

// 1. Striated Muscle Fiber Fascicle Texture (Superficial Carmine Crimson)
function createMuscleTexture() {
  const { c, ctx } = makeTexCanvas();
  
  // Base muscle myoglobin gradient
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#be2825');
  grad.addColorStop(0.5, '#a81c19');
  grad.addColorStop(1, '#b82320');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Micro-fibril longitudinal striations
  ctx.strokeStyle = 'rgba(255, 185, 185, 0.22)';
  ctx.lineWidth = 1.2;
  for (let y = 0; y < 1024; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.08) * 3);
    ctx.lineTo(1024, y + Math.sin(y * 0.06) * 3);
    ctx.stroke();
  }

  // Inter-fascicular septa / Perimysium connective tracks
  ctx.strokeStyle = 'rgba(85, 10, 10, 0.38)';
  ctx.lineWidth = 2.4;
  for (let y = 0; y < 1024; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.cos(y * 0.05) * 4);
    ctx.lineTo(1024, y + Math.sin(y * 0.04) * 4);
    ctx.stroke();
  }

  // Sarcomere transverse cross-banding (authentic microscopic cytology)
  ctx.strokeStyle = 'rgba(255, 220, 220, 0.07)';
  ctx.lineWidth = 1.0;
  for (let x = 0; x < 1024; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 6, 6);
}

// 2. Striated Muscle Normal Bump Map (Tangent-space cylindrical myofibrils)
function createMuscleNormalMap() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 1024, 1024);

  for (let y = 0; y < 1024; y += 8) {
    const r = Math.floor(128 + Math.sin(y * 0.3) * 32);
    const g = Math.floor(128 + Math.cos(y * 0.25) * 22);
    ctx.fillStyle = 'rgb(' + r + ',' + g + ',248)';
    ctx.fillRect(0, y, 1024, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  return sharpenTexture(tex, 6, 6);
}

// 3. Cortical Bone Osteon Micro-Grain Texture (Haversian Systems & Canaliculi)
function createBoneTexture() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = '#eee6d8';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle longitudinal osteon lamellar grain
  ctx.strokeStyle = 'rgba(195, 185, 170, 0.22)';
  ctx.lineWidth = 1.0;
  for (let y = 0; y < 1024; y += 5) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.05) * 2);
    ctx.lineTo(1024, y + Math.cos(y * 0.04) * 2);
    ctx.stroke();
  }

  // Concentric Haversian osteon canals
  for (let i = 0; i < 90; i++) {
    const ox = ((i * 137.5) % 1000) + 12;
    const oy = ((i * 269.3) % 1000) + 12;
    // Central vascular canal pore
    ctx.fillStyle = 'rgba(130, 118, 105, 0.50)';
    ctx.beginPath();
    ctx.arc(ox, oy, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // Concentric lamellar rings
    ctx.strokeStyle = 'rgba(175, 162, 145, 0.28)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(ox, oy, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ox, oy, 13, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Hydroxyapatite mineral grain stippling
  ctx.fillStyle = 'rgba(165, 152, 138, 0.30)';
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 6, 6);
}

// 4. Spongy Alveolar Lung Texture (Micro-pore networks & capillary arbor)
function createLungTexture() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = '#b8424a';
  ctx.fillRect(0, 0, 1024, 1024);

  // Micro-alveolar pore network
  ctx.fillStyle = 'rgba(70, 15, 20, 0.35)';
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024, r = 2 + Math.random() * 7;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }

  // Subpleural microvascular capillaries
  ctx.strokeStyle = 'rgba(160, 25, 30, 0.35)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 60; i++) {
    let vx = Math.random() * 1024, vy = Math.random() * 1024;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 5; s++) {
      vx += (Math.random() - 0.5) * 45;
      vy += (Math.random() - 0.5) * 45;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 4, 4);
}

// 5. Hepatic Glisson Capsule Texture (Classical hexagonal lobules)
function createLiverTexture() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = '#78231c';
  ctx.fillRect(0, 0, 1024, 1024);

  // Classical hepatic lobules (polygonal parenchymal islands)
  ctx.fillStyle = 'rgba(110, 30, 25, 0.40)';
  for (let i = 0; i < 1400; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024, r = 3 + Math.random() * 8;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }

  // Central vein markers & sinusoids
  ctx.fillStyle = 'rgba(45, 8, 8, 0.55)';
  for (let i = 0; i < 280; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024;
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 3, 3);
}

// 6. High-Definition Cerebral Cortex Procedural Texture
function createBrainTexture() {
  const { c, ctx } = makeTexCanvas();
  const grad = ctx.createRadialGradient(512, 512, 100, 512, 512, 512);
  grad.addColorStop(0, '#ebc8c2');
  grad.addColorStop(0.7, '#dfb6ae');
  grad.addColorStop(1, '#cea099');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft cortical sulcal valleys (warm rosy-plum shading, never dark sharpie lines!)
  ctx.strokeStyle = 'rgba(138, 66, 62, 0.24)';
  ctx.lineWidth = 26;
  for (let i = 0; i < 42; i++) {
    ctx.beginPath();
    let x = (i % 7) * 150 + (Math.sin(i * 1.9) * 32);
    let y = Math.floor(i / 7) * 165 + 40;
    ctx.moveTo(x, y);
    for (let step = 0; step < 5; step++) {
      x += Math.sin(i * 2.7 + step * 1.4) * 58;
      y += 38 + Math.cos(i * 1.3 + step) * 22;
      ctx.quadraticCurveTo(x + 20, y - 10, x, y);
    }
    ctx.stroke();
  }

  // Secondary gentle sulcal creases
  ctx.strokeStyle = 'rgba(116, 48, 48, 0.28)';
  ctx.lineWidth = 10;
  for (let i = 0; i < 42; i++) {
    ctx.beginPath();
    let x = (i % 7) * 150 + (Math.sin(i * 1.9) * 32);
    let y = Math.floor(i / 7) * 165 + 40;
    ctx.moveTo(x, y);
    for (let step = 0; step < 5; step++) {
      x += Math.sin(i * 2.7 + step * 1.4) * 58;
      y += 38 + Math.cos(i * 1.3 + step) * 22;
      ctx.quadraticCurveTo(x + 20, y - 10, x, y);
    }
    ctx.stroke();
  }

  // Soft fleshy gyral crest highlights
  ctx.fillStyle = 'rgba(255, 232, 224, 0.22)';
  for (let i = 0; i < 320; i++) {
    const gx = Math.random() * 1024, gy = Math.random() * 1024;
    ctx.beginPath();
    ctx.ellipse(gx, gy, 24 + Math.random() * 34, 12 + Math.random() * 18, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Delicate pial micro-vessels
  ctx.strokeStyle = 'rgba(168, 34, 34, 0.30)';
  ctx.lineWidth = 1.4;
  for (let v = 0; v < 48; v++) {
    let vx = Math.random() * 1024, vy = Math.random() * 1024;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 5; s++) {
      vx += (Math.random() - 0.48) * 60;
      vy += (Math.random() - 0.48) * 60;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 1, 1);
}

function createBrainNormalMap() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle organic cortical normal variation (complements real 3D sculpted gyri!)
  for (let i = 0; i < 36; i++) {
    let x = (i % 6) * 175 + (Math.sin(i * 1.7) * 32);
    let y = Math.floor(i / 6) * 175 + 40;
    for (let step = 0; step < 5; step++) {
      const nx = x + (Math.sin(i * 2.9 + step * 1.5) * 55);
      const ny = y + 36 + Math.cos(i + step) * 20;
      const grad = ctx.createLinearGradient(x - 20, y, x + 20, y);
      grad.addColorStop(0, 'rgb(108, 128, 248)');
      grad.addColorStop(0.5, 'rgb(128, 108, 242)');
      grad.addColorStop(1, 'rgb(148, 128, 248)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      x = nx; y = ny;
    }
  }
  const tex = new THREE.CanvasTexture(c);
  return sharpenTexture(tex, 1, 1);
}

// 7. Large Intestine Colonic Serosa Texture (aligned with 3D haustra & 3 taeniae along uv.x)
function createColonTexture() {
  const { c, ctx } = makeTexCanvas();
  const S = c.width;
  ctx.fillStyle = '#a85746';
  ctx.fillRect(0, 0, S, S);

  // Subtle organic mottling
  for (let i = 0; i < 240; i++) {
    const mx = Math.random() * S, my = Math.random() * S;
    const mr = (18 + Math.random() * 44) * (S / 1024);
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(186, 108, 92, 0.14)' : 'rgba(122, 52, 42, 0.14)';
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Three soft pale-ivory longitudinal Taeniae Coli ribbons along uv.x (matched to 3D theta grooves)
  for (const frac of [0.0, 0.333, 0.667]) {
    const ty = frac * S;
    const grad = ctx.createLinearGradient(0, ty - S * 0.032, 0, ty + S * 0.032);
    grad.addColorStop(0, 'rgba(242, 222, 212, 0)');
    grad.addColorStop(0.5, 'rgba(242, 222, 212, 0.34)');
    grad.addColorStop(1, 'rgba(242, 222, 212, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, ty - S * 0.032, S, S * 0.064);
  }

  // Delicate branching subserosal capillaries
  ctx.strokeStyle = 'rgba(140, 26, 22, 0.28)';
  ctx.lineWidth = Math.max(0.9, 1.3 * (S / 1024));
  for (let i = 0; i < 48; i++) {
    let vx = Math.random() * S, vy = Math.random() * S;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 6; s++) {
      vx += (Math.random() - 0.5) * 48 * (S / 1024);
      vy += (Math.random() - 0.5) * 42 * (S / 1024);
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 1, 1);
}

function createColonNormalMap() {
  const { c, ctx } = makeTexCanvas();
  const S = c.width;
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, S, S);

  // Soft organic serosal dimpling (no harsh barcode stripes)
  for (let i = 0; i < 280; i++) {
    const x = Math.random() * S, y = Math.random() * S;
    const r = (10 + Math.random() * 24) * (S / 1024);
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, Math.random() > 0.5 ? 'rgba(140, 134, 255, 0.22)' : 'rgba(116, 122, 248, 0.22)');
    grad.addColorStop(1, 'rgba(128, 128, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  return sharpenTexture(tex, 1, 1);
}

// 8. Pancreatic Glandular Cobblestone Lobules Texture
function createPancreasTexture() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = '#d97b29';
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.fillStyle = '#e89443';
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024, r = 5 + Math.random() * 11;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(110, 40, 10, 0.42)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 700; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024, r = 6 + Math.random() * 10;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 3, 3);
}

function createPancreasNormalMap() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 800; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024, r = 6 + Math.random() * 10;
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
  return sharpenTexture(tex, 3, 3);
}

// 9. Small Intestine Mucosal Plicae Circulares Texture
function createSmallIntestineTexture() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = '#b84e40';
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.fillStyle = 'rgba(235, 140, 125, 0.45)';
  for (let y = 0; y < 1024; y += 22) {
    ctx.fillRect(0, y, 1024, 8);
  }
  ctx.fillStyle = 'rgba(80, 20, 15, 0.42)';
  for (let y = 0; y < 1024; y += 22) {
    ctx.fillRect(0, y + 8, 1024, 5);
  }

  // Microvascular mucosal loop arborization
  ctx.strokeStyle = 'rgba(215, 30, 20, 0.46)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 55; i++) {
    let vx = Math.random() * 1024, vy = Math.random() * 1024;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 4; s++) {
      vx += (Math.random() - 0.5) * 45;
      vy += (Math.random() - 0.3) * 35;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 1, 8);
}

// 1b. Deep Postural Muscle Texture (Rich Oxblood / Deep Myoglobin Burgundy)
function createMuscleDeepTexture() {
  const { c, ctx } = makeTexCanvas();
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#851618');
  grad.addColorStop(0.5, '#6e1012');
  grad.addColorStop(1, '#7a1416');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Micro-fibrils
  ctx.strokeStyle = 'rgba(235, 140, 140, 0.20)';
  ctx.lineWidth = 1.2;
  for (let y = 0; y < 1024; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.08) * 3);
    ctx.lineTo(1024, y + Math.sin(y * 0.06) * 3);
    ctx.stroke();
  }
  // Deep oxidative perimysium septa
  ctx.strokeStyle = 'rgba(50, 5, 7, 0.42)';
  ctx.lineWidth = 2.4;
  for (let y = 0; y < 1024; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.cos(y * 0.05) * 4);
    ctx.lineTo(1024, y + Math.sin(y * 0.04) * 4);
    ctx.stroke();
  }
  // Sarcomere transverse bands
  ctx.strokeStyle = 'rgba(235, 160, 160, 0.06)';
  ctx.lineWidth = 1.0;
  for (let x = 0; x < 1024; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 6, 6);
}

// 1c. Thin Sheet / Fascial / Mimetic Muscle Texture (Warm Rose-Crimson / Salmon Red)
function createMuscleSheetTexture() {
  const { c, ctx } = makeTexCanvas();
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#c73a36');
  grad.addColorStop(0.5, '#b42f2b');
  grad.addColorStop(1, '#c23531');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Fine radiating fascicles
  ctx.strokeStyle = 'rgba(255, 195, 195, 0.24)';
  ctx.lineWidth = 1.1;
  for (let y = 0; y < 1024; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.10) * 2.5);
    ctx.lineTo(1024, y + Math.sin(y * 0.07) * 2.5);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(110, 16, 14, 0.32)';
  ctx.lineWidth = 2.0;
  for (let y = 0; y < 1024; y += 12) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 6, 6);
}

// 1d. Tendons, Aponeuroses & Bursae Texture (Pearly Glistening Pinkish-Ivory Collagen)
function createTendonTexture() {
  const { c, ctx } = makeTexCanvas();
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#f2cbd0');
  grad.addColorStop(0.5, '#eec5cb');
  grad.addColorStop(1, '#f7d5d9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Type I collagen crimped wavy fibrils (dense glistening white streaks)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 1.4;
  for (let y = 0; y < 1024; y += 5) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.12) * 2.5);
    ctx.lineTo(1024, y + Math.sin(y * 0.09) * 2.5);
    ctx.stroke();
  }
  // Endotenon pinkish collagen bundle interstitial tracks
  ctx.strokeStyle = 'rgba(195, 138, 145, 0.30)';
  ctx.lineWidth = 2.0;
  for (let y = 0; y < 1024; y += 12) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.cos(y * 0.08) * 3);
    ctx.lineTo(1024, y + Math.cos(y * 0.06) * 3);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 5, 5);
}

const texMuscle = createMuscleTexture();
const texMuscleDeep = createMuscleDeepTexture();
const texMuscleSheet = createMuscleSheetTexture();
const texTendon = createTendonTexture();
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
const texSmallIntestine = createSmallIntestineTexture();

/* ──────────────────────────────────────────────────────────────
   4. PHOTOREALISTIC PBR SHADERS (MeshPhysicalMaterial with Wet Sheen)
   ────────────────────────────────────────────────────────────── */
const layers = {
  organs: new THREE.Group(),
  vessels: new THREE.Group(),
  nerves: new THREE.Group()
};
Object.values(layers).forEach(g => scene.add(g));

const allBoneMeshes = [];
const allMuscleMeshes = [];
const allOrganMeshes = [];
const allInteractiveMeshes = [];
const searchableItems = [];

const mats = {
  // Cortical Bone PBR
  bone: new THREE.MeshPhysicalMaterial({
    map: texBone,
    color: 0xf3ede3,
    roughness: 0.36,
    metalness: 0.03,
    clearcoat: 0.25,
    clearcoatRoughness: 0.20,
    side: THREE.DoubleSide
  }),
  // 1. Superficial Power / Locomotor Muscles (Vibrant Carmine Crimson)
  muscleSuperficial: new THREE.MeshPhysicalMaterial({
    map: texMuscle,
    normalMap: normMuscle,
    normalScale: new THREE.Vector2(0.18, 0.18),
    color: 0xffffff,
    roughness: 0.42,
    metalness: 0.0,
    clearcoat: 0.34,
    clearcoatRoughness: 0.28,
    sheen: 0.52,
    sheenColor: 0xe04f4f,
    side: THREE.DoubleSide
  }),
  // 2. Deep Postural / Type I Slow-Twitch Muscles (Deep Oxblood / Mahogany Burgundy)
  muscleDeep: new THREE.MeshPhysicalMaterial({
    map: texMuscleDeep,
    normalMap: normMuscle,
    normalScale: new THREE.Vector2(0.20, 0.20),
    color: 0xffffff,
    roughness: 0.38,
    metalness: 0.0,
    clearcoat: 0.36,
    clearcoatRoughness: 0.26,
    sheen: 0.46,
    sheenColor: 0xa82424,
    side: THREE.DoubleSide
  }),
  // 3. Fascial / Mimetic & Flat Sheet Muscles (Warm Rose-Crimson / Salmon-Red)
  muscleSheet: new THREE.MeshPhysicalMaterial({
    map: texMuscleSheet,
    normalMap: normMuscle,
    normalScale: new THREE.Vector2(0.16, 0.16),
    color: 0xffffff,
    roughness: 0.44,
    metalness: 0.0,
    clearcoat: 0.30,
    clearcoatRoughness: 0.30,
    sheen: 0.48,
    sheenColor: 0xe56060,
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
  muscle: null,
  // Systemic Arterial Crimson
  artery: new THREE.MeshPhysicalMaterial({
    color: 0xb91c1c,
    roughness: 0.28,
    metalness: 0.02,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    emissive: 0x220202
  }),
  // Systemic Venous Azure
  vein: new THREE.MeshPhysicalMaterial({
    color: 0x1d4ed8,
    roughness: 0.32,
    metalness: 0.02,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    emissive: 0x050e28
  }),
  // Peripheral Nerve Fiber
  nerve: new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.32,
    metalness: 0.02,
    emissive: 0x241804
  }),
  // Ghost Silhouette Material
  ghost: new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.6,
    metalness: 0.05,
    transparent: true,
    opacity: 0.16,
    depthWrite: false
  })
};
mats.muscle = mats.muscleSuperficial;

/* ──────────────────────────────────────────────────────────────
   5. LOCAL DRACO & GLTF ENGINE
   ────────────────────────────────────────────────────────────── */
const loadBar = document.getElementById('load-bar');
const loadMsg = document.getElementById('load-msg');
const loaderOverlay = document.getElementById('loader-overlay');

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('./draco/');
dracoLoader.preload();

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

/* ──────────────────────────────────────────────────────────────
   6. LOAD BODY.GLB (LAYER CLASSIFICATION FOR SUSPENDED PEELING)
   ────────────────────────────────────────────────────────────── */
// Regexes for anatomical depth assignment
const superficialRegex = /pectoralis major|platysma|rectus abdominis|external abdominal oblique|trapezius|latissimus dorsi|deltoid|gluteus maximus|tensor fasciae|rectus femoris|sartorius|gracilis|gastrocnemius|tibialis anterior|biceps brachii|triceps brachii|brachioradialis|sternocleidomastoid|zygomaticus|epicranial|frontalis|occipitalis/i;
const intermediateRegex = /pectoralis minor|internal abdominal oblique|rhomboid|serratus|brachialis|pronator teres|flexor carpi|extensor carpi|vastus lateralis|vastus medialis|semitendinosus|semimembranosus|soleus|extensor digitorum|fibularis|peroneus|gluteus medius/i;

// Anatomical tissue categorization regexes
const tendonRegex = /tendon|aponeuro|bursa|sheath|linea alba|ring|tarsus|fascia|retinac|ligament|tract/i;
const deepMuscleRegex = /multifi|rotator|interspin|intertrans|spinalis|longissimus|iliocost|semispin|psoas|iliacus|piriform|obturat|gemell|quadratus fem|pectineus|subscapul|infraspin|supraspin|teres minor|soleus|intercost|levator.*cost|longus colli|longus cap|scalene|transvers.*thorac|diaphragm/i;
const sheetMuscleRegex = /oblique|transverse abdom|pyramidal|frontalis|occipitalis|orbicularis|zygomatic|buccinat|risorius|depressor|levator labii|mentalis|nasalis|procerus|platysma|sternohyoid|sternothyr|omohyoid|thyrohyoid|lumbrical|interossei|thenar|hypothenar|pronator quadr|serratus|pectoralis minor/i;

function loadBodyModel() {
  loadMsg.textContent = 'Preparing anatomical structures…';
  loadBar.style.width = '35%';

  // Mount sculpted visceral organs (Brain, Colon, Small Intestine, Pancreas, Spleen, Thyroid, Bladder)
  // and full cardiovascular trees immediately so they are available right away!
  buildSculptedVisceralOrgans();
  ensureNeurovascularSystem();

  // Initialize Arterial Pulse Engine with physiological Wiggers ejection waveform at 75 BPM
  if (!arterialPulseEngine) {
    arterialPulseEngine = new ArterialPulseEngine({
      scene: scene,
      layers: layers,
      arteryMaterial: mats.artery,
      bpm: 75,
      pulseIntensity: 1.0,
      windkesselCompliance: 0.0006,
      THREE: THREE
    });
  }

  gltfLoader.load(`./models/body.glb?v=2.2`, gltf => {
    loadBar.style.width = '70%';
    loadMsg.textContent = 'Preparing muscle layers…';

    const rootScene = gltf.scene;
    scene.add(rootScene);

    const rawMeshes = [];
    rootScene.traverse(child => {
      if (child.isMesh) rawMeshes.push(child);
    });

    console.log(`Unpacked ${rawMeshes.length} meshes from body.glb.`);
    const smoothedBodyGeos = new Set();
    const taubinIters = isMobileDevice ? 1 : 2;
    const tSmooth0 = performance.now();

    rawMeshes.forEach(child => {
      const extras = child.userData || {};
      const nodeName = child.name || '';
      const fullName = (extras.name || nodeName).trim();
      
      // Strict Bone Classification
      const isBone = (extras.type === 'bone');

      // Repair split-vertex flat/faceted triangle soup & smooth organic silhouettes
      if (child.geometry && !smoothedBodyGeos.has(child.geometry.uuid)) {
        smoothedBodyGeos.add(child.geometry.uuid);
        const vCount = child.geometry.attributes?.position?.count || 0;
        if (isBone) {
          // Preserve crisp osteological crests/articular borders while rounding diaphyses
          computeWeldedSmoothNormals(child.geometry, { precision: 1e4, creaseDeg: 72 });
        } else if (vCount > 0 && vCount <= 18000) {
          // Volume-preserving Taubin fairing + welded smooth normals (eliminates origami facets!)
          taubinSmoothGeometry(child.geometry, {
            iterations: taubinIters,
            lambda: 0.42,
            mu: -0.45,
            precision: 1e4,
            creaseDeg: 180
          });
        } else {
          computeWeldedSmoothNormals(child.geometry, { precision: 1e4, creaseDeg: 180 });
        }
      }
      child.castShadow = true;
      child.receiveShadow = true;

      // Layer Stratification for Floating Dissection:
      // Layer 3 = Superficial (floats farthest out into the air)
      // Layer 2 = Intermediate (floats middle distance)
      // Layer 1 = Deep (remains attached to skeleton)
      let muscleLayer = 1;
      const combinedName = `${fullName} ${nodeName}`;
      if (superficialRegex.test(combinedName)) {
        muscleLayer = 3;
      } else if (intermediateRegex.test(combinedName)) {
        muscleLayer = 2;
      }

      // Compute outward radial explosion vector relative to spine axis (0, Y, -0.015)
      child.geometry.computeBoundingBox();
      const center = new THREE.Vector3();
      child.geometry.boundingBox.getCenter(center);
      child.localToWorld(center);

      const dx = center.x - 0.0;
      const dz = center.z - (-0.015);
      const radDist = Math.hypot(dx, dz) || 1.0;
      const outwardVector = new THREE.Vector3(dx / radDist, 0.04, dz / radDist);

      let chosenMat = mats.bone;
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
        originalMaterial: chosenMat
      };

      child.material = child.userData.originalMaterial;

      if (isBone) {
        allBoneMeshes.push(child);
        allInteractiveMeshes.push(child);
        searchableItems.push({ name: child.userData.name, system: 'Skeletal System', type: 'bone', mesh: child });
      } else {
        allMuscleMeshes.push(child);
        allInteractiveMeshes.push(child);
        searchableItems.push({ name: child.userData.name, system: 'Muscular System', type: 'muscle', mesh: child });
      }
    });

    console.log(`Loaded complete anatomy: ${allBoneMeshes.length} bones, ${allMuscleMeshes.length} muscles (smooth pass: ${Math.round(performance.now() - tSmooth0)}ms).`);
    loadBar.style.width = '100%';
    
    // Instantly reveal the full 3D interactive human body!
    finishSceneLoading();

    // Asynchronously stream in visceral organs without blocking user interaction!
    loadOrganModels();
  }, progress => {
    if (progress.total) {
      const pct = Math.round((progress.loaded / progress.total) * 40) + 20;
      loadBar.style.width = `${pct}%`;
      loadMsg.textContent = `Loading Anatomy Models (${pct}%)...`;
    }
  }, err => {
    console.error('Error loading body.glb:', err);
    loadingError('The body model could not be loaded. Check your connection and retry.');
  });
}

/* ──────────────────────────────────────────────────────────────
   7. LOAD VISCERAL ORGANS WITH ENHANCED HIGH-DEFINITION SHADERS
   ────────────────────────────────────────────────────────────── */
const organConfigs = [
  {
    id: 'heart',
    file: 'heart.glb',
    targetPos: new THREE.Vector3(0.015, 1.295, 0.022),
    exactScale: 0.115 / 3.21,
    rot: new THREE.Euler(0, 0, 0),
    centerOffset: null
  },
  {
    id: 'lungs',
    file: 'lung.glb',
    targetPos: new THREE.Vector3(0.000, 1.305, -0.008),
    exactScale: 0.180 / 15.58,
    rot: new THREE.Euler(0, 0, 0),
    centerOffset: new THREE.Vector3(0.21, 4.58, -3.83)
  },
  {
    id: 'liver',
    file: 'liver.glb',
    targetPos: new THREE.Vector3(-0.045, 1.205, 0.018), // Right Hypochondrium
    exactScale: 0.165 / 2.35,
    rot: new THREE.Euler(Math.PI / 2, 0, 0),
    scaleInvertX: true,
    centerOffset: null
  },
  {
    id: 'stomach',
    file: 'stomach.glb',
    targetPos: new THREE.Vector3(0.042, 1.170, 0.020), // Left Hypochondrium
    exactScale: 0.115 / 31.37,
    rot: new THREE.Euler(0, 0, 0),
    centerOffset: new THREE.Vector3(-0.07, -1.26, 0.21)
  },
  {
    id: 'kidney',
    file: 'kidney.glb',
    targetPos: new THREE.Vector3(-0.055, 1.085, -0.035), // Right Kidney
    exactScale: 0.100 / 4.51,
    rot: new THREE.Euler(-Math.PI / 2, 0, 0),
    centerOffset: null
  }
];

let beatingHeartGroup = null;

function loadOrganModels() {
  function refreshOrgans() {
    studio.landmarks.reload();
    studio.search.refresh();
    applyVisibility();
  }

  organConfigs.forEach(cfg => {
    gltfLoader.load(`./models/${cfg.file}?v=2.2`, gltf => {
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
      const smoothedOrganGeos = new Set();
      rawModel.traverse(child => {
        if (child.isMesh) {
          if (child.geometry && !smoothedOrganGeos.has(child.geometry.uuid)) {
            smoothedOrganGeos.add(child.geometry.uuid);
            const vCount = child.geometry.attributes?.position?.count || 0;
            // Preserve smooth baked normals & weld UV seams (avoid destructive blind computeVertexNormals!)
            if (!child.geometry.attributes.normal || (!isMobileDevice && vCount <= 90000)) {
              computeWeldedSmoothNormals(child.geometry, { precision: 1e4, creaseDeg: 180 });
            }
          }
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
            sharpenTexture(physMat.map);
          }
          if (physMat.normalMap) {
            sharpenTexture(physMat.normalMap);
          }
          if (physMat.roughnessMap) {
            sharpenTexture(physMat.roughnessMap);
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

      const organUserData = {
        id: rawModel.uuid,
        atlasKey: cfg.id,
        name: ATLAS_DB[cfg.id]?.name || cfg.id,
        type: 'organ'
      };
      rawModel.userData = organUserData;
      wrapper.userData = organUserData;

      if (cfg.id === 'heart') beatingHeartGroup = wrapper;

      layers.organs.add(wrapper);
      searchableItems.push({ name: ATLAS_DB[cfg.id]?.name || cfg.id, system: 'Visceral Organs', type: 'organ', mesh: rawModel, atlasKey: cfg.id });

      // Left Kidney in left renal bed (T12-L3)
      if (cfg.id === 'kidney') {
        const leftKidneyWrap = wrapper.clone();
        leftKidneyWrap.position.set(0.055, 1.108, -0.035);
        leftKidneyWrap.scale.x = -wrapper.scale.x;
        leftKidneyWrap.userData = {
          atlasKey: 'kidney',
          name: 'Left Kidney (Ren Sinister)',
          type: 'organ'
        };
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

      refreshOrgans();
    }, undefined, err => {
      console.warn(`Could not load ${cfg.file}:`, err);
      notify(`Could not load ${cfg.id}. Reload the atlas to retry.`);
    });
  });
}

/* ──────────────────────────────────────────────────────────────
   8. SCULPT COMPLETE VISCERAL ORGANS WITH HIGH-DEFINITION DETAIL
   ────────────────────────────────────────────────────────────── */
function smoothstepRange(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildSculptedVisceralOrgans() {
  // 1. BRAIN, CEREBELLUM & CONTINUOUS LOFTED BRAINSTEM (inside neurocranium, Y = 1.54 to 1.72)
  const brainGrp = new THREE.Group();
  const brainMat = new THREE.MeshPhysicalMaterial({
    map: texBrain,
    normalMap: normBrain,
    normalScale: new THREE.Vector2(0.85, 0.85),
    color: 0xffffff,
    roughness: 0.34,
    clearcoat: 0.82,           // Moist pia-arachnoid membrane sheen
    clearcoatRoughness: 0.16,
    sheen: 0.40,
    sheenColor: 0xffb5b5
  });

  // Sculpt Left and Right Cerebral Hemispheres with smooth organic domain-warped gyri/sulci
  const brainSegW = isMobileDevice ? 52 : 72;
  const brainSegH = isMobileDevice ? 40 : 56;
  [-1, 1].forEach(side => {
    const hemiGeo = new THREE.SphereGeometry(0.045, brainSegW, brainSegH);
    hemiGeo.scale(0.76, 0.94, 1.32);

    const p = hemiGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i);
      let y = p.getY(i);
      let z = p.getZ(i);
      const sx = side * x;

      // Tightly approximate falx cerebri medial fissure (soft rounded curve, NO giant flat gap!)
      const fissureMask = 1.0 - smoothstepRange(-0.022, -0.002, sx);
      if (fissureMask > 0) {
        const targetSx = -0.0170 + Math.max(0, sx + 0.0170) * 0.45;
        x = side * (sx * (1 - fissureMask) + targetSx * fissureMask);
      }

      // Smooth frontal tapering & gentle occipital rounding
      const antMask = smoothstepRange(0.015, 0.062, z);
      x *= (1.0 - 0.16 * antMask);
      y *= (1.0 - 0.08 * antMask);

      // Temporal lobe smooth anterior-inferior bulge (lateral & inferior)
      const tempMask =
        smoothstepRange(0.005, -0.025, y) *
        smoothstepRange(-0.025, 0.018, z) *
        smoothstepRange(0.048, 0.018, z) *
        smoothstepRange(0.008, 0.028, sx);
      y -= 0.0075 * tempMask;
      x += side * 0.0038 * tempMask;

      // Subtle Sylvian (lateral) fissure indentation
      const sylvianDist = Math.abs((y + 0.004) - (z - 0.005) * -0.28);
      const sylvianMask =
        (1.0 - smoothstepRange(0.002, 0.011, sylvianDist)) *
        smoothstepRange(-0.010, 0.028, z) *
        smoothstepRange(0.012, 0.032, sx);

      // Domain-warped organic multi-octave cortical gyri (rounded ridges, pinched sulci)
      const wx = x * 52 + 0.55 * Math.sin(z * 48 + y * 36);
      const wy = y * 50 + 0.55 * Math.cos(x * 54 - z * 42);
      const wz = z * 46 + 0.55 * Math.sin(y * 52 + x * 44);
      const ridge1 = 1.0 - Math.abs(Math.sin(wx + 0.7 * Math.cos(wy)) * Math.cos(wz + 0.6 * Math.sin(wx)));
      const ridge2 = 1.0 - Math.abs(Math.sin(wz * 1.45 - wy * 1.2) * Math.cos(wx * 1.35 + wz * 0.9));
      const gyriDepth = (0.0024 * Math.pow(ridge1, 1.3) + 0.0011 * Math.pow(ridge2, 1.4)) * (1.0 - 0.65 * fissureMask);
      const totalDisp = gyriDepth - 0.0038 * sylvianMask;

      const rLen = Math.hypot(x, y, z) || 1;
      p.setXYZ(i, x + (x / rLen) * totalDisp, y + (y / rLen) * totalDisp, z + (z / rLen) * totalDisp);
    }
    computeWeldedSmoothNormals(hemiGeo, { precision: 1e5, creaseDeg: 180 });

    const hemi = new THREE.Mesh(hemiGeo, brainMat);
    hemi.position.set(side * 0.0185, 1.635, -0.012);
    hemi.castShadow = true;
    hemi.receiveShadow = true;
    brainGrp.add(hemi);

    // Cerebellar hemisphere with smooth fine horizontal folia grooves
    const cerebGeo = new THREE.SphereGeometry(0.0225, isMobileDevice ? 36 : 52, isMobileDevice ? 28 : 40);
    cerebGeo.scale(0.94, 0.76, 0.88);
    const cp = cerebGeo.attributes.position;
    for (let i = 0; i < cp.count; i++) {
      const cx = cp.getX(i), cy = cp.getY(i), cz = cp.getZ(i);
      const rLen = Math.hypot(cx, cy, cz) || 1;
      const folia = 0.00085 * Math.sin(cy * 260 + 0.35 * Math.cos(cx * 90));
      const disp = folia * (0.4 + 0.6 * smoothstepRange(0.002, 0.016, Math.abs(cx)));
      cp.setXYZ(i, cx + (cx / rLen) * disp, cy + (cy / rLen) * disp, cz + (cz / rLen) * disp);
    }
    computeWeldedSmoothNormals(cerebGeo, { precision: 1e5, creaseDeg: 180 });
    const cerebMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9b3b8,
      roughness: 0.36,
      clearcoat: 0.78,
      clearcoatRoughness: 0.17,
      sheen: 0.35,
      sheenColor: 0xf4c7ce
    });
    const cereb = new THREE.Mesh(cerebGeo, cerebMat);
    cereb.position.set(side * 0.0205, 1.580, -0.047);
    cereb.castShadow = true;
    brainGrp.add(cereb);
  });

  // Central Cerebellar Vermis blending both cerebellar hemispheres smoothly
  const vermisMat = new THREE.MeshPhysicalMaterial({ color: 0xd4aab0, roughness: 0.37, clearcoat: 0.76, clearcoatRoughness: 0.18 });
  const vermisGeo = buildOrganicTube(THREE, [
    [0, 1.594, -0.042],
    [0, 1.585, -0.056],
    [0, 1.572, -0.053],
    [0, 1.566, -0.040]
  ], { rStart: 0.0065, rEnd: 0.006, radialSegs: 14, tubularSegs: 18, capStart: true, capEnd: true, modulateFn: (u) => 1 + 0.06 * Math.sin(u * Math.PI * 16), recomputeNormals: true });
  brainGrp.add(new THREE.Mesh(vermisGeo, vermisMat));

  // Corpus Callosum smooth arch bridging seamlessly inside both hemispheres
  const ccMat = new THREE.MeshPhysicalMaterial({ color: 0xefd8cf, roughness: 0.33, clearcoat: 0.72, clearcoatRoughness: 0.18 });
  const ccGeo = buildOrganicTube(THREE, [
    [0, 1.618, 0.016],
    [0, 1.630, 0.004],
    [0, 1.631, -0.014],
    [0, 1.620, -0.029]
  ], {
    rStart: 0.0055, rEnd: 0.0062, radialSegs: 14, tubularSegs: 22,
    radiusFn: (t) => 0.0062 - 0.0014 * Math.sin(t * Math.PI),
    capStart: true, capEnd: true, recomputeNormals: true
  });
  const ccMesh = new THREE.Mesh(ccGeo, ccMat);
  ccMesh.scale.set(3.2, 1.0, 1.0);
  brainGrp.add(ccMesh);

  // Continuous Organic Sculpted Brainstem: Midbrain -> bulging anterior Pons -> Medulla -> C1
  const stemMat = new THREE.MeshPhysicalMaterial({ color: 0xe8c7c0, roughness: 0.31, clearcoat: 0.78, clearcoatRoughness: 0.15, sheen: 0.3, sheenColor: 0xffd5cc });
  const stemGeo = buildOrganicTube(THREE, [
    [0, 1.602, -0.015],
    [0, 1.584, -0.019],
    [0, 1.569, -0.023],
    [0, 1.554, -0.025],
    [0, 1.538, -0.025]
  ], {
    radialSegs: 20,
    tubularSegs: 32,
    capStart: true,
    capEnd: true,
    radiusFn: (t) => {
      // Midbrain wider -> smooth anterior pontine bulge around t=0.35 -> tapered medulla
      const base = 0.0096 * (1 - t) + 0.0062 * t;
      const pons = 0.0048 * Math.exp(-Math.pow((t - 0.34) / 0.17, 2));
      const medulla = 0.0016 * Math.exp(-Math.pow((t - 0.72) / 0.14, 2));
      return base + pons + medulla;
    },
    modulateFn: (u, theta) => {
      // Bulge pons gently anteriorly (+Z) so brainstem reads anatomically in profile
      const ponsMask = Math.exp(-Math.pow((u - 0.34) / 0.17, 2));
      return 1.0 + 0.18 * ponsMask * Math.max(0, Math.sin(theta));
    },
    recomputeNormals: true
  });
  const stemMesh = new THREE.Mesh(stemGeo, stemMat);
  stemMesh.castShadow = true;
  brainGrp.add(stemMesh);

  brainGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'brain', name: 'Brain (Encephalon & Cerebrum)', system: 'Nervous System', type: 'organ', originalMaterial: c.material };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(brainGrp);
  searchableItems.push({ name: 'Brain (Encephalon)', system: 'Central Nervous System', type: 'organ', mesh: brainGrp, atlasKey: 'brain' });

  // 2. SPLEEN (Smooth curved wedge with Gaussian concave hilum & soft anterior crenations)
  const spleenGeo = new THREE.SphereGeometry(0.032, 44, 34);
  spleenGeo.scale(0.62, 1.30, 0.84);
  const spos = spleenGeo.attributes.position;
  for (let i = 0; i < spos.count; i++) {
    let x = spos.getX(i);
    let y = spos.getY(i);
    let z = spos.getZ(i);

    // Smooth concave visceral surface (zero hard step crease!)
    const medMask = smoothstepRange(0.004, -0.016, x);
    const hilumPocket = Math.exp(-Math.pow(y / 0.016, 2) - Math.pow(z / 0.012, 2));
    x -= 0.0065 * medMask * (0.45 + 0.55 * hilumPocket);

    // Gentle organic convexity on diaphragmatic surface & curved ends
    z += 0.004 * Math.sin((y / 0.045) * Math.PI * 0.5);

    // Soft rounded splenic notches along anterior-superior border
    const notchMask = smoothstepRange(0.006, 0.022, z) * smoothstepRange(-0.008, 0.028, y);
    z -= 0.0028 * notchMask * (0.5 + 0.5 * Math.sin(y * 190));

    spos.setXYZ(i, x, y, z);
  }
  computeWeldedSmoothNormals(spleenGeo, { precision: 1e5, creaseDeg: 180 });

  const spleenMat = new THREE.MeshPhysicalMaterial({
    color: 0x52142b,
    roughness: 0.27,
    clearcoat: 0.92,           // Glossy splenic capsule
    clearcoatRoughness: 0.11,
    sheen: 0.45,
    sheenColor: 0x8d2447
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

  // 3. PANCREAS (CONTINUOUS ORGANIC LOFT) WITH CAPPED DUODENAL C-LOOP
  const pancGrp = new THREE.Group();

  // Duodenal C-Loop framing pancreatic head (smooth capped Bishop tube with circular plicae ripples)
  const duodPts = [
    new THREE.Vector3(0.006, 1.164, 0.020),
    new THREE.Vector3(-0.025, 1.156, 0.022),
    new THREE.Vector3(-0.036, 1.121, 0.020),
    new THREE.Vector3(-0.022, 1.095, 0.016),
    new THREE.Vector3(0.005, 1.100, 0.014),
    new THREE.Vector3(0.018, 1.114, 0.012)
  ];
  const duodGeo = buildOrganicTube(THREE, duodPts, {
    rStart: 0.0094,
    rEnd: 0.0086,
    tubularSegs: 48,
    radialSegs: 20,
    capStart: true,
    capEnd: true,
    capRings: 5,
    modulateFn: (u) => 1.0 + 0.045 * Math.sin(u * Math.PI * 24),
    recomputeNormals: true
  });
  const duodMat = new THREE.MeshPhysicalMaterial({
    map: texSmallIntestine,
    color: 0xffffff,
    roughness: 0.32,
    clearcoat: 0.86,
    clearcoatRoughness: 0.15,
    sheen: 0.30,
    sheenColor: 0xffc0b0
  });
  const duodMesh = new THREE.Mesh(duodGeo, duodMat);
  duodMesh.castShadow = true;
  pancGrp.add(duodMesh);

  // Pancreas: Single continuous lofted Head -> Neck -> Body -> Tail (smooth rounded ends + subtle lobulation!)
  const pancMat = new THREE.MeshPhysicalMaterial({
    map: texPancreas,
    normalMap: normPancreas,
    normalScale: new THREE.Vector2(0.85, 0.85),
    color: 0xffffff,
    roughness: 0.35,
    clearcoat: 0.80,
    clearcoatRoughness: 0.17,
    sheen: 0.32,
    sheenColor: 0xffe0b2
  });

  const pancPts = [
    new THREE.Vector3(-0.020, 1.112, 0.017), // Inferior head / uncinate base
    new THREE.Vector3(-0.018, 1.132, 0.016), // Pancreatic head
    new THREE.Vector3(0.001, 1.142, 0.014),  // Neck
    new THREE.Vector3(0.025, 1.157, 0.003),  // Body
    new THREE.Vector3(0.048, 1.174, -0.011), // Distal body
    new THREE.Vector3(0.062, 1.186, -0.020)  // Tail reaching splenic hilum
  ];
  const pancGeo = buildOrganicTube(THREE, pancPts, {
    tubularSegs: 48,
    radialSegs: 20,
    capStart: true,
    capEnd: true,
    capRings: 5,
    radiusFn: (t) => {
      const head = 0.0098 * Math.exp(-Math.pow((t - 0.14) / 0.18, 2));
      const base = 0.0096 * (1 - t) + 0.0042 * t;
      const tailRound = t > 0.88 ? 1.0 - 0.25 * smoothstepRange(0.88, 1.0, t) : 1.0;
      return (base + head) * tailRound;
    },
    modulateFn: (u, theta) => {
      const lobule = 0.055 * Math.sin(u * Math.PI * 20 + Math.cos(theta * 3)) * Math.cos(theta * 2 + u * 18);
      return 1.0 + lobule;
    },
    recomputeNormals: true
  });
  const pancMesh = new THREE.Mesh(pancGeo, pancMat);
  pancMesh.castShadow = true;
  pancGrp.add(pancMesh);

  pancGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'pancreas', name: 'Pancreas & Duodenum (Endocrine & Exocrine)', system: 'Digestive System', type: 'organ', originalMaterial: c.material };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(pancGrp);
  searchableItems.push({ name: 'Pancreas', system: 'Digestive System', type: 'organ', mesh: pancGrp, atlasKey: 'pancreas' });

  // 4. THYROID GLAND (SCULPTED TEARDROP LOBES & CURVED ISTHMUS) WITH CAPPED TRACHEAL RINGS
  const thyrGrp = new THREE.Group();
  const trachMat = new THREE.MeshPhysicalMaterial({ color: 0x93c5fd, roughness: 0.28, clearcoat: 0.72, clearcoatRoughness: 0.18 });
  const fibroMat = new THREE.MeshPhysicalMaterial({ color: 0xd9c7c4, roughness: 0.42, clearcoat: 0.38 });

  // Smooth C-shaped hyaline tracheal cartilage rings with rounded hemispherical tips (zero flat sawed ends!)
  for (let r = 0; r < 6; r++) {
    const ry = 1.436 + r * 0.0062;
    const ringPts = [];
    for (let k = 0; k <= 8; k++) {
      const ang = -Math.PI * 0.68 + (k / 8) * Math.PI * 1.36; // Open posteriorly (+Z is front)
      ringPts.push([Math.sin(ang) * 0.0094, ry, 0.018 + Math.cos(ang) * 0.0094]);
    }
    const ringGeo = buildOrganicTube(THREE, ringPts, {
      rStart: 0.0020, rEnd: 0.0020, tubularSegs: 20, radialSegs: 12,
      capStart: true, capEnd: true, capRings: 3, recomputeNormals: true
    });
    thyrGrp.add(new THREE.Mesh(ringGeo, trachMat));
  }

  // Fibromuscular posterior tracheal core (recessed cleanly inside cartilage rings)
  const trachCoreGeo = buildOrganicTube(THREE, [
    [0, 1.434, 0.018],
    [0, 1.454, 0.018],
    [0, 1.473, 0.018]
  ], { rStart: 0.0085, rEnd: 0.0089, tubularSegs: 16, radialSegs: 20, capStart: true, capEnd: true, capRings: 2 });
  thyrGrp.add(new THREE.Mesh(trachCoreGeo, fibroMat));

  // Subtle cricoid cartilage ring just above tracheal rings
  const cricoidPts = [];
  for (let k = 0; k <= 12; k++) {
    const ang = (k / 12) * Math.PI * 2;
    cricoidPts.push([Math.sin(ang) * 0.0099, 1.474, 0.018 + Math.cos(ang) * 0.0099]);
  }
  const cricoidGeo = buildOrganicTube(THREE, cricoidPts, {
    rStart: 0.0025, rEnd: 0.0025, closed: true, tubularSegs: 28, radialSegs: 12,
    capStart: false, capEnd: false, recomputeNormals: true
  });
  thyrGrp.add(new THREE.Mesh(cricoidGeo, trachMat));

  const thyrMat = new THREE.MeshPhysicalMaterial({
    color: 0xa63f2c,
    roughness: 0.30,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    sheen: 0.42,
    sheenColor: 0xf59e7a
  });

  // Sculpted organic teardrop/almond Thyroid Lobes via LatheGeometry (replaces sharp ConeGeometry!)
  const lobeProfile = [
    new THREE.Vector2(0.0002, -0.016),
    new THREE.Vector2(0.0052, -0.0138),
    new THREE.Vector2(0.0088, -0.0092),
    new THREE.Vector2(0.0098, -0.0030),
    new THREE.Vector2(0.0086,  0.0040),
    new THREE.Vector2(0.0058,  0.0110),
    new THREE.Vector2(0.0026,  0.0155),
    new THREE.Vector2(0.0002,  0.0172)
  ];
  const lobeGeoBase = new THREE.LatheGeometry(lobeProfile, 28);
  lobeGeoBase.scale(0.88, 1.0, 0.72);
  computeWeldedSmoothNormals(lobeGeoBase, { precision: 1e5, creaseDeg: 180 });

  [-1, 1].forEach(side => {
    const lobe = new THREE.Mesh(lobeGeoBase, thyrMat);
    lobe.position.set(side * 0.0128, 1.456, 0.0235);
    lobe.rotation.set(0.14, side * -0.45, side * -0.14);
    lobe.castShadow = true;
    thyrGrp.add(lobe);
  });

  // Smooth curved anterior isthmus wrapping around tracheal rings (centered before scaling!)
  const isthGeo = buildOrganicTube(THREE, [
    [-0.0125, 0.0008, -0.0038],
    [-0.0055, 0.0000,  0.0006],
    [ 0.0000, -0.0005, 0.0014],
    [ 0.0055, 0.0000,  0.0006],
    [ 0.0125, 0.0008, -0.0038]
  ], {
    radialSegs: 16, tubularSegs: 24, capStart: true, capEnd: true,
    radiusFn: (t) => 0.0056 - 0.0009 * Math.sin(t * Math.PI),
    recomputeNormals: true
  });
  isthGeo.scale(1.0, 1.32, 0.72);
  computeWeldedSmoothNormals(isthGeo, { precision: 1e5, creaseDeg: 180 });
  const isth = new THREE.Mesh(isthGeo, thyrMat);
  isth.position.set(0, 1.450, 0.0282);
  isth.castShadow = true;
  thyrGrp.add(isth);

  // Smooth organic rounded pyramidal lobe (replaces sharp ConeGeometry!)
  const pyrGeo = buildOrganicTube(THREE, [
    [-0.0028, 1.453, 0.0285],
    [-0.0025, 1.462, 0.0282],
    [-0.0018, 1.471, 0.0270]
  ], {
    rStart: 0.0034, rEnd: 0.0014, radialSegs: 12, tubularSegs: 14,
    capStart: true, capEnd: true, recomputeNormals: true
  });
  const pyr = new THREE.Mesh(pyrGeo, thyrMat);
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

  // 5. URINARY BLADDER (SMOOTH PYRIFORM DOME) & CAPPED BILATERAL URETERS
  const bladGrp = new THREE.Group();
  const bladGeo = new THREE.SphereGeometry(0.028, 40, 32);
  bladGeo.scale(1.12, 0.88, 1.04);
  const bladBpos = bladGeo.attributes.position;
  for (let i = 0; i < bladBpos.count; i++) {
    let x = bladBpos.getX(i);
    let y = bladBpos.getY(i);
    let z = bladBpos.getZ(i);
    // Smooth anterior apex tilt & gentle inferior trigone taper (no hard if-crease!)
    const topMask = smoothstepRange(-0.005, 0.024, y);
    const antMask = smoothstepRange(-0.01, 0.025, z);
    z += 0.0055 * topMask * antMask;
    const baseTaper = 1.0 - 0.18 * smoothstepRange(0.0, -0.025, y);
    x *= baseTaper;
    z *= baseTaper;
    bladBpos.setXYZ(i, x, y, z);
  }
  computeWeldedSmoothNormals(bladGeo, { precision: 1e5, creaseDeg: 180 });

  const bladMat = new THREE.MeshPhysicalMaterial({
    color: 0xc2410c,
    roughness: 0.29,
    clearcoat: 0.90,           // Glossy transitional urothelial fluid sheen
    clearcoatRoughness: 0.12,
    sheen: 0.42,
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
    const ureterGeo = buildOrganicTube(THREE, ureterPts, {
      tubularSegs: 36, radialSegs: 12, capStart: true, capEnd: true,
      radiusFn: (t) => 0.0024 + 0.0014 * Math.exp(-Math.pow(t / 0.16, 2)) + 0.0008 * Math.exp(-Math.pow((t - 1) / 0.12, 2)),
      recomputeNormals: true
    });
    const ureterMesh = new THREE.Mesh(ureterGeo, bladMat);
    ureterMesh.castShadow = true;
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

  // 6. LARGE INTESTINE & COLON (SMOOTH HAUSTRATIONS, WELDED SEAMS, CLOSED CECUM & TAPERED APPENDIX)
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
  const colonGeo = buildOrganicTube(THREE, colonPts, {
    tubularSegs: isMobileDevice ? 120 : 168,
    radialSegs: isMobileDevice ? 18 : 24,
    capStart: true,
    capEnd: true,
    capRings: 5,
    radiusFn: (u) => {
      // Naturally broader cecum/ascending colon -> gentler narrowing toward sigmoid
      return 0.0162 * (1 - 0.24 * u);
    },
    modulateFn: (u, theta) => {
      const haustraWave = Math.sin(u * Math.PI * 30);
      const pouch = 1.0 + Math.pow(Math.max(0, haustraWave), 0.72) * 0.28 - Math.pow(Math.max(0, -haustraWave), 0.8) * 0.14;
      const taenia = 1.0 - 0.16 * Math.pow(Math.cos(1.5 * theta), 2);
      // Blend out haustra smoothly at rounded closed ends
      const endFade = Math.sin(Math.min(1, Math.max(0, u)) * Math.PI);
      const eff = 1.0 + (pouch * taenia - 1.0) * smoothstepRange(0, 0.08, endFade);
      return eff;
    },
    recomputeNormals: true
  });

  const colonMat = new THREE.MeshPhysicalMaterial({
    map: texColon,
    normalMap: normColon,
    normalScale: new THREE.Vector2(0.32, 0.32),
    color: 0xffffff,
    roughness: 0.36,
    clearcoat: 0.68,
    clearcoatRoughness: 0.22,
    sheen: 0.36,
    sheenColor: 0xffc8c0
  });
  const colonMesh = new THREE.Mesh(colonGeo, colonMat);
  colonMesh.castShadow = true;
  colonMesh.receiveShadow = true;

  const cecumGeo = new THREE.SphereGeometry(0.0195, 28, 22);
  cecumGeo.scale(1.12, 1.22, 1.08);
  computeWeldedSmoothNormals(cecumGeo, { precision: 1e5, creaseDeg: 180 });
  const cecumMesh = new THREE.Mesh(cecumGeo, colonMat);
  cecumMesh.position.set(-0.065, 0.985, 0.022);
  cecumMesh.castShadow = true;

  const appPts = [
    new THREE.Vector3(-0.065, 0.970, 0.020),
    new THREE.Vector3(-0.060, 0.952, 0.024),
    new THREE.Vector3(-0.054, 0.942, 0.022),
    new THREE.Vector3(-0.052, 0.934, 0.016)
  ];
  const appGeo = buildOrganicTube(THREE, appPts, {
    rStart: 0.0040, rEnd: 0.0020, tubularSegs: 22, radialSegs: 12,
    capStart: true, capEnd: true, capRings: 4, recomputeNormals: true
  });
  const appMat = new THREE.MeshPhysicalMaterial({ color: 0x9e3c2c, roughness: 0.34, clearcoat: 0.82 });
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

  // 7. SMALL INTESTINE (SMOOTH DRAPED JEJUNOILEAL LOOPS WITH PERISTALTIC UNDULATION & CAPS)
  const siPts = [
    new THREE.Vector3(-0.018, 1.115, 0.015),
    new THREE.Vector3(-0.038, 1.100, 0.024),
    new THREE.Vector3(-0.042, 1.072, 0.028),
    new THREE.Vector3(-0.020, 1.080, 0.034),
    new THREE.Vector3(0.012, 1.088, 0.030),
    new THREE.Vector3(0.036, 1.066, 0.023),
    new THREE.Vector3(0.040, 1.036, 0.026),
    new THREE.Vector3(0.016, 1.044, 0.035),
    new THREE.Vector3(-0.016, 1.048, 0.034),
    new THREE.Vector3(-0.037, 1.022, 0.029),
    new THREE.Vector3(-0.034, 0.994, 0.027),
    new THREE.Vector3(-0.005, 1.004, 0.034),
    new THREE.Vector3(0.027, 0.988, 0.029),
    new THREE.Vector3(0.030, 0.960, 0.024),
    new THREE.Vector3(0.005, 0.968, 0.031),
    new THREE.Vector3(-0.024, 0.972, 0.028),
    new THREE.Vector3(-0.052, 0.982, 0.024)
  ];
  const siGeo = buildOrganicTube(THREE, siPts, {
    rStart: 0.0086,
    rEnd: 0.0074,
    tubularSegs: isMobileDevice ? 160 : 220,
    radialSegs: isMobileDevice ? 14 : 18,
    capStart: true,
    capEnd: true,
    capRings: 4,
    modulateFn: (u) => 1.0 + 0.065 * Math.sin(u * Math.PI * 38),
    recomputeNormals: true
  });
  const siMat = new THREE.MeshPhysicalMaterial({
    map: texSmallIntestine,
    color: 0xffffff,
    roughness: 0.31,
    clearcoat: 0.88,
    clearcoatRoughness: 0.15,
    sheen: 0.36,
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
}

/* ──────────────────────────────────────────────────────────────
   9. COMPLETE CARDIOVASCULAR VASCULAR NETWORK
   ────────────────────────────────────────────────────────────── */
function buildTube(points, radius, material) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, points.length * 8, radius, 12, false);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  return mesh;
}

function ensureNeurovascularSystem() {
  if (neurovascularSystem) return neurovascularSystem;
  neurovascularSystem = buildNeurovascularSystem({
    THREE,
    layers,
    mats,
    allInteractiveMeshes,
    searchableItems
  });
  const statsLabel = document.getElementById('nv-stats-label');
  if (statsLabel && neurovascularSystem?.stats) {
    const {stats} = neurovascularSystem;
    const vascular = stats.arteries + stats.veins + stats.pulmonary + stats.portal;
    statsLabel.textContent = `${vascular} vascular · ${stats.total - vascular} neural structures`;
  }
  // A ring of vessels is a regional view, not a single artery.
  searchableItems.push({
    name: 'Circle of Willis (Cerebral Arterial Circle)', system: 'Vascular map',
    type: 'preset', atlasKey: 'circle_of_willis'
  });
  initNeurovascularPanelUI();
  return neurovascularSystem;
}

function initNeurovascularPanelUI() {
  const panel = document.getElementById('nv-hud-panel');
  const toggleBtn = document.getElementById('nv-panel-btn');
  const closeBtn = document.getElementById('nv-btn-close');
  const vascWrap = document.getElementById('nv-vascular-chips');
  const nervWrap = document.getElementById('nv-nervous-chips');
  const presetWrap = document.getElementById('nv-preset-chips');
  const bpmSlider = document.getElementById('nv-bpm-slider');
  const bpmVal = document.getElementById('nv-bpm-val');

  if (toggleBtn && panel) {
    toggleBtn.addEventListener('click', () => {
      const opening = !panel.classList.contains('visible');
      if (opening) {
        closeCompetingPanels('nv');
        // On desktop avoid overlapping scalpel panel
        if (surgicalScalpelEngine && surgicalScalpelEngine.active) {
          surgicalScalpelEngine.disable();
        }
      }
      panel.classList.toggle('visible', opening);
      toggleBtn.classList.toggle('active', opening);
    });
  }
  if (closeBtn && panel) {
    closeBtn.addEventListener('click', () => {
      panel.classList.remove('visible');
      if (toggleBtn) toggleBtn.classList.remove('active');
    });
  }

  document.getElementById('nv-context').addEventListener('change', applyVisibility);

  // Build sub-layer toggle chips
  const renderSubChips = () => {
    if (vascWrap) vascWrap.innerHTML = '';
    if (nervWrap) nervWrap.innerHTML = '';
    NEUROVASCULAR_SUBLAYERS.forEach(sl => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nv-sub-btn' + (nvSubLayerState[sl.id] ? ' active' : '');
      btn.dataset.sublayer = sl.id;
      btn.setAttribute('aria-pressed', nvSubLayerState[sl.id]);
      btn.innerHTML = `<span class="nv-dot" style="background:${sl.color}"></span>${escapeHtml(sl.label)}`;
      btn.title = neurovascularSystem.stats[sl.id] + ' structures';
      btn.addEventListener('click', () => {
        const layer = sl.group === 'vascular' ? 'vessels' : 'nerves';
        // In an inactive system, the first click should show the chosen
        // sublayer, not turn off an already invisible set of structures.
        if (!layerVisibilityState[layer]) {
          layerVisibilityState[layer] = true;
          for (const other of NEUROVASCULAR_SUBLAYERS) {
            if (other.group === sl.group) nvSubLayerState[other.id] = other.id === sl.id;
          }
        } else {
          nvSubLayerState[sl.id] = !nvSubLayerState[sl.id];
        }
        document.querySelector(`[data-layer="${layer}"]`).classList.add('active');
        applyVisibility();
      });
      if (sl.group === 'vascular' && vascWrap) vascWrap.appendChild(btn);
      if (sl.group === 'nervous' && nervWrap) nervWrap.appendChild(btn);
    });
  };
  window._syncNvSubChips = () => {
    document.querySelectorAll('.nv-sub-btn').forEach(b => {
      const id = b.dataset.sublayer;
      const group = NEUROVASCULAR_SUBLAYERS.find(sl => sl.id === id).group;
      const visible = layerVisibilityState[group === 'vascular' ? 'vessels' : 'nerves'] && nvSubLayerState[id];
      b.classList.toggle('active', visible);
      b.setAttribute('aria-pressed', visible);
    });
  };
  renderSubChips();

  // Heart rate BPM slider & presets
  const setBpmUI = (bpm) => {
    const val = Math.max(40, Math.min(180, Math.round(bpm)));
    if (bpmSlider) bpmSlider.value = val;
    if (bpmVal) bpmVal.textContent = `${val} BPM`;
    if (arterialPulseEngine && typeof arterialPulseEngine.setBPM === 'function') {
      arterialPulseEngine.setBPM(val);
    }
    document.querySelectorAll('.nv-mini-btn[data-bpm]').forEach(b => {
      b.classList.toggle('active', parseInt(b.dataset.bpm, 10) === val);
    });
  };
  if (bpmSlider) {
    bpmSlider.addEventListener('input', e => setBpmUI(parseInt(e.target.value, 10)));
  }
  document.querySelectorAll('.nv-mini-btn[data-bpm]').forEach(b => {
    b.addEventListener('click', () => setBpmUI(parseInt(b.dataset.bpm, 10)));
  });

  // Neural action potential impulse mode
  document.querySelectorAll('.nv-seg-btn[data-impulse]').forEach(b => {
    b.addEventListener('click', () => {
      const mode = b.dataset.impulse;
      document.querySelectorAll('.nv-seg-btn[data-impulse]').forEach(x => x.classList.toggle('active', x === b));
      if (neurovascularSystem?.neuralImpulse) {
        neurovascularSystem.neuralImpulse.setMode(mode);
      }
      if (mode !== 'off' && !layerVisibilityState.nerves) {
        layerVisibilityState.nerves = true;
        document.querySelectorAll('.sys-toggle-btn').forEach(btn => {
          btn.classList.toggle('active', !!layerVisibilityState[btn.dataset.layer]);
        });
        applyVisibility();
      }
    });
  });

  // 6 Clinical Focus Region Presets
  if (presetWrap && typeof neurovascularSystem?.getPresets === 'function') {
    const presets = neurovascularSystem.getPresets();
    Object.entries(presets).forEach(([key, preset]) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'nv-preset-btn';
      chip.textContent = preset.label;
      chip.dataset.preset = key;
      chip.addEventListener('click', () => {
        document.querySelector('.sys-tab.active')?.classList.remove('active');
        // Apply layer state (supports both array format ['vessels', 'skeleton'] and object format)
        if (Array.isArray(preset.enableLayers)) {
          const list = preset.enableLayers;
          layerVisibilityState.bones = list.includes('skeleton') || list.includes('bones');
          layerVisibilityState.muscles = list.includes('muscles');
          layerVisibilityState.organs = list.includes('organs');
          layerVisibilityState.vessels = list.includes('vessels');
          layerVisibilityState.nerves = list.includes('nerves');
          document.querySelectorAll('.sys-toggle-btn').forEach(btn => {
            btn.classList.toggle('active', !!layerVisibilityState[btn.dataset.layer]);
          });
        } else if (preset.enableLayers && typeof preset.enableLayers === 'object') {
          Object.assign(layerVisibilityState, preset.enableLayers);
          document.querySelectorAll('.sys-toggle-btn').forEach(btn => {
            btn.classList.toggle('active', !!layerVisibilityState[btn.dataset.layer]);
          });
        }
        // Apply sub-layer state
        if (Array.isArray(preset.showSubLayers)) {
          Object.keys(nvSubLayerState).forEach(k => {
            nvSubLayerState[k] = preset.showSubLayers.includes(k);
          });
          if (window._syncNvSubChips) window._syncNvSubChips();
        }
        isGhostMode = !!preset.ghostOthers;
        tracePathMode = !!preset.ghostOthers;
        clearSelectionHighlight();
        selectedMesh = null;
        selectionHud.classList.remove('visible');
        const ghostBtn = document.getElementById('ghost-toggle-btn');
        if (ghostBtn) ghostBtn.classList.toggle('active', isGhostMode);
        isolatedMesh = null;
        isolatedMuscleWithBones = null;
        applyVisibility();
        if (preset.cameraPos && preset.target) {
          const vp = {
            pos: new THREE.Vector3(...preset.cameraPos),
            target: new THREE.Vector3(...preset.target)
          };
          zoomCameraTo(getScaledViewportPos(vp), vp.target, 0.9);
        }
      });
      presetWrap.appendChild(chip);
    });
  }
}

/* ──────────────────────────────────────────────────────────────
   10. LAYER SEPARATION & FLOATING DISSECTION ENGINE
   ────────────────────────────────────────────────────────────── */
let currentDissectLevel = 3;
let explodeAmount = 0.0; // 0.0 (resting) to 1.0 (fully suspended in air)
let isGhostMode = false;
let isolatedMesh = null;
const hiddenMeshes = new Set();

const layerVisibilityState = {
  bones: true,
  muscles: true,
  organs: true,
  vessels: true,
  nerves: false
};

function updateMuscleDisplacement() {
  allMuscleMeshes.forEach(mesh => {
    if (!mesh.userData.originalPosition || !mesh.userData.outwardVector) return;

    let dist = 0;
    if (mesh.userData.layer === 3) {
      // Superficial layer floats out up to 0.22 meters (22 cm into the air!)
      dist = explodeAmount * 0.22;
    } else if (mesh.userData.layer === 2) {
      // Intermediate layer floats out up to 0.10 meters (10 cm into the air!)
      dist = explodeAmount * 0.10;
    } else {
      // Deep layer stays close to the skeleton
      dist = explodeAmount * 0.015;
    }

    if (mesh.userData.isFloatingIndividually) {
      dist += 0.20; // Extra individual elevation when clicked!
    }

    mesh.position.x = mesh.userData.originalPosition.x + mesh.userData.outwardVector.x * dist;
    mesh.position.y = mesh.userData.originalPosition.y + mesh.userData.outwardVector.y * dist;
    mesh.position.z = mesh.userData.originalPosition.z + mesh.userData.outwardVector.z * dist;
  });
}

let isolatedMuscleWithBones = null;

function updateHiddenIndicator() {
  const unhideBtn = document.getElementById('unhide-all-btn');
  const countBadge = document.getElementById('hidden-count-badge');
  const count = hiddenMeshes.size;
  if (unhideBtn) {
    if (count > 0) {
      unhideBtn.style.display = 'inline-flex';
      if (countBadge) countBadge.textContent = count;
    } else {
      unhideBtn.style.display = 'none';
    }
  }
}

const mapContext = new THREE.MeshStandardMaterial({
  color: 0x99b7ce, transparent: true, opacity: .15, depthWrite: false
});

function applyVisibility() {
  window._syncNvSubChips?.();
  updateMuscleDisplacement();
  studio.landmarks.invalidate();
  studio.selected(selectedMesh);
  updateHiddenIndicator();
  document.getElementById('action-ghost').classList.toggle('active', isGhostMode);
  for (const input of [dissectSlider, explodeSlider]) {
    input.style.setProperty('--fill', (100 * input.value / input.max) + '%');
  }
  dissectBadge.textContent = dissectLevels[currentDissectLevel];
  explodeBadge.textContent = Math.round(explodeAmount * 22) + ' cm';
  dissectSlider.setAttribute('aria-valuetext', dissectBadge.textContent);
  explodeSlider.setAttribute('aria-valuetext', explodeBadge.textContent);
  document.getElementById('empty-view').hidden = true;

  // Case A: Isolate Muscle With Attachment Bones
  if (isolatedMuscleWithBones) {
    const { muscle, oi } = isolatedMuscleWithBones;
    const targetBones = [...(oi.originBones || []), ...(oi.insertionBones || [])]
      .map(b => b.toLowerCase().trim());

    // Hide visceral organs, vessels, nerves
    layers.organs.visible = false;
    layers.vessels.visible = false;
    layers.nerves.visible = false;

    allInteractiveMeshes.forEach(m => {
      if (m === muscle) {
        m.visible = true;
        m.material = m.userData.originalMaterial;
      } else if (m.userData.type === 'bone') {
        const bName = (m.userData.name || '').toLowerCase();
        const isHostBone = targetBones.some(tb => bName.includes(tb) || tb.includes(bName));
        m.visible = true;
        m.material = isHostBone ? m.userData.originalMaterial : mats.ghost;
      } else {
        m.visible = false;
      }
    });
    return;
  }

  // Case B: Single Structure / Organ Isolation
  if (isolatedMesh) {
    const isolatedSet = new Set();
    const isOrgan = (isolatedMesh.userData && isolatedMesh.userData.type === 'organ');
    const isVessel = (isolatedMesh.userData && isolatedMesh.userData.type === 'vessel');
    const isNerve = (isolatedMesh.userData && isolatedMesh.userData.type === 'nerve');

    // If organ with atlasKey (e.g. lungs, heart, stomach, liver, kidney)
    if (isOrgan && isolatedMesh.userData.atlasKey) {
      const key = isolatedMesh.userData.atlasKey;
      allOrganMeshes.forEach(m => {
        if (m.userData.atlasKey === key) isolatedSet.add(m);
      });
    } else {
      isolatedSet.add(isolatedMesh);
    }

    allInteractiveMeshes.forEach(mesh => {
      const isTarget = isolatedSet.has(mesh);
      mesh.visible = isTarget;
      if (isTarget && mesh.userData.originalMaterial) {
        mesh.material = mesh.userData.originalMaterial;
      }
    });

    // Strictly hide systems that don't belong to the isolated object
    layers.organs.visible = isOrgan;
    layers.vessels.visible = isVessel;
    layers.nerves.visible = isNerve;

    if (isVessel) {
      layers.vessels.traverse(child => {
        if (child.isMesh) child.visible = isolatedSet.has(child);
      });
    }
    if (isNerve) {
      layers.nerves.traverse(child => {
        if (child.isMesh) child.visible = isolatedSet.has(child);
      });
    }
    return;
  }

  // Case C: Normal Multi-Layer Medical View
  // 1. Bones
  allBoneMeshes.forEach(mesh => {
    mesh.visible = layerVisibilityState.bones && !hiddenMeshes.has(mesh);
  });

  // 2. Muscles according to Dissection Slider
  allMuscleMeshes.forEach(mesh => {
    if (!layerVisibilityState.muscles || hiddenMeshes.has(mesh)) {
      mesh.visible = false;
      return;
    }

    mesh.visible = mesh.userData.layer <= currentDissectLevel &&
      (currentDissectLevel !== 1 || !mesh.userData.isSuperficialSheet);
  });

  // 3. Organs
  layers.organs.visible = layerVisibilityState.organs;
  allOrganMeshes.forEach(mesh => {
    mesh.visible = layerVisibilityState.organs && !hiddenMeshes.has(mesh);
  });

  // 4. Vessels & Nerves (respecting sub-layer filters & individual hidden state)
  layers.vessels.visible = layerVisibilityState.vessels;
  layers.vessels.traverse(child => {
    if (child.isMesh) {
      const sub = child.userData?.subLayer;
      const subOn = !sub || nvSubLayerState[sub] !== false;
      child.visible = layerVisibilityState.vessels && subOn && !hiddenMeshes.has(child);
    }
  });

  layers.nerves.visible = layerVisibilityState.nerves;
  layers.nerves.traverse(child => {
    if (child.isMesh) {
      const sub = child.userData?.subLayer;
      const subOn = !sub || nvSubLayerState[sub] !== false;
      child.visible = layerVisibilityState.nerves && subOn && !hiddenMeshes.has(child);
    }
  });

  // 5. Ghost Material / Trace Path Mode
  if (tracePathMode && !selectedMesh) {
    // Preset neurovascular focus mode: ghost bones/muscles/organs, keep active vessels/nerves vivid
    allInteractiveMeshes.forEach(mesh => {
      if (!mesh.visible) return;
      const t = mesh.userData?.type;
      if (t === 'vessel' || t === 'nerve') {
        mesh.material = mesh.userData.originalMaterial;
      } else {
        mesh.material = mats.ghost;
      }
    });
  } else if (isGhostMode || tracePathMode) {
    const route = tracePathMode && selectedMesh ? neurovascularSystem.trace(selectedMesh.name) : null;
    allInteractiveMeshes.forEach(mesh => {
      if (mesh.visible) {
        if (mesh === selectedMesh || (selectedMesh?.isGroup && selectedMesh.getObjectById(mesh.id))) {
          mesh.material = mesh.userData.originalMaterial;
        } else if (route?.has(mesh.name)) {
          mesh.material = mesh.userData.originalMaterial;
        } else {
          mesh.material = mats.ghost;
        }
      }
    });
  } else {
    allInteractiveMeshes.forEach(mesh => {
      if (mesh.userData.originalMaterial) {
        mesh.material = mesh.userData.originalMaterial;
      }
    });
  }

  document.getElementById('empty-view').hidden = allInteractiveMeshes.some(mesh => mesh.visible);

  // Reuse the existing brain and cardiopulmonary meshes as translucent
  // landmarks without obscuring selection or duplicating search records.
  const fullMap = document.querySelector('.sys-tab.active')?.dataset.system;
  if (!layerVisibilityState.organs && !selectedMesh && !tracePathMode &&
      document.getElementById('nv-context').checked && ['vascular','nervous'].includes(fullMap)) {
    const neural = fullMap === 'nervous';
    const keys = neural ? ['brain'] : ['heart', 'lungs'];
    const group = neural ? 'nerves' : 'vessels';
    if (layerVisibilityState[group] && document.getElementById('empty-view').hidden) {
      layers.organs.visible = true;
      for (const mesh of allOrganMeshes) {
        if (!keys.includes(mesh.userData.atlasKey) || hiddenMeshes.has(mesh)) continue;
        mesh.visible = true;
        mesh.material = mapContext;
      }
    }
  }

  // Preserve persistent cyan selection glow on active structure without mutating shared materials
  if (currentlyHighlightedMesh) {
    applyHighlightMaterials(currentlyHighlightedMesh);
  }
}

// Dissection Depth Slider
const dissectSlider = document.getElementById('dissect-slider');
const dissectBadge = document.getElementById('dissect-badge');
const dissectLevels = [
  'No muscle', 'Deep', 'Intermediate', 'Full muscle'
];

dissectSlider.addEventListener('input', e => {
  currentDissectLevel = parseInt(e.target.value, 10);
  layerVisibilityState.muscles = currentDissectLevel > 0;
  document.querySelector('[data-layer="muscles"]').classList.toggle('active', layerVisibilityState.muscles);
  applyVisibility();
});

// Floating Layer Separation Slider
const explodeSlider = document.getElementById('explode-slider');
const explodeBadge = document.getElementById('explode-badge');

explodeSlider.addEventListener('input', e => {
  const val = parseInt(e.target.value, 10);
  explodeAmount = val / 100.0;
  applyVisibility();
});

// System Visibility Toggle Buttons
document.querySelectorAll('.sys-toggle-btn').forEach(btn => {
  const layer = btn.dataset.layer;
  btn.classList.toggle('active', !!layerVisibilityState[layer]);
  btn.addEventListener('click', () => {
    if (selectedMesh) deselectStructure();
    layerVisibilityState[layer] = !layerVisibilityState[layer];
    if (layer === 'muscles' && !layerVisibilityState.muscles) {
      currentDissectLevel = 0;
      dissectSlider.value = 0;
    }
    if (layer === 'muscles' && layerVisibilityState.muscles && !currentDissectLevel) {
      currentDissectLevel = 3;
      dissectSlider.value = 3;
    }
    document.querySelector('.sys-tab.active')?.classList.remove('active');
    btn.classList.toggle('active', layerVisibilityState[layer]);
    applyVisibility();
  });
});

// Top System Tabs Presets
document.querySelectorAll('.sys-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sys-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    deselectStructure();
    const sys = tab.dataset.system;
    document.querySelectorAll('.angle-btn').forEach(b => b.classList.remove('active'));
    if (sys === 'skeleton') {
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = false;
      layerVisibilityState.organs = false;
      layerVisibilityState.vessels = false;
      layerVisibilityState.nerves = false;
      dissectSlider.value = 0;
      currentDissectLevel = 0;
      document.querySelector('[data-cam="anterior"]').click();
    } else if (sys === 'muscles') {
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = true;
      layerVisibilityState.organs = false;
      layerVisibilityState.vessels = false;
      layerVisibilityState.nerves = false;
      dissectSlider.value = 3;
      currentDissectLevel = 3;
      document.querySelector('[data-cam="anterior"]').click();
    } else if (sys === 'visceral') {
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = false;
      layerVisibilityState.organs = true;
      layerVisibilityState.vessels = false;
      layerVisibilityState.nerves = false;
      dissectSlider.value = 0;
      currentDissectLevel = 0;
      zoomCameraTo(new THREE.Vector3(0.08, 1.25, 0.85), new THREE.Vector3(0.00, 1.22, 0.02));
    } else if (sys === 'vascular' || sys === 'nervous') {
      // Start with an unobstructed whole-body map, including distal branches.
      Object.assign(layerVisibilityState, {
        bones: false, muscles: false, organs: false,
        vessels: sys === 'vascular', nerves: sys === 'nervous'
      });
      for (const layer of NEUROVASCULAR_SUBLAYERS) {
        if (layer.group === sys) nvSubLayerState[layer.id] = true;
      }
      window._syncNvSubChips?.();
      dissectSlider.value = 0;
      currentDissectLevel = 0;
      document.querySelector('[data-cam="anterior"]').click();
    } else {
      // Composite (All Systems)
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = true;
      layerVisibilityState.organs = true;
      layerVisibilityState.vessels = true;
      layerVisibilityState.nerves = false;
      for (const layer of NEUROVASCULAR_SUBLAYERS) nvSubLayerState[layer.id] = true;
      dissectSlider.value = 3;
      currentDissectLevel = 3;
      document.querySelector('[data-cam="anterior"]').click();
    }

    document.querySelectorAll('.sys-toggle-btn').forEach(b => {
      b.classList.toggle('active', layerVisibilityState[b.dataset.layer]);
    });
    tracePathMode = false;
    isGhostMode = false;
    document.getElementById('ghost-toggle-btn').classList.remove('active');
    const np = document.getElementById('nv-hud-panel');
    const nb = document.getElementById('nv-panel-btn');
    if ((sys === 'vascular' || sys === 'nervous') && !isMobileViewport()) {
      closeCompetingPanels('nv');
      if (np) np.classList.add('visible');
      if (nb) nb.classList.add('active');
    } else if (sys !== 'vascular' && sys !== 'nervous') {
      if (np) np.classList.remove('visible');
      if (nb) nb.classList.remove('active');
    }
    applyVisibility();
  });
});

/* ──────────────────────────────────────────────────────────────
   11. CURSOR RAYCASTING & CLICK SELECTION
   ────────────────────────────────────────────────────────────── */
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const hoverTooltip = document.getElementById('hover-tooltip');
const ttName = document.getElementById('tt-name');
const ttSub = document.getElementById('tt-sub');
const selectionHud = document.getElementById('selection-hud');
const hudSelName = document.getElementById('hud-sel-name');
const hudSelMeta = document.getElementById('hud-sel-meta');

let hoveredMesh = null;
let selectedMesh = null;
let pointerDownPos = { x: 0, y: 0 };
let isMouseDown = false;
let multiTouchInProgress = false;
const activePointers = new Set();

let currentlyHighlightedMesh = null;
const highlightMaterialCache = new Map();

function getMouseNDC(clientX, clientY) {
  const rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
}

function getHighlightClone(baseMat) {
  if (!baseMat) return null;
  if (!highlightMaterialCache.has(baseMat)) {
    const cloned = baseMat.clone();
    if (cloned.emissive) {
      cloned.emissive.setHex(0x00f0ff);
      cloned.emissiveIntensity = 0.65;
    }
    highlightMaterialCache.set(baseMat, cloned);
  }
  return highlightMaterialCache.get(baseMat);
}

function applyHighlightMaterials(target) {
  if (!target) return;
  target.traverse(c => {
    if (c.isMesh && c.visible) {
      const base = c.userData?.originalMaterial || c.material;
      if (base && base.emissive) {
        c.material = getHighlightClone(base);
      }
    }
  });
}

function setSelectionHighlight(target) {
  clearSelectionHighlight();
  if (!target) return;
  currentlyHighlightedMesh = target;
  applyHighlightMaterials(target);
}

function clearSelectionHighlight() {
  if (currentlyHighlightedMesh) {
    currentlyHighlightedMesh.traverse(c => {
      if (c.isMesh && c.userData?.originalMaterial) {
        c.material = c.userData.originalMaterial;
      }
    });
  }
  currentlyHighlightedMesh = null;
}

window.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  if (surgicalScalpelEngine && surgicalScalpelEngine.active) {
    hoverTooltip.classList.remove('visible');
    return;
  }
  getMouseNDC(e.clientX, e.clientY);

  hoverTooltip.style.left = (e.clientX + 16) + 'px';
  hoverTooltip.style.top = (e.clientY + 16) + 'px';

  if (isMouseDown || e.target !== renderer.domElement) {
    hoverTooltip.classList.remove('visible');
    return;
  }

  raycaster.setFromCamera(mouse, camera);
  const visibleMeshes = allInteractiveMeshes.filter(m => m.visible && m.material !== mapContext);
  const intersects = raycaster.intersectObjects(visibleMeshes, false);

  if (intersects.length > 0) {
    const mesh = intersects[0].object;
    if (mesh !== hoveredMesh || !hoverTooltip.classList.contains('visible')) {
      hoveredMesh = mesh;
      const data = mesh.userData || {};
      ttName.textContent = data.name || 'Anatomical Structure';
      const typeLabel = data.type === 'muscle' 
        ? ('Muscle (Layer ' + (data.layer || 1) + ') • Click to Select')
        : (((data.subtype || data.type || 'Anatomy') + '').toUpperCase() + ' • Click to Select');
      ttSub.textContent = typeLabel;
      hoverTooltip.classList.add('visible');
    }
    renderer.domElement.style.cursor = 'pointer';
  } else {
    hoveredMesh = null;
    hoverTooltip.classList.remove('visible');
    renderer.domElement.style.cursor = 'default';
  }
});

window.addEventListener('pointerdown', e => {
  if (e.target === renderer.domElement) {
    activePointers.add(e.pointerId);
    if (activePointers.size > 1) {
      multiTouchInProgress = true;
    } else {
      multiTouchInProgress = false;
      pointerDownPos = { x: e.clientX, y: e.clientY };
    }
    isMouseDown = true;
  }
});

window.addEventListener('pointercancel', e => {
  activePointers.delete(e.pointerId);
  if (activePointers.size === 0) {
    isMouseDown = false;
    multiTouchInProgress = false;
  }
});

window.addEventListener('pointerup', e => {
  activePointers.delete(e.pointerId);
  const wasMultiTouch = multiTouchInProgress;
  if (activePointers.size === 0) {
    isMouseDown = false;
    multiTouchInProgress = false;
  }
  if (surgicalScalpelEngine && surgicalScalpelEngine.active) return;
  if (wasMultiTouch || activePointers.size > 0) return;
  // If pointer interaction was on UI (buttons, dock, drawer, etc.), do not raycast or deselect
  if (e.target !== renderer.domElement) return;

  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  // Allow trackpad/finger tap jitter up to 16px on touch, 12px on mouse
  const tapThreshold = e.pointerType === 'touch' ? 16 : 12;
  if (dist > tapThreshold || e.button !== 0) return;

  // Sync raycast coordinates to the exact click/tap location
  getMouseNDC(e.clientX, e.clientY);

  raycaster.setFromCamera(mouse, camera);
  const visibleMeshes = allInteractiveMeshes.filter(m => m.visible && m.material !== mapContext);
  const intersects = raycaster.intersectObjects(visibleMeshes, false);

  if (intersects.length > 0) {
    selectStructure(intersects[0].object);
  } else {
    deselectStructure();
  }
});

// Double-click to select and smoothly zoom/focus on the clicked structure
window.addEventListener('dblclick', e => {
  if (e.target !== renderer.domElement) return;
  if (surgicalScalpelEngine && surgicalScalpelEngine.active) return;
  getMouseNDC(e.clientX, e.clientY);

  raycaster.setFromCamera(mouse, camera);
  const visibleMeshes = allInteractiveMeshes.filter(m => m.visible && m.material !== mapContext);
  const intersects = raycaster.intersectObjects(visibleMeshes, false);

  if (intersects.length > 0) {
    selectStructure(intersects[0].object);
    zoomToMesh(intersects[0].object);
  }
});

function selectStructure(mesh) {
  if (!mesh) return;
  hoverTooltip.classList.remove('visible');

  // If passed object is a Group without its own atlasKey, resolve to its first child mesh with userData
  if (!mesh.userData?.atlasKey && !mesh.userData?.name) {
    let targetChild = null;
    mesh.traverse(c => {
      if (c.isMesh && (c.userData?.atlasKey || c.userData?.name) && !targetChild) {
        targetChild = c;
      }
    });
    if (targetChild) {
      mesh.userData = Object.assign({}, targetChild.userData, mesh.userData);
    }
  }

  if (isolatedMesh?.userData.atlasKey && isolatedMesh.userData.atlasKey === mesh.userData.atlasKey) {
    mesh = isolatedMesh;
  }
  selectedMesh = mesh;
  setSelectionHighlight(mesh);
  const data = mesh.userData || {};
  hudSelName.textContent = data.name || 'Selected Structure';
  hudSelMeta.textContent = data.type === 'muscle' 
    ? ((data.subtype || 'Muscular System') + ' • Layer ' + (data.layer || 1) + ' • Click Float or Isolate') 
    : ((data.type || 'Anatomy') + ' • Click Isolate or Hide');

  const isoBtn = document.getElementById('action-isolate');
  if (isoBtn) {
    if (isolatedMesh === mesh) {
      isoBtn.textContent = 'Exit Isolate';
      isoBtn.classList.add('active');
    } else {
      isoBtn.textContent = 'Isolate';
      isoBtn.classList.remove('active');
    }
  }

  const floatBtn = document.getElementById('action-float-single');
  const isolateOiBtn = document.getElementById('action-isolate-oi');

  if (data.type === 'muscle') {
    floatBtn.style.display = 'inline-flex';
    floatBtn.textContent = data.isFloatingIndividually ? 'Return' : 'Float Out';

    // Dynamic 3D Origin & Insertion Anchors
    const isLeft = (mesh.position && mesh.position.x > 0.01) || (mesh.name && (mesh.name.includes('.001') || mesh.name.toLowerCase().includes('.l')));
    const side = isLeft ? 'left' : 'right';
    const muscleOI = getMuscleOI(data.name, { side });

    try {
      if (muscleOI && muscleOI.originAnchor && muscleOI.insertionAnchor) {
        originMarker.position.fromArray(muscleOI.originAnchor);
        insertMarker.position.fromArray(muscleOI.insertionAnchor);
        originMarker.visible = true;
        insertMarker.visible = true;
        updateOiConnectingLine(muscleOI.originAnchor, muscleOI.insertionAnchor, mesh);

        if (isolateOiBtn) {
          isolateOiBtn.style.display = 'inline-flex';
          if (isolatedMuscleWithBones && isolatedMuscleWithBones.muscle === mesh) {
            isolateOiBtn.classList.add('active');
            isolateOiBtn.textContent = 'Exit O&I';
          } else {
            isolateOiBtn.classList.remove('active');
            isolateOiBtn.textContent = 'O&I Bones';
          }
          isolateOiBtn.onclick = () => {
            if (isolatedMuscleWithBones && isolatedMuscleWithBones.muscle === mesh) {
              isolatedMuscleWithBones = null;
              isolateOiBtn.classList.remove('active');
              isolateOiBtn.textContent = 'O&I Bones';
            } else {
              isolatedMuscleWithBones = { muscle: mesh, oi: muscleOI };
              isolatedMesh = null;
              if (isoBtn) {
                isoBtn.textContent = 'Isolate';
                isoBtn.classList.remove('active');
              }
              isolateOiBtn.classList.add('active');
              isolateOiBtn.textContent = 'Exit O&I';
              zoomToMesh(mesh);
            }
            applyVisibility();
          };
        }
      } else {
        hideOiVisuals();
        if (isolateOiBtn) isolateOiBtn.style.display = 'none';
      }
    } catch (oiErr) {
      console.warn('O/I visualization error suppressed:', oiErr);
      hideOiVisuals();
    }
  } else {
    floatBtn.style.display = 'none';
    hideOiVisuals();
    if (isolateOiBtn) isolateOiBtn.style.display = 'none';
  }

  const traceBtn = document.getElementById('action-trace-path');
  if (traceBtn) {
    if (data.type === 'vessel' || data.type === 'nerve') {
      traceBtn.style.display = 'inline-flex';
      traceBtn.classList.toggle('active', tracePathMode);
      traceBtn.textContent = tracePathMode ? 'Exit Trace' : 'Trace Path';
    } else {
      traceBtn.style.display = 'none';
    }
  }

  selectionHud.classList.add('visible');

  // Keep the inspector closed while cutting slices or using the compact selection bar.
  if (!isMobileViewport() && !crossSectionEngine.enabled && !document.body.classList.contains('clean-mode')) {
    showMedicalInspector(data);
  } else {
    collapseMobileDock();
  }
  applyVisibility();
}

function deselectStructure() {
  if (selectedMesh && tracePathMode) {
    tracePathMode = false;
    isGhostMode = false;
    document.getElementById('ghost-toggle-btn').classList.remove('active');
  }
  clearSelectionHighlight();
  selectedMesh = null;
  if (isolatedMesh) {
    isolatedMesh = null;
    const isoBtn = document.getElementById('action-isolate');
    if (isoBtn) {
      isoBtn.textContent = 'Isolate';
      isoBtn.classList.remove('active');
    }
  }
  if (isolatedMuscleWithBones) {
    isolatedMuscleWithBones = null;
    const isolateOiBtn = document.getElementById('action-isolate-oi');
    if (isolateOiBtn) {
      isolateOiBtn.classList.remove('active');
      isolateOiBtn.textContent = 'O&I Bones';
    }
  }
  hideOiVisuals();
  const isolateOiBtn = document.getElementById('action-isolate-oi');
  if (isolateOiBtn) isolateOiBtn.style.display = 'none';
  selectionHud.classList.remove('visible');
  document.getElementById('medical-inspector').classList.remove('visible');
  document.getElementById('nv-hud-panel').classList.remove('visible');
  document.getElementById('nv-panel-btn').classList.remove('active');
  applyVisibility();
}

function hideStructure(targetMesh) {
  if (!targetMesh) return;
  // If organ model with atlasKey, hide all submeshes belonging to this organ!
  if (targetMesh.userData.type === 'organ' && targetMesh.userData.atlasKey) {
    const key = targetMesh.userData.atlasKey;
    allOrganMeshes.forEach(m => {
      if (m.userData.atlasKey === key) {
        hiddenMeshes.add(m);
        m.visible = false;
      }
    });
  } else {
    hiddenMeshes.add(targetMesh);
    targetMesh.visible = false;
  }
  updateHiddenIndicator();
  deselectStructure();
}

function showAllStructures() {
  tracePathMode = false;
  isGhostMode = false;
  document.getElementById('action-trace-path').classList.remove('active');
  document.getElementById('action-trace-path').textContent = 'Trace Path';
  document.getElementById('action-float-single').textContent = 'Float Out';
  const gb = document.getElementById('ghost-toggle-btn');
  if (gb) gb.classList.remove('active');
  Object.keys(nvSubLayerState).forEach(k => nvSubLayerState[k] = true);
  if (window._syncNvSubChips) window._syncNvSubChips();
  isolatedMesh = null;
  isolatedMuscleWithBones = null;
  hiddenMeshes.clear();
  allMuscleMeshes.forEach(m => m.userData.isFloatingIndividually = false);
  explodeSlider.value = 0;
  explodeAmount = 0.0;

  const isoBtn = document.getElementById('action-isolate');
  if (isoBtn) {
    isoBtn.textContent = 'Isolate';
    isoBtn.classList.remove('active');
  }
  const isolateOiBtn = document.getElementById('action-isolate-oi');
  if (isolateOiBtn) {
    isolateOiBtn.classList.remove('active');
    isolateOiBtn.textContent = 'O&I Bones';
  }

  updateHiddenIndicator();
  applyVisibility();
}

/* ──────────────────────────────────────────────────────────────
   12. INDIVIDUAL & GLOBAL SELECTION ACTIONS
   ────────────────────────────────────────────────────────────── */
// Individual Muscle Float Toggle Button
document.getElementById('action-float-single').addEventListener('click', () => {
  if (!selectedMesh || selectedMesh.userData.type !== 'muscle') return;
  selectedMesh.userData.isFloatingIndividually = !selectedMesh.userData.isFloatingIndividually;
  document.getElementById('action-float-single').textContent = selectedMesh.userData.isFloatingIndividually ? 'Return' : 'Float Out';
  applyVisibility();
});

// Toggleable Isolation
document.getElementById('action-isolate').addEventListener('click', () => {
  if (!selectedMesh) return;
  const isoBtn = document.getElementById('action-isolate');
  if (isolatedMesh === selectedMesh) {
    // Toggle OFF
    isolatedMesh = null;
    isolatedMuscleWithBones = null;
    if (isoBtn) {
      isoBtn.textContent = 'Isolate';
      isoBtn.classList.remove('active');
    }
  } else {
    // Toggle ON
    isolatedMesh = selectedMesh;
    isolatedMuscleWithBones = null;
    if (isoBtn) {
      isoBtn.textContent = 'Exit Isolate';
      isoBtn.classList.add('active');
    }
    zoomToMesh(selectedMesh);
  }
  applyVisibility();
});

// Hide Structure with Top Toolbar Unhide Counter
document.getElementById('clear-selection').onclick = deselectStructure;
document.getElementById('action-hide').addEventListener('click', () => {
  if (!selectedMesh) return;
  hideStructure(selectedMesh);
});

// Ghosting and tracing need surrounding anatomy, including after opening a saved item.
function exitIsolation() {
  if (isolatedMesh) document.getElementById('action-isolate').click();
  if (isolatedMuscleWithBones) document.getElementById('action-isolate-oi').click();
}

document.getElementById('action-ghost').onclick = () => document.getElementById('ghost-toggle-btn').click();

const traceActionBtn = document.getElementById('action-trace-path');
if (traceActionBtn) {
  traceActionBtn.addEventListener('click', () => {
    if (!selectedMesh) return;
    exitIsolation();
    tracePathMode = !tracePathMode;
    isGhostMode = tracePathMode;
    traceActionBtn.classList.toggle('active', tracePathMode);
    traceActionBtn.textContent = tracePathMode ? 'Exit Trace' : 'Trace Path';
    const ghostBtn = document.getElementById('ghost-toggle-btn');
    if (ghostBtn) ghostBtn.classList.toggle('active', isGhostMode);
    if (tracePathMode) {
      const route = neurovascularSystem.trace(selectedMesh.name);
      const bounds = new THREE.Box3();
      for (const name of route) {
        const {node} = neurovascularSystem.index.get(name);
        nvSubLayerState[node.subLayer] = true;
        for (const p of node.points) bounds.expandByPoint(new THREE.Vector3(...p));
      }
      window._syncNvSubChips?.();
      const center = bounds.getCenter(new THREE.Vector3());
      const size = bounds.getSize(new THREE.Vector3());
      const distance = Math.max(.12, size.z + 1.85 * Math.max(size.y, size.x / camera.aspect));
      zoomCameraTo(center.clone().add(new THREE.Vector3(0, 0, distance)), center);
    }
    applyVisibility();
  });
}

document.getElementById('action-showall').addEventListener('click', () => {
  showAllStructures();
});

const unhideAllBtn = document.getElementById('unhide-all-btn');
if (unhideAllBtn) {
  unhideAllBtn.addEventListener('click', () => {
    showAllStructures();
  });
}

document.getElementById('ghost-toggle-btn').addEventListener('click', () => {
  exitIsolation();
  isGhostMode = !isGhostMode;
  tracePathMode = false;
  const trace = document.getElementById('action-trace-path');
  trace.textContent = 'Trace Path';
  trace.classList.remove('active');
  document.getElementById('ghost-toggle-btn').classList.toggle('active', isGhostMode);
  applyVisibility();
});

/* ──────────────────────────────────────────────────────────────
   13. MEDICAL INSPECTOR DRAWER
   ────────────────────────────────────────────────────────────── */
const inspector = document.getElementById('medical-inspector');
const inspLatin = document.getElementById('insp-latin');
const inspName = document.getElementById('insp-name');
const inspSysBadge = document.getElementById('insp-sys-badge');
const inspRegBadge = document.getElementById('insp-reg-badge');
const inspBody = document.getElementById('insp-body-content');

document.getElementById('insp-close-btn').addEventListener('click', () => {
  inspector.classList.remove('visible');
});

document.getElementById('action-info').addEventListener('click', () => {
  if (selectedMesh) {
    closeCompetingPanels('inspector');
    showMedicalInspector(selectedMesh.userData);
  }
});

function showMedicalInspector(data) {
  closeCompetingPanels('inspector');
  inspBody.scrollTop = 0;
  const atlasKey = data.atlasKey;
  const atlasEntry = ATLAS_DB[atlasKey];
  const resolved = resolveMedicalStructure(data);

  const entry = data.subLayer && neurovascularSystem?.index.get(data.name);
  if (entry) {
    showPathway(entry, resolved, name => {
      const item = searchableItems.find(candidate => candidate.name === name && candidate.subLayer);
      if (item) revealItem(item);
    });
    return;
  }

  if (atlasEntry) {
    inspLatin.textContent = atlasEntry.latin;
    inspName.textContent = atlasEntry.name;
    inspSysBadge.textContent = atlasEntry.system;
    inspRegBadge.textContent = atlasEntry.region;

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">Anatomical Overview</div>
        <p>${atlasEntry.desc}</p>
      </div>

      <div class="oiia-grid">
        <div class="oiia-k">Arterial</div>
        <div class="oiia-v">${atlasEntry.bloodSupply}</div>
        <div class="oiia-k">Venous</div>
        <div class="oiia-v">${atlasEntry.venousDrainage}</div>
        <div class="oiia-k">Histology</div>
        <div class="oiia-v">${atlasEntry.histology}</div>
      </div>

      <div class="clinical-card">
        <div class="clinical-card-title">USMLE High-Yield Pearl</div>
        <p>${atlasEntry.clinical}</p>
      </div>

      <a href="${atlasEntry.wiki}" target="_blank" rel="noopener" class="insp-wiki-link">
        Read Full Terminologia Anatomica Article →
      </a>
    `;
  } else if (resolved && resolved.type === 'muscle') {
    inspLatin.textContent = resolved.latin || 'Musculus';
    inspName.textContent = resolved.name;
    inspSysBadge.textContent = 'Muscular System';
    inspRegBadge.textContent = resolved.region || resolved.functionalGroup || 'Musculoskeletal';

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">Origin &amp; Insertion</div>
        <div class="oiia-grid">
          <div class="oiia-k" style="color: #fb7185;">Origin</div>
          <div class="oiia-v">${resolved.origin} <br><small style="color: #94a3b8;">Bones: ${(resolved.originBones || []).join(', ')}</small></div>
          <div class="oiia-k" style="color: #38bdf8;">Insertion</div>
          <div class="oiia-v">${resolved.insertion} <br><small style="color: #94a3b8;">Bones: ${(resolved.insertionBones || []).join(', ')}</small></div>
        </div>
      </div>

      <div>
        <div class="insp-section-title">Biomechanics &amp; Innervation</div>
        <div class="oiia-grid">
          <div class="oiia-k">Action</div>
          <div class="oiia-v">${resolved.action}</div>
          <div class="oiia-k">Innervation</div>
          <div class="oiia-v">${resolved.innervation}</div>
          <div class="oiia-k">Arterial</div>
          <div class="oiia-v">${resolved.bloodSupply}</div>
          <div class="oiia-k">Group</div>
          <div class="oiia-v">${resolved.functionalGroup || resolved.region}</div>
        </div>
      </div>

      ${resolved.clinical ? `
      <div class="clinical-card">
        <div class="clinical-card-title">Biomechanical &amp; Clinical Pearl</div>
        <p>${resolved.clinical}</p>
      </div>` : ''}

      ${data.description ? `
      <div>
        <div class="insp-section-title">Structural Overview</div>
        <p>${data.description.replace(/\n\n/g, '<br><br>')}</p>
      </div>` : ''}

      ${resolved.wiki || data.wikiLink ? `<a href="${resolved.wiki || data.wikiLink}" target="_blank" rel="noopener" class="insp-wiki-link">Open Terminologia Anatomica Reference →</a>` : ''}
    `;
  } else if (resolved && resolved.type === 'bone') {
    inspLatin.textContent = resolved.latin || 'Os';
    inspName.textContent = resolved.name;
    inspSysBadge.textContent = 'Skeletal System';
    inspRegBadge.textContent = resolved.region || 'Axial/Appendicular Skeleton';

    const attachedMuscles = resolved.attachedMuscles || (typeof getMusclesByBone === 'function' ? getMusclesByBone(resolved.name) : []);
    let attachmentsHtml = '';
    if (attachedMuscles.length > 0) {
      attachmentsHtml = `
        <div style="margin-top: 14px;">
          <div class="insp-section-title">Muscular Attachments (${attachedMuscles.length})</div>
          <div style="font-size: 11px; color: #cbd5e1; line-height: 1.6; max-height: 140px; overflow-y: auto; background: rgba(0,0,0,0.25); padding: 8px; border-radius: 6px;">
            ${attachedMuscles.slice(0, 15).map(m => `• <strong>${m.name}</strong> (${(m.originBones || []).some(b => b.toLowerCase().includes(resolved.name.toLowerCase())) ? 'Origin' : 'Insertion'})`).join('<br>')}
            ${attachedMuscles.length > 15 ? `<br><em>+ ${attachedMuscles.length - 15} more muscular attachments...</em>` : ''}
          </div>
        </div>
      `;
    }

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">Anatomical Overview</div>
        <p>${resolved.desc || data.description || 'Articulated skeletal bone framework.'}</p>
      </div>

      ${resolved.articulations ? `
      <div class="oiia-grid" style="margin-top: 12px;">
        <div class="oiia-k" style="color: #38bdf8;">Articulations</div>
        <div class="oiia-v">${resolved.articulations}</div>
        ${resolved.ossification ? `
        <div class="oiia-k" style="color: #f59e0b;">Ossification</div>
        <div class="oiia-v">${resolved.ossification}</div>` : ''}
      </div>` : ''}

      ${resolved.clinical ? `
      <div class="clinical-card">
        <div class="clinical-card-title">USMLE High-Yield Clinical Pearl</div>
        <p>${resolved.clinical}</p>
      </div>` : ''}

      ${attachmentsHtml}

      ${resolved.wiki || data.wikiLink ? `<a href="${resolved.wiki || data.wikiLink}" target="_blank" rel="noopener" class="insp-wiki-link">Open Terminologia Anatomica Reference →</a>` : ''}
    `;
  } else if (resolved && (resolved.type === 'vessel' || resolved.type === 'nerve')) {
    inspLatin.textContent = resolved.latin || (resolved.type === 'vessel' ? 'Vas sanguineum' : 'Nervus');
    inspName.textContent = resolved.name;
    inspSysBadge.textContent = resolved.system || (resolved.type === 'vessel' ? 'Cardiovascular System' : 'Nervous System');
    inspRegBadge.textContent = resolved.region || (resolved.type === 'vessel' ? 'Circulatory Tree' : 'Peripheral Nerves');

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">Structural Overview</div>
        <p>${resolved.desc || data.description || 'Systemic anatomical conduit.'}</p>
      </div>

      ${(resolved.type === 'nerve' ? (resolved.innervationTerritory || resolved.flowDirection) : resolved.flowDirection) ? `
      <div class="oiia-grid" style="margin-top: 12px;">
        <div class="oiia-k" style="color: ${resolved.type === 'vessel' ? '#ef4444' : '#eab308'}; font-weight: 700;">
          ${resolved.type === 'vessel' ? 'Hemodynamics' : 'Innervation'}
        </div>
        <div class="oiia-v">${resolved.type === 'nerve' ? (resolved.innervationTerritory || resolved.flowDirection) : resolved.flowDirection}</div>
      </div>` : ''}

      ${resolved.clinical ? `
      <div class="clinical-card">
        <div class="clinical-card-title">USMLE High-Yield Clinical Pearl</div>
        <p>${resolved.clinical}</p>
      </div>` : ''}

      ${resolved.wiki || data.wikiLink ? `<a href="${resolved.wiki || data.wikiLink}" target="_blank" rel="noopener" class="insp-wiki-link">Open Terminologia Anatomica Reference →</a>` : ''}
    `;
  } else if (resolved && (resolved.type === 'cartilage' || resolved.type === 'aponeurosis' || resolved.type === 'dentition')) {
    inspLatin.textContent = resolved.latin;
    inspName.textContent = resolved.name;
    inspSysBadge.textContent = resolved.system;
    inspRegBadge.textContent = resolved.region;

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">Anatomical Overview</div>
        <p>${resolved.desc}</p>
      </div>

      ${resolved.clinical ? `
      <div class="clinical-card">
        <div class="clinical-card-title">Clinical High-Yield Pearl</div>
        <p>${resolved.clinical}</p>
      </div>` : ''}

      ${resolved.wiki ? `<a href="${resolved.wiki}" target="_blank" rel="noopener" class="insp-wiki-link">Open Reference Article →</a>` : ''}
    `;
  } else {
    // Ultimate intelligent fallback
    inspLatin.textContent = data.type === 'bone' ? 'Os / Systema Skeletale' : 'Musculus / Systema Musculare';
    inspName.textContent = data.name || 'Structure';
    inspSysBadge.textContent = data.type === 'bone' ? 'Skeletal System' : (data.type === 'vessel' ? 'Cardiovascular System' : (data.type === 'nerve' ? 'Nervous System' : `Muscular (Layer ${data.layer || 1})`));
    inspRegBadge.textContent = 'Human Anatomy';

    let descHtml = data.description ? `<p>${data.description.replace(/\n\n/g, '<br><br>')}</p>` : '<p>High-resolution anatomical mesh from Z-Anatomy atlas.</p>';

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">Description</div>
        ${descHtml}
      </div>
      ${data.wikiLink ? `<a href="${data.wikiLink}" target="_blank" rel="noopener" class="insp-wiki-link">Open Wikipedia Reference →</a>` : ''}
    `;
  }

  inspector.classList.add('visible');
}

/* ──────────────────────────────────────────────────────────────
   14. CAMERA ORBIT & VIEWPORT CONTROLS
   ────────────────────────────────────────────────────────────── */
let isAutoRotating = false;
document.getElementById('autorotate-btn').addEventListener('click', () => {
  isAutoRotating = !isAutoRotating;
  if (isAutoRotating) document.querySelector('.angle-btn.active')?.classList.remove('active');
  controls.autoRotate = isAutoRotating;
  controls.autoRotateSpeed = 1.8;
  document.getElementById('autorotate-btn').classList.toggle('active', isAutoRotating);
});

function zoomCameraTo(targetPos, targetLookAt, duration = 1.0) {
  cancelCameraTween();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) duration = 0.001;
  const startPos = camera.position.clone();
  const startTarget = controls.target.clone();
  const startTime = performance.now();
  const from = new THREE.Spherical().setFromVector3(startPos.sub(startTarget));
  const to = new THREE.Spherical().setFromVector3(targetPos.clone().sub(targetLookAt));
  const turn = Math.atan2(Math.sin(to.theta - from.theta), Math.cos(to.theta - from.theta));

  function animateCam(now) {
    const elapsed = (now - startTime) / 1000;
    const t = THREE.MathUtils.clamp(elapsed / duration, 0, 1);
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    controls.target.lerpVectors(startTarget, targetLookAt, ease);
    camera.position.setFromSphericalCoords(
      THREE.MathUtils.lerp(from.radius, to.radius, ease),
      THREE.MathUtils.lerp(from.phi, to.phi, ease),
      from.theta + turn * ease
    ).add(controls.target);

    if (t < 1.0) {
      activeCamTweenId = requestAnimationFrame(animateCam);
    } else {
      activeCamTweenId = null;
    }
  }
  activeCamTweenId = requestAnimationFrame(animateCam);
}

function zoomToMesh(mesh) {
  const box = new THREE.Box3().setFromObject(mesh);
  const center = new THREE.Vector3();
  box.getCenter(center);
  const size = new THREE.Vector3();
  box.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z);

  const dist = Math.max(maxDim * 2.2, size.x * 2.0 / camera.aspect, 0.12);
  const targetCamPos = center.clone().add(new THREE.Vector3(0, maxDim * 0.2, dist));
  zoomCameraTo(targetCamPos, center);
}

const viewports = {
  anterior: { pos: new THREE.Vector3(0, 0.99, 2.88), target: new THREE.Vector3(0, 0.86, 0) },
  posterior: { pos: new THREE.Vector3(0, 0.99, -2.88), target: new THREE.Vector3(0, 0.86, 0) },
  left: { pos: new THREE.Vector3(2.88, 0.99, 0), target: new THREE.Vector3(0, 0.86, 0) },
  right: { pos: new THREE.Vector3(-2.88, 0.99, 0), target: new THREE.Vector3(0, 0.86, 0) },
  thorax: { pos: new THREE.Vector3(0.1, 1.30, 0.85), target: new THREE.Vector3(0, 1.28, 0.02) },
  abdomen: { pos: new THREE.Vector3(0.1, 1.15, 0.85), target: new THREE.Vector3(0, 1.12, 0.02) },
  pelvis: { pos: new THREE.Vector3(0, 0.92, 0.95), target: new THREE.Vector3(0, 0.88, 0) },
  head: { pos: new THREE.Vector3(0, 1.62, 0.75), target: new THREE.Vector3(0, 1.60, 0) }
};

function getScaledViewportPos(vp) {
  const aspect = container.clientWidth / Math.max(container.clientHeight, 1);
  if (vp.pos.distanceTo(vp.target) > 2) return vp.pos;
  if (aspect >= 0.8) return vp.pos;
  const scale = Math.min(1.55, 0.85 / aspect);
  return vp.target.clone().add(vp.pos.clone().sub(vp.target).multiplyScalar(scale));
}

document.querySelectorAll('.angle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.angle-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (isAutoRotating) document.getElementById('autorotate-btn').click();
    const vp = viewports[btn.dataset.cam];
    if (vp) zoomCameraTo(getScaledViewportPos(vp), vp.target);
  });
});

document.getElementById('brand-btn').addEventListener('click', () => {
  document.querySelector('[data-cam="anterior"]').click();
  deselectStructure();
});

document.getElementById('clean-view-btn').addEventListener('click', () => {
  document.body.classList.add('clean-mode');
});
document.getElementById('exit-clean-btn').addEventListener('click', () => {
  document.body.classList.remove('clean-mode');
});

// Search and saved structures both reveal the selected layer before focusing.
function revealItem(item) {
  const {mesh, type, atlasKey} = item;
  closeCompetingPanels('inspector');
  if (type === 'preset') {
    deselectStructure();
    document.querySelector(`[data-preset="${atlasKey}"]`).click();
    return;
  }
  tracePathMode = false;
  isGhostMode = false;
  document.getElementById('ghost-toggle-btn').classList.remove('active');
  mesh.userData.type ||= type;
  mesh.userData.name ||= item.name;
  if (atlasKey) mesh.userData.atlasKey ||= atlasKey;
  deselectStructure();
  const layer = {bone:'bones', muscle:'muscles', organ:'organs', nerve:'nerves', vessel:'vessels'}[type];
  if (layer && !layerVisibilityState[layer]) {
    layerVisibilityState[layer] = true;
    document.querySelector(`[data-layer="${layer}"]`).classList.add('active');
    document.querySelector('.sys-tab.active')?.classList.remove('active');
  }
  if (type === 'muscle' && (!currentDissectLevel || !mesh.visible)) {
    dissectSlider.value = 3;
    dissectSlider.dispatchEvent(new Event('input'));
  }
  const sub = mesh.userData.subLayer;
  if (sub) {
    nvSubLayerState[sub] = true;
    window._syncNvSubChips?.();
  }
  hiddenMeshes.delete(mesh);
  if (atlasKey) allOrganMeshes.forEach(m => {
    if (m.userData.atlasKey === atlasKey) hiddenMeshes.delete(m);
  });
  // Isolate search results so outer layers cannot conceal an internal structure.
  isolatedMesh = mesh;
  selectStructure(mesh);
  zoomToMesh(mesh);
  if (!inspector.classList.contains('visible')) showMedicalInspector(mesh.userData);
}

const studio = setupStudio({
  items: searchableItems, camera, controls, select: selectStructure, open: revealItem,
  escape() {
    if (inspector.classList.contains('visible')) inspector.classList.remove('visible');
    else if (document.querySelector('#mpr-btn.active,#scalpel-btn.active,#nv-panel-btn.active')) closeCompetingPanels();
    else deselectStructure();
  }
});

document.getElementById('reset-layers').onclick = () => {
  showAllStructures();
  dissectSlider.value = 3;
  dissectSlider.dispatchEvent(new Event('input'));
};
document.getElementById('restore-view').onclick = () => {
  showAllStructures();
  document.querySelector('[data-system="composite"]').click();
};
document.getElementById('orientation').onclick = () => document.querySelector('[data-cam="anterior"]').click();
document.getElementById('fit').onclick = () => {
  const pos = camera.position.clone().sub(controls.target);
  const target = viewports.anterior.target;
  zoomCameraTo(pos.setLength(getScaledViewportPos(viewports.anterior).distanceTo(target)).add(target), target, .45);
};
for (const [id, factor] of [['zoom-in', .78], ['zoom-out', 1/.78]]) {
  document.getElementById(id).onclick = () => {
    const target = controls.target.clone();
    const offset = camera.position.clone().sub(target);
    offset.setLength(THREE.MathUtils.clamp(offset.length()*factor,controls.minDistance,controls.maxDistance));
    zoomCameraTo(offset.add(target), target, .22);
  };
}

/* ──────────────────────────────────────────────────────────────
   16. FINAL INITIALIZATION & ANIMATION LOOP
   ────────────────────────────────────────────────────────────── */
function finishSceneLoading() {
  studio.landmarks.reload();
  loadBar.style.width = '100%';
  loadMsg.textContent = 'Atlas ready';
  setTimeout(() => {
    loaderOverlay.classList.add('hidden');
    setTimeout(() => {
      loaderOverlay.style.display = 'none';
    }, 600);
  }, 400);

  applyVisibility();

  // Mount Interactive Surgical Scalpel Engine for Precision Virtual Dissection
  if (!surgicalScalpelEngine && typeof SurgicalScalpelEngine !== 'undefined') {
    try {
      surgicalScalpelEngine = new SurgicalScalpelEngine({
        scene: scene,
        camera: camera,
        renderer: renderer,
        controls: controls,
        allInteractiveMeshes: allInteractiveMeshes,
        interactiveMeshes: allInteractiveMeshes,
        THREE: THREE,
        onIncisionMade: (data) => {
          console.log('Surgical incision made:', data);
        },
        onLayerExcised: (mesh) => {
          console.log('Surgical layer excised:', mesh.userData?.name);
          hiddenMeshes.add(mesh);
          applyVisibility();
        },
        onLayerRestored: (mesh) => {
          console.log('Surgical layer restored:', mesh.userData?.name);
          hiddenMeshes.delete(mesh);
          applyVisibility();
        },
        onRestitchAll: (restoredMeshes) => {
          console.log('All layers restitched:', restoredMeshes.length);
          restoredMeshes.forEach(m => hiddenMeshes.delete(m));
          applyVisibility();
        }
      });
      surgicalScalpelEngine.mountHUD(document.body);
      surgicalScalpelEngine.on('disable', () => {
        const sb = document.getElementById('scalpel-btn');
        if (sb) sb.classList.remove('active');
      });
    } catch (err) {
      console.warn('Scalpel engine initialization deferred:', err);
    }
  }
}

// Extend the frustum behind the controls while keeping the orbit target centered
// in the usable area. Raycasting still uses the full canvas rectangle.
function resizeViewer() {
  const {left,top,width,height} = container.getBoundingClientRect();
  const frameWidth = Math.max(width, height * 0.42);
  camera.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(19)) * frameWidth / width));
  camera.setViewOffset(width, height, -left, -top, innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  studio.landmarks.invalidate();
}
new ResizeObserver(resizeViewer).observe(container);
resizeViewer();

function drawLandmarks() {
  const {muscles, organs, vessels, nerves} = layerVisibilityState;
  const set = muscles && currentDissectLevel ? (Math.abs(controls.getAzimuthalAngle()) < Math.PI/2 ? 'front' : 'back')
    : nerves ? 'nerve' : vessels ? 'vessel' : organs ? 'organ' : 'bone';
  studio.landmarks.draw(set, !selectedMesh && !crossSectionEngine.enabled && !surgicalScalpelEngine?.active);
}

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getDelta();
  const dt = Math.min(elapsed, 0.05);
  const t = clock.elapsedTime;

  controls.update();

  if (crossSectionEngine && crossSectionEngine.enabled && typeof crossSectionEngine.update === 'function') {
    crossSectionEngine.update(dt);
  }

  if (arterialPulseEngine && typeof arterialPulseEngine.update === 'function') {
    arterialPulseEngine.update(elapsed);
  }

  if (neurovascularSystem?.neuralImpulse && typeof neurovascularSystem.neuralImpulse.update === 'function') {
    neurovascularSystem.neuralImpulse.update(dt);
  }

  if (surgicalScalpelEngine && typeof surgicalScalpelEngine.update === 'function') {
    surgicalScalpelEngine.update(dt);
  }

  if (originMarker && originMarker.visible) {
    const markerPulse = 0.85 + 0.25 * Math.sin(t * 6.0);
    originMarker.scale.setScalar(markerPulse);
    insertMarker.scale.setScalar(markerPulse);
    if (originRing && originRing.visible) {
      originRing.scale.setScalar(0.9 + 0.35 * Math.sin(t * 6.0));
      insertRing.scale.setScalar(0.9 + 0.35 * Math.sin(t * 6.0));
      originRing.quaternion.copy(camera.quaternion);
      insertRing.quaternion.copy(camera.quaternion);
    }
    if (oiLine && oiLine.visible && oiLineMat) {
      oiLineMat.dashOffset -= 0.075 * dt;
    }
  }

  if (beatingHeartGroup && beatingHeartGroup.visible) {
    let heartBeat = 1.0;
    if (arterialPulseEngine && typeof arterialPulseEngine.getCardiacScale === 'function') {
      heartBeat = arterialPulseEngine.getCardiacScale();
    } else {
      const pulse = Math.sin(t * 3.8);
      heartBeat = 1.0 + (pulse > 0.65 ? Math.pow(pulse, 4) * 0.045 : 0);
    }
    const baseScale = 0.115 / 3.21;
    beatingHeartGroup.scale.set(heartBeat * baseScale, heartBeat * baseScale, heartBeat * baseScale);
  }

  renderer.render(scene, camera);
  drawLandmarks();
}

loadBodyModel();
animate();
</script>
</body>
</html>
'''

if __name__ == '__main__':
    output = Path(__file__).with_name('index.html')
    output.write_text(html_code, encoding='utf-8')
    print(f'Generated {output.name} ({output.stat().st_size} bytes)')
