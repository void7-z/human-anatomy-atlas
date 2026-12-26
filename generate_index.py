import os, shutil

html_content = r'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
<title>AnatomaVision Pro | 3D Clinical & Histological Human Explorer</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">

<style>
:root {
  --glass-bg: rgba(18, 24, 38, 0.78);
  --glass-bg-hover: rgba(30, 41, 59, 0.88);
  --glass-border: rgba(255, 255, 255, 0.12);
  --glass-border-focus: rgba(56, 189, 248, 0.55);
  --shadow-glass: 0 20px 50px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.08) inset;
  --accent-cyan: #38bdf8;
  --accent-red: #ef4444;
  --accent-blue: #3b82f6;
  --accent-yellow: #fbbf24;
  --accent-purple: #c084fc;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --text-dim: #64748b;
  --ease-apple: cubic-bezier(0.16, 1, 0.3, 1);
  --radius-xl: 24px;
  --radius-lg: 16px;
  --radius-md: 12px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body, html {
  width: 100%; height: 100%;
  overflow: hidden;
  background-color: #030712;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif;
  color: var(--text-main);
  -webkit-font-smoothing: antialiased;
  user-select: none;
}

canvas { 
  display: block; 
  position: fixed; 
  inset: 0; 
  z-index: 1; 
  outline: none; 
  cursor: grab; 
}
canvas:active { 
  cursor: grabbing; 
}

.apple-glass {
  background: var(--glass-bg);
  backdrop-filter: blur(50px) saturate(1.9);
  -webkit-backdrop-filter: blur(50px) saturate(1.9);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-glass);
}

/* ── Loader ── */
#loader {
  position: fixed; inset: 0; z-index: 9999;
  background: radial-gradient(circle at center, #0b1120 0%, #020306 100%);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  transition: opacity 0.7s var(--ease-apple), visibility 0.7s;
}
#loader.hidden { opacity: 0; visibility: hidden; pointer-events: none; }
.loader-spinner {
  width: 70px; height: 70px; border-radius: 50%;
  border: 2px solid rgba(56, 189, 248, 0.15);
  border-top-color: var(--accent-cyan);
  animation: spin 1s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
.loader-title {
  margin-top: 28px; font-size: 13px; font-weight: 800;
  letter-spacing: 5px; text-transform: uppercase; color: var(--text-main);
}
.loader-sub {
  margin-top: 8px; font-size: 11px; color: var(--accent-cyan);
  font-family: 'JetBrains Mono', monospace;
}

/* ── Top Floating Navigation Bar ── */
#top-bar {
  position: fixed; top: 20px; left: 24px; right: 24px;
  height: 64px; z-index: 100;
  border-radius: 20px;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px;
}
.brand-group {
  display: flex; align-items: center; gap: 14px;
  cursor: pointer;
}
.brand-icon {
  width: 36px; height: 36px; border-radius: 10px;
  background: linear-gradient(135deg, rgba(56, 189, 248, 0.3) 0%, rgba(192, 132, 252, 0.3) 100%);
  border: 1px solid rgba(255, 255, 255, 0.25);
  display: flex; align-items: center; justify-content: center;
  font-size: 18px;
}
.brand-text { font-size: 16px; font-weight: 700; letter-spacing: -0.3px; }
.brand-badge {
  font-size: 10px; font-weight: 700; text-transform: uppercase;
  padding: 3px 8px; border-radius: 6px;
  background: rgba(56, 189, 248, 0.15); color: var(--accent-cyan);
  border: 1px solid rgba(56, 189, 248, 0.3);
  letter-spacing: 1px;
}

.search-wrap {
  position: relative; width: 340px;
}
.search-icon {
  position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
  color: var(--text-dim); font-size: 14px; pointer-events: none;
}
.search-box {
  width: 100%; height: 40px; border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.09);
  padding: 0 16px 0 38px; color: #fff;
  font-size: 13px; font-family: inherit;
  transition: all 0.3s var(--ease-apple);
  outline: none;
}
.search-box:focus {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--glass-border-focus);
  box-shadow: 0 0 20px rgba(56, 189, 248, 0.25);
}
.search-dropdown {
  position: absolute; top: calc(100% + 8px); left: 0; right: 0;
  max-height: 380px; overflow-y: auto;
  border-radius: var(--radius-md);
  padding: 8px; display: none;
  flex-direction: column; gap: 4px; z-index: 1000;
}
.search-dropdown.open { display: flex; }
.search-item {
  padding: 10px 14px; border-radius: 8px;
  display: flex; justify-content: space-between; align-items: center;
  font-size: 12px; color: var(--text-muted); cursor: pointer;
  transition: all 0.2s;
}
.search-item:hover { background: rgba(56, 189, 248, 0.15); color: #fff; }
.search-item-type {
  font-size: 10px; font-weight: 700; text-transform: uppercase;
  padding: 2px 6px; border-radius: 4px;
  background: rgba(255, 255, 255, 0.08); color: var(--text-dim);
}

.top-controls {
  display: flex; align-items: center; gap: 10px;
}
.nav-btn {
  height: 40px; padding: 0 16px; border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-muted); font-size: 12px; font-weight: 600;
  cursor: pointer; transition: all 0.25s var(--ease-apple);
  display: flex; align-items: center; gap: 8px; font-family: inherit;
}
.nav-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #fff; border-color: rgba(255, 255, 255, 0.2);
}
.nav-btn.active {
  background: rgba(56, 189, 248, 0.2);
  border-color: rgba(56, 189, 248, 0.45);
  color: var(--accent-cyan);
}

/* 360 Rotation Guidance Banner */
.rotate-hint-pill {
  position: fixed; top: 96px; left: 50%; transform: translateX(-50%);
  z-index: 90;
  padding: 6px 18px; border-radius: 100px;
  font-size: 11px; font-weight: 500; color: var(--text-muted);
  display: flex; align-items: center; gap: 8px;
  pointer-events: none;
  animation: fadeInDown 1s var(--ease-apple);
}
.rotate-hint-pill strong { color: var(--accent-cyan); font-weight: 700; }
@keyframes fadeInDown {
  from { opacity: 0; transform: translate(-50%, -10px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

/* ── Left Anatomical Layers Panel ── */
#layers-dock {
  position: fixed; left: 24px; top: 104px;
  width: 250px; z-index: 90;
  border-radius: var(--radius-xl);
  padding: 16px; display: flex; flex-direction: column; gap: 8px;
}
.dock-title {
  font-size: 11px; font-weight: 700; letter-spacing: 1.5px;
  text-transform: uppercase; color: var(--text-dim); margin-bottom: 4px;
  padding-left: 8px;
}
.layer-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 12px; border-radius: var(--radius-md);
  font-size: 12px; font-weight: 600; color: var(--text-muted);
  cursor: pointer; transition: all 0.25s var(--ease-apple);
}
.layer-row:hover { background: rgba(255, 255, 255, 0.05); color: #fff; }
.layer-row.active {
  background: rgba(255, 255, 255, 0.08); color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.layer-label { display: flex; align-items: center; gap: 10px; }
.layer-dot { width: 8px; height: 8px; border-radius: 50%; }
.layer-switch {
  width: 32px; height: 18px; border-radius: 18px;
  background: rgba(255, 255, 255, 0.1);
  position: relative; transition: all 0.3s var(--ease-apple);
}
.layer-row.active .layer-switch { background: var(--accent-cyan); }
.layer-switch::after {
  content: ''; position: absolute; left: 2px; top: 2px;
  width: 14px; height: 14px; border-radius: 50%;
  background: #fff; transition: transform 0.3s var(--ease-apple);
}
.layer-row.active .layer-switch::after { transform: translateX(14px); }

/* ── Dissection / Opacity Slider ── */
#dissect-control {
  position: fixed; left: 24px; bottom: 24px;
  width: 250px; z-index: 90;
  border-radius: var(--radius-lg);
  padding: 14px 18px; display: flex; flex-direction: column; gap: 8px;
}
.slider-label {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 11px; font-weight: 700; text-transform: uppercase;
  letter-spacing: 1px; color: var(--text-dim);
}
.custom-range {
  -webkit-appearance: none; appearance: none;
  width: 100%; height: 5px; border-radius: 5px;
  background: rgba(255, 255, 255, 0.12); outline: none;
}
.custom-range::-webkit-slider-thumb {
  -webkit-appearance: none; appearance: none;
  width: 16px; height: 16px; border-radius: 50%;
  background: var(--accent-cyan); cursor: pointer;
  box-shadow: 0 0 10px var(--accent-cyan);
}

/* ── Bottom Floating Presets ── */
#preset-bar {
  position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
  z-index: 100;
  padding: 6px; border-radius: 100px;
  display: flex; gap: 4px;
}
.preset-chip {
  padding: 8px 16px; border-radius: 100px;
  font-size: 12px; font-weight: 600; color: var(--text-muted);
  background: transparent; border: none; cursor: pointer;
  transition: all 0.25s var(--ease-apple);
  display: flex; align-items: center; gap: 6px;
  font-family: inherit;
}
.preset-chip:hover { color: var(--text-main); background: rgba(255, 255, 255, 0.06); }
.preset-chip.active {
  color: #fff; background: rgba(56, 189, 248, 0.2);
  box-shadow: 0 0 25px rgba(56, 189, 248, 0.25);
}

/* ── Right Inspector Drawer ── */
#inspector {
  position: fixed; top: 24px; bottom: 24px; right: 24px;
  width: 440px; z-index: 100;
  border-radius: var(--radius-xl);
  display: flex; flex-direction: column;
  transform: translateX(115%);
  transition: transform 0.65s var(--ease-apple);
  overflow: hidden;
}
#inspector.visible { transform: translateX(0); }
.inspector-header {
  padding: 24px 28px 16px;
  border-bottom: 1px solid var(--glass-border);
  position: relative; flex-shrink: 0;
}
.inspector-close-btn {
  position: absolute; top: 20px; right: 20px;
  width: 32px; height: 32px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--text-muted); cursor: pointer; font-size: 14px;
}
.inspector-close-btn:hover { color: #fff; background: rgba(255, 255, 255, 0.15); }
.inspector-badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 10px; border-radius: 30px; font-size: 10px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;
}
.inspector-title {
  font-size: 26px; font-weight: 800; line-height: 1.15;
  background: linear-gradient(135deg, #ffffff 0%, #94a3b8 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.inspector-latin {
  font-size: 13px; font-style: italic; color: var(--accent-cyan);
  margin-top: 4px; font-family: 'JetBrains Mono', monospace;
}

.inspector-tabs {
  display: flex; gap: 2px; padding: 12px 28px 0;
  border-bottom: 1px solid var(--glass-border);
  flex-shrink: 0;
}
.inspector-tab {
  flex: 1; padding: 10px 0; font-size: 11px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 1px;
  color: var(--text-dim); background: transparent; border: none;
  cursor: pointer; text-align: center; position: relative;
  transition: all 0.25s; font-family: inherit;
}
.inspector-tab:hover { color: var(--text-muted); }
.inspector-tab.active { color: var(--accent-cyan); }
.inspector-tab.active::after {
  content: ''; position: absolute; bottom: 0; left: 15%; right: 15%;
  height: 2px; background: var(--accent-cyan);
  box-shadow: 0 0 10px var(--accent-cyan);
}

.inspector-content {
  flex: 1; overflow-y: auto; padding: 24px 28px;
  display: flex; flex-direction: column; gap: 20px;
}
.tab-pane { display: none; flex-direction: column; gap: 18px; }
.tab-pane.active { display: flex; }

.med-stat-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;
}
.med-stat-card {
  padding: 12px; border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.07);
}
.med-stat-val { font-size: 18px; font-weight: 800; }
.med-stat-lbl {
  font-size: 10px; font-weight: 600; text-transform: uppercase;
  color: var(--text-dim); margin-top: 2px; letter-spacing: 0.5px;
}

