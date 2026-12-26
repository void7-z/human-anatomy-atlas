import os

html_code = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
<meta http-equiv="Pragma" content="no-cache" />
<meta http-equiv="Expires" content="0" />
<title>Anatomy 3D Atlas • Full Anatomical Systems</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">

<style>
:root {
  --bg-dark: #0c0e14;
  --panel-bg: rgba(18, 22, 32, 0.82);
  --panel-border: rgba(255, 255, 255, 0.09);
  --panel-hover: rgba(255, 255, 255, 0.14);
  --accent-cyan: #38bdf8;
  --accent-blue: #2563eb;
  --accent-crimson: #ef4444;
  --accent-amber: #f59e0b;
  --accent-emerald: #10b981;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --text-dim: #64748b;
  --radius-lg: 16px;
  --radius-md: 10px;
  --radius-sm: 6px;
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --shadow-hud: 0 16px 38px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.08);
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  user-select: none;
  -webkit-user-select: none;
}

body, html {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: var(--bg-dark);
  color: var(--text-main);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
}

#canvas-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

/* ──────────────────────────────────────────────────────────────
   TOP NAVIGATION BAR (Apple / Anatomy 3D Atlas Style)
   ────────────────────────────────────────────────────────────── */
#top-bar {
  position: absolute;
  top: 14px;
  left: 18px;
  right: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  z-index: 20;
  pointer-events: none;
}

.hud-pill {
  pointer-events: auto;
  background: var(--panel-bg);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-hud);
}

.brand-badge {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 18px;
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.brand-badge:hover {
  border-color: rgba(56, 189, 248, 0.4);
  transform: translateY(-1px);
}
.brand-icon {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 14px;
  color: #fff;
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.4);
}
.brand-text-col {
  display: flex;
  flex-direction: column;
}
.brand-title {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 6px;
}
.brand-tag {
  font-size: 9px;
  font-family: var(--font-mono);
  background: rgba(56, 189, 248, 0.18);
  color: var(--accent-cyan);
  padding: 1px 6px;
  border-radius: 4px;
  text-transform: uppercase;
}
.brand-subtitle {
  font-size: 11px;
  color: var(--text-muted);
}

/* System Tabs in Center */
#system-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
}
.sys-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}
.sys-tab:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.06);
}
.sys-tab.active {
  color: #fff;
  background: rgba(56, 189, 248, 0.16);
  border-color: rgba(56, 189, 248, 0.35);
  font-weight: 600;
}
.sys-tab span.icon {
  font-size: 14px;
}

/* Quick Tools on Top-Right */
#top-tools {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
}
.tool-btn {
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-muted);
  padding: 7px 11px;
  border-radius: var(--radius-md);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}
.tool-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}
.tool-btn.active {
  color: var(--accent-cyan);
  background: rgba(56, 189, 248, 0.16);
  border-color: rgba(56, 189, 248, 0.3);
}

/* Search Box Container */
#search-container {
  position: relative;
}
#search-input {
  width: 175px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-md);
  padding: 6px 10px 6px 30px;
  font-size: 12px;
  color: #fff;
  outline: none;
  font-family: var(--font-sans);
  transition: width 0.3s ease, border-color 0.2s ease;
}
#search-input:focus {
  width: 260px;
  border-color: var(--accent-cyan);
  background: rgba(0, 0, 0, 0.65);
}
#search-icon {
  position: absolute;
  left: 9px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-dim);
  pointer-events: none;
  font-size: 12px;
}
#search-results {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 320px;
  max-height: 380px;
  overflow-y: auto;
  background: rgba(15, 20, 30, 0.95);
  backdrop-filter: blur(28px);
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-hud);
  display: none;
  flex-direction: column;
  z-index: 50;
}
#search-results.visible { display: flex; }
.search-item {
  padding: 9px 14px;
  cursor: pointer;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  transition: background 0.15s ease;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.search-item:hover {
  background: rgba(56, 189, 248, 0.15);
}
.search-item-title {
  font-size: 12px;
  font-weight: 600;
  color: #fff;
}
.search-item-sub {
  font-size: 10px;
  color: var(--text-dim);
  text-transform: capitalize;
}

/* ──────────────────────────────────────────────────────────────
   BOTTOM CONTROL BAR & DISSECTION SLIDER
   ────────────────────────────────────────────────────────────── */
#bottom-dock {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  z-index: 20;
  pointer-events: none;
}

.dock-card {
  pointer-events: auto;
  background: var(--panel-bg);
  backdrop-filter: blur(26px) saturate(180%);
  border: 1px solid var(--panel-border);
  border-radius: 20px;
  box-shadow: var(--shadow-hud);
  padding: 8px 18px;
  display: flex;
  align-items: center;
  gap: 16px;
}

/* Dissection Slider Component */
.dissect-box {
  display: flex;
  align-items: center;
  gap: 12px;
}
.dissect-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.dissect-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 170px;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.14);
  outline: none;
  cursor: pointer;
  transition: background 0.2s ease;
}
.dissect-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--accent-cyan);
  cursor: pointer;
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.6);
  border: 2px solid #fff;
}
.dissect-badge {
  font-size: 10px;
  font-family: var(--font-mono);
  background: rgba(56, 189, 248, 0.16);
  color: var(--accent-cyan);
  padding: 3px 8px;
  border-radius: 6px;
  font-weight: 600;
  min-width: 130px;
  text-align: center;
}

.dock-divider {
  width: 1px;
  height: 24px;
  background: rgba(255, 255, 255, 0.1);
}

/* System Visibility Icons */
.system-toggles {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sys-toggle-btn {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--text-dim);
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  font-size: 11px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.18s ease;
}
.sys-toggle-btn.active {
  background: rgba(255, 255, 255, 0.09);
  color: var(--text-main);
  border-color: rgba(255, 255, 255, 0.22);
}
.sys-toggle-btn.active.bone-tog { border-color: #fef08a; color: #fef08a; background: rgba(254, 240, 138, 0.12); }
.sys-toggle-btn.active.muscle-tog { border-color: #f87171; color: #f87171; background: rgba(248, 113, 113, 0.12); }
.sys-toggle-btn.active.organ-tog { border-color: #fb923c; color: #fb923c; background: rgba(251, 146, 60, 0.12); }
.sys-toggle-btn.active.vessel-tog { border-color: #38bdf8; color: #38bdf8; background: rgba(56, 189, 248, 0.12); }
.sys-toggle-btn.active.nerve-tog { border-color: #facc15; color: #facc15; background: rgba(250, 204, 21, 0.12); }

/* Camera Angle Quick Pills */
#angle-dock {
  display: flex;
  align-items: center;
  gap: 4px;
  pointer-events: auto;
  background: rgba(12, 16, 24, 0.65);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 30px;
  padding: 4px 10px;
}
.angle-btn {
  background: transparent;
  border: none;
  color: var(--text-dim);
  padding: 4px 10px;
  font-size: 11px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.15s ease;
}
.angle-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}
.angle-btn.active {
  color: #fff;
  background: rgba(56, 189, 248, 0.25);
  font-weight: 600;
}

/* ──────────────────────────────────────────────────────────────
   FLOATING SELECTION HUD & ACTIONS
   ────────────────────────────────────────────────────────────── */
#selection-hud {
  position: absolute;
  bottom: 84px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  opacity: 0;
  pointer-events: none;
  background: rgba(16, 21, 32, 0.88);
  backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid rgba(56, 189, 248, 0.35);
  border-radius: 18px;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.65), 0 0 24px rgba(56, 189, 248, 0.2);
  padding: 8px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 30;
  transition: opacity 0.25s ease, transform 0.25s ease;
}
#selection-hud.visible {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
  pointer-events: auto;
}

.sel-title-group {
  display: flex;
  flex-direction: column;
  padding-right: 12px;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  max-width: 240px;
}
.sel-name {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sel-meta {
  font-size: 10px;
  font-family: var(--font-mono);
  color: var(--accent-cyan);
  text-transform: uppercase;
}

.sel-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sel-btn {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #fff;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.15s ease;
}
.sel-btn:hover {
  background: rgba(56, 189, 248, 0.22);
  border-color: rgba(56, 189, 248, 0.45);
}
.sel-btn.danger:hover {
  background: rgba(239, 68, 68, 0.25);
  border-color: rgba(239, 68, 68, 0.5);
  color: #fca5a5;
}
.sel-btn.accent {
  background: linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);
  border: none;
  box-shadow: 0 2px 8px rgba(2, 132, 199, 0.4);
}

/* ──────────────────────────────────────────────────────────────
   RIGHT MEDICAL INSPECTOR DRAWER
   ────────────────────────────────────────────────────────────── */
#medical-inspector {
  position: absolute;
  top: 76px;
  right: 18px;
  width: 380px;
  max-height: calc(100vh - 170px);
  background: var(--panel-bg);
  backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-hud);
  display: flex;
  flex-direction: column;
  z-index: 25;
  transform: translateX(420px);
  opacity: 0;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
  overflow: hidden;
}
#medical-inspector.visible {
  transform: translateX(0);
  opacity: 1;
}

.insp-header {
  padding: 16px 20px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  position: relative;
}
.insp-close {
  background: rgba(255, 255, 255, 0.06);
  border: none;
  color: var(--text-muted);
  width: 26px;
  height: 26px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  transition: background 0.15s ease, color 0.15s ease;
}
.insp-close:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}
.insp-title-box {
  flex: 1;
  padding-right: 12px;
}
.insp-latin {
  font-family: Georgia, serif;
  font-style: italic;
  font-size: 13px;
  color: var(--accent-cyan);
  margin-bottom: 2px;
}
.insp-name {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  line-height: 1.25;
}
.insp-badge-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
}
.insp-badge {
  font-size: 9px;
  font-family: var(--font-mono);
  padding: 2px 7px;
  border-radius: 4px;
  text-transform: uppercase;
  font-weight: 600;
}
.insp-badge.system { background: rgba(56, 189, 248, 0.16); color: var(--accent-cyan); }
.insp-badge.region { background: rgba(245, 158, 11, 0.16); color: var(--accent-amber); }

.insp-body {
  padding: 16px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 12.5px;
  line-height: 1.55;
  color: #cbd5e1;
}

.insp-section-title {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: var(--text-dim);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.oiia-grid {
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: 6px 12px;
  background: rgba(0, 0, 0, 0.28);
  border-radius: var(--radius-md);
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}
.oiia-k {
  font-weight: 600;
  color: var(--accent-cyan);
  font-size: 11px;
}
.oiia-v {
  color: #e2e8f0;
}

.clinical-card {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(220, 38, 38, 0.04) 100%);
  border: 1px solid rgba(239, 68, 68, 0.28);
  border-radius: var(--radius-md);
  padding: 12px;
}
.clinical-card-title {
  font-size: 11px;
  font-weight: 700;
  color: #fca5a5;
  text-transform: uppercase;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.insp-wiki-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent-cyan);
  text-decoration: none;
  font-size: 11.5px;
  font-weight: 500;
  margin-top: 4px;
  transition: color 0.15s ease;
}
.insp-wiki-link:hover {
  text-decoration: underline;
  color: #7dd3fc;
}

/* ──────────────────────────────────────────────────────────────
   HOVER TOOLTIP & LOADING OVERLAY
   ────────────────────────────────────────────────────────────── */
#hover-tooltip {
  position: absolute;
  pointer-events: none;
  background: rgba(12, 16, 24, 0.92);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(56, 189, 248, 0.4);
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  z-index: 40;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.4);
  transform: translate(-50%, -130%);
  opacity: 0;
  transition: opacity 0.15s ease;
  white-space: nowrap;
}
#hover-tooltip.visible { opacity: 1; }
#hover-tooltip .sys-sub {
  font-size: 9px;
  font-family: var(--font-mono);
  color: var(--accent-cyan);
  text-transform: uppercase;
}

#loader-overlay {
  position: absolute;
  inset: 0;
  background: var(--bg-dark);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 100;
  transition: opacity 0.6s ease;
}
#loader-overlay.hidden {
  opacity: 0;
  pointer-events: none;
}
.loader-spinner {
  width: 52px;
  height: 52px;
  border: 3px solid rgba(56, 189, 248, 0.15);
  border-top-color: var(--accent-cyan);
  border-radius: 50%;
  animation: spin 0.9s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  margin-bottom: 24px;
}
@keyframes spin { to { transform: rotate(360deg); } }
.loader-title {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.5px;
}
.loader-subtitle {
  font-size: 13px;
  color: var(--text-dim);
  margin-top: 6px;
  margin-bottom: 20px;
}
.loader-progress-track {
  width: 260px;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
}
.loader-progress-bar {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, #0284c7, #38bdf8);
  transition: width 0.2s ease;
}
.loader-status-text {
  font-size: 11px;
  font-family: var(--font-mono);
  color: var(--accent-cyan);
  margin-top: 10px;
}

body.clean-mode #top-bar,
body.clean-mode #bottom-dock,
body.clean-mode #selection-hud,
body.clean-mode #medical-inspector {
  opacity: 0 !important;
  pointer-events: none !important;
}
#exit-clean-btn {
  position: absolute;
  top: 14px;
  right: 18px;
  z-index: 50;
  display: none;
  pointer-events: auto;
}
body.clean-mode #exit-clean-btn { display: flex; }
</style>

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
<div id="canvas-container"></div>

<!-- Initial Loading Splash -->
<div id="loader-overlay">
  <div class="loader-spinner"></div>
  <div class="loader-title">ANATOMY 3D ATLAS</div>
  <div class="loader-subtitle">High-Fidelity 3D Human Anatomy System</div>
  <div class="loader-progress-track">
    <div class="loader-progress-bar" id="load-bar"></div>
  </div>
  <div class="loader-status-text" id="load-msg">Initializing Complete Anatomy Atlas...</div>
</div>

<!-- TOP HUD BAR -->
<div id="top-bar">
  <div class="hud-pill brand-badge" id="brand-btn" title="Reset View & Recenter">
    <div class="brand-icon">A</div>
    <div class="brand-text-col">
      <div class="brand-title">Anatomy 3D Atlas <span class="brand-tag">v4.5 Pro</span></div>
      <div class="brand-subtitle">Z-Anatomy • Full Visceral & Vascular Suite</div>
    </div>
  </div>

  <div class="hud-pill" id="system-tabs">
    <div class="sys-tab" data-system="skeleton" title="Skeletal System"><span class="icon">🦴</span> Skeleton</div>
    <div class="sys-tab" data-system="muscles" title="Muscular System"><span class="icon">💪</span> Muscles</div>
    <div class="sys-tab" data-system="visceral" title="Visceral Organs"><span class="icon">🫀</span> Organs</div>
    <div class="sys-tab" data-system="vascular" title="Cardiovascular Circulation"><span class="icon">🩸</span> Vascular</div>
    <div class="sys-tab" data-system="nervous" title="Nervous System"><span class="icon">⚡</span> Nervous</div>
    <div class="sys-tab active" data-system="composite" title="Full Composite Anatomy"><span class="icon">🌐</span> All Systems</div>
  </div>

  <div class="hud-pill" id="top-tools">
    <div id="search-container">
      <span id="search-icon">🔍</span>
      <input type="text" id="search-input" placeholder="Search 850+ structures..." autocomplete="off" />
      <div id="search-results"></div>
    </div>
    <button class="tool-btn" id="autorotate-btn" title="Toggle 360° Auto-Rotation (Turntable)">
      <span class="btn-icon">▶</span> Rotate
    </button>
    <button class="tool-btn" id="ghost-toggle-btn" title="Toggle Ghost Mode (Translucent Surrounding Anatomy)">
      <span class="btn-icon">👻</span> Ghost
    </button>
    <button class="tool-btn" id="clean-view-btn" title="Clean View (Hide UI for Unobstructed Study)">
      <span class="btn-icon">🖼</span>
    </button>
    <button class="tool-btn" id="reload-btn" title="Force Hard Reload">
      <span class="btn-icon">⚡</span>
    </button>
  </div>
</div>

<button class="hud-pill tool-btn active" id="exit-clean-btn" style="padding: 8px 16px;">
  ✕ Exit Clean Mode
</button>

<!-- BOTTOM DOCK & DISSECTION SLIDER -->
<div id="bottom-dock">
  <div id="angle-dock">
    <button class="angle-btn active" data-cam="anterior">Anterior</button>
    <button class="angle-btn" data-cam="posterior">Posterior</button>
    <button class="angle-btn" data-cam="left">Left Lat</button>
    <button class="angle-btn" data-cam="right">Right Lat</button>
    <button class="angle-btn" data-cam="thorax">Thorax</button>
    <button class="angle-btn" data-cam="abdomen">Abdomen</button>
    <button class="angle-btn" data-cam="pelvis">Pelvis</button>
    <button class="angle-btn" data-cam="head">Head & Neck</button>
  </div>

  <div class="dock-card">
    <div class="dissect-box">
      <div class="dissect-label">✂ Dissection Layer</div>
      <input type="range" id="dissect-slider" class="dissect-slider" min="0" max="3" step="1" value="3" />
      <div class="dissect-badge" id="dissect-badge">Full Musculature</div>
    </div>

    <div class="dock-divider"></div>

    <div class="system-toggles">
      <button class="sys-toggle-btn active bone-tog" data-layer="bones">🦴 Skeleton</button>
      <button class="sys-toggle-btn active muscle-tog" data-layer="muscles">💪 Muscles</button>
      <button class="sys-toggle-btn active organ-tog" data-layer="organs">🫀 Organs</button>
      <button class="sys-toggle-btn active vessel-tog" data-layer="vessels">🩸 Vessels</button>
      <button class="sys-toggle-btn active nerve-tog" data-layer="nerves">⚡ Nerves</button>
    </div>
  </div>
</div>

<!-- FLOATING SELECTION HUD -->
<div id="selection-hud">
  <div class="sel-title-group">
    <div class="sel-name" id="hud-sel-name">Pectoralis Major</div>
    <div class="sel-meta" id="hud-sel-meta">Muscular System • Thorax</div>
  </div>
  <div class="sel-actions">
    <button class="sel-btn accent" id="action-isolate" title="Isolate this structure in 3D space">
      🎯 Isolate
    </button>
    <button class="sel-btn" id="action-hide" title="Hide this structure (Virtual Dissection)">
      🙈 Hide
    </button>
    <button class="sel-btn" id="action-ghost" title="Fade other structures to silhouette">
      👻 Ghost Others
    </button>
    <button class="sel-btn" id="action-showall" title="Show all structures">
      🔄 Show All
    </button>
    <button class="sel-btn" id="action-info" title="View Full Clinical & USMLE Details">
      📋 Info
    </button>
  </div>
</div>