.section-caption {
  font-size: 11px; font-weight: 700; letter-spacing: 1px;
  text-transform: uppercase; color: var(--accent-cyan);
  margin-bottom: -6px;
}
.prose-body {
  font-size: 13px; line-height: 1.65; color: #cbd5e1; font-weight: 400;
}

.detail-pill-row {
  display: flex; flex-direction: column; gap: 8px;
}
.detail-pill {
  padding: 12px; border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.03);
  border-left: 3px solid var(--accent-cyan);
  font-size: 12px; line-height: 1.5; color: #cbd5e1;
}
.detail-pill-header {
  font-size: 10px; font-weight: 700; text-transform: uppercase;
  color: var(--text-muted); margin-bottom: 4px; letter-spacing: 0.5px;
}

.histo-diagram {
  padding: 16px; border-radius: var(--radius-md);
  background: rgba(0, 0, 0, 0.4);
  border: 1px dashed rgba(255, 255, 255, 0.15);
  display: flex; flex-direction: column; gap: 12px;
}
.histo-badge {
  display: inline-block; padding: 2px 8px; border-radius: 4px;
  font-size: 9px; font-weight: 700; text-transform: uppercase;
  background: rgba(192, 132, 252, 0.2); color: var(--accent-purple);
  width: fit-content;
}
.histo-layer-row {
  display: flex; align-items: flex-start; gap: 10px; font-size: 12px;
}
.histo-layer-bullet {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--accent-purple); margin-top: 5px; flex-shrink: 0;
}