<!-- RIGHT MEDICAL INSPECTOR DRAWER -->
<div id="medical-inspector">
  <div class="insp-header">
    <div class="insp-title-box">
      <div class="insp-latin" id="insp-latin">Terminologia Anatomica</div>
      <div class="insp-name" id="insp-name">Anatomical Structure</div>
      <div class="insp-badge-row">
        <span class="insp-badge system" id="insp-sys-badge">Muscular System</span>
        <span class="insp-badge region" id="insp-reg-badge">Thorax</span>
      </div>
    </div>
    <button class="insp-close" id="insp-close-btn">✕</button>
  </div>

  <div class="insp-body" id="insp-body-content"></div>
</div>

<div id="hover-tooltip">
  <div id="tt-name">Structure</div>
  <div class="sys-sub" id="tt-sub">System</div>
</div>

<!-- THREE.JS 3D ATLAS IMPLEMENTATION -->
<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

/* ──────────────────────────────────────────────────────────────
   1. EXPANDED CLINICAL & USMLE ATLAS DATABASE
   ────────────────────────────────────────────────────────────── */
const ATLAS_DB = {
  heart: {
    name: 'Heart & Great Vessels',
    latin: 'Cor / Apparatus Cardiovasculares',
    system: 'Cardiovascular System',
    region: 'Middle Mediastinum (T4-T8)',
    desc: 'Muscular four-chambered pump (atria and ventricles) enclosed within the fibroserous pericardium. Main engine for systemic and pulmonary blood flow.',
    bloodSupply: 'Right and Left Coronary Arteries (RCA & LCA) originating from aortic sinuses of Valsalva.',
    venousDrainage: 'Coronary Sinus draining into the Right Atrium.',
    histology: 'Striated branching cardiomyocytes with intercalated discs, desmosomes, and gap junctions (connexin 43).',
    clinical: 'Myocardial Infarction (LAD occlusion). Cardiac tamponade triad of Beck (hypotension, JVD, distant heart sounds).',
    wiki: 'https://en.wikipedia.org/wiki/Heart'
  },
  lungs: {
    name: 'Lungs & Tracheobronchial Tree',
    latin: 'Pulmones / Arbor Bronchialis',
    system: 'Respiratory System',
    region: 'Thoracic Cavity (Pleural Spaces)',
    desc: 'Paired respiratory organs. Right lung has 3 lobes (superior, middle, inferior); Left lung has 2 lobes with cardiac notch and lingula.',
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
    desc: 'Largest internal organ (~1.5 kg). Governs carbohydrate, lipid, and protein metabolism, bile production, and xenobiotic detoxification.',
    bloodSupply: 'Dual supply: 75% Portal Vein (nutrient-rich) and 25% Hepatic Artery Proper (oxygen-rich).',
    venousDrainage: 'Hepatic Veins into Inferior Vena Cava (IVC).',
    histology: 'Hexagonal lobules with central veins and portal triads (hepatic artery, portal vein, bile duct). Kupffer macrophages and stellate Ito cells.',
    clinical: 'Cirrhosis, Portal Hypertension (esophageal varices, caput medusae, hemorrhoids). Viral hepatitis.',
    wiki: 'https://en.wikipedia.org/wiki/Liver'
  },
  stomach: {
    name: 'Stomach & Distal Esophagus',
    latin: 'Gaster / Ventriculus',
    system: 'Digestive System',
    region: 'Left Hypochondrium & Epigastrium (T10-L1)',
    desc: 'J-shaped muscular organ between esophagus and duodenum. Cardia, Fundus, Body, Antrum, and Pylorus.',
    bloodSupply: 'Celiac Trunk branches: Left and Right Gastric, Left and Right Gastroepiploic, Short Gastrics.',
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
    desc: 'Paired bean-shaped organs maintaining plasma volume, electrolyte balance, and acid-base status. Right kidney is seated lower due to liver.',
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
    desc: 'Center of conscious thought, sensory processing, motor execution, and homeostatic regulation. Comprises bilateral cerebral hemispheres, cerebellum, and brainstem (midbrain, pons, medulla).',
    bloodSupply: 'Circle of Willis supplied by Internal Carotid Arteries and Vertebrobasilar system.',
    venousDrainage: 'Dural venous sinuses (Superior sagittal, transverse, sigmoid) draining into Internal Jugular Veins.',
    histology: 'Neuronal soma, dendrites, myelinated axons (oligodendrocytes), astrocytes (blood-brain barrier), and microglia.',
    clinical: 'Cerebrovascular Accident (MCA stroke: contralateral hemiparesis/aphasia). Berry aneurysm rupture causing subarachnoid hemorrhage.',
    wiki: 'https://en.wikipedia.org/wiki/Brain'
  },
  spleen: {
    name: 'Spleen',
    latin: 'Lien / Splen',
    system: 'Lymphoid & Hemolymphatic System',
    region: 'Left Hypochondrium (Ribs 9-11)',
    desc: 'Secondary lymphoid organ in left hypochondrium lateral to stomach fundus. Filters blood, removes senescent RBCs, and coordinates immune responses.',
    bloodSupply: 'Splenic Artery (largest, tortuous branch of Celiac Trunk).',
    venousDrainage: 'Splenic Vein joining Superior Mesenteric Vein to form Portal Vein.',
    histology: 'Red pulp (sinusoids & cords of Billroth for RBC filtration) and White pulp (PALS T-cells & lymphoid follicles with B-cells).',
    clinical: 'Splenic rupture in blunt abdominal trauma (Kehr sign). Asplenia increases risk of encapsulated bacteria (S. pneumoniae, N. meningitidis, H. influenzae).',
    wiki: 'https://en.wikipedia.org/wiki/Spleen'
  },
  pancreas: {
    name: 'Pancreas',
    latin: 'Pancreas (Caput, Corpus & Cauda)',
    system: 'Digestive & Endocrine System',
    region: 'Retroperitoneum (Transpyloric L1 Plane)',
    desc: 'Dual exocrine and endocrine gland nestled in duodenal loop with tail reaching splenic hilum. Secretes digestive enzymes and metabolic hormones.',
    bloodSupply: 'Splenic Artery branches & Superior/Inferior Pancreaticoduodenal Arteries.',
    venousDrainage: 'Splenic Vein and Superior Mesenteric Vein into Portal Vein.',
    histology: 'Exocrine acini (trypsinogen, lipase, amylase); Endocrine Islets of Langerhans (alpha = glucagon, beta = insulin, delta = somatostatin).',
    clinical: 'Acute Pancreatitis (alcohol, gallstones). Pancreatic Adenocarcinoma (head of pancreas, Courvoisier sign, painless jaundice).',
    wiki: 'https://en.wikipedia.org/wiki/Pancreas'
  },
  thyroid: {
    name: 'Thyroid Gland',
    latin: 'Glandula Thyroidea',
    system: 'Endocrine System',
    region: 'Anterior Neck (C5-T1)',
    desc: 'Butterfly-shaped bi-lobed endocrine gland straddling cervical trachea below thyroid cartilage. Synthesizes thyroxine (T4) and triiodothyronine (T3).',
    bloodSupply: 'Superior Thyroid Artery (External Carotid) & Inferior Thyroid Artery (Thyrocervical trunk).',
    venousDrainage: 'Superior/Middle Thyroid Veins (Internal Jugular) & Inferior Thyroid Vein (Brachiocephalic).',
    histology: 'Thyroid follicles lined by cuboidal epithelium enclosing colloid (thyroglobulin). Parafollicular C-cells secrete calcitonin.',
    clinical: 'Graves Disease (hyperthyroidism, anti-TSH receptor antibodies). Hashimoto Thyroiditis (anti-TPO antibodies). Recurrent laryngeal nerve injury during thyroidectomy.',
    wiki: 'https://en.wikipedia.org/wiki/Thyroid'
  },
  bladder: {
    name: 'Urinary Bladder & Ureters',
    latin: 'Vesica Urinaria / Ureteres',
    system: 'Urinary System',
    region: 'Lesser Pelvis',
    desc: 'Distensible muscular reservoir for urine storage. Paired ureters deliver urine from renal pelves into posteroinferior bladder trigone.',
    bloodSupply: 'Superior and Inferior Vesical Arteries (Internal Iliac).',
    venousDrainage: 'Vesical venous plexus draining into Internal Iliac Veins.',
    histology: 'Transitional epithelium (urothelium) with umbrella cells and thick detrusor smooth muscle coat.',
    clinical: 'Urothelial (transitional cell) carcinoma (painless gross hematuria; risk factors: smoking, aniline dyes). Ureteral calculi causing renal colic.',
    wiki: 'https://en.wikipedia.org/wiki/Urinary_bladder'
  },
  colon: {
    name: 'Large Intestine & Colon',
    latin: 'Intestinum Crassum / Colon',
    system: 'Digestive System',
    region: 'Abdominal Frame & Pelvis',
    desc: 'Final digestive segment absorbing water, salts, and vitamins. Comprises Cecum, Appendix, Ascending, Transverse, Descending, Sigmoid Colon, and Rectum with taeniae coli and haustra.',
    bloodSupply: 'Superior Mesenteric Artery (SMA, to midgut/proximal 2/3 transverse) & Inferior Mesenteric Artery (IMA, to hindgut/distal 1/3 transverse to rectum).',
    venousDrainage: 'Superior & Inferior Mesenteric Veins into Portal system.',
    histology: 'Simple columnar epithelium with abundant goblet cells and straight tubular crypts of Lieberkühn. No villi.',
    clinical: 'Appendicitis (McBurney point tenderness). Diverticulitis (sigmoid colon, LLQ pain). Colorectal cancer (adenoma-carcinoma sequence).',
    wiki: 'https://en.wikipedia.org/wiki/Large_intestine'
  }
};

/* ──────────────────────────────────────────────────────────────
   2. THREE.JS VIEWPORT & CINEMATIC LIGHTING
   ────────────────────────────────────────────────────────────── */
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0c0e14);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.05, 50);
camera.position.set(0, 1.15, 2.85);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.set(0, 0.95, 0);
controls.minDistance = 0.35;
controls.maxDistance = 6.0;
controls.maxPolarAngle = Math.PI * 0.95;

// Studio 3-Point Lighting
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.35);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
keyLight.position.set(2.5, 3.8, 3.5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.width = 2048;
keyLight.shadow.mapSize.height = 2048;
keyLight.shadow.bias = -0.0001;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x94a3b8, 1.1);
fillLight.position.set(-2.5, 1.5, 2.5);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.6);
rimLight.position.set(0, 3.0, -3.5);
scene.add(rimLight);

/* ──────────────────────────────────────────────────────────────
   3. SYSTEM GROUPS & AUTHENTIC PBR SHADERS
   ────────────────────────────────────────────────────────────── */
const layers = {
  organs: new THREE.Group(),
  vessels: new THREE.Group(),
  nerves: new THREE.Group()
};
Object.values(layers).forEach(g => scene.add(g));

const allBoneMeshes = [];
const allMuscleMeshes = [];
const superficialMuscleMeshes = [];
const deepMuscleMeshes = [];
const allOrganMeshes = [];
const allInteractiveMeshes = [];
const searchableItems = [];

const mats = {
  bone: new THREE.MeshStandardMaterial({
    color: 0xe8dfcf,
    roughness: 0.38,
    metalness: 0.03,
    side: THREE.DoubleSide
  }),
  muscle: new THREE.MeshStandardMaterial({
    color: 0x8b221b,
    roughness: 0.52,
    metalness: 0.04,
    side: THREE.DoubleSide
  }),
  artery: new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    roughness: 0.32,
    metalness: 0.04,
    emissive: 0x220202
  }),
  vein: new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.35,
    metalness: 0.04,
    emissive: 0x050e28
  }),
  nerve: new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.32,
    metalness: 0.02,
    emissive: 0x241804
  }),
  ghost: new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.6,
    metalness: 0.05,
    transparent: true,
    opacity: 0.16,
    depthWrite: false
  })
};

/* ──────────────────────────────────────────────────────────────
   4. LOCAL DRACO & GLTF ENGINE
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
   5. LOAD BODY.GLB (PRECISE BONE & MUSCLE CLASSIFICATION)
   ────────────────────────────────────────────────────────────── */
function loadBodyModel() {
  loadMsg.textContent = 'Mounting 826 Z-Anatomy Bones & Muscles...';
  loadBar.style.width = '35%';

  gltfLoader.load(`./models/body.glb?v=${Date.now()}`, gltf => {
    loadBar.style.width = '70%';
    loadMsg.textContent = 'Unpacking 826 Anatomical Geometries...';

    const rootScene = gltf.scene;
    scene.add(rootScene);

    const rawMeshes = [];
    rootScene.traverse(child => {
      if (child.isMesh) rawMeshes.push(child);
    });

    console.log(`Unpacked ${rawMeshes.length} meshes from body.glb.`);

    rawMeshes.forEach(child => {
      child.geometry.computeVertexNormals();
      child.castShadow = true;
      child.receiveShadow = true;

      const extras = child.userData || {};
      const nodeName = child.name || '';
      const fullName = (extras.name || nodeName).trim();
      
      // CRITICAL FIX: Z-Anatomy explicitly marks bones with extras.type === 'bone'.
      // DO NOT use keyword regex on names because muscles like 'Biceps femoris', 'Rectus femoris',
      // 'Tibialis anterior', 'Pectoralis major', 'Deltoid' contain bone roots and turned white!
      const isBone = (extras.type === 'bone');

      // Superficial anterior sheets
      const isSuperficialSheet = /pectoralis|platysma|rectus abdominis|external abdominal oblique|internal abdominal oblique|transversus abdominis|linea alba/i.test(fullName) || /pectoralis|platysma|rectus abdominis|external abdominal oblique|internal abdominal oblique|transversus abdominis|linea alba/i.test(nodeName);

      child.userData = {
        id: child.uuid,
        name: fullName || (isBone ? 'Bone Structure' : 'Muscle Structure'),
        type: isBone ? 'bone' : 'muscle',
        isBone: isBone,
        isSuperficialSheet: isSuperficialSheet,
        description: extras.description || (isBone ? 'Articulated skeletal framework.' : 'Skeletal muscle tissue.'),
        wikiLink: extras.wikiLink || '',
        originalMaterial: isBone ? mats.bone.clone() : mats.muscle.clone()
      };

      child.material = child.userData.originalMaterial;

      if (isBone) {
        allBoneMeshes.push(child);
        allInteractiveMeshes.push(child);
        searchableItems.push({ name: child.userData.name, system: 'Skeletal System', type: 'bone', mesh: child });
      } else {
        allMuscleMeshes.push(child);
        allInteractiveMeshes.push(child);

        if (isSuperficialSheet) {
          superficialMuscleMeshes.push(child);
        } else {
          deepMuscleMeshes.push(child);
        }
        searchableItems.push({ name: child.userData.name, system: 'Muscular System', type: 'muscle', mesh: child });
      }
    });

    console.log(`Loaded complete anatomy: ${allBoneMeshes.length} bones, ${allMuscleMeshes.length} muscles.`);
    loadOrganModels();
  }, progress => {
    if (progress.total) {
      const pct = Math.round((progress.loaded / progress.total) * 40) + 20;
      loadBar.style.width = `${pct}%`;
      loadMsg.textContent = `Loading Anatomy Models (${pct}%)...`;
    }
  }, err => {
    console.error('Error loading body.glb:', err);
    loadMsg.textContent = 'Loading Organs Fallback...';
    loadOrganModels();
  });
}

/* ──────────────────────────────────────────────────────────────
   6. LOAD COMPLETE VISCERAL ORGANS (CALIBRATED & ENRICHED)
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
  loadMsg.textContent = 'Mounting Visceral Anatomy Suite...';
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

      rawModel.traverse(child => {
        if (child.isMesh) {
          child.geometry.computeVertexNormals();
          child.castShadow = true;
          child.receiveShadow = true;

          if (cfg.id === 'liver') {
            if (/gallbladder/i.test(child.name)) {
              child.material = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.28 });
            } else if (/vena cava|vein/i.test(child.name)) {
              child.material = mats.vein;
            } else if (/artery/i.test(child.name)) {
              child.material = mats.artery;
            } else {
              child.material = new THREE.MeshStandardMaterial({ color: 0x78281f, roughness: 0.40, metalness: 0.04 });
            }
          } else if (cfg.id === 'kidney') {
            child.material = new THREE.MeshStandardMaterial({ color: 0x8b3224, roughness: 0.38, metalness: 0.04 });
          } else if (cfg.id === 'heart') {
            if (child.material) {
              child.material.roughness = 0.32;
              child.material.metalness = 0.05;
            }
          }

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
    }, undefined, err => {
      console.warn(`Could not load ${cfg.file}:`, err);
      loadedCount++;
      if (loadedCount >= organConfigs.length) {
        buildSculptedVisceralOrgans();
        finishSceneLoading();
      }
    });
  });
}

/* ──────────────────────────────────────────────────────────────
   7. SCULPT MISSING ORGANS (Brain, Spleen, Pancreas, Thyroid, Bladder, Colon)
   ────────────────────────────────────────────────────────────── */