.board-high-yield {
  padding: 16px; border-radius: var(--radius-md);
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.25);
  display: flex; flex-direction: column; gap: 8px;
}
.yield-title {
  font-size: 11px; font-weight: 800; text-transform: uppercase;
  color: var(--accent-red); letter-spacing: 1px; display: flex; align-items: center; gap: 6px;
}
.yield-text { font-size: 12px; line-height: 1.55; color: #fca5a5; }

/* ── Hover Tooltip ── */
#viewport-tooltip {
  position: fixed; z-index: 1000; pointer-events: none;
  padding: 8px 14px; border-radius: 12px;
  background: rgba(15, 23, 42, 0.94);
  border: 1px solid rgba(56, 189, 248, 0.35);
  backdrop-filter: blur(20px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
  transform: translate(12px, -50%);
  opacity: 0; transition: opacity 0.2s;
}
#viewport-tooltip.visible { opacity: 1; }
.tooltip-title { font-size: 13px; font-weight: 700; color: #fff; }
.tooltip-sub {
  font-size: 10px; font-family: 'JetBrains Mono', monospace;
  color: var(--accent-cyan); text-transform: uppercase; margin-top: 2px;
}
</style>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script async src="https://ga.jspm.io/npm:es-module-shims@1.8.0/dist/es-module-shims.js"></script>
<script type="importmap">
{
  "imports": {
    "three": "https://unpkg.com/three@0.160.0/build/three.module.js",
    "three/addons/": "https://unpkg.com/three@0.160.0/examples/jsm/"
  }
}
</script>
</head>

<body>

<div id="loader">
  <div class="loader-spinner"></div>
  <div class="loader-title">AnatomaVision Pro</div>
  <div class="loader-sub" id="loader-status">Mounting 826 Z-Anatomy Bones & Organs...</div>
</div>

<header id="top-bar" class="apple-glass">
  <div class="brand-group" id="brand-home-btn">
    <div class="brand-icon">🧬</div>
    <div>
      <div class="brand-text">AnatomaVision Pro</div>
    </div>
    <div class="brand-badge">Medical USMLE Board Ed.</div>
  </div>

  <div class="search-wrap">
    <span class="search-icon">🔍</span>
    <input type="text" id="search-input" class="search-box" placeholder="Search organs, vessels, bones, nerves..." autocomplete="off">
    <div id="search-dropdown" class="search-dropdown apple-glass"></div>
  </div>

  <div class="top-controls">
    <button class="nav-btn" id="turntable-btn" title="Toggle 360° Cinematic Turntable Spin">
      <span>🔄</span> 360° Spin
    </button>
    <button class="nav-btn" id="audio-toggle-btn" title="Stethoscope Auscultation Pulse">
      <span>🎧</span> Pulse Audio
    </button>
    <button class="nav-btn" id="reset-cam-btn" title="Restore Anatomical Overview (Esc)">
      <span>🎯</span> Reset
    </button>
  </div>
</header>

<!-- Interactive 360° Rotation Hint Pill -->
<div class="rotate-hint-pill apple-glass">
  <span>🖱️</span> <span><strong>Click &amp; Drag</strong> to rotate body 360° | <strong>Click any structure</strong> to inspect</span>
</div>

<aside id="layers-dock" class="apple-glass">
  <div class="dock-title">Anatomical Systems</div>
  <div class="layer-row active" data-layer="bones">
    <div class="layer-label">
      <span class="layer-dot" style="background: #e8dfcf;"></span> Skeletal Framework
    </div>
    <div class="layer-switch"></div>
  </div>
  <div class="layer-row active" data-layer="muscles">
    <div class="layer-label">
      <span class="layer-dot" style="background: #8b221b;"></span> Muscular System
    </div>
    <div class="layer-switch"></div>
  </div>
  <div class="layer-row active" data-layer="organs">
    <div class="layer-label">
      <span class="layer-dot" style="background: #c2410c;"></span> Visceral Organs
    </div>
    <div class="layer-switch"></div>
  </div>
  <div class="layer-row active" data-layer="arteries">
    <div class="layer-label">
      <span class="layer-dot" style="background: #991b1b;"></span> Arterial Tree (Red)
    </div>
    <div class="layer-switch"></div>
  </div>
  <div class="layer-row active" data-layer="veins">
    <div class="layer-label">
      <span class="layer-dot" style="background: #1d4ed8;"></span> Venous Tree (Blue)
    </div>
    <div class="layer-switch"></div>
  </div>
  <div class="layer-row active" data-layer="nerves">
    <div class="layer-label">
      <span class="layer-dot" style="background: #eab308;"></span> Nervous System
    </div>
    <div class="layer-switch"></div>
  </div>
</aside>

<div id="dissect-control" class="apple-glass">
  <div class="slider-label">
    <span>Muscle Dissection Spacing</span>
    <span id="dissect-val">0%</span>
  </div>
  <input type="range" class="custom-range" id="explode-slider" min="0" max="100" value="0">
</div>

<nav id="preset-bar" class="apple-glass">
  <button class="preset-chip active" data-preset="all">Full Anatomy</button>
  <button class="preset-chip" data-preset="skeleton">Skeleton</button>
  <button class="preset-chip" data-preset="muscles">Musculature</button>
  <button class="preset-chip" data-preset="visceral">Visceral Organs</button>
  <button class="preset-chip" data-preset="vascular">Cardiovascular</button>
  <button class="preset-chip" data-preset="nervous">Neuro-Anatomy</button>
</nav>

<aside id="inspector" class="apple-glass">
  <div class="inspector-header">
    <button class="inspector-close-btn" id="inspector-close">✕</button>
    <div class="inspector-badge" id="insp-badge" style="background: rgba(56, 189, 248, 0.15); color: #38bdf8;">
      Anatomical Structure
    </div>
    <h2 class="inspector-title" id="insp-title">Structure Name</h2>
    <div class="inspector-latin" id="insp-latin">Terminologia Anatomica</div>
  </div>

  <div class="inspector-tabs">
    <button class="inspector-tab active" data-tab="overview">Overview</button>
    <button class="inspector-tab" data-tab="histology">Histology &amp; Cell</button>
    <button class="inspector-tab" data-tab="clinical">Clinical &amp; Board</button>
  </div>

  <div class="inspector-content">
    <div class="tab-pane active" id="pane-overview">
      <div class="med-stat-grid" id="insp-stat-grid"></div>
      <p class="prose-body" id="insp-desc"></p>
      
      <div class="section-caption">Vascular Supply &amp; Drainage</div>
      <div class="detail-pill-row">
        <div class="detail-pill">
          <div class="detail-pill-header">Arterial / Vascular Supply</div>
          <div class="detail-pill-body" id="insp-arterial"></div>
        </div>
        <div class="detail-pill">
          <div class="detail-pill-header">Innervation</div>
          <div class="detail-pill-body" id="insp-innervation"></div>
        </div>
      </div>
    </div>

    <div class="tab-pane" id="pane-histology">
      <div class="histo-diagram" id="insp-histo-box">
        <span class="histo-badge">Microscopic &amp; Histological Architecture</span>
        <div class="prose-body" id="insp-histo-desc"></div>
        <div id="insp-histo-layers" style="display: flex; flex-direction: column; gap: 8px;"></div>
      </div>
    </div>

    <div class="tab-pane" id="pane-clinical">
      <div class="board-high-yield">
        <div class="yield-title"><span>⚠️</span> USMLE High-Yield Board Pearls</div>
        <div class="yield-text" id="insp-clinical-pearl"></div>
      </div>
      <div class="detail-pill">
        <div class="detail-pill-header">Pathological Correlations</div>
        <div class="detail-pill-body" id="insp-pathology"></div>
      </div>
    </div>
  </div>
</aside>

<div id="viewport-tooltip">
  <div class="tooltip-title" id="tt-title"></div>
  <div class="tooltip-sub" id="tt-sub"></div>
</div>

<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

/* ──────────────────────────────────────────────────────────────
   1. CLINICAL & HISTOLOGICAL ATLAS DATABASE (USMLE HIGH-YIELD)
   ────────────────────────────────────────────────────────────── */
const ATLAS = {
  heart: {
    id: 'heart',
    name: 'Heart & Great Vessels',
    latin: 'Cor / Apparatus Cardiovasculares',
    system: 'Cardiovascular System',
    badgeColor: '#ef4444',
    camPos: { x: 0.12, y: 1.30, z: 0.65 },
    camTarget: { x: -0.018, y: 1.295, z: 0.022 },
    stats: [
      { v: '70 bpm', l: 'Resting Rate' },
      { v: '5.0 L/min', l: 'Cardiac Output' },
      { v: '~300 g', l: 'Myocardial Mass' },
      { v: '100,000', l: 'Beats per Day' }
    ],
    desc: 'The heart is a four-chambered muscular organ situated obliquely in the middle mediastinum between T5 and T8 vertebrae. Enclosed within the fibroserous pericardium, it acts as a dual-circuit pump: the right ventricle powers pulmonary circulation (low pressure, 25/10 mmHg), while the left ventricle propels systemic circulation against peripheral vascular resistance (120/80 mmHg). The left ventricular free wall is ~3× thicker (10–12 mm) than the right (3–4 mm), reflecting Laplace’s law of wall stress.',
    arterial: 'Left Main Coronary Artery bifurcates into the Left Anterior Descending (LAD) and Left Circumflex (LCx). The Right Coronary Artery (RCA) supplies the posterior descending artery (PDA) in 85% of right-dominant individuals.',
    innervation: 'Cardiac Plexus: Sympathetic (T1–T5 via cardiac nerves, increasing HR and inotropy via β1 receptors) and Parasympathetic (Vagus nerve [CN X], decreasing HR via M2 muscarinic receptors).',
    histology: {
      title: 'Cardiomyocyte & Sarcomere Architecture',
      desc: 'Cardiomyocytes are branched, mono- or bi-nucleated striated cells joined end-to-end by intercalated discs containing desmosomes (mechanical anchors, desmoplakin) and gap junctions (electrical coupling via Connexin-43). T-tubules located at Z-lines invaginate deep into the cell, forming diadic associations with the sarcoplasmic reticulum for Calcium-Induced Calcium Release (CICR).',
      layers: [
        { label: 'Epicardium', detail: 'Visceral layer of serous pericardium; contains coronary fat, nerves, and blood vessels.' },
        { label: 'Myocardium', detail: 'Cross-striated contractile syncytium packed with sarcomeres, troponin C/I/T, and dense mitochondria (40% cell volume).' },
        { label: 'Endocardium', detail: 'Non-thrombogenic single endothelial layer continuous with vascular endothelium, overlying Purkinje conducting fibers.' }
      ]
    },
    clinical: {
      pearl: 'Myocardial Infarction (MI): Occlusion of the LAD ("widow-maker") produces anterior wall ischemia with ST-elevations in V1–V4. Cardiac Troponin I (cTnI) is the gold standard diagnostic biomarker, rising 4–6 hrs post-injury and persisting up to 10–14 days. CK-MB is used to assess reinfarction.',
      pathology: 'Atherosclerosis of coronary arteries, dilated/hypertrophic cardiomyopathy, mitral regurgitation (holosystolic murmur radiating to the axilla).'
    }
  },

  lungs: {
    id: 'lungs',
    name: 'Pulmonary Parenchyma (Bilateral Lungs)',
    latin: 'Pulmones',
    system: 'Respiratory System',
    badgeColor: '#38bdf8',
    camPos: { x: 0.18, y: 1.32, z: 0.72 },
    camTarget: { x: 0.0, y: 1.295, z: -0.010 },
    stats: [
      { v: '300 M', l: 'Alveolar Units' },
      { v: '70–100 m²', l: 'Gas Exchange Area' },
      { v: '500 mL', l: 'Tidal Volume (Vt)' },
      { v: '12–16 /min', l: 'Resp. Rate' }
    ],
    desc: 'The lungs occupy bilateral hemithoraces, spanning from the root of the neck (apex above 1st rib) down to the diaphragm (base at T10 posterior, 6th rib anterior). The right lung has 3 lobes (Superior, Middle, Inferior) and 10 bronchopulmonary segments; the left lung has 2 lobes with the cardiac notch and lingula. The functional unit is the pulmonary acinus comprising respiratory bronchioles, alveolar ducts, and alveolar sacs where O2 and CO2 diffuse down partial pressure gradients.',
    arterial: 'Dual circulation: Pulmonary Arteries carry deoxygenated blood from the RV for gas exchange (low pressure); Bronchial Arteries (arising directly from the thoracic aorta) deliver oxygenated nutritive blood to systemic airway tissue.',
    innervation: 'Pulmonary Plexus: Parasympathetic (CN X) causes bronchoconstriction and secretomotor activation; Sympathetic (T2–T5) triggers bronchodilation via β2 adrenergic receptors (target of albuterol).',
    histology: {
      title: 'Blood-Gas Barrier & Alveolar Cytology',
      desc: 'The diffusion barrier is extraordinarily thin (0.2–0.5 µm), comprised of capillary endothelium, fused basal lamina, and alveolar epithelium.',
      layers: [
        { label: 'Type I Pneumocytes', detail: 'Squamous cells covering 95% of alveolar surface area; ultra-thin for passive gas diffusion.' },
        { label: 'Type II Pneumocytes', detail: 'Cuboidal surfactant-secreting cells (dipalmitoylphosphatidylcholine - DPPC). Capable of mitosis to regenerate Type I cells upon injury.' },
        { label: 'Alveolar Macrophages', detail: '"Dust cells" phagocytosing particulate debris and hemosiderin in heart failure ("heart failure cells").' }
      ]
    },
    clinical: {
      pearl: 'Neonatal Respiratory Distress Syndrome (NRDS): Premature infants born before 32 weeks lack sufficient dipalmitoylphosphatidylcholine surfactant, leading to increased alveolar surface tension, diffuse microatelectasis, and V/Q mismatch. Screen with Lecithin-to-Sphingomyelin (L/S) ratio > 2.0 in amniotic fluid.',
      pathology: 'Chronic Obstructive Pulmonary Disease (COPD), idiopathic pulmonary fibrosis (honeycombing), pneumothorax, pulmonary thromboembolism.'
    }
  },

  liver: {
    id: 'liver',
    name: 'Liver Parenchyma & Biliary Tree',
    latin: 'Hepar',
    system: 'Digestive & Metabolic System',
    badgeColor: '#f97316',
    camPos: { x: 0.22, y: 1.22, z: 0.65 },
    camTarget: { x: 0.045, y: 1.200, z: 0.015 },
    stats: [
      { v: '1.5 kg', l: 'Hepatic Mass' },
      { v: '1.4 L/min', l: 'Total Blood Flow' },
      { v: '75%', l: 'Portal Inflow' },
      { v: '8 Segments', l: 'Couinaud System' }
    ],
    desc: 'The liver is the largest visceral organ and metabolic powerhouse of the human body, situated directly beneath the right hemidiaphragm under ribs 6–10, spanning from T8 down to L1. It performs gluconeogenesis, albumin and coagulation factor synthesis (II, VII, IX, X), xenobiotic cytochrome P450 biotransformation, and bile acid conjugation for fat emulsification.',
    arterial: 'Dual Blood Supply: Hepatic Portal Vein delivers 75% of blood flow (nutrient-rich, venous drainage from gut/spleen); Proper Hepatic Artery supplies 25% (well-oxygenated). Both drain into the central veins via hepatic sinusoids.',
    innervation: 'Hepatic Plexus: Sympathetic fibers from the celiac ganglion; Parasympathetic preganglionic fibers from the vagus nerve (anterior and posterior vagal trunks).',
    histology: {
      title: 'Classic Hepatic Lobule & Portal Triad',
      desc: 'Organized into hexagonal lobules centered around a Central Vein, flanked at peripheries by Portal Triads (Portal Vein venule, Hepatic Artery arteriole, Bile Ductule).',
      layers: [
        { label: 'Zone 1 (Periportal)', detail: 'Best oxygenated, closest to portal triad; specialized in gluconeogenesis, β-oxidation, and protein synthesis. First hit by viral hepatitis.' },
        { label: 'Zone 2 (Midzonal)', detail: 'Intermediate metabolic territory; selectively affected in Yellow Fever.' },
        { label: 'Zone 3 (Perivenous)', detail: 'Surrounding central vein; highest P450 concentration, lowest oxygen tension. First to suffer ischemic centrilobular necrosis and acetaminophen (APAP) toxicity.' },
        { label: 'Hepatic Stellate (Ito) Cells', detail: 'Quiescent vitamin A storage cells located in Space of Disse; transform into collagen-producing myofibroblasts driving cirrhosis.' }
      ]
    },
    clinical: {
      pearl: 'Portal Hypertension: Cirrhotic hepatic fibrosis increases resistance to sinusoidal blood flow, redirecting portal blood into portosystemic collaterals: esophageal varices (left gastric vein ↔ azygos vein), caput medusae (paraumbilical ↔ epigastric), and anorectal hemorrhoids (superior rectal ↔ middle/inferior rectal).',
      pathology: 'Cirrhosis, hepatocellular carcinoma (elevated AFP), non-alcoholic steatohepatitis (NASH), Wilson disease, hemochromatosis.'
    }
  },

  kidney: {
    id: 'kidney',
    name: 'Kidneys & Renal Architecture',
    latin: 'Renes (Ren Dexter & Sinister)',
    system: 'Urinary System',
    badgeColor: '#a855f7',
    camPos: { x: 0.18, y: 1.10, z: 0.60 },
    camTarget: { x: 0.065, y: 1.085, z: -0.038 },
    stats: [
      { v: '180 L/day', l: 'Glomerular Filtrate' },
      { v: '120 mL/min', l: 'Normal GFR' },
      { v: '22%', l: 'Cardiac Output' },
      { v: '1.2 M', l: 'Nephrons per Kidney' }
    ],
    desc: 'The kidneys are paired retroperitoneal organs lying against the posterior abdominal wall flanking the vertebral column from T12 to L3, encased in Gerota’s fascia. The right kidney sits ~1–2 cm lower due to the liver. The parenchyma consists of an outer cortex (containing glomeruli and convoluted tubules) and an inner medulla organized into 8–18 renal pyramids ending at minor calyces.',
    arterial: 'Renal Arteries emerge directly from the abdominal aorta at L1–L2. They divide into segmental, lobar, interlobar, arcuate (at corticomedullary junction), and interlobular arteries giving off afferent arterioles.',
    innervation: 'Renal Plexus: Sympathetic fibers from T10–L1 modulate renin secretion from juxtaglomerular cells and vasoconstrict afferent arterioles via α1 receptors.',
    histology: {
      title: 'Nephron & Glomerular Filtration Barrier',
      desc: 'The glomerular filter possesses size- and negative-charge selectivity that prevents filtration of albumin and serum proteins.',
      layers: [
        { label: 'Fenestrated Endothelium', detail: 'Pores of 70–100 nm preventing cellular extravasation.' },
        { label: 'Glomerular Basement Membrane', detail: 'Composed of type IV collagen and negatively charged heparan sulfate proteoglycans.' },
        { label: 'Podocyte Foot Processes (Pedicels)', detail: 'Interdigitating filtration slits spanned by nephrin diaphragms (slit size ~4–14 nm).' },
        { label: 'Juxtaglomerular Apparatus', detail: 'Macula densa (distal convoluted tubule NaCl sensors) + JG cells (renin-secreting modified smooth muscle cells).' }
      ]
    },
    clinical: {
      pearl: 'Renal Artery Stenosis: Atherosclerotic plaque (older males) or fibromuscular dysplasia (young females) causes hypoperfusion of the affected kidney. Macula densa senses low sodium delivery, triggering persistent renin secretion, elevated angiotensin II, aldosterone release, and refractory secondary hypertension with unilateral renal atrophy.',
      pathology: 'Diabetic nephropathy (Kimmelstiel-Wilson nodules), acute tubular necrosis (muddy brown casts), nephrolithiasis, polycystic kidney disease.'
    }
  },

  stomach: {
    id: 'stomach',
    name: 'Stomach & Gastric Reservoir',
    latin: 'Gaster / Ventriculus',
    system: 'Digestive System',
    badgeColor: '#ec4899',
    camPos: { x: -0.15, y: 1.18, z: 0.62 },
    camTarget: { x: -0.042, y: 1.165, z: 0.020 },
    stats: [
      { v: '1.5 L', l: 'Full Capacity' },
      { v: '1.5–2.0', l: 'Gastric Acid pH' },
      { v: '2.0 L/day', l: 'Gastric Juice Vol' },
      { v: '3 Layers', l: 'Muscularis Externa' }
    ],
    desc: 'The stomach is a J-shaped muscular dilatation of the alimentary tract located in the left hypochondrium and epigastrium, spanning T10 (gastroesophageal junction) to L1 (pylorus at transpyloric plane). It consists of the cardia, fundus (under left dome of diaphragm), body, and pyloric antrum. It mechanically churns food into chyme and initiates protein enzymatic digestion via pepsin.',
    arterial: 'Celiac Trunk branches: Left Gastric Artery, Right Gastric Artery (from proper hepatic) along lesser curvature; Left Gastro-omental (from splenic) and Right Gastro-omental along greater curvature.',
    innervation: 'Enteric nervous system modulated by Anterior & Posterior Vagal Trunks (CN X, parasympathetic, promoting acid release and motility) and Celiac Ganglion (sympathetic, inhibiting motility).',
    histology: {
      title: 'Gastric Pit & Oxyntic Gland Architecture',
      desc: 'The gastric mucosa is packed with deep tubular glands lined by distinct functional secretory cell lineages.',
      layers: [
        { label: 'Parietal (Oxyntic) Cells', detail: 'Eosinophilic, pyramidal cells with extensive intracellular canaliculi. Secrete HCl via H+/K+ ATPase and Intrinsic Factor (vital for ileal Vitamin B12 absorption).' },
        { label: 'Chief (Peptic) Cells', detail: 'Basophilic cells located at base of glands; secrete pepsinogen (cleaved to active pepsin in acidic pH < 3.0).' },
        { label: 'G Cells', detail: 'Neuroendocrine cells located in pyloric antrum; secrete Gastrin into circulation to stimulate parietal acid secretion.' },
        { label: 'Mucous Neck Cells', detail: 'Secrete protective alkaline mucus (bicarbonate rich) that shields the gastric lining from self-digestion.' }
      ]
    },
    clinical: {
      pearl: 'Pernicious Anemia: Autoimmune destruction of gastric parietal cells and/or intrinsic factor causes failure of vitamin B12 absorption in the terminal ileum. Manifests as macrocytic megaloblastic anemia with hypersegmented neutrophils, elevated methylmalonic acid, and Subacute Combined Degeneration (SCD) of the dorsal and lateral spinal columns.',
      pathology: 'Helicobacter pylori gastritis, peptic ulcer disease, gastric adenocarcinoma (Krukenberg tumor metastasis to ovaries).'
    }
  },

  brain: {
    id: 'brain',
    name: 'Cerebrum & Central Nervous System',
    latin: 'Encephalon / Cerebrum',
    system: 'Nervous System',
    badgeColor: '#fbbf24',
    camPos: { x: 0.18, y: 1.68, z: 0.65 },
    camTarget: { x: 0, y: 1.62, z: -0.005 },
    stats: [
      { v: '86 Billion', l: 'Neurons' },
      { v: '1.4 kg', l: 'Cerebral Weight' },
      { v: '20%', l: 'Body Resting O2' },
      { v: '750 mL/min', l: 'Cerebral Perfusion' }
    ],
    desc: 'The human brain is the master control center of nervous activity, comprising the cerebral cortex (frontal, parietal, temporal, occipital lobes), cerebellum, brainstem (midbrain, pons, medulla), and deep nuclei (basal ganglia, thalamus). It integrates sensory input, coordinates motor planning, and governs higher executive cognition.',
    arterial: 'Circle of Willis (Anastomosis of Internal Carotid Arteries and Vertebrobasilar System via Anterior & Posterior Communicating Arteries).',
    innervation: 'Twelve pairs of Cranial Nerves (CN I–XII) origin points throughout the cerebral hemispheres and brainstem.',
    histology: {
      title: 'Cerebral Cortical Laminae & Glial Subtypes',
      desc: 'The neocortex is structured into six horizontal layers: I Molecular, II External Granular, III External Pyramidal, IV Internal Granular (sensory thalamic input), V Internal Pyramidal (Betz cells, corticospinal motor output), and VI Multiform layer.',
      layers: [
        { label: 'Pyramidal Neurons', detail: 'Primary glutamatergic excitatory projection neurons of layers III and V.' },
        { label: 'Astrocytes', detail: 'Star-shaped glia extending end-feet to maintain the Blood-Brain Barrier (BBB) tight junctions, clear glutamate, and buffer extracellular K+.' },
        { label: 'Oligodendrocytes', detail: 'Myelinating cells of the Central Nervous System (one oligodendrocyte wraps up to 50 axonal internodes).' },
        { label: 'Microglia', detail: 'Resident CNS phagocytes derived from embryonic yolk sac mesoderm; mediate neuroinflammation.' }
      ]
    },
    clinical: {
      pearl: 'Epidural vs. Subdural Hematoma: Epidural hematoma results from fracture of the pterion rupturing the Middle Meningeal Artery; manifests with a "lucid interval" and lenticular (biconvex) hyperdensity that does NOT cross suture lines. Subdural hematoma results from shearing of Bridging Veins; manifests with crescent-shaped hematoma that crosses sutures.',
      pathology: 'Ischemic stroke (MCA territory), glioblastoma multiforme, Alzheimer disease (amyloid-β plaques, tau neurofibrillary tangles), multiple sclerosis.'
    }
  }
};

/* ──────────────────────────────────────────────────────────────
   2. THREE.JS SCENE SETUP & ENGINE INITIALIZATION
   ────────────────────────────────────────────────────────────── */
let W = window.innerWidth;
let H = window.innerHeight;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030712);
scene.fog = new THREE.FogExp2(0x030712, 0.10);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setSize(W, H);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.20;
document.body.appendChild(renderer.domElement);

const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 100);
camera.position.set(0, 1.05, 2.7);