function buildSculptedVisceralOrgans() {
  // 1. BRAIN & CEREBELLUM (inside cranium: Y = 1.625, Z = -0.015)
  const brainGrp = new THREE.Group();
  const brainMat = new THREE.MeshStandardMaterial({ color: 0xf5c2cb, roughness: 0.42, metalness: 0.02 });

  [-1, 1].forEach(side => {
    // Cerebral Hemisphere
    const hemiGeo = new THREE.SphereGeometry(0.048, 24, 20);
    hemiGeo.scale(0.72, 1.0, 1.35);
    const hemi = new THREE.Mesh(hemiGeo, brainMat);
    hemi.position.set(side * 0.026, 1.635, -0.012);
    brainGrp.add(hemi);

    // Cerebellar Hemisphere
    const cerebGeo = new THREE.SphereGeometry(0.024, 18, 16);
    cerebGeo.scale(0.9, 0.8, 0.9);
    const cereb = new THREE.Mesh(cerebGeo, brainMat);
    cereb.position.set(side * 0.022, 1.580, -0.048);
    brainGrp.add(cereb);
  });

  // Brainstem
  const stemGeo = new THREE.CylinderGeometry(0.011, 0.014, 0.042, 14);
  const stem = new THREE.Mesh(stemGeo, brainMat);
  stem.position.set(0, 1.565, -0.026);
  brainGrp.add(stem);

  brainGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'brain', name: 'Brain (Encephalon & Cerebrum)', system: 'Nervous System', type: 'organ', originalMaterial: brainMat };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(brainGrp);
  searchableItems.push({ name: 'Brain (Encephalon)', system: 'Central Nervous System', type: 'organ', mesh: brainGrp, atlasKey: 'brain' });

  // 2. SPLEEN (Left hypochondrium posterolateral to stomach fundus: X = +0.072, Y = 1.205, Z = -0.025)
  const spleenGeo = new THREE.SphereGeometry(0.035, 20, 16);
  spleenGeo.scale(0.65, 1.25, 0.85);
  const spleenMat = new THREE.MeshStandardMaterial({ color: 0x581c87, roughness: 0.35, metalness: 0.03 });
  const spleenMesh = new THREE.Mesh(spleenGeo, spleenMat);
  spleenMesh.position.set(0.072, 1.205, -0.025);
  spleenMesh.rotation.set(0.2, -0.3, 0.4);
  spleenMesh.userData = { atlasKey: 'spleen', name: 'Spleen (Lien / Splen)', system: 'Lymphoid & Hemolymphatic System', type: 'organ', originalMaterial: spleenMat };
  layers.organs.add(spleenMesh);
  allOrganMeshes.push(spleenMesh);
  allInteractiveMeshes.push(spleenMesh);
  searchableItems.push({ name: 'Spleen (Lien)', system: 'Lymphoid System', type: 'organ', mesh: spleenMesh, atlasKey: 'spleen' });

  // 3. PANCREAS (Transpyloric plane L1 across midline to spleen: X = -0.015 to +0.055, Y = 1.155)
  const pancPts = [
    new THREE.Vector3(-0.018, 1.140, 0.015), // Head in duodenal loop
    new THREE.Vector3(0.005, 1.155, 0.010),   // Neck
    new THREE.Vector3(0.030, 1.168, -0.005),  // Body
    new THREE.Vector3(0.055, 1.185, -0.020)   // Tail at splenic hilum
  ];
  const pancCurve = new THREE.CatmullRomCurve3(pancPts);
  const pancGeo = new THREE.TubeGeometry(pancCurve, 20, 0.012, 12, false);
  const pancMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.48, metalness: 0.02 });
  const pancMesh = new THREE.Mesh(pancGeo, pancMat);
  pancMesh.userData = { atlasKey: 'pancreas', name: 'Pancreas (Endocrine & Exocrine)', system: 'Digestive & Endocrine System', type: 'organ', originalMaterial: pancMat };
  layers.organs.add(pancMesh);
  allOrganMeshes.push(pancMesh);
  allInteractiveMeshes.push(pancMesh);
  searchableItems.push({ name: 'Pancreas', system: 'Digestive System', type: 'organ', mesh: pancMesh, atlasKey: 'pancreas' });

  // 4. THYROID GLAND (Anterior cervical trachea: X = 0, Y = 1.455, Z = 0.022)
  const thyrGrp = new THREE.Group();
  const thyrMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.40, metalness: 0.03 });
  [-1, 1].forEach(side => {
    const lobeGeo = new THREE.SphereGeometry(0.013, 16, 14);
    lobeGeo.scale(0.8, 1.5, 0.7);
    const lobe = new THREE.Mesh(lobeGeo, thyrMat);
    lobe.position.set(side * 0.014, 1.455, 0.022);
    thyrGrp.add(lobe);
  });
  const isthGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.014, 10);
  isthGeo.rotateZ(Math.PI / 2);
  const isth = new THREE.Mesh(isthGeo, thyrMat);
  isth.position.set(0, 1.450, 0.024);
  thyrGrp.add(isth);

  thyrGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'thyroid', name: 'Thyroid Gland (Glandula Thyroidea)', system: 'Endocrine System', type: 'organ', originalMaterial: thyrMat };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(thyrGrp);
  searchableItems.push({ name: 'Thyroid Gland', system: 'Endocrine System', type: 'organ', mesh: thyrGrp, atlasKey: 'thyroid' });

  // 5. URINARY BLADDER & BILATERAL URETERS
  const bladGrp = new THREE.Group();
  const bladGeo = new THREE.SphereGeometry(0.028, 20, 16);
  bladGeo.scale(1.1, 0.9, 1.0);
  const bladMat = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.38, metalness: 0.02 });
  const bladMesh = new THREE.Mesh(bladGeo, bladMat);
  bladMesh.position.set(0, 0.915, 0.032);
  bladGrp.add(bladMesh);

  // Bilateral Ureters from Renal Pelves (Y=1.07) into Bladder
  [-1, 1].forEach(side => {
    const ureterPts = [
      new THREE.Vector3(side * 0.052, 1.070, -0.032), // Kidney hilum
      new THREE.Vector3(side * 0.040, 1.010, -0.025), // Abdominal ureter
      new THREE.Vector3(side * 0.028, 0.950, -0.005), // Pelvic brim
      new THREE.Vector3(side * 0.014, 0.920, 0.025)   // Bladder base
    ];
    const ureterMesh = buildTube(ureterPts, 0.0022, bladMat);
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

  // 6. LARGE INTESTINE & COLON FRAME
  const colonPts = [
    new THREE.Vector3(-0.065, 0.985, 0.022), // Cecum & Appendix (RLQ)
    new THREE.Vector3(-0.068, 1.070, 0.016), // Ascending colon
    new THREE.Vector3(-0.055, 1.140, 0.015), // Hepatic flexure
    new THREE.Vector3(0.000, 1.120, 0.035),  // Transverse colon arch
    new THREE.Vector3(0.055, 1.140, 0.012),  // Splenic flexure
    new THREE.Vector3(0.068, 1.050, 0.014),  // Descending colon
    new THREE.Vector3(0.045, 0.970, 0.012),  // Sigmoid colon loop
    new THREE.Vector3(0.000, 0.920, -0.015)  // Rectum
  ];
  const colonCurve = new THREE.CatmullRomCurve3(colonPts);
  const colonGeo = new THREE.TubeGeometry(colonCurve, 32, 0.0135, 12, false);
  const colonMat = new THREE.MeshStandardMaterial({ color: 0x9a5c40, roughness: 0.45, metalness: 0.02 });
  const colonMesh = new THREE.Mesh(colonGeo, colonMat);
  colonMesh.userData = { atlasKey: 'colon', name: 'Large Intestine & Colon (Intestinum Crassum)', system: 'Digestive System', type: 'organ', originalMaterial: colonMat };
  layers.organs.add(colonMesh);
  allOrganMeshes.push(colonMesh);
  allInteractiveMeshes.push(colonMesh);
  searchableItems.push({ name: 'Large Intestine & Colon', system: 'Digestive System', type: 'organ', mesh: colonMesh, atlasKey: 'colon' });
}

/* ──────────────────────────────────────────────────────────────
   8. COMPREHENSIVE CARDIOVASCULAR VASCULAR NETWORK
   ────────────────────────────────────────────────────────────── */
function buildTube(points, radius, material) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, points.length * 8, radius, 10, false);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  return mesh;
}