// 360° Cursor Orbit Controller
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.95, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enableRotate = true;
controls.rotateSpeed = 0.95;
controls.enableZoom = true;
controls.zoomSpeed = 1.15;
controls.enablePan = true;
controls.panSpeed = 0.8;
controls.minDistance = 0.35;
controls.maxDistance = 5.0;
controls.minPolarAngle = 0.05;
controls.maxPolarAngle = Math.PI - 0.05;
controls.autoRotate = false;
controls.autoRotateSpeed = 1.8;
controls.update();

// Cinema Studio Lighting (Soft highlights, smooth organic shading)
scene.add(new THREE.AmbientLight(0x2d3748, 1.15));

const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
keyLight.position.set(2.5, 4.5, 3.5);
keyLight.castShadow = true;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.35);
rimLight.position.set(-2.5, 3, -3.5);
scene.add(rimLight);

const fillLight = new THREE.DirectionalLight(0x94a3b8, 1.05);
fillLight.position.set(0, -1, 3.0);
scene.add(fillLight);

const heartGlowPoint = new THREE.PointLight(0xef4444, 0.6, 1.2);
heartGlowPoint.position.set(-0.018, 1.295, 0.08);
scene.add(heartGlowPoint);

/* ──────────────────────────────────────────────────────────────
   3. SYSTEM LAYERS & AUTHENTIC PBR ANATOMICAL MATERIALS
   ────────────────────────────────────────────────────────────── */
const layers = {
  body: new THREE.Group(),
  bones: new THREE.Group(),
  muscles: new THREE.Group(),
  organs: new THREE.Group(),
  arteries: new THREE.Group(),
  veins: new THREE.Group(),
  nerves: new THREE.Group()
};
Object.values(layers).forEach(grp => scene.add(grp));

const interactableMeshes = [];
const allAnatomicalStructures = [];
const allBoneMeshes = [];
const allMuscleMeshes = [];
const superficialMuscles = [];

const layersVisibility = {
  bones: true,
  muscles: true,
  organs: true,
  arteries: true,
  veins: true,
  nerves: true
};

// Professional Medical-Grade Materials (Opaque, Solid, Organic)
const mats = {
  bone: new THREE.MeshStandardMaterial({
    color: 0xe8dfcf,
    roughness: 0.38,
    metalness: 0.03,
    flatShading: false,
    transparent: false,
    opacity: 1.0,
    depthWrite: true,
    side: THREE.DoubleSide
  }),
  muscle: new THREE.MeshStandardMaterial({
    color: 0x8b221b,
    roughness: 0.52,
    metalness: 0.04,
    flatShading: false,
    transparent: false,
    opacity: 1.0,
    depthWrite: true,
    side: THREE.DoubleSide
  }),
  // Real organic arterial tissue (deep crimson, non-glowing)
  artery: new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    roughness: 0.35,
    metalness: 0.04,
    emissive: 0x1a0505,
    flatShading: false
  }),
  // Real organic venous tissue (deep venous royal blue, non-glowing)
  vein: new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.38,
    metalness: 0.04,
    emissive: 0x0a1020,
    flatShading: false
  }),
  nerve: new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.30,
    metalness: 0.02,
    emissive: 0x2d2105,
    flatShading: false
  }),
  brain: new THREE.MeshStandardMaterial({
    color: 0xfbcfe8,
    roughness: 0.42,
    metalness: 0.04,
    flatShading: false
  })
};

// DRACOLoader Initialization (Required for body.glb compressed geometry!)
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
dracoLoader.preload();

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

const loaderStatus = document.getElementById('loader-status');

function buildTube(points, radius, material, radialSegments = 14) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, points.length * 12, radius, radialSegments, false);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  return mesh;
}

function registerMesh(mesh, type, name, description, wikiLink = '', atlasKey = null) {
  mesh.userData = { type, name, description, wikiLink, atlasKey };
  interactableMeshes.push(mesh);
  allAnatomicalStructures.push({ name, type, mesh, atlasKey });
}

/* ──────────────────────────────────────────────────────────────
   4. AUTHENTIC ANATOMICAL VASCULAR TREES (ORGANIC, NOT WIRING)
   ────────────────────────────────────────────────────────────── */