function buildCirculationAndNerves() {
  // AORTIC SYSTEM & GREAT ARTERIAL TREE
  const aorta = buildTube([
    new THREE.Vector3(0.015, 1.31, 0.015),
    new THREE.Vector3(0.010, 1.345, -0.005),
    new THREE.Vector3(0.000, 1.365, -0.022),
    new THREE.Vector3(-0.012, 1.33, -0.032),
    new THREE.Vector3(-0.010, 1.22, -0.032),
    new THREE.Vector3(-0.008, 1.11, -0.028),
    new THREE.Vector3(0.000, 0.98, -0.024)
  ], 0.0048, mats.artery);
  layers.vessels.add(aorta);
  aorta.userData = { name: 'Aorta & Great Arterial Trunk', type: 'vessel', description: 'Main systemic arterial trunk from left ventricle.' };
  allInteractiveMeshes.push(aorta);
  searchableItems.push({ name: 'Aorta', system: 'Cardiovascular System', type: 'vessel', mesh: aorta });

  // Visceral Arterial Branches (Celiac, SMA, Renals, IMA)
  const celiacArtery = buildTube([
    new THREE.Vector3(-0.008, 1.18, -0.030),
    new THREE.Vector3(0.005, 1.185, 0.005),
    new THREE.Vector3(0.035, 1.190, -0.015) // Splenic branch
  ], 0.0026, mats.artery);
  layers.vessels.add(celiacArtery);
  celiacArtery.userData = { name: 'Celiac Trunk & Splenic Artery', type: 'vessel' };
  allInteractiveMeshes.push(celiacArtery);

  [-1, 1].forEach(side => {
    // Renal Arteries
    const renalArt = buildTube([
      new THREE.Vector3(-0.008, 1.10, -0.028),
      new THREE.Vector3(side * 0.045, 1.09, -0.032)
    ], 0.0028, mats.artery);
    layers.vessels.add(renalArt);
    renalArt.userData = { name: `${side < 0 ? 'Right' : 'Left'} Renal Artery`, type: 'vessel' };
    allInteractiveMeshes.push(renalArt);

    // Carotid Arteries & Circle of Willis branches
    const carotid = buildTube([
      new THREE.Vector3(side * 0.012, 1.36, -0.020),
      new THREE.Vector3(side * 0.026, 1.45, -0.012),
      new THREE.Vector3(side * 0.032, 1.55, -0.008),
      new THREE.Vector3(side * 0.022, 1.62, -0.018) // Internal carotid into skull
    ], 0.0030, mats.artery);
    layers.vessels.add(carotid);
    carotid.userData = { name: `${side < 0 ? 'Right' : 'Left'} Common & Internal Carotid Artery`, type: 'vessel' };
    allInteractiveMeshes.push(carotid);
    searchableItems.push({ name: `${side < 0 ? 'Right' : 'Left'} Carotid Artery`, system: 'Cardiovascular System', type: 'vessel', mesh: carotid });

    // Facial & Temporal Artery
    const facialArt = buildTube([
      new THREE.Vector3(side * 0.032, 1.55, -0.008),
      new THREE.Vector3(side * 0.042, 1.58, 0.012),
      new THREE.Vector3(side * 0.036, 1.65, 0.018)
    ], 0.0018, mats.artery);
    layers.vessels.add(facialArt);
    facialArt.userData = { name: `${side < 0 ? 'Right' : 'Left'} Facial & Superficial Temporal Artery`, type: 'vessel' };
    allInteractiveMeshes.push(facialArt);

    // Subclavian, Axillary, Brachial, Radial, Ulnar Arteries (FULL ARM & HAND)
    const armArtery = buildTube([
      new THREE.Vector3(side * 0.015, 1.37, -0.020),
      new THREE.Vector3(side * 0.075, 1.38, -0.008), // Subclavian
      new THREE.Vector3(side * 0.135, 1.34, -0.010), // Axillary
      new THREE.Vector3(side * 0.180, 1.25, 0.005),  // Brachial (mid-arm)
      new THREE.Vector3(side * 0.225, 1.12, 0.008),  // Cubital fossa bifurcation
      new THREE.Vector3(side * 0.250, 0.98, 0.015),  // Radial artery (wrist pulse)
      new THREE.Vector3(side * 0.265, 0.88, 0.018)   // Deep palmar arch
    ], 0.0028, mats.artery);
    layers.vessels.add(armArtery);
    armArtery.userData = { name: `${side < 0 ? 'Right' : 'Left'} Brachial & Radial Artery`, type: 'vessel' };
    allInteractiveMeshes.push(armArtery);
    searchableItems.push({ name: `${side < 0 ? 'Right' : 'Left'} Brachial Artery`, system: 'Cardiovascular System', type: 'vessel', mesh: armArtery });

    const ulnarArtery = buildTube([
      new THREE.Vector3(side * 0.225, 1.12, 0.008),  // Cubital bifurcation
      new THREE.Vector3(side * 0.235, 0.98, -0.005), // Ulnar artery (medial)
      new THREE.Vector3(side * 0.255, 0.88, 0.010)   // Superficial palmar arch
    ], 0.0024, mats.artery);
    layers.vessels.add(ulnarArtery);
    ulnarArtery.userData = { name: `${side < 0 ? 'Right' : 'Left'} Ulnar Artery`, type: 'vessel' };
    allInteractiveMeshes.push(ulnarArtery);

    // Iliac, Femoral, Popliteal, Tibial Arteries (FULL LEG & FOOT)
    const legArtery = buildTube([
      new THREE.Vector3(0.000, 0.98, -0.024),
      new THREE.Vector3(side * 0.038, 0.92, -0.018), // Common Iliac
      new THREE.Vector3(side * 0.062, 0.85, 0.015),  // External Iliac / Inguinal
      new THREE.Vector3(side * 0.075, 0.72, 0.020),  // Femoral Artery
      new THREE.Vector3(side * 0.068, 0.52, -0.015), // Popliteal Artery (behind knee)
      new THREE.Vector3(side * 0.062, 0.35, -0.018), // Posterior Tibial
      new THREE.Vector3(side * 0.055, 0.15, -0.015), // Ankle (behind medial malleolus)
      new THREE.Vector3(side * 0.050, 0.05, 0.025)   // Plantar arch
    ], 0.0034, mats.artery);
    layers.vessels.add(legArtery);
    legArtery.userData = { name: `${side < 0 ? 'Right' : 'Left'} Femoral & Popliteal Artery`, type: 'vessel' };
    allInteractiveMeshes.push(legArtery);
    searchableItems.push({ name: `${side < 0 ? 'Right' : 'Left'} Femoral Artery`, system: 'Cardiovascular System', type: 'vessel', mesh: legArtery });

    const antTibial = buildTube([
      new THREE.Vector3(side * 0.068, 0.52, -0.015), // Popliteal
      new THREE.Vector3(side * 0.065, 0.35, 0.015),  // Anterior compartment
      new THREE.Vector3(side * 0.052, 0.15, 0.025),  // Anterior ankle
      new THREE.Vector3(side * 0.048, 0.06, 0.045)   // Dorsalis Pedis Artery
    ], 0.0025, mats.artery);
    layers.vessels.add(antTibial);
    antTibial.userData = { name: `${side < 0 ? 'Right' : 'Left'} Anterior Tibial & Dorsalis Pedis Artery`, type: 'vessel' };
    allInteractiveMeshes.push(antTibial);
  });

  // VENOUS SYSTEM (SVC, IVC, Jugular, Subclavian, Great Saphenous, Basilic/Cephalic)
  const ivc = buildTube([
    new THREE.Vector3(-0.005, 0.98, -0.022),
    new THREE.Vector3(-0.018, 1.10, -0.026),
    new THREE.Vector3(-0.018, 1.22, -0.026),
    new THREE.Vector3(-0.005, 1.285, 0.010) // Drains into right atrium
  ], 0.0055, mats.vein);
  layers.vessels.add(ivc);
  ivc.userData = { name: 'Inferior Vena Cava (IVC)', type: 'vessel', description: 'Primary venous return trunk for lower body and viscera.' };
  allInteractiveMeshes.push(ivc);
  searchableItems.push({ name: 'Inferior Vena Cava (IVC)', system: 'Cardiovascular System', type: 'vessel', mesh: ivc });

  const svc = buildTube([
    new THREE.Vector3(-0.005, 1.30, 0.015),  // Right atrium inlet
    new THREE.Vector3(-0.008, 1.34, 0.005),
    new THREE.Vector3(0.000, 1.37, -0.010)   // Brachiocephalic junction
  ], 0.0052, mats.vein);
  layers.vessels.add(svc);
  svc.userData = { name: 'Superior Vena Cava (SVC)', type: 'vessel' };
  allInteractiveMeshes.push(svc);
  searchableItems.push({ name: 'Superior Vena Cava (SVC)', system: 'Cardiovascular System', type: 'vessel', mesh: svc });

  [-1, 1].forEach(side => {
    // Internal & External Jugular Veins
    const jugular = buildTube([
      new THREE.Vector3(side * 0.016, 1.35, -0.005),
      new THREE.Vector3(side * 0.032, 1.45, -0.008),
      new THREE.Vector3(side * 0.040, 1.55, -0.010),
      new THREE.Vector3(side * 0.030, 1.62, -0.020)
    ], 0.0038, mats.vein);
    layers.vessels.add(jugular);
    jugular.userData = { name: `${side < 0 ? 'Right' : 'Left'} Internal Jugular Vein`, type: 'vessel' };
    allInteractiveMeshes.push(jugular);

    // Cephalic & Basilic Veins (Arm)
    const armVein = buildTube([
      new THREE.Vector3(side * 0.025, 1.36, -0.010),
      new THREE.Vector3(side * 0.125, 1.35, -0.005), // Subclavian / Axillary
      new THREE.Vector3(side * 0.170, 1.25, 0.010),  // Basilic vein
      new THREE.Vector3(side * 0.220, 1.12, 0.012),  // Median cubital vein
      new THREE.Vector3(side * 0.245, 0.98, 0.015),  // Forearm venous network
      new THREE.Vector3(side * 0.260, 0.88, 0.018)
    ], 0.0032, mats.vein);
    layers.vessels.add(armVein);
    armVein.userData = { name: `${side < 0 ? 'Right' : 'Left'} Axillary & Basilic Vein`, type: 'vessel' };
    allInteractiveMeshes.push(armVein);

    // GREAT SAPHENOUS VEIN (Longest vein in body, running from medial foot to saphenofemoral junction!)
    const saphenous = buildTube([
      new THREE.Vector3(-0.005, 0.98, -0.022),
      new THREE.Vector3(side * 0.035, 0.91, -0.016), // Common iliac vein
      new THREE.Vector3(side * 0.058, 0.83, 0.016),  // Femoral vein / Saphenofemoral junction
      new THREE.Vector3(side * 0.065, 0.68, 0.018),  // Great Saphenous medial thigh
      new THREE.Vector3(side * 0.052, 0.48, 0.008),  // Medial knee
      new THREE.Vector3(side * 0.045, 0.28, 0.015),  // Medial calf
      new THREE.Vector3(side * 0.038, 0.10, 0.022),  // Medial malleolus
      new THREE.Vector3(side * 0.035, 0.04, 0.035)   // Dorsal venous arch
    ], 0.0032, mats.vein);
    layers.vessels.add(saphenous);
    saphenous.userData = { name: `${side < 0 ? 'Right' : 'Left'} Great Saphenous Vein`, type: 'vessel', description: 'Longest vein in human body; ascends along medial lower limb.' };
    allInteractiveMeshes.push(saphenous);
    searchableItems.push({ name: `${side < 0 ? 'Right' : 'Left'} Great Saphenous Vein`, system: 'Cardiovascular System', type: 'vessel', mesh: saphenous });
  });

  // SPINAL CORD & SCIATIC NERVES
  const spinalCord = buildTube([
    new THREE.Vector3(0, 1.55, -0.025),
    new THREE.Vector3(0, 1.40, -0.055),
    new THREE.Vector3(0, 1.25, -0.058),
    new THREE.Vector3(0, 1.10, -0.042),
    new THREE.Vector3(0, 1.05, -0.035)
  ], 0.0036, mats.nerve);
  layers.nerves.add(spinalCord);
  spinalCord.userData = { name: 'Spinal Cord (Medulla Spinalis)', type: 'nerve', description: 'Central neural highway transmitting motor commands and somatic sensations.' };
  allInteractiveMeshes.push(spinalCord);
  searchableItems.push({ name: 'Spinal Cord', system: 'Nervous System', type: 'nerve', mesh: spinalCord });

  [-1, 1].forEach(side => {
    const sciatic = buildTube([
      new THREE.Vector3(side * 0.025, 0.94, -0.040),
      new THREE.Vector3(side * 0.055, 0.84, -0.045),
      new THREE.Vector3(side * 0.065, 0.68, -0.032),
      new THREE.Vector3(side * 0.055, 0.52, -0.025),
      new THREE.Vector3(side * 0.048, 0.35, -0.020),
      new THREE.Vector3(side * 0.042, 0.12, -0.015)
    ], 0.0028, mats.nerve);
    layers.nerves.add(sciatic);
    sciatic.userData = { name: `${side < 0 ? 'Right' : 'Left'} Sciatic & Tibial Nerve`, type: 'nerve' };
    allInteractiveMeshes.push(sciatic);
    searchableItems.push({ name: `${side < 0 ? 'Right' : 'Left'} Sciatic Nerve`, system: 'Nervous System', type: 'nerve', mesh: sciatic });
  });
}
buildCirculationAndNerves();

/* ──────────────────────────────────────────────────────────────
   9. DISSECTION SLIDER & SYSTEM VISIBILITY MANAGER
   ────────────────────────────────────────────────────────────── */
let currentDissectLevel = 3;
let isGhostMode = false;
let isolatedMesh = null;
const hiddenMeshes = new Set();

const layerVisibilityState = {
  bones: true,
  muscles: true,
  organs: true,
  vessels: true, // Enabled by default as requested!
  nerves: false
};

function applyVisibility() {
  if (isolatedMesh) {
    allInteractiveMeshes.forEach(mesh => {
      mesh.visible = (mesh === isolatedMesh);
      if (mesh === isolatedMesh) mesh.material = mesh.userData.originalMaterial;
    });
    return;
  }

  // Bones: visible whenever Skeletal layer is enabled, unless hidden
  allBoneMeshes.forEach(mesh => {
    mesh.visible = layerVisibilityState.bones && !hiddenMeshes.has(mesh);
  });

  // Muscles according to Dissection Slider
  allMuscleMeshes.forEach(mesh => {
    if (!layerVisibilityState.muscles || hiddenMeshes.has(mesh)) {
      mesh.visible = false;
      return;
    }

    if (currentDissectLevel === 0) {
      mesh.visible = false; // Skeleton only
    } else if (currentDissectLevel === 1) {
      // Deep muscles only (reveals thoracic and abdominal cavity organs)
      mesh.visible = !mesh.userData.isSuperficialSheet;
    } else {
      // Full musculature (Level 2 & 3)
      mesh.visible = true;
    }
  });

  // Organs
  layers.organs.visible = layerVisibilityState.organs;
  allOrganMeshes.forEach(mesh => {
    mesh.visible = layerVisibilityState.organs && !hiddenMeshes.has(mesh);
  });

  // Vessels & Nerves
  layers.vessels.visible = layerVisibilityState.vessels;
  layers.nerves.visible = layerVisibilityState.nerves;

  // Apply Ghost Material if active
  if (isGhostMode && selectedMesh) {
    allInteractiveMeshes.forEach(mesh => {
      if (mesh.visible) {
        if (mesh === selectedMesh) {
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
}

// Dissection Slider Events
const dissectSlider = document.getElementById('dissect-slider');
const dissectBadge = document.getElementById('dissect-badge');
const dissectLevels = [
  'Skeleton Only',
  'Deep Muscles + Organs',
  'Intermediate Layers',
  'Full Musculature'
];

dissectSlider.addEventListener('input', e => {
  currentDissectLevel = parseInt(e.target.value, 10);
  dissectBadge.textContent = dissectLevels[currentDissectLevel];
  applyVisibility();
});

// System Visibility Toggle Buttons
document.querySelectorAll('.sys-toggle-btn').forEach(btn => {
  const layer = btn.dataset.layer;
  btn.classList.toggle('active', !!layerVisibilityState[layer]);
  btn.addEventListener('click', () => {
    layerVisibilityState[layer] = !layerVisibilityState[layer];
    btn.classList.toggle('active', layerVisibilityState[layer]);
    applyVisibility();
  });
});

// Top System Tabs Presets
document.querySelectorAll('.sys-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sys-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const sys = tab.dataset.system;
    if (sys === 'skeleton') {
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = false;
      layerVisibilityState.organs = false;
      layerVisibilityState.vessels = false;
      layerVisibilityState.nerves = false;
      dissectSlider.value = 0;
      currentDissectLevel = 0;
      zoomCameraTo(new THREE.Vector3(0, 1.15, 2.7), new THREE.Vector3(0, 0.95, 0));
    } else if (sys === 'muscles') {
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = true;
      layerVisibilityState.organs = false;
      layerVisibilityState.vessels = false;
      layerVisibilityState.nerves = false;
      dissectSlider.value = 3;
      currentDissectLevel = 3;
      zoomCameraTo(new THREE.Vector3(0, 1.15, 2.7), new THREE.Vector3(0, 0.95, 0));
    } else if (sys === 'visceral') {
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = false;
      layerVisibilityState.organs = true;
      layerVisibilityState.vessels = false;
      layerVisibilityState.nerves = false;
      dissectSlider.value = 1;
      currentDissectLevel = 1;
      zoomCameraTo(new THREE.Vector3(0.08, 1.25, 0.85), new THREE.Vector3(0.00, 1.22, 0.02));
    } else if (sys === 'vascular') {
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = false;
      layerVisibilityState.organs = true;
      layerVisibilityState.vessels = true;
      layerVisibilityState.nerves = false;
      dissectSlider.value = 1;
      currentDissectLevel = 1;
      zoomCameraTo(new THREE.Vector3(0.12, 1.28, 0.85), new THREE.Vector3(0.015, 1.28, 0.02));
    } else if (sys === 'nervous') {
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = false;
      layerVisibilityState.organs = false;
      layerVisibilityState.vessels = false;
      layerVisibilityState.nerves = true;
      dissectSlider.value = 0;
      currentDissectLevel = 0;
      zoomCameraTo(new THREE.Vector3(0, 1.45, 1.1), new THREE.Vector3(0, 1.40, -0.02));
    } else {
      // Composite (All Systems)
      layerVisibilityState.bones = true;
      layerVisibilityState.muscles = true;
      layerVisibilityState.organs = true;
      layerVisibilityState.vessels = true;
      layerVisibilityState.nerves = false;
      dissectSlider.value = 3; // Full Musculature
      currentDissectLevel = 3;
      zoomCameraTo(new THREE.Vector3(0, 1.15, 2.7), new THREE.Vector3(0, 0.95, 0));
    }

    document.querySelectorAll('.sys-toggle-btn').forEach(b => {
      b.classList.toggle('active', layerVisibilityState[b.dataset.layer]);
    });
    dissectBadge.textContent = dissectLevels[currentDissectLevel];
    applyVisibility();
  });
});

/* ──────────────────────────────────────────────────────────────
   10. CURSOR RAYCASTING & CLICK SELECTION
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

window.addEventListener('pointermove', e => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

  hoverTooltip.style.left = `${e.clientX}px`;
  hoverTooltip.style.top = `${e.clientY}px`;

  if (isMouseDown) return;

  raycaster.setFromCamera(mouse, camera);
  const visibleMeshes = allInteractiveMeshes.filter(m => m.visible);
  const intersects = raycaster.intersectObjects(visibleMeshes, false);

  if (intersects.length > 0) {
    const mesh = intersects[0].object;
    if (mesh !== hoveredMesh) {
      hoveredMesh = mesh;
      const data = mesh.userData || {};
      ttName.textContent = data.name || 'Anatomical Structure';
      ttSub.textContent = data.type || 'Anatomy';
      hoverTooltip.classList.add('visible');
    }
  } else {
    hoveredMesh = null;
    hoverTooltip.classList.remove('visible');
  }
});

window.addEventListener('pointerdown', e => {
  isMouseDown = true;
  pointerDownPos = { x: e.clientX, y: e.clientY };
});

window.addEventListener('pointerup', e => {
  isMouseDown = false;
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist > 5) return;

  raycaster.setFromCamera(mouse, camera);
  const visibleMeshes = allInteractiveMeshes.filter(m => m.visible);
  const intersects = raycaster.intersectObjects(visibleMeshes, false);

  if (intersects.length > 0) {
    selectStructure(intersects[0].object);
  } else {
    if (!isolatedMesh) deselectStructure();
  }
});

function selectStructure(mesh) {
  selectedMesh = mesh;
  const data = mesh.userData || {};
  hudSelName.textContent = data.name || 'Selected Structure';
  hudSelMeta.textContent = `${data.type || 'Anatomy'} • Click Isolate or Hide`;
  selectionHud.classList.add('visible');

  if (mesh.material && mesh.material.emissive) {
    const origEmissive = mesh.material.emissive.getHex();
    mesh.material.emissive.setHex(0x38bdf8);
    setTimeout(() => {
      if (mesh.material && mesh.material.emissive) {
        mesh.material.emissive.setHex(origEmissive);
      }
    }, 450);
  }

  showMedicalInspector(data);
  applyVisibility();
}

function deselectStructure() {
  selectedMesh = null;
  selectionHud.classList.remove('visible');
  document.getElementById('medical-inspector').classList.remove('visible');
  applyVisibility();
}

/* ──────────────────────────────────────────────────────────────
   11. ISOLATE / HIDE / GHOST ACTIONS
   ────────────────────────────────────────────────────────────── */
document.getElementById('action-isolate').addEventListener('click', () => {
  if (!selectedMesh) return;
  isolatedMesh = selectedMesh;
  applyVisibility();
  zoomToMesh(selectedMesh);
});

document.getElementById('action-hide').addEventListener('click', () => {
  if (!selectedMesh) return;
  hiddenMeshes.add(selectedMesh);
  selectedMesh.visible = false;
  deselectStructure();
  applyVisibility();
});

document.getElementById('action-ghost').addEventListener('click', () => {
  isGhostMode = !isGhostMode;
  document.getElementById('ghost-toggle-btn').classList.toggle('active', isGhostMode);
  applyVisibility();
});

document.getElementById('action-showall').addEventListener('click', () => {
  isolatedMesh = null;
  hiddenMeshes.clear();
  applyVisibility();
});

document.getElementById('ghost-toggle-btn').addEventListener('click', () => {
  isGhostMode = !isGhostMode;
  document.getElementById('ghost-toggle-btn').classList.toggle('active', isGhostMode);
  applyVisibility();
});

/* ──────────────────────────────────────────────────────────────
   12. MEDICAL INSPECTOR DRAWER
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
  if (selectedMesh) showMedicalInspector(selectedMesh.userData);
});

function showMedicalInspector(data) {
  const atlasKey = data.atlasKey;
  const atlasEntry = ATLAS_DB[atlasKey];

  if (atlasEntry) {
    inspLatin.textContent = atlasEntry.latin;
    inspName.textContent = atlasEntry.name;
    inspSysBadge.textContent = atlasEntry.system;
    inspRegBadge.textContent = atlasEntry.region;

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">📖 Anatomical Overview</div>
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
        <div class="clinical-card-title">🚨 USMLE High-Yield Pearl</div>
        <p>${atlasEntry.clinical}</p>
      </div>

      <a href="${atlasEntry.wiki}" target="_blank" rel="noopener" class="insp-wiki-link">
        Read Full Terminologia Anatomica Article →
      </a>
    `;
  } else {
    inspLatin.textContent = data.type === 'bone' ? 'Os / Systema Skeletale' : 'Musculus / Systema Musculare';
    inspName.textContent = data.name || 'Structure';
    inspSysBadge.textContent = data.type === 'bone' ? 'Skeletal System' : 'Muscular System';
    inspRegBadge.textContent = 'Human Anatomy';

    let descHtml = data.description ? `<p>${data.description.replace(/\\n\\n/g, '<br><br>')}</p>` : '<p>High-resolution anatomical mesh from Z-Anatomy atlas.</p>';

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">🔍 Description & Attachments</div>
        ${descHtml}
      </div>
      ${data.wikiLink ? `<a href="${data.wikiLink}" target="_blank" rel="noopener" class="insp-wiki-link">Open Wikipedia Reference →</a>` : ''}
    `;
  }

  inspector.classList.add('visible');
}

/* ──────────────────────────────────────────────────────────────
   13. CAMERA ORBIT & VIEWPORT CONTROLS
   ────────────────────────────────────────────────────────────── */
let isAutoRotating = false;
document.getElementById('autorotate-btn').addEventListener('click', () => {
  isAutoRotating = !isAutoRotating;
  controls.autoRotate = isAutoRotating;
  controls.autoRotateSpeed = 1.8;
  document.getElementById('autorotate-btn').classList.toggle('active', isAutoRotating);
});

function zoomCameraTo(targetPos, targetLookAt, duration = 1.0) {
  const startPos = camera.position.clone();
  const startTarget = controls.target.clone();
  const startTime = performance.now();

  function animateCam(now) {
    const elapsed = (now - startTime) / 1000;
    const t = Math.min(elapsed / duration, 1.0);
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    camera.position.lerpVectors(startPos, targetPos, ease);
    controls.target.lerpVectors(startTarget, targetLookAt, ease);

    if (t < 1.0) {
      requestAnimationFrame(animateCam);
    }
  }
  requestAnimationFrame(animateCam);
}

function zoomToMesh(mesh) {
  const box = new THREE.Box3().setFromObject(mesh);
  const center = new THREE.Vector3();
  box.getCenter(center);
  const size = new THREE.Vector3();
  box.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z);

  const dist = Math.max(maxDim * 2.2, 0.4);
  const targetCamPos = center.clone().add(new THREE.Vector3(0, maxDim * 0.2, dist));
  zoomCameraTo(targetCamPos, center);
}

const viewports = {
  anterior: { pos: new THREE.Vector3(0, 1.15, 2.7), target: new THREE.Vector3(0, 0.95, 0) },
  posterior: { pos: new THREE.Vector3(0, 1.15, -2.7), target: new THREE.Vector3(0, 0.95, 0) },
  left: { pos: new THREE.Vector3(2.6, 1.15, 0), target: new THREE.Vector3(0, 0.95, 0) },
  right: { pos: new THREE.Vector3(-2.6, 1.15, 0), target: new THREE.Vector3(0, 0.95, 0) },
  thorax: { pos: new THREE.Vector3(0.1, 1.30, 0.85), target: new THREE.Vector3(0, 1.28, 0.02) },
  abdomen: { pos: new THREE.Vector3(0.1, 1.15, 0.85), target: new THREE.Vector3(0, 1.12, 0.02) },
  pelvis: { pos: new THREE.Vector3(0, 0.92, 0.95), target: new THREE.Vector3(0, 0.88, 0) },
  head: { pos: new THREE.Vector3(0, 1.62, 0.75), target: new THREE.Vector3(0, 1.60, 0) }
};

document.querySelectorAll('.angle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.angle-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const vp = viewports[btn.dataset.cam];
    if (vp) zoomCameraTo(vp.pos, vp.target);
  });
});