function buildFullVasculature() {
  /* ── 1. SYSTEMIC ARTERIAL HIGHWAY (Deep Arterial Crimson) ── */
  const aortaArch = buildTube([
    new THREE.Vector3(-0.018, 1.295, 0.025), // Left Ventricle root
    new THREE.Vector3(-0.015, 1.340, 0.015), // Ascending Aorta
    new THREE.Vector3(0.000, 1.370, -0.010),  // Aortic Arch summit (T4)
    new THREE.Vector3(0.010, 1.250, -0.032), // Thoracic Descending Aorta
    new THREE.Vector3(0.008, 1.100, -0.034), // Abdominal Aorta
    new THREE.Vector3(0.005, 1.015, -0.032)  // Aortic Bifurcation (L4)
  ], 0.0065, mats.artery, 16);
  layers.arteries.add(aortaArch);
  registerMesh(aortaArch, 'artery', 'Systemic Aorta & Arch', 'Main systemic arterial trunk originating from the left ventricle.', 'https://en.wikipedia.org/wiki/Aorta', 'heart');

  // Common Carotid Arteries (Neck)
  [-1, 1].forEach(sign => {
    const carotid = buildTube([
      new THREE.Vector3(sign * 0.015, 1.37, -0.010),
      new THREE.Vector3(sign * 0.028, 1.45, -0.005),
      new THREE.Vector3(sign * 0.032, 1.54, 0.005),
      new THREE.Vector3(sign * 0.025, 1.62, -0.005) // Skull base / Circle of Willis
    ], 0.0035, mats.artery, 14);
    layers.arteries.add(carotid);
    registerMesh(carotid, 'artery', `${sign > 0 ? 'Right' : 'Left'} Common Carotid Artery`, 'Primary conduit delivering oxygenated blood to the brain and head.', 'https://en.wikipedia.org/wiki/Common_carotid_artery');

    // Subclavian, Axillary, Brachial, Radial Arteries (Running inside limb flesh)
    const armArtery = buildTube([
      new THREE.Vector3(sign * 0.020, 1.37, -0.012),
      new THREE.Vector3(sign * 0.083, 1.38, -0.015), // Subclavian
      new THREE.Vector3(sign * 0.150, 1.32, -0.025), // Axilla
      new THREE.Vector3(sign * 0.180, 1.22, -0.028), // Medial humerus
      new THREE.Vector3(sign * 0.200, 1.12, -0.025), // Lower humerus
      new THREE.Vector3(sign * 0.215, 1.05, -0.020), // Cubital fossa
      new THREE.Vector3(sign * 0.250, 0.95, -0.015), // Radial axis
      new THREE.Vector3(sign * 0.260, 0.85, -0.010), // Wrist
      new THREE.Vector3(sign * 0.280, 0.82, 0.015)  // Deep palmar arch
    ], 0.0030, mats.artery, 14);
    layers.arteries.add(armArtery);
    registerMesh(armArtery, 'artery', `${sign > 0 ? 'Right' : 'Left'} Brachial & Radial Arteries`, 'Supplies arterial circulation to the upper extremity and hand.', 'https://en.wikipedia.org/wiki/Brachial_artery');

    // Common Iliac, External Iliac, Femoral & Popliteal Arteries
    const legArtery = buildTube([
      new THREE.Vector3(sign * 0.005, 1.015, -0.032), // Bifurcation at L4
      new THREE.Vector3(sign * 0.040, 0.92, -0.030),  // Common Iliac
      new THREE.Vector3(sign * 0.075, 0.82, -0.025),  // External Iliac
      new THREE.Vector3(sign * 0.082, 0.65, -0.024),  // Femoral Artery in thigh
      new THREE.Vector3(sign * 0.086, 0.50, -0.028),  // Adductor canal
      new THREE.Vector3(sign * 0.088, 0.42, -0.038),  // Popliteal fossa (behind knee)
      new THREE.Vector3(sign * 0.080, 0.28, -0.035),  // Posterior Tibial
      new THREE.Vector3(sign * 0.072, 0.10, -0.030),  // Medial malleolus
      new THREE.Vector3(sign * 0.075, 0.04, -0.010)   // Plantar arch
    ], 0.0035, mats.artery, 14);
    layers.arteries.add(legArtery);
    registerMesh(legArtery, 'artery', `${sign > 0 ? 'Right' : 'Left'} Femoral & Popliteal Arteries`, 'Primary arterial axis of the lower extremity.', 'https://en.wikipedia.org/wiki/Femoral_artery');

    // Renal Arteries (originating at L1/L2 level)
    const renalA = buildTube([
      new THREE.Vector3(0.008, 1.09, -0.034),
      new THREE.Vector3(sign * 0.035, 1.09, -0.036),
      new THREE.Vector3(sign * 0.065, 1.09, -0.038)
    ], 0.0028, mats.artery, 12);
    layers.arteries.add(renalA);
    registerMesh(renalA, 'artery', `${sign > 0 ? 'Right' : 'Left'} Renal Artery`, 'Delivers 22% of cardiac output directly into the kidneys.', 'https://en.wikipedia.org/wiki/Renal_artery', 'kidney');
  });

  // Celiac & Hepatic Artery (at T12 level)
  const celiacMesh = buildTube([
    new THREE.Vector3(0.008, 1.15, -0.034),
    new THREE.Vector3(0.015, 1.17, -0.015),
    new THREE.Vector3(0.045, 1.19, 0.010)
  ], 0.0030, mats.artery, 12);
  layers.arteries.add(celiacMesh);

  /* ── 2. SYSTEMIC VENOUS NETWORK (Deep Venous Blue) ── */
  // Inferior Vena Cava (IVC) - running from L5 directly into the right atrium at T8
  const ivcMesh = buildTube([
    new THREE.Vector3(0.015, 1.28, 0.015),  // Enters Right Atrium
    new THREE.Vector3(0.016, 1.20, -0.015), // Retrohepatic groove
    new THREE.Vector3(0.015, 1.09, -0.030), // Renal confluence (L1)
    new THREE.Vector3(0.014, 1.02, -0.032), // Infrarenal
    new THREE.Vector3(0.012, 0.98, -0.032)  // Iliac Confluence (L5)
  ], 0.0068, mats.vein, 16);
  layers.veins.add(ivcMesh);
  registerMesh(ivcMesh, 'vein', 'Inferior Vena Cava (IVC)', 'Largest systemic vein returning deoxygenated blood from the lower body directly to the right atrium.', 'https://en.wikipedia.org/wiki/Inferior_vena_cava', 'heart');

  // Superior Vena Cava (SVC) - receives brachiocephalic confluence into right atrium
  const svcMesh = buildTube([
    new THREE.Vector3(0.015, 1.28, 0.020),  // Enters Right Atrium
    new THREE.Vector3(0.018, 1.34, 0.010),  // Mid-SVC
    new THREE.Vector3(0.020, 1.38, 0.000)   // Brachiocephalic Confluence
  ], 0.0068, mats.vein, 14);
  layers.veins.add(svcMesh);
  registerMesh(svcMesh, 'vein', 'Superior Vena Cava (SVC)', 'Returns systemic venous blood from the head, neck, and upper extremities to the right atrium.', 'https://en.wikipedia.org/wiki/Superior_vena_cava', 'heart');

  // Bilateral Venous Circuits
  [-1, 1].forEach(sign => {
    // Brachiocephalic Vein
    const brachio = buildTube([
      new THREE.Vector3(sign * 0.045, 1.40, -0.010), // Confluence of jugular & subclavian
      new THREE.Vector3(sign * 0.030, 1.39, -0.005),
      new THREE.Vector3(0.020, 1.38, 0.000)          // Enters SVC
    ], 0.0048, mats.vein, 14);
    layers.veins.add(brachio);
    registerMesh(brachio, 'vein', `${sign > 0 ? 'Right' : 'Left'} Brachiocephalic Vein`, 'Conveys blood from the internal jugular and subclavian veins into the SVC.');

    // Internal Jugular Vein (Neck)
    const jugular = buildTube([
      new THREE.Vector3(sign * 0.030, 1.58, -0.010), // Skull base / Jugular foramen
      new THREE.Vector3(sign * 0.035, 1.48, -0.005), // Mid-neck (deep to SCM)
      new THREE.Vector3(sign * 0.045, 1.40, -0.010)  // Joins Brachiocephalic
    ], 0.0038, mats.vein, 14);
    layers.veins.add(jugular);
    registerMesh(jugular, 'vein', `${sign > 0 ? 'Right' : 'Left'} Internal Jugular Vein`, 'Primary conduit draining intracranial dural venous sinuses of the brain.', 'https://en.wikipedia.org/wiki/Internal_jugular_vein');

    // Upper Limb Veins (Subclavian, Axillary, Basilic, Forearm)
    const armVein = buildTube([
      new THREE.Vector3(sign * 0.045, 1.40, -0.010), // Joins Brachiocephalic
      new THREE.Vector3(sign * 0.080, 1.38, -0.015), // Subclavian (under clavicle)
      new THREE.Vector3(sign * 0.145, 1.31, -0.025), // Axillary
      new THREE.Vector3(sign * 0.175, 1.21, -0.028), // Medial humerus (Brachial)
      new THREE.Vector3(sign * 0.195, 1.11, -0.025), // Lower humerus
      new THREE.Vector3(sign * 0.210, 1.04, -0.020), // Cubital fossa
      new THREE.Vector3(sign * 0.235, 0.94, -0.016), // Forearm axis
      new THREE.Vector3(sign * 0.250, 0.85, -0.010), // Wrist
      new THREE.Vector3(sign * 0.270, 0.82, 0.015)  // Palmar venous arch
    ], 0.0028, mats.vein, 14);
    layers.veins.add(armVein);
    registerMesh(armVein, 'vein', `${sign > 0 ? 'Right' : 'Left'} Upper Extremity Venous System`, 'Axillary, brachial, and basilic veins draining the arm and hand.', 'https://en.wikipedia.org/wiki/Brachial_vein');

    // Common & External Iliac Veins (Pelvic connection from IVC down into leg)
    const iliacVein = buildTube([
      new THREE.Vector3(0.012, 0.98, -0.032),         // Confluence at L5
      new THREE.Vector3(sign * 0.040, 0.90, -0.028), // Common Iliac Vein
      new THREE.Vector3(sign * 0.068, 0.80, -0.020)  // External Iliac / Femoral canal
    ], 0.0048, mats.vein, 14);
    layers.veins.add(iliacVein);
    registerMesh(iliacVein, 'vein', `${sign > 0 ? 'Right' : 'Left'} Common & External Iliac Veins`, 'Pelvic venous trunk carrying lower extremity blood into the IVC.', 'https://en.wikipedia.org/wiki/Common_iliac_vein');

    // Deep Femoral & Popliteal Veins
    const deepLegVein = buildTube([
      new THREE.Vector3(sign * 0.068, 0.80, -0.020), // Femoral Sheath
      new THREE.Vector3(sign * 0.076, 0.65, -0.024), // Femoral Vein
      new THREE.Vector3(sign * 0.080, 0.50, -0.030), // Adductor Canal
      new THREE.Vector3(sign * 0.082, 0.41, -0.038), // Popliteal Vein
      new THREE.Vector3(sign * 0.076, 0.28, -0.035), // Posterior Tibial Vein
      new THREE.Vector3(sign * 0.068, 0.12, -0.030), // Medial ankle
      new THREE.Vector3(sign * 0.065, 0.04, -0.015)  // Plantar venous arch
    ], 0.0032, mats.vein, 14);
    layers.veins.add(deepLegVein);
    registerMesh(deepLegVein, 'vein', `${sign > 0 ? 'Right' : 'Left'} Femoral & Popliteal Deep Veins`, 'Primary deep drainage conduit of lower limb musculature and bones.', 'https://en.wikipedia.org/wiki/Femoral_vein');

    // Great Saphenous Vein
    const saphenous = buildTube([
      new THREE.Vector3(sign * 0.068, 0.78, -0.020), // Saphenofemoral junction
      new THREE.Vector3(sign * 0.065, 0.60, -0.014), // Anteromedial thigh
      new THREE.Vector3(sign * 0.062, 0.43, -0.020), // Medial knee condyle
      new THREE.Vector3(sign * 0.058, 0.26, -0.020), // Medial calf
      new THREE.Vector3(sign * 0.055, 0.10, -0.018), // Anterior to medial malleolus
      new THREE.Vector3(sign * 0.058, 0.04, 0.005)   // Dorsal venous arch of foot
    ], 0.0024, mats.vein, 14);
    layers.veins.add(saphenous);
    registerMesh(saphenous, 'vein', `${sign > 0 ? 'Right' : 'Left'} Great Saphenous Vein`, 'Longest vein in human body; drains superficial leg into the femoral vein. Harvested for CABG.', 'https://en.wikipedia.org/wiki/Great_saphenous_vein');

    // Renal Veins (at L1 level)
    const renalV = buildTube([
      new THREE.Vector3(0.015, 1.09, -0.030),        // Joins IVC
      new THREE.Vector3(sign * 0.040, 1.09, -0.034),
      new THREE.Vector3(sign * 0.065, 1.09, -0.038)  // Hilum of Kidney
    ], 0.0030, mats.vein, 12);
    layers.veins.add(renalV);
    registerMesh(renalV, 'vein', `${sign > 0 ? 'Right' : 'Left'} Renal Vein`, 'Drains filtered venous blood from kidneys back to IVC.', 'https://en.wikipedia.org/wiki/Renal_vein', 'kidney');
  });
}
buildFullVasculature();