document.getElementById('brand-btn').addEventListener('click', () => {
  zoomCameraTo(viewports.anterior.pos, viewports.anterior.target);
  deselectStructure();
});

document.getElementById('clean-view-btn').addEventListener('click', () => {
  document.body.classList.add('clean-mode');
});
document.getElementById('exit-clean-btn').addEventListener('click', () => {
  document.body.classList.remove('clean-mode');
});

document.getElementById('reload-btn').addEventListener('click', () => {
  window.location.reload(true);
});

/* ──────────────────────────────────────────────────────────────
   14. AUTOCOMPLETE SEARCH BAR (ALL STRUCTURES)
   ────────────────────────────────────────────────────────────── */
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

searchInput.addEventListener('input', e => {
  const query = e.target.value.trim().toLowerCase();
  if (!query) {
    searchResults.classList.remove('visible');
    return;
  }

  const matches = searchableItems.filter(item => item.name.toLowerCase().includes(query)).slice(0, 15);

  if (matches.length > 0) {
    searchResults.innerHTML = matches.map(m => `
      <div class="search-item" data-name="${m.name}">
        <div>
          <div class="search-item-title">${m.name}</div>
          <div class="search-item-sub">${m.system}</div>
        </div>
        <span style="font-size: 11px; color: var(--accent-cyan);">→</span>
      </div>
    `).join('');
    searchResults.classList.add('visible');

    searchResults.querySelectorAll('.search-item').forEach(el => {
      el.addEventListener('click', () => {
        const matchName = el.dataset.name;
        const match = searchableItems.find(i => i.name === matchName);
        if (match && match.mesh) {
          selectStructure(match.mesh);
          zoomToMesh(match.mesh);
          searchResults.classList.remove('visible');
          searchInput.value = '';
        }
      });
    });
  } else {
    searchResults.innerHTML = '<div style="padding: 12px; font-size: 11px; color: var(--text-dim); text-align: center;">No anatomical match found</div>';
    searchResults.classList.add('visible');
  }
});

document.addEventListener('click', e => {
  if (!document.getElementById('search-container').contains(e.target)) {
    searchResults.classList.remove('visible');
  }
});

/* ──────────────────────────────────────────────────────────────
   15. INITIALIZATION & RENDER LOOP
   ────────────────────────────────────────────────────────────── */
function finishSceneLoading() {
  loadBar.style.width = '100%';
  loadMsg.textContent = 'Atlas Ready!';
  setTimeout(() => {
    loaderOverlay.classList.add('hidden');
  }, 400);

  applyVisibility();
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  controls.update();

  if (beatingHeartGroup && beatingHeartGroup.visible) {
    const pulse = Math.sin(t * 3.8);
    const beat = 1.0 + (pulse > 0.65 ? Math.pow(pulse, 4) * 0.045 : 0);
    const baseScale = 0.115 / 3.21;
    beatingHeartGroup.scale.set(beat * baseScale, beat * baseScale, beat * baseScale);
  }

  renderer.render(scene, camera);
}

loadBodyModel();
animate();
</script>
</body>
</html>
'''

with open('/Users/maou007/human anatomy /index.html', 'w', encoding='utf-8') as f:
    f.write(html_code)

print('Successfully generated index.html (size:', len(html_code), 'bytes)')