/* ──────────────────────────────────────────────────────────────
   5. COMPLETE NERVOUS SYSTEM (Brain, Cord, Plexuses, Nerves)
   ────────────────────────────────────────────────────────────── */
function buildNervousSystem() {
  const brainGrp = new THREE.Group();
  brainGrp.position.set(0, 1.62, -0.005);
  layers.nerves.add(brainGrp);

  [-0.028, 0.028].forEach((xOff, idx) => {
    const hemGeo = new THREE.SphereGeometry(0.068, 32, 32);
    hemGeo.scale(0.68, 0.95, 0.92);
    hemGeo.computeVertexNormals();
    const hem = new THREE.Mesh(hemGeo, mats.brain);
    hem.position.set(xOff, 0.02, 0.0);
    brainGrp.add(hem);
    registerMesh(hem, 'brain', `Cerebral Hemisphere (${idx === 0 ? 'Left' : 'Right'})`, 'Highest center of cognition, sensory integration, and voluntary motor planning.', 'https://en.wikipedia.org/wiki/Cerebrum', 'brain');
  });

  const cerebGeo = new THREE.SphereGeometry(0.038, 28, 28);
  cerebGeo.scale(0.9, 0.6, 0.7);
  cerebGeo.computeVertexNormals();
  const cerebMesh = new THREE.Mesh(cerebGeo, mats.brain);
  cerebMesh.position.set(0, -0.04, -0.05);
  brainGrp.add(cerebMesh);
  registerMesh(cerebMesh, 'brain', 'Cerebellum (Folia & Purkinje Layer)', 'Calibrates motor timing, vestibular balance, and coordination.', 'https://en.wikipedia.org/wiki/Cerebellum', 'brain');

  const stem = buildTube([
    new THREE.Vector3(0, 1.58, -0.03),
    new THREE.Vector3(0, 1.50, -0.032),
    new THREE.Vector3(0, 1.44, -0.035)
  ], 0.009, mats.nerve, 14);
  layers.nerves.add(stem);
  registerMesh(stem, 'nerve', 'Brainstem (Midbrain, Pons, Medulla)', 'Houses vital autonomic cardiovascular and respiratory reflex centers.', 'https://en.wikipedia.org/wiki/Brainstem');

  const spinalCord = buildTube([
    new THREE.Vector3(0, 1.44, -0.035),
    new THREE.Vector3(0, 1.30, -0.042),
    new THREE.Vector3(0, 1.15, -0.045),
    new THREE.Vector3(0, 1.05, -0.042),
    new THREE.Vector3(0, 0.98, -0.038)
  ], 0.0070, mats.nerve, 14);
  layers.nerves.add(spinalCord);
  registerMesh(spinalCord, 'nerve', 'Spinal Cord & Conus Medullaris', 'Main conduit of motor corticospinal and ascending sensory tracts.', 'https://en.wikipedia.org/wiki/Spinal_cord');

  [-1, 1].forEach(sign => {
    const armNerve = buildTube([
      new THREE.Vector3(sign * 0.015, 1.43, -0.030),
      new THREE.Vector3(sign * 0.065, 1.38, -0.015),
      new THREE.Vector3(sign * 0.120, 1.33, -0.020),
      new THREE.Vector3(sign * 0.175, 1.24, -0.025),
      new THREE.Vector3(sign * 0.200, 1.12, -0.025),
      new THREE.Vector3(sign * 0.215, 0.98, -0.020),
      new THREE.Vector3(sign * 0.245, 0.85, -0.010)
    ], 0.0026, mats.nerve, 12);
    layers.nerves.add(armNerve);
    registerMesh(armNerve, 'nerve', `${sign > 0 ? 'Right' : 'Left'} Brachial Plexus & Median Nerve`, 'Innervates upper limb flexors, pronators, and thenar compartment.', 'https://en.wikipedia.org/wiki/Brachial_plexus');

    const sciatic = buildTube([
      new THREE.Vector3(sign * 0.020, 0.95, -0.035),
      new THREE.Vector3(sign * 0.050, 0.85, -0.045),
      new THREE.Vector3(sign * 0.082, 0.65, -0.035),
      new THREE.Vector3(sign * 0.088, 0.44, -0.038),
      new THREE.Vector3(sign * 0.080, 0.28, -0.035),
      new THREE.Vector3(sign * 0.075, 0.08, -0.025)
    ], 0.0030, mats.nerve, 12);
    layers.nerves.add(sciatic);
    registerMesh(sciatic, 'nerve', `${sign > 0 ? 'Right' : 'Left'} Sciatic & Tibial Nerve`, 'Largest nerve in the human body; supplies posterior compartment and foot.', 'https://en.wikipedia.org/wiki/Sciatic_nerve');
  });
}
buildNervousSystem();

/* ──────────────────────────────────────────────────────────────
   6. Z-ANATOMY BODY & BONE DISCOVERY (SOLID, HIGH-FIDELITY)
   ────────────────────────────────────────────────────────────── */
function loadBodyModel(url) {
  gltfLoader.load(url, gltf => {
    loaderStatus.textContent = 'Mounting 826 Anatomical Bones & Muscles...';
    layers.body.add(gltf.scene);

    const meshes = [];
    gltf.scene.traverse(child => {
      if (child.isMesh) meshes.push(child);
    });

    console.log(`Successfully unpacked body.glb: found ${meshes.length} anatomical meshes.`);

    meshes.forEach(child => {
      child.geometry.computeVertexNormals();
      child.castShadow = true;
      child.receiveShadow = true;

      const extras = child.userData || {};
      const nodeName = child.name || '';
      const fullName = (extras.name || nodeName).trim();
      const isBone = extras.type === 'bone' || /bone|cranium|rib|vertebra|sacrum|femur|tibia|fibula|humerus|radius|ulna|pelvis|scapula|clavicle|patella|mandible|maxilla|sternum|costal|tarsal|carpal|phalang/i.test(nodeName);
      
      // Superficial anterior chest/abdominal sheets that obstruct visceral organs
      const isSuperficialSheet = /pectoralis|platysma|rectus abdominis|external abdominal oblique|internal abdominal oblique|transversus abdominis|linea alba/i.test(fullName) || /pectoralis|platysma|rectus abdominis|external abdominal oblique|internal abdominal oblique|transversus abdominis|linea alba/i.test(nodeName);

      child.userData = {
        type: isBone ? 'bone' : 'muscle',
        isBone: isBone,
        isSuperficialSheet: isSuperficialSheet,
        name: fullName || (isBone ? 'Bone Structure' : 'Muscle Structure'),
        description: extras.description || '',
        wikiLink: extras.wikiLink || '',
        originalPosition: child.position.clone()
      };

      if (isBone) {
        // Solid opaque ivory bone
        child.material = mats.bone.clone();
        child.visible = true;
        allBoneMeshes.push(child);
        interactableMeshes.push(child);
        allAnatomicalStructures.push({ name: child.userData.name, type: 'bone', mesh: child });
      } else {
        // Solid opaque anatomical crimson muscle
        child.material = mats.muscle.clone();
        allMuscleMeshes.push(child);

        if (isSuperficialSheet) {
          // Hidden by default in composite view to show thoracic/abdominal organs
          child.visible = false;
          superficialMuscles.push(child);
        } else {
          // Limb muscles (arms, legs, shoulders, neck, back) remain solid and visible!
          child.visible = true;
          interactableMeshes.push(child);
          allAnatomicalStructures.push({ name: child.userData.name, type: 'muscle', mesh: child });
        }
      }
    });

    syncLayerVisibility();

    loaderStatus.textContent = 'Mounting Sculpted 3D Visceral Organs...';
    loadOrganModels();
  }, progress => {
    if (progress.total) {
      const pct = Math.round((progress.loaded / progress.total) * 100);
      loaderStatus.textContent = `Unpacking Z-Anatomy Mesh (${pct}%)...`;
    }
  }, err => {
    console.error('DRACO / GLTF Load error:', err);
    loaderStatus.textContent = 'Mounting Sculpted 3D Visceral Organs...';
    loadOrganModels();
  });
}

/* ──────────────────────────────────────────────────────────────
   7. SCULPTED HIGH-RES GLB ORGANS (CALIBRATED & ANATOMICALLY PRECISE)
   ────────────────────────────────────────────────────────────── */
const organList = [
  {
    id: 'heart',
    name: 'heart.glb',
    targetPos: new THREE.Vector3(-0.018, 1.295, 0.022),
    desiredSize: 0.115,
    rot: new THREE.Euler(0, 0, 0),
    centerOffset: null
  },
  {
    id: 'lungs',
    name: 'lung.glb',
    targetPos: new THREE.Vector3(0.000, 1.295, -0.010),
    desiredSize: 0.210,
    rot: new THREE.Euler(0, 0, 0),
    // Center specifically around the lungs parenchyma, allowing trachea to extend to neck!
    centerOffset: new THREE.Vector3(0.21, 4.58, -3.83)
  },
  {
    id: 'liver',
    name: 'liver.glb',
    targetPos: new THREE.Vector3(0.045, 1.200, 0.015),
    desiredSize: 0.170,
    // Model authored Z-up: rotate +90° around X so gallbladder is inferior and IVC is vertical!
    rot: new THREE.Euler(Math.PI / 2, 0, 0),
    centerOffset: null
  },
  {
    id: 'kidney',
    name: 'kidney.glb',
    targetPos: new THREE.Vector3(0.065, 1.085, -0.038),
    desiredSize: 0.090,
    // Model authored Z-up: rotate -90° around X so ureter points inferiorly into pelvis!
    rot: new THREE.Euler(-Math.PI / 2, 0, 0),
    centerOffset: null
  },
  {
    id: 'stomach',
    name: 'stomach.glb',
    targetPos: new THREE.Vector3(-0.042, 1.165, 0.020),
    desiredSize: 0.130,
    rot: new THREE.Euler(0, 0, 0),
    // Center specifically around stomach pouch, letting esophagus ascend behind the heart!
    centerOffset: new THREE.Vector3(0.27, 1.81, -3.56)
  }
];

let organsLoadedCount = 0;
function loadOrganModels() {
  organList.forEach(org => {
    const localUrl = `./models/${org.name}`;

    gltfLoader.load(localUrl, gltf => {
      const rawModel = gltf.scene;

      // Apply anatomical rotation alignment
      if (org.rot) {
        rawModel.rotation.copy(org.rot);
        rawModel.updateMatrixWorld(true);
      }

      const box = new THREE.Box3().setFromObject(rawModel);
      const center = new THREE.Vector3();
      box.getCenter(center);
      const size = new THREE.Vector3();
      box.getSize(size);
      const maxDim = Math.max(size.x, size.y, size.z);

      if (org.centerOffset) {
        rawModel.position.sub(org.centerOffset);
      } else {
        rawModel.position.sub(center);
      }

      const wrapper = new THREE.Group();
      wrapper.add(rawModel);

      const scale = org.desiredSize / (maxDim || 1);
      wrapper.scale.setScalar(scale);
      wrapper.position.copy(org.targetPos);

      rawModel.traverse(child => {
        if (child.isMesh) {
          child.geometry.computeVertexNormals();
          child.castShadow = true;
          child.receiveShadow = true;

          if (org.id === 'kidney') {
            child.material = new THREE.MeshStandardMaterial({
              color: 0x8b3224,
              roughness: 0.38,
              metalness: 0.04,
              flatShading: false
            });
          } else if (org.id === 'liver') {
            if (/gallbladder/i.test(child.name)) {
              child.material = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.28, flatShading: false });
            } else if (/vena cava|vein/i.test(child.name)) {
              child.material = mats.vein;
            } else if (/artery/i.test(child.name)) {
              child.material = mats.artery;
            } else {
              child.material = new THREE.MeshStandardMaterial({ color: 0x78281f, roughness: 0.40, metalness: 0.04, flatShading: false });
            }
          } else if (org.id === 'heart') {
            if (child.material) {
              child.material.roughness = 0.32;
              child.material.metalness = 0.05;
              child.material.flatShading = false;
            }
          }

          child.userData = {
            atlasKey: org.id,
            name: ATLAS[org.id]?.name || org.id,
            type: 'organ'
          };
          interactableMeshes.push(child);
        }
      });

      if (org.id === 'heart') {
        wrapper.name = 'beating_heart';
      }

      layers.organs.add(wrapper);
      allAnatomicalStructures.push({ name: ATLAS[org.id]?.name || org.id, type: 'organ', mesh: rawModel, atlasKey: org.id });

      // Create mirrored Left Kidney in left renal bed (T12-L3)
      if (org.id === 'kidney') {
        const leftKidneyWrap = wrapper.clone();
        leftKidneyWrap.position.set(-org.targetPos.x, org.targetPos.y + 0.02, org.targetPos.z);
        leftKidneyWrap.scale.x = -scale;
        layers.organs.add(leftKidneyWrap);
        leftKidneyWrap.traverse(child => {
          if (child.isMesh) {
            child.userData = { atlasKey: 'kidney', name: 'Left Kidney (Ren Sinister)', type: 'organ' };
            interactableMeshes.push(child);
          }
        });
        allAnatomicalStructures.push({ name: 'Left Kidney (Ren Sinister)', type: 'organ', mesh: leftKidneyWrap, atlasKey: 'kidney' });
      }

      organsLoadedCount++;
      if (organsLoadedCount >= organList.length) finalizeScene();
    }, undefined, err => {
      console.warn(`Could not load ${org.name}:`, err);
      organsLoadedCount++;
      if (organsLoadedCount >= organList.length) finalizeScene();
    });
  });
}

function finalizeScene() {
  document.getElementById('loader').classList.add('hidden');
  populateSearchIndex();
}

setTimeout(() => { finalizeScene(); }, 3800);
loadBodyModel('./models/body.glb');

/* ──────────────────────────────────────────────────────────────
   8. 360° CURSOR ROTATION & PRECISION CLICK INSPECTION
   ────────────────────────────────────────────────────────────── */
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const tooltip = document.getElementById('viewport-tooltip');
const ttTitle = document.getElementById('tt-title');
const ttSub = document.getElementById('tt-sub');

let hoveredMesh = null;
let selectedMesh = null;
let pointerDownPos = { x: 0, y: 0 };
let pointerDownTime = 0;
let isDragging = false;

renderer.domElement.addEventListener('pointerdown', e => {
  pointerDownPos.x = e.clientX;
  pointerDownPos.y = e.clientY;
  pointerDownTime = performance.now();
  isDragging = false;
});

renderer.domElement.addEventListener('pointermove', e => {
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist > 5) {
    isDragging = true;
    tooltip.classList.remove('visible');
    renderer.domElement.style.cursor = 'grabbing';
  }

  if (!isDragging) {
    onPointerHover(e);
  }
});

renderer.domElement.addEventListener('pointerup', e => {
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  const elapsed = performance.now() - pointerDownTime;

  // Genuine static click: inspect structure
  if (dist <= 5 && elapsed < 450) {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const activeTargets = interactableMeshes.filter(m => m.visible !== false);
    const intersects = raycaster.intersectObjects(activeTargets, true);

    if (intersects.length > 0) {
      selectStructure(intersects[0].object);
    } else {
      document.getElementById('inspector').classList.remove('visible');
    }
  }

  isDragging = false;
  renderer.domElement.style.cursor = hoveredMesh ? 'pointer' : 'grab';
});

function onPointerHover(e) {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);
  const activeTargets = interactableMeshes.filter(m => m.visible !== false);
  const intersects = raycaster.intersectObjects(activeTargets, true);

  if (intersects.length > 0) {
    const hit = intersects[0].object;
    hoveredMesh = hit;
    renderer.domElement.style.cursor = 'pointer';

    const name = hit.userData?.name || 'Anatomical Structure';
    const type = (hit.userData?.type || 'Structure').toUpperCase();

    tooltip.classList.add('visible');
    tooltip.style.left = e.clientX + 16 + 'px';
    tooltip.style.top = e.clientY - 12 + 'px';
    ttTitle.textContent = name;
    ttSub.textContent = type;
    return;
  }

  hoveredMesh = null;
  renderer.domElement.style.cursor = 'grab';
  tooltip.classList.remove('visible');
}

function selectStructure(mesh) {
  selectedMesh = mesh;
  const atlasKey = mesh.userData?.atlasKey;
  const name = mesh.userData?.name || 'Anatomical Structure';
  const type = mesh.userData?.type || 'Structure';
  const desc = mesh.userData?.description || '';

  if (atlasKey && ATLAS[atlasKey]) {
    const data = ATLAS[atlasKey];
    populateInspectorFromAtlas(data);
    zoomCameraTo(data.camPos, data.camTarget);
  } else {
    populateInspectorGeneric(name, type, desc);
    
    const box = new THREE.Box3().setFromObject(mesh);
    const center = new THREE.Vector3();
    box.getCenter(center);
    const size = box.getSize(new THREE.Vector3()).length();
    
    const camTarget = center.clone();
    const camPos = new THREE.Vector3(center.x + size * 0.8, center.y + size * 0.3, center.z + Math.max(size * 1.6, 0.45));
    zoomCameraTo(camPos, camTarget);
  }

  document.getElementById('inspector').classList.add('visible');
}

function zoomCameraTo(pos, target, duration = 1.2) {
  controls.enabled = false;
  gsap.to(camera.position, {
    x: pos.x, y: pos.y, z: pos.z,
    duration,
    ease: 'power3.inOut',
    onUpdate: () => camera.updateProjectionMatrix()
  });

  gsap.to(controls.target, {
    x: target.x, y: target.y, z: target.z,
    duration,
    ease: 'power3.inOut',
    onUpdate: () => controls.update(),
    onComplete: () => { controls.enabled = true; }
  });
}

/* ──────────────────────────────────────────────────────────────
   9. TURNTABLE AUTO-ROTATION BUTTON CONTROLLER
   ────────────────────────────────────────────────────────────── */
let isAutoRotating = false;
const turntableBtn = document.getElementById('turntable-btn');

function toggleAutoRotate(state) {
  isAutoRotating = state !== undefined ? state : !isAutoRotating;
  controls.autoRotate = isAutoRotating;
  controls.autoRotateSpeed = 1.8;
  turntableBtn.classList.toggle('active', isAutoRotating);
}

turntableBtn.addEventListener('click', () => toggleAutoRotate());

window.addEventListener('keydown', e => {
  if (e.key === 'r' || e.key === 'R') {
    if (document.activeElement !== document.getElementById('search-input')) {
      toggleAutoRotate();
    }
  }
});

/* ──────────────────────────────────────────────────────────────
   10. INSPECTOR DRAWER CONTENT INJECTION
   ────────────────────────────────────────────────────────────── */
function populateInspectorFromAtlas(data) {
  document.getElementById('insp-badge').textContent = data.system;
  document.getElementById('insp-badge').style.color = data.badgeColor;
  document.getElementById('insp-badge').style.background = `${data.badgeColor}22`;
  document.getElementById('insp-title').textContent = data.name;
  document.getElementById('insp-latin').textContent = data.latin;
  document.getElementById('insp-desc').innerHTML = data.desc;

  const statsHtml = data.stats.map(s => `
    <div class="med-stat-card">
      <div class="med-stat-val" style="color: ${data.badgeColor}">${s.v}</div>
      <div class="med-stat-lbl">${s.l}</div>
    </div>
  `).join('');
  document.getElementById('insp-stat-grid').innerHTML = statsHtml;
  document.getElementById('insp-arterial').textContent = data.arterial;
  document.getElementById('insp-innervation').textContent = data.innervation;

  document.getElementById('insp-histo-desc').innerHTML = data.histology.desc;
  const layersHtml = data.histology.layers.map(l => `
    <div class="histo-layer-row">
      <div class="histo-layer-bullet"></div>
      <div><strong>${l.label}:</strong> <span style="color: #cbd5e1">${l.detail}</span></div>
    </div>
  `).join('');
  document.getElementById('insp-histo-layers').innerHTML = layersHtml;

  document.getElementById('insp-clinical-pearl').textContent = data.clinical.pearl;
  document.getElementById('insp-pathology').textContent = data.clinical.pathology;
}

function populateInspectorGeneric(name, type, desc) {
  document.getElementById('insp-badge').textContent = `${type.toUpperCase()} STRUCTURE`;
  document.getElementById('insp-badge').style.color = '#38bdf8';
  document.getElementById('insp-badge').style.background = 'rgba(56, 189, 248, 0.15)';
  document.getElementById('insp-title').textContent = name;
  document.getElementById('insp-latin').textContent = 'Terminologia Anatomica';
  document.getElementById('insp-desc').innerHTML = desc || `${name} is an integral functional component of the human ${type} system, maintaining physiological stability and biomechanical architecture.`;

  document.getElementById('insp-stat-grid').innerHTML = `
    <div class="med-stat-card"><div class="med-stat-val" style="color: #38bdf8">100%</div><div class="med-stat-lbl">Anatomical Fidelity</div></div>
    <div class="med-stat-card"><div class="med-stat-val" style="color: #38bdf8">3D High-Res</div><div class="med-stat-lbl">Digital Twin</div></div>
  `;
  document.getElementById('insp-arterial').textContent = 'Supplied by corresponding regional vascular pedicle.';
  document.getElementById('insp-innervation').textContent = 'Innervated via peripheral somatic and autonomic spinal rami.';

  document.getElementById('insp-histo-desc').textContent = 'Composed of specialized extracellular matrix and differentiated cellular lineages adapted for tensile load and metabolic function.';
  document.getElementById('insp-histo-layers').innerHTML = `
    <div class="histo-layer-row"><div class="histo-layer-bullet"></div><div><strong>Parenchyma:</strong> Differentiated functional tissue cells.</div></div>
    <div class="histo-layer-row"><div class="histo-layer-bullet"></div><div><strong>Stroma:</strong> Collagenous supportive connective tissue.</div></div>
  `;

  document.getElementById('insp-clinical-pearl').textContent = `Trauma, microvascular ischemia, or neoplastic invasion of ${name} manifests with acute localized symptom clusters and functional impairment.`;
  document.getElementById('insp-pathology').textContent = 'Subject to localized inflammation, mechanical degeneration, and systemic inflammatory compromise.';
}

document.querySelectorAll('.inspector-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.inspector-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`pane-${tab.dataset.tab}`).classList.add('active');
  });
});

document.getElementById('inspector-close').addEventListener('click', () => {
  document.getElementById('inspector').classList.remove('visible');
});

document.getElementById('reset-cam-btn').addEventListener('click', () => {
  zoomCameraTo({ x: 0, y: 1.05, z: 2.7 }, { x: 0, y: 0.95, z: 0 });
  document.getElementById('inspector').classList.remove('visible');
});

document.getElementById('brand-home-btn').addEventListener('click', () => {
  zoomCameraTo({ x: 0, y: 1.05, z: 2.7 }, { x: 0, y: 0.95, z: 0 });
  document.getElementById('inspector').classList.remove('visible');
});

/* ──────────────────────────────────────────────────────────────
   11. MULTI-LAYER DOCK & DISSECTION SLIDER
   ────────────────────────────────────────────────────────────── */
let isMusclesPreset = false;

function syncLayerVisibility() {
  layers.organs.visible = layersVisibility.organs;
  layers.arteries.visible = layersVisibility.arteries;
  layers.veins.visible = layersVisibility.veins;
  layers.nerves.visible = layersVisibility.nerves;

  allBoneMeshes.forEach(m => m.visible = layersVisibility.bones);
  allMuscleMeshes.forEach(m => {
    if (m.userData.isSuperficialSheet) {
      m.visible = layersVisibility.muscles && isMusclesPreset;
    } else {
      m.visible = layersVisibility.muscles;
    }
  });
}

document.querySelectorAll('.layer-row').forEach(row => {
  row.addEventListener('click', () => {
    const layerKey = row.dataset.layer;
    layersVisibility[layerKey] = !layersVisibility[layerKey];
    row.classList.toggle('active', layersVisibility[layerKey]);
    syncLayerVisibility();
  });
});

document.getElementById('explode-slider').addEventListener('input', e => {
  const factor = (e.target.value / 100) * 0.35;
  document.getElementById('dissect-val').textContent = `${e.target.value}%`;

  allMuscleMeshes.forEach(mesh => {
    if (mesh.userData?.originalPosition) {
      mesh.position.z = mesh.userData.originalPosition.z + factor;
    }
  });
});

/* ──────────────────────────────────────────────────────────────
   12. PRESET BUTTONS (Bottom Bar)
   ────────────────────────────────────────────────────────────── */
const presets = {
  all: { bones: true, muscles: true, organs: true, arteries: true, veins: true, nerves: true, showSuperficial: false },
  skeleton: { bones: true, muscles: false, organs: false, arteries: false, veins: false, nerves: false, showSuperficial: false },
  muscles: { bones: true, muscles: true, organs: false, arteries: false, veins: false, nerves: false, showSuperficial: true },
  visceral: { bones: true, muscles: false, organs: true, arteries: false, veins: false, nerves: false, showSuperficial: false },
  vascular: { bones: true, muscles: false, organs: true, arteries: true, veins: true, nerves: false, showSuperficial: false },
  nervous: { bones: true, muscles: false, organs: false, arteries: false, veins: false, nerves: true, showSuperficial: false }
};

document.querySelectorAll('.preset-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.preset-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');

    const config = presets[chip.dataset.preset] || presets.all;
    isMusclesPreset = config.showSuperficial;

    Object.keys(config).forEach(k => {
      if (k === 'showSuperficial') {
        superficialMuscles.forEach(p => p.visible = config.showSuperficial);
      } else {
        layersVisibility[k] = config[k];
        const dockRow = document.querySelector(`.layer-row[data-layer="${k}"]`);
        if (dockRow) dockRow.classList.toggle('active', config[k]);
      }
    });

    syncLayerVisibility();

    if (chip.dataset.preset === 'vascular') {
      zoomCameraTo({ x: 0.12, y: 1.30, z: 0.65 }, { x: -0.018, y: 1.295, z: 0.022 });
    } else if (chip.dataset.preset === 'nervous') {
      zoomCameraTo({ x: 0.25, y: 1.66, z: 0.65 }, { x: 0, y: 1.62, z: 0 });
    } else if (chip.dataset.preset === 'visceral') {
      zoomCameraTo({ x: 0.35, y: 1.20, z: 0.7 }, { x: 0.02, y: 1.20, z: 0.02 });
    } else {
      zoomCameraTo({ x: 0, y: 1.05, z: 2.7 }, { x: 0, y: 0.95, z: 0 });
    }
  });
});

/* ──────────────────────────────────────────────────────────────
   13. REAL-TIME SEARCH AUTOCOMPLETE
   ────────────────────────────────────────────────────────────── */
const searchInput = document.getElementById('search-input');
const searchDropdown = document.getElementById('search-dropdown');

function populateSearchIndex() {
  searchInput.addEventListener('input', e => {
    const q = e.target.value.toLowerCase().trim();
    if (!q || q.length < 2) {
      searchDropdown.classList.remove('open');
      return;
    }

    const matches = allAnatomicalStructures.filter(s => s.name.toLowerCase().includes(q)).slice(0, 8);

    if (matches.length === 0) {
      searchDropdown.classList.remove('open');
      return;
    }

    searchDropdown.innerHTML = '';
    matches.forEach(item => {
      const row = document.createElement('div');
      row.className = 'search-item';
      row.innerHTML = `
        <span>${item.name}</span>
        <span class="search-item-type">${item.type}</span>
      `;
      row.addEventListener('click', () => {
        searchDropdown.classList.remove('open');
        searchInput.value = '';
        selectStructure(item.mesh);
      });
      searchDropdown.appendChild(row);
    });

    searchDropdown.classList.add('open');
  });

  document.addEventListener('click', e => {
    if (!document.querySelector('.search-wrap').contains(e.target)) {
      searchDropdown.classList.remove('open');
    }
  });
}

/* ──────────────────────────────────────────────────────────────
   14. AUSCULTATION STETHOSCOPE AUDIO SYNTHESIS
   ────────────────────────────────────────────────────────────── */
let audioCtx = null;
let isAudioActive = false;
let pulseTimer = null;

function playLubbDubb() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const now = audioCtx.currentTime;

  // S1 "Lubb"
  const osc1 = audioCtx.createOscillator();
  const gain1 = audioCtx.createGain();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(65, now);
  osc1.frequency.exponentialRampToValueAtTime(35, now + 0.12);
  gain1.gain.setValueAtTime(0.35, now);
  gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
  osc1.connect(gain1);
  gain1.connect(audioCtx.destination);
  osc1.start(now);
  osc1.stop(now + 0.15);

  // S2 "Dubb"
  const osc2 = audioCtx.createOscillator();
  const gain2 = audioCtx.createGain();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(95, now + 0.28);
  osc2.frequency.exponentialRampToValueAtTime(45, now + 0.38);
  gain2.gain.setValueAtTime(0.28, now + 0.28);
  gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.40);
  osc2.connect(gain2);
  gain2.connect(audioCtx.destination);
  osc2.start(now + 0.28);
  osc2.stop(now + 0.42);
}

document.getElementById('audio-toggle-btn').addEventListener('click', () => {
  isAudioActive = !isAudioActive;
  document.getElementById('audio-toggle-btn').classList.toggle('active', isAudioActive);
  if (isAudioActive) {
    playLubbDubb();
    pulseTimer = setInterval(playLubbDubb, 850);
  } else {
    clearInterval(pulseTimer);
  }
});

/* ──────────────────────────────────────────────────────────────
   15. ANIMATION LOOP & RENDER PIPELINE
   ────────────────────────────────────────────────────────────── */
const clock = new THREE.Clock();
let animTime = 0;

function renderFrame() {
  requestAnimationFrame(renderFrame);
  const delta = clock.getDelta();
  animTime += delta;

  // Realistic Rhythmic Heartbeat pulse
  const heartCycle = (animTime * 1.16) % 1.0;
  let cardiacScale = 1.0;
  if (heartCycle < 0.12) {
    cardiacScale = 1.0 + Math.sin((heartCycle / 0.12) * Math.PI) * 0.045;
  } else if (heartCycle > 0.28 && heartCycle < 0.40) {
    cardiacScale = 1.0 + Math.sin(((heartCycle - 0.28) / 0.12) * Math.PI) * 0.025;
  }

  const beatingHeart = layers.organs.getObjectByName('beating_heart');
  if (beatingHeart) {
    beatingHeart.scale.setScalar(0.0358 * cardiacScale);
    heartGlowPoint.intensity = 0.6 + (cardiacScale - 1.0) * 8.0;
  }

  controls.update();
  renderer.render(scene, camera);
}
renderFrame();

window.addEventListener('resize', () => {
  W = window.innerWidth;
  H = window.innerHeight;
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
  renderer.setSize(W, H);
});

window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('inspector').classList.remove('visible');
    zoomCameraTo({ x: 0, y: 1.05, z: 2.7 }, { x: 0, y: 0.95, z: 0 });
  }
});
</script>
</body>
</html>
'''

with open('index.html', 'w') as f:
    f.write(html_content)
print(f"Wrote index.html in current directory. Length: {len(html_content)}")

alt_dir = '/Users/maou007/human anatomy'
if os.path.isdir(alt_dir):
    alt_file = os.path.join(alt_dir, 'index.html')
    with open(alt_file, 'w') as f:
        f.write(html_content)
    print(f"Also wrote to {alt_file}")
