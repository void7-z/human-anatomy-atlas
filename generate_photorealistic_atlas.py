import os

html_code = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
<meta name="theme-color" content="#0a0d14" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
<meta http-equiv="Pragma" content="no-cache" />
<meta http-equiv="Expires" content="0" />
<title>Anatomy 3D Atlas • Photorealistic 3D Human Anatomy</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">

<style>
:root {
  --bg-dark: #0a0d14;
  --panel-bg: rgba(15, 20, 30, 0.82);
  --panel-border: rgba(255, 255, 255, 0.09);
  --panel-hover: rgba(255, 255, 255, 0.15);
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
  --shadow-hud: 0 16px 40px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.08);
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}

input, textarea {
  user-select: text;
  -webkit-user-select: text;
}

button, .sys-tab, .angle-btn, .search-item, .brand-badge {
  touch-action: manipulation;
}

body, html {
  width: 100%;
  height: 100%;
  height: 100dvh;
  overflow: hidden;
  overflow-x: clip;
  background-color: var(--bg-dark);
  color: var(--text-main);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  overscroll-behavior: none;
}

#canvas-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  touch-action: none;
}

#canvas-container canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

/* ──────────────────────────────────────────────────────────────
   TOP NAVIGATION BAR
   ────────────────────────────────────────────────────────────── */
#top-bar {
  position: absolute;
  top: 14px;
  left: 18px;
  right: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  z-index: 20;
  pointer-events: none;
}

.hud-pill {
  pointer-events: auto;
  background: var(--panel-bg);
  backdrop-filter: blur(26px) saturate(190%);
  -webkit-backdrop-filter: blur(26px) saturate(190%);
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
  border-color: rgba(56, 189, 248, 0.45);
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
  box-shadow: 0 4px 14px rgba(2, 132, 199, 0.45);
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
  background: rgba(56, 189, 248, 0.2);
  color: var(--accent-cyan);
  padding: 1px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  font-weight: 700;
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
  background: rgba(255, 255, 255, 0.08);
}
.sys-tab.active {
  color: #fff;
  background: rgba(56, 189, 248, 0.18);
  border-color: rgba(56, 189, 248, 0.4);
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
  background: rgba(56, 189, 248, 0.18);
  border-color: rgba(56, 189, 248, 0.35);
}
.sel-btn.active {
  color: #fff !important;
  background: rgba(239, 68, 68, 0.55) !important;
  border-color: rgba(239, 68, 68, 0.9) !important;
  box-shadow: 0 0 12px rgba(239, 68, 68, 0.5);
}
.sel-btn.oi-btn.active {
  color: #fff !important;
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.7), rgba(59, 130, 246, 0.7)) !important;
  border-color: rgba(147, 197, 253, 0.95) !important;
  box-shadow: 0 0 16px rgba(59, 130, 246, 0.6);
}

/* Search Box Container */
#search-container {
  position: relative;
}
#search-input {
  width: 175px;
  background: rgba(0, 0, 0, 0.45);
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
  background: rgba(0, 0, 0, 0.75);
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
  background: rgba(15, 20, 30, 0.96);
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
   BOTTOM CONTROL BAR & DUAL SLIDERS (Dissection & Floating Layers)
   ────────────────────────────────────────────────────────────── */
#bottom-dock {
  position: absolute;
  bottom: 18px;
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
  backdrop-filter: blur(28px) saturate(190%);
  border: 1px solid var(--panel-border);
  border-radius: 20px;
  box-shadow: var(--shadow-hud);
  padding: 9px 20px;
  display: flex;
  align-items: center;
  gap: 18px;
}

/* Slider Controls */
.slider-box {
  display: flex;
  align-items: center;
  gap: 10px;
}
.slider-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.hud-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 140px;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.14);
  outline: none;
  cursor: pointer;
  transition: background 0.2s ease;
}
.hud-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--accent-cyan);
  cursor: pointer;
  box-shadow: 0 0 12px rgba(56, 189, 248, 0.7);
  border: 2px solid #fff;
}
.hud-slider::-moz-range-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--accent-cyan);
  cursor: pointer;
  box-shadow: 0 0 12px rgba(56, 189, 248, 0.7);
  border: 2px solid #fff;
}
.hud-badge {
  font-size: 10px;
  font-family: var(--font-mono);
  background: rgba(56, 189, 248, 0.16);
  color: var(--accent-cyan);
  padding: 3px 8px;
  border-radius: 6px;
  font-weight: 600;
  min-width: 110px;
  text-align: center;
  white-space: nowrap;
}
.hud-badge.explode {
  background: rgba(245, 158, 11, 0.18);
  color: var(--accent-amber);
}

.dock-divider {
  width: 1px;
  height: 26px;
  background: rgba(255, 255, 255, 0.12);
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
  background: rgba(12, 16, 24, 0.7);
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
  bottom: 165px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  opacity: 0;
  pointer-events: none;
  background: rgba(15, 23, 42, 0.92);
  backdrop-filter: blur(28px) saturate(190%);
  border: 1px solid rgba(56, 189, 248, 0.5);
  border-radius: 18px;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.65), 0 0 24px rgba(56, 189, 248, 0.35);
  padding: 8px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 50;
  transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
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
.sel-btn.float-btn {
  background: rgba(245, 158, 11, 0.18);
  border-color: rgba(245, 158, 11, 0.4);
  color: #fde68a;
}
.sel-btn.float-btn:hover {
  background: rgba(245, 158, 11, 0.35);
}

/* ──────────────────────────────────────────────────────────────
   RIGHT MEDICAL INSPECTOR DRAWER
   ────────────────────────────────────────────────────────────── */
#medical-inspector {
  position: fixed;
  top: 76px;
  right: 18px;
  width: 380px;
  max-height: calc(100vh - 170px);
  background: var(--panel-bg);
  backdrop-filter: blur(28px) saturate(190%);
  -webkit-backdrop-filter: blur(28px) saturate(190%);
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-hud);
  display: flex;
  flex-direction: column;
  z-index: 25;
  transform: translateX(420px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease, visibility 0.35s ease;
  overflow: hidden;
}
#medical-inspector.visible {
  transform: translateX(0);
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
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

/* Mobile controls toggle (hidden on desktop) */
#mobile-dock-toggle {
  display: none;
  pointer-events: auto;
  background: var(--panel-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(56, 189, 248, 0.35);
  color: var(--accent-cyan);
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  letter-spacing: 0.3px;
  box-shadow: var(--shadow-hud);
}

.insp-drag-handle {
  display: none;
  width: 38px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.25);
  margin: 8px auto 2px;
  flex-shrink: 0;
}

#webgl-lost-banner {
  position: fixed;
  inset: 0;
  background: rgba(10, 13, 20, 0.94);
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  z-index: 200;
  padding: 24px;
  text-align: center;
}
#webgl-lost-banner.visible { display: flex; }

/* Hide hover tooltip completely on touch-only devices */
@media (hover: none) {
  #hover-tooltip { display: none !important; }
}

/* Tablet / Compact Laptop */
@media (max-width: 1520px) {
  #top-bar {
    flex-wrap: wrap;
    gap: 8px;
    left: 12px;
    right: 12px;
  }
  .brand-subtitle { display: none; }
  .sys-tab { padding: 6px 10px; font-size: 11px; }
  .tool-btn { padding: 6px 9px; font-size: 11px; }
  #search-input { width: 145px; }
  #search-input:focus { width: 200px; }
  .dock-card {
    padding: 8px 14px;
    gap: 12px;
    flex-wrap: wrap;
    justify-content: center;
    max-width: calc(100vw - 24px);
  }
  .dock-divider { display: none; }
}

/* Mobile & Small Tablet */
@media (max-width: 768px) {
  #top-bar {
    top: max(8px, env(safe-area-inset-top));
    left: max(8px, env(safe-area-inset-left));
    right: max(8px, env(safe-area-inset-right));
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }
  .brand-badge {
    padding: 6px 12px;
    gap: 8px;
    border-radius: 12px;
    align-self: flex-start;
  }
  .brand-icon { width: 24px; height: 24px; font-size: 12px; border-radius: 6px; }
  .brand-title { font-size: 12px; }
  .brand-tag { font-size: 8px; padding: 1px 5px; }
  .brand-subtitle { display: none; }

  #system-tabs {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding: 4px;
    border-radius: 12px;
    gap: 4px;
    flex-wrap: nowrap;
  }
  #system-tabs::-webkit-scrollbar { display: none; }
  .sys-tab {
    flex-shrink: 0;
    padding: 8px 12px;
    font-size: 11.5px;
    min-height: 36px;
    white-space: nowrap;
  }

  #top-tools {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding: 4px 6px;
    border-radius: 12px;
    gap: 4px;
    flex-wrap: nowrap;
  }
  #top-tools::-webkit-scrollbar { display: none; }
  #top-tools > * { flex-shrink: 0; }
  .tool-btn {
    padding: 8px 11px;
    font-size: 11.5px;
    min-height: 36px;
    white-space: nowrap;
  }

  #search-container {
    position: static;
  }
  #search-input {
    width: 150px;
    font-size: 16px; /* Prevents iOS Safari auto-zoom on focus */
    padding: 6px 10px 6px 28px;
    min-height: 36px;
  }
  #search-input:focus {
    width: 195px;
  }
  #search-icon {
    position: relative;
    left: 22px;
    top: auto;
    transform: none;
    margin-left: -14px;
    z-index: 2;
  }
  #search-container {
    display: flex;
    align-items: center;
  }
  #search-results {
    position: fixed;
    top: calc(max(8px, env(safe-area-inset-top)) + 140px);
    left: max(8px, env(safe-area-inset-left));
    right: max(8px, env(safe-area-inset-right));
    width: auto;
    max-height: 50dvh;
    z-index: 80;
  }
  .search-item {
    padding: 12px 14px;
    min-height: 44px;
  }

  /* Bottom Dock */
  #bottom-dock {
    left: max(8px, env(safe-area-inset-left));
    right: max(8px, env(safe-area-inset-right));
    bottom: max(8px, env(safe-area-inset-bottom));
    transform: none;
    gap: 6px;
    align-items: stretch;
  }
  .angle-row-wrap {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    pointer-events: none;
  }
  #mobile-dock-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex-shrink: 0;
    min-height: 36px;
    padding: 6px 12px;
  }
  #angle-dock {
    flex: 1;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding: 4px 6px;
    flex-wrap: nowrap;
  }
  #angle-dock::-webkit-scrollbar { display: none; }
  .angle-btn {
    flex-shrink: 0;
    padding: 7px 11px;
    font-size: 11px;
    min-height: 32px;
    white-space: nowrap;
  }
  .dock-card {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    padding: 12px 14px;
    border-radius: 16px;
    max-width: none;
    width: 100%;
  }
  #bottom-dock.mobile-collapsed .dock-card {
    display: none;
  }
  .slider-box {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 6px 10px;
    align-items: center;
  }
  .hud-slider {
    width: 100%;
    height: 8px;
    grid-column: 1 / -1;
    order: 3;
  }
  .hud-slider::-webkit-slider-thumb { width: 22px; height: 22px; }
  .hud-slider::-moz-range-thumb { width: 22px; height: 22px; }
  .hud-badge {
    justify-self: end;
    min-width: 96px;
    font-size: 10px;
  }
  .system-toggles {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    gap: 6px;
    padding-bottom: 2px;
  }
  .system-toggles::-webkit-scrollbar { display: none; }
  .sys-toggle-btn {
    flex-shrink: 0;
    min-height: 38px;
    padding: 7px 11px;
    font-size: 11.5px;
    white-space: nowrap;
  }

  /* Floating Selection HUD on mobile */
  #selection-hud {
    left: max(8px, env(safe-area-inset-left));
    right: max(8px, env(safe-area-inset-right));
    bottom: calc(max(8px, env(safe-area-inset-bottom)) + 52px);
    transform: translateY(16px);
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding: 10px 12px;
    border-radius: 16px;
    max-width: none;
    z-index: 45;
  }
  #selection-hud.visible {
    transform: translateY(0);
  }
  .sel-title-group {
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-right: 0;
    padding-bottom: 6px;
    max-width: none;
  }
  .sel-actions {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    gap: 6px;
    flex-wrap: nowrap;
  }
  .sel-actions::-webkit-scrollbar { display: none; }
  .sel-btn {
    flex-shrink: 0;
    min-height: 38px;
    padding: 7px 12px;
    font-size: 11.5px;
    white-space: nowrap;
  }

  /* Right Medical Inspector becomes a Slide-Up Bottom Sheet on mobile */
  #medical-inspector {
    top: auto;
    right: 0;
    left: 0;
    bottom: 0;
    width: 100%;
    max-height: 58dvh;
    border-radius: 20px 20px 0 0;
    border-bottom: none;
    padding-bottom: env(safe-area-inset-bottom);
    transform: translateY(105%);
    z-index: 70;
  }
  #medical-inspector.visible {
    transform: translateY(0);
  }
  .insp-drag-handle { display: block; }
  .insp-header { padding: 8px 16px 10px; }
  .insp-name { font-size: 16px; }
  .insp-close { width: 36px; height: 36px; font-size: 16px; }
  .insp-body {
    padding: 12px 16px 20px;
    -webkit-overflow-scrolling: touch;
    gap: 12px;
  }
  .oiia-grid {
    grid-template-columns: 72px 1fr;
    gap: 5px 10px;
  }

  #exit-clean-btn {
    top: max(12px, env(safe-area-inset-top));
    right: max(12px, env(safe-area-inset-right));
    min-height: 40px;
  }
  body.clean-mode #exit-clean-btn { display: flex; }
}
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
  <div class="loader-subtitle">Photorealistic 3D Human Anatomy Suite</div>
  <div class="loader-progress-track">
    <div class="loader-progress-bar" id="load-bar"></div>
  </div>
  <div class="loader-status-text" id="load-msg">Synthesizing Photorealistic Medical Shaders...</div>
</div>

<!-- TOP HUD BAR -->
<div id="top-bar">
  <div class="hud-pill brand-badge" id="brand-btn" title="Reset View & Recenter">
    <div class="brand-icon">A</div>
    <div class="brand-text-col">
      <div class="brand-title">Anatomy 3D Atlas <span class="brand-tag">v5.0 HD</span></div>
      <div class="brand-subtitle">Photorealistic Medical & Dissection Suite</div>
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
    <button class="tool-btn" id="mpr-btn" title="Toggle 3D CT/MRI Multi-Planar Cross-Section Slicing">
      <span class="btn-icon">✂️</span> Slices (CT/MRI)
    </button>
    <button class="tool-btn" id="ghost-toggle-btn" title="Toggle Ghost Mode (Translucent Surrounding Anatomy)">
      <span class="btn-icon">👻</span> Ghost
    </button>
    <button class="tool-btn" id="scalpel-btn" title="Toggle Interactive Surgical Scalpel (Virtual Dissection)">
      <span class="btn-icon">🩺</span> Scalpel
    </button>
    <button class="tool-btn active" id="pulse-btn" title="Toggle Physiological Arterial Blood Flow Pulse (75 BPM)">
      <span class="btn-icon">💓</span> Pulse
    </button>
    <button class="tool-btn unhide-btn" id="unhide-all-btn" style="display:none; background: rgba(245, 158, 11, 0.22); border-color: rgba(245, 158, 11, 0.6); color: #fbbf24; font-weight: 600;" title="Restore all hidden anatomical structures">
      <span class="btn-icon">👁️</span> Unhide (<span id="hidden-count-badge">0</span>)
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

<!-- BOTTOM DOCK & DUAL DISSECTION & FLOAT SLIDERS -->
<div id="bottom-dock" class="mobile-collapsed">
  <div class="angle-row-wrap">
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
    <button id="mobile-dock-toggle" type="button" aria-expanded="false">Controls ▲</button>
  </div>

  <div class="dock-card">
    <!-- Dissection Depth Slider -->
    <div class="slider-box">
      <div class="slider-label">✂ Dissect Layer</div>
      <input type="range" id="dissect-slider" class="hud-slider" min="0" max="3" step="1" value="3" />
      <div class="hud-badge" id="dissect-badge">Full Musculature</div>
    </div>

    <div class="dock-divider"></div>

    <!-- Floating / Exploded Layer Separation Slider -->
    <div class="slider-box">
      <div class="slider-label" style="color: var(--accent-amber);">🚀 Float Layers</div>
      <input type="range" id="explode-slider" class="hud-slider" min="0" max="100" step="1" value="0" />
      <div class="hud-badge explode" id="explode-badge">Resting (0cm)</div>
    </div>

    <div class="dock-divider"></div>

    <!-- Macro System Toggles -->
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
    <button class="sel-btn float-btn" id="action-float-single" title="Float this individual muscle outward in mid-air">
      🚀 Float Out
    </button>
    <button class="sel-btn accent" id="action-isolate" title="Isolate this structure in 3D space">
      🎯 Isolate
    </button>
    <button class="sel-btn oi-btn" id="action-isolate-oi" style="display:none; background: linear-gradient(135deg, rgba(239, 68, 68, 0.28), rgba(59, 130, 246, 0.28)); border: 1px solid rgba(147, 197, 253, 0.45); color: #fff;" title="Isolate muscle along with its skeletal Origin & Insertion attachment bones">
      🦴 Isolate with Bones
    </button>
    <button class="sel-btn" id="action-hide" title="Hide this structure (Virtual Dissection)">
      🙈 Hide
    </button>
    <button class="sel-btn" id="action-ghost" title="Fade other structures to silhouette">
      👻 Ghost Others
    </button>
    <button class="sel-btn" id="action-showall" title="Show all structures & return resting">
      🔄 Show All
    </button>
    <button class="sel-btn" id="action-info" title="View Full Clinical & USMLE Details">
      📋 Info
    </button>
  </div>
</div>

<!-- RIGHT MEDICAL INSPECTOR DRAWER -->
<div id="medical-inspector">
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
    <button class="insp-close" id="insp-close-btn">✕</button>
  </div>

  <div class="insp-body" id="insp-body-content"></div>
</div>

<div id="webgl-lost-banner">
  <div class="loader-title">3D View Paused</div>
  <div class="loader-subtitle">Your device reclaimed WebGL graphics memory while in the background.</div>
  <button class="tool-btn active" type="button" onclick="window.location.reload()">Tap to Restore 3D Atlas</button>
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
import { getMuscleOI, getMusclesByBone } from './muscle_oi_module.js?v=2.5';
import { CrossSectionEngine } from './cross_section_engine.js?v=2.5';
import { ArterialPulseEngine } from './arterial_pulse_engine.js?v=2.5';
import { SurgicalScalpelEngine } from './surgical_scalpel_engine.js?v=2.5';
import { 
  resolveMedicalStructure, 
  BONE_ATLAS_DB, 
  VASCULAR_NEURAL_DB, 
  EXPANDED_MUSCLE_DB, 
  CARTILAGE_TENDON_DB 
} from './comprehensive_medical_atlas_db.js?v=2.5';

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
scene.background = new THREE.Color(0x0a0d14);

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

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.05, 50);
const initialAspect = window.innerWidth / Math.max(window.innerHeight, 1);
const initialDistScale = initialAspect < 0.8 ? Math.min(1.6, 0.85 / initialAspect) : 1.0;
camera.position.set(0, 1.12, 2.85 * initialDistScale);

const renderer = new THREE.WebGLRenderer({
  antialias: !isMobileDevice,
  alpha: false,
  powerPreference: isMobileDevice ? 'default' : 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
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
controls.target.set(0, 0.95, 0);
controls.minDistance = 0.35;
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

// Enable WebGL clipping planes for 3D CT/MRI Multi-Planar Reconstruction
renderer.localClippingEnabled = true;

const crossSectionEngine = new CrossSectionEngine({ scene, renderer, camera });
const mprHud = crossSectionEngine.createUIElements(document.body);
if (mprHud) mprHud.style.display = 'none';

const bottomDockEl = document.getElementById('bottom-dock');
const mobileDockToggle = document.getElementById('mobile-dock-toggle');
function collapseMobileDock() {
  if (bottomDockEl && isMobileViewport()) {
    bottomDockEl.classList.add('mobile-collapsed');
    if (mobileDockToggle) {
      mobileDockToggle.textContent = 'Controls ▲';
      mobileDockToggle.setAttribute('aria-expanded', 'false');
    }
  }
}
if (mobileDockToggle && bottomDockEl) {
  mobileDockToggle.addEventListener('click', () => {
    const collapsed = bottomDockEl.classList.toggle('mobile-collapsed');
    mobileDockToggle.textContent = collapsed ? 'Controls ▲' : 'Controls ▼';
    mobileDockToggle.setAttribute('aria-expanded', String(!collapsed));
    if (!collapsed && isMobileViewport()) {
      const insp = document.getElementById('medical-inspector');
      if (insp) insp.classList.remove('visible');
    }
  });
}

// Helper to keep mobile overlays mutually exclusive so they don't overlap
function closeCompetingMobilePanels(keep) {
  if (!isMobileViewport()) return;
  if (keep !== 'dock') collapseMobileDock();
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
}

const mprBtn = document.getElementById('mpr-btn');
if (mprBtn) {
  mprBtn.addEventListener('click', () => {
    if (crossSectionEngine.enabled) {
      crossSectionEngine.disable();
      mprBtn.classList.remove('active');
      if (mprHud) mprHud.style.display = 'none';
    } else {
      closeCompetingMobilePanels('mpr');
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

const scalpelBtn = document.getElementById('scalpel-btn');
if (scalpelBtn) {
  scalpelBtn.addEventListener('click', () => {
    if (!surgicalScalpelEngine) return;
    if (!surgicalScalpelEngine.active) {
      closeCompetingMobilePanels('scalpel');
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
  grad.addColorStop(0.7, '#dfb4ad');
  grad.addColorStop(1, '#c99a92');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Deep primary sulcal crevices
  ctx.strokeStyle = '#5a1914';
  ctx.lineWidth = 18;
  for (let i = 0; i < 64; i++) {
    ctx.beginPath();
    let x = (i % 8) * 135 + (Math.sin(i * 1.7) * 30);
    let y = Math.floor(i / 8) * 135 + 40;
    ctx.moveTo(x, y);
    for (let step = 0; step < 6; step++) {
      x += (Math.sin(i * 3 + step * 1.5) * 60);
      y += 35 + Math.cos(i + step) * 20;
      ctx.quadraticCurveTo(x + 25, y - 10, x, y);
    }
    ctx.stroke();
  }

  // Secondary sulcal crevices
  ctx.strokeStyle = '#3d0c09';
  ctx.lineWidth = 9;
  for (let i = 0; i < 64; i++) {
    ctx.beginPath();
    let x = (i % 8) * 135 + (Math.sin(i * 1.7) * 30);
    let y = Math.floor(i / 8) * 135 + 40;
    ctx.moveTo(x, y);
    for (let step = 0; step < 6; step++) {
      x += (Math.sin(i * 3 + step * 1.5) * 60);
      y += 35 + Math.cos(i + step) * 20;
      ctx.quadraticCurveTo(x + 25, y - 10, x, y);
    }
    ctx.stroke();
  }

  // Gyral crest highlights
  ctx.fillStyle = 'rgba(255, 235, 230, 0.38)';
  for (let i = 0; i < 450; i++) {
    const gx = Math.random() * 1024, gy = Math.random() * 1024;
    ctx.beginPath();
    ctx.ellipse(gx, gy, 24 + Math.random() * 30, 12 + Math.random() * 16, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pial micro-vessels (Circle of Willis branches)
  ctx.strokeStyle = 'rgba(185, 22, 22, 0.48)';
  ctx.lineWidth = 2.2;
  for (let v = 0; v < 55; v++) {
    let vx = Math.random() * 1024, vy = Math.random() * 1024;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 5; s++) {
      vx += (Math.random() - 0.48) * 65;
      vy += (Math.random() - 0.48) * 65;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 2, 2);
}

function createBrainNormalMap() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 1024, 1024);

  for (let i = 0; i < 64; i++) {
    let x = (i % 8) * 135 + (Math.sin(i * 1.7) * 30);
    let y = Math.floor(i / 8) * 135 + 40;
    for (let step = 0; step < 6; step++) {
      const nx = x + (Math.sin(i * 3 + step * 1.5) * 60);
      const ny = y + 35 + Math.cos(i + step) * 20;
      const grad = ctx.createLinearGradient(x - 20, y, x + 20, y);
      grad.addColorStop(0, 'rgb(80, 128, 240)');
      grad.addColorStop(0.5, 'rgb(128, 80, 220)');
      grad.addColorStop(1, 'rgb(180, 128, 240)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      x = nx; y = ny;
    }
  }
  const tex = new THREE.CanvasTexture(c);
  return sharpenTexture(tex, 2, 2);
}

// 7. Large Intestine Colonic Haustra Texture
function createColonTexture() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = '#9e4d3b';
  ctx.fillRect(0, 0, 1024, 1024);

  // Colonic haustral grooves
  ctx.fillStyle = 'rgba(60, 15, 10, 0.45)';
  for (let y = 0; y < 1024; y += 48) {
    ctx.fillRect(0, y, 1024, 14);
  }
  // Longitudinal Taenia Coli ivory ribbon
  ctx.fillStyle = 'rgba(245, 235, 220, 0.58)';
  ctx.fillRect(470, 0, 85, 1024);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
  ctx.fillRect(495, 0, 35, 1024);

  // Subserosal capillary networks
  ctx.strokeStyle = 'rgba(165, 25, 20, 0.42)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 40; i++) {
    let vx = Math.random() * 1024, vy = Math.random() * 1024;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 5; s++) {
      vx += (Math.random() - 0.5) * 55;
      vy += (Math.random() - 0.2) * 45;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return sharpenTexture(tex, 1, 4);
}

function createColonNormalMap() {
  const { c, ctx } = makeTexCanvas();
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 1024, 1024);

  for (let y = 0; y < 1024; y += 48) {
    const grad = ctx.createLinearGradient(0, y, 0, y + 48);
    grad.addColorStop(0, 'rgb(128, 70, 240)');
    grad.addColorStop(0.5, 'rgb(128, 128, 255)');
    grad.addColorStop(1, 'rgb(128, 190, 240)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, 1024, 48);
  }
  const tex = new THREE.CanvasTexture(c);
  return sharpenTexture(tex, 1, 4);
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
  loadMsg.textContent = 'Mounting 826 Photorealistic Anatomical Structures...';
  loadBar.style.width = '35%';

  // Mount sculpted visceral organs (Brain, Colon, Small Intestine, Pancreas, Spleen, Thyroid, Bladder)
  // and full cardiovascular trees immediately so they are available right away!
  buildSculptedVisceralOrgans();
  buildCirculationAndNerves();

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
    loadMsg.textContent = 'Calibrating Multi-Layer Muscle Physics...';

    const rootScene = gltf.scene;
    scene.add(rootScene);

    const rawMeshes = [];
    rootScene.traverse(child => {
      if (child.isMesh) rawMeshes.push(child);
    });

    console.log(`Unpacked ${rawMeshes.length} meshes from body.glb.`);

    rawMeshes.forEach(child => {
      if (!child.geometry.attributes.normal) child.geometry.computeVertexNormals();
      child.castShadow = true;
      child.receiveShadow = true;

      const extras = child.userData || {};
      const nodeName = child.name || '';
      const fullName = (extras.name || nodeName).trim();
      
      // Strict Bone Classification
      const isBone = (extras.type === 'bone');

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

    console.log(`Loaded complete anatomy: ${allBoneMeshes.length} bones, ${allMuscleMeshes.length} muscles.`);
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
    loadMsg.textContent = 'Loading Organs Fallback...';
    loadOrganModels();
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
  loadMsg.textContent = 'Rendering High-Definition Visceral Organs...';
  let loadedCount = 0;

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
      rawModel.traverse(child => {
        if (child.isMesh) {
          child.geometry.computeVertexNormals();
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

      loadedCount++;
    }, undefined, err => {
      console.warn(`Could not load ${cfg.file}:`, err);
      loadedCount++;
      if (loadedCount >= organConfigs.length) {
        finishSceneLoading();
      }
    });
  });
}

/* ──────────────────────────────────────────────────────────────
   8. SCULPT COMPLETE VISCERAL ORGANS WITH HIGH-DEFINITION DETAIL
   ────────────────────────────────────────────────────────────── */
function buildSculptedVisceralOrgans() {
  // 1. BRAIN & CEREBELLUM (inside neurocranium, Y = 1.55 to 1.72)
  const brainGrp = new THREE.Group();
  const brainMat = new THREE.MeshPhysicalMaterial({
    map: texBrain,
    normalMap: normBrain,
    normalScale: new THREE.Vector2(0.95, 0.95),
    color: 0xffffff,
    roughness: 0.35,
    clearcoat: 0.85,           // Moist pia-arachnoid membrane sheen
    clearcoatRoughness: 0.16,
    sheen: 0.35,
    sheenColor: 0xffb5b5
  });

  // Sculpt Left and Right Cerebral Hemispheres with genuine 3D gyral convolutions & lobes
  [-1, 1].forEach(side => {
    const hemiGeo = new THREE.SphereGeometry(0.046, 64, 48);
    hemiGeo.scale(0.74, 0.96, 1.34);
    
    // Displace vertices to sculpt 3D cerebral gyri, sulci, and lobes
    const p = hemiGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i);
      let y = p.getY(i);
      let z = p.getZ(i);

      // Deep medial longitudinal fissure flattening
      if (side * x < 0.005) {
        x = side * Math.max(0.003, side * x * 0.4);
      }

      // Temporal lobe anterior-inferior projection
      if (y < 0 && z > -0.015 && side * x > 0.015) {
        y -= 0.006 * (1.0 + Math.sin(z * 40));
        z += 0.004;
      }

      // Harmonic gyral fold waves
      const gyri = 0.0024 * Math.sin(x * 65) * Math.cos(y * 55 + z * 35)
                 + 0.0016 * Math.sin(z * 70) * Math.cos(x * 60);
      
      p.setXYZ(i, x + gyri * 0.6, y + gyri * 0.8, z + gyri * 0.7);
    }
    hemiGeo.computeVertexNormals();

    const hemi = new THREE.Mesh(hemiGeo, brainMat);
    hemi.position.set(side * 0.026, 1.635, -0.012);
    hemi.castShadow = true;
    hemi.receiveShadow = true;
    brainGrp.add(hemi);

    // Cerebellar hemisphere with horizontal folia grooves
    const cerebGeo = new THREE.SphereGeometry(0.023, 48, 36);
    cerebGeo.scale(0.92, 0.78, 0.88);
    const cp = cerebGeo.attributes.position;
    for (let i = 0; i < cp.count; i++) {
      let cy = cp.getY(i);
      let folia = 0.0012 * Math.sin(cy * 180);
      cp.setY(i, cy + folia);
    }
    cerebGeo.computeVertexNormals();
    const cerebMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9b3b8,
      roughness: 0.38,
      clearcoat: 0.75,
      clearcoatRoughness: 0.18
    });
    const cereb = new THREE.Mesh(cerebGeo, cerebMat);
    cereb.position.set(side * 0.021, 1.580, -0.048);
    cereb.castShadow = true;
    brainGrp.add(cereb);
  });

  // Sculpted Brainstem: Midbrain, Pons bulge, and Medulla Oblongata
  const stemGrp = new THREE.Group();
  const stemMat = new THREE.MeshPhysicalMaterial({ color: 0xe8c7c0, roughness: 0.32, clearcoat: 0.75, clearcoatRoughness: 0.16 });
  const stemTubeGeo = new THREE.CylinderGeometry(0.009, 0.007, 0.048, 20);
  const stemTube = new THREE.Mesh(stemTubeGeo, stemMat);
  stemTube.position.set(0, 1.562, -0.026);
  stemGrp.add(stemTube);

  const ponsGeo = new THREE.SphereGeometry(0.011, 20, 16);
  ponsGeo.scale(1.2, 0.9, 0.85);
  const pons = new THREE.Mesh(ponsGeo, stemMat);
  pons.position.set(0, 1.572, -0.019);
  stemGrp.add(pons);
  brainGrp.add(stemGrp);

  brainGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'brain', name: 'Brain (Encephalon & Cerebrum)', system: 'Nervous System', type: 'organ', originalMaterial: c.material };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(brainGrp);
  searchableItems.push({ name: 'Brain (Encephalon)', system: 'Central Nervous System', type: 'organ', mesh: brainGrp, atlasKey: 'brain' });

  // 2. SPLEEN (Left hypochondrium with splenic notches, concave visceral hilum)
  const spleenGeo = new THREE.SphereGeometry(0.032, 36, 28);
  spleenGeo.scale(0.62, 1.28, 0.82);
  const spos = spleenGeo.attributes.position;
  for (let i = 0; i < spos.count; i++) {
    let x = spos.getX(i);
    let y = spos.getY(i);
    let z = spos.getZ(i);

    // Concave visceral surface on medial side
    if (x < 0) {
      x *= 0.65;
      if (Math.abs(y) < 0.02) x -= 0.004; // Hilum groove
    }
    // Anterior crenated border notches
    if (z > 0.01 && y > 0 && y < 0.025) {
      z -= 0.0035 * Math.pow(Math.sin(y * 220), 2);
    }
    spos.setXYZ(i, x, y, z);
  }
  spleenGeo.computeVertexNormals();

  const spleenMat = new THREE.MeshPhysicalMaterial({
    color: 0x4a1226,
    roughness: 0.28,
    clearcoat: 0.92,           // Glossy splenic capsule
    clearcoatRoughness: 0.12,
    sheen: 0.45,
    sheenColor: 0x7c1d3c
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

  // 3. PANCREAS WITH DUODENAL C-LOOP
  const pancGrp = new THREE.Group();
  
  // Duodenal C-Loop framing pancreatic head
  const duodPts = [
    new THREE.Vector3(0.005, 1.165, 0.020),
    new THREE.Vector3(-0.026, 1.155, 0.022),
    new THREE.Vector3(-0.036, 1.120, 0.020),
    new THREE.Vector3(-0.022, 1.095, 0.016),
    new THREE.Vector3(0.005, 1.100, 0.014),
    new THREE.Vector3(0.016, 1.115, 0.012)
  ];
  const duodCurve = new THREE.CatmullRomCurve3(duodPts);
  const duodGeo = new THREE.TubeGeometry(duodCurve, 40, 0.0085, 16, false);
  const duodMat = new THREE.MeshPhysicalMaterial({
    map: texSmallIntestine,
    color: 0xffffff,
    roughness: 0.34,
    clearcoat: 0.85,
    clearcoatRoughness: 0.16
  });
  const duodMesh = new THREE.Mesh(duodGeo, duodMat);
  duodMesh.castShadow = true;
  pancGrp.add(duodMesh);

  // Pancreas: Head, Uncinate Process, Neck, Body, and Tail
  const pancMat = new THREE.MeshPhysicalMaterial({
    map: texPancreas,
    normalMap: normPancreas,
    normalScale: new THREE.Vector2(0.9, 0.9),
    color: 0xffffff,
    roughness: 0.36,
    clearcoat: 0.82,
    clearcoatRoughness: 0.17,
    sheen: 0.3,
    sheenColor: 0xffe0b2
  });

  const headGeo = new THREE.SphereGeometry(0.016, 24, 20);
  headGeo.scale(1.2, 1.1, 0.7);
  const headMesh = new THREE.Mesh(headGeo, pancMat);
  headMesh.position.set(-0.018, 1.125, 0.016);
  headMesh.castShadow = true;
  pancGrp.add(headMesh);

  const bodyPts = [
    new THREE.Vector3(-0.016, 1.130, 0.016),
    new THREE.Vector3(0.006, 1.145, 0.012),
    new THREE.Vector3(0.032, 1.162, -0.002),
    new THREE.Vector3(0.058, 1.182, -0.018)
  ];
  const bodyCurve = new THREE.CatmullRomCurve3(bodyPts);
  const bodyGeo = new THREE.TubeGeometry(bodyCurve, 32, 0.0090, 16, false);
  const pancBpos = bodyGeo.attributes.position;
  for (let i = 0; i < pancBpos.count; i++) {
    const u = Math.floor(i / 17) / 32;
    const taper = 1.1 - u * 0.45;
    pancBpos.setXYZ(i, pancBpos.getX(i) * taper + bodyCurve.getPointAt(Math.min(1, u)).x * (1 - taper),
                   pancBpos.getY(i) * taper + bodyCurve.getPointAt(Math.min(1, u)).y * (1 - taper),
                   pancBpos.getZ(i) * taper + bodyCurve.getPointAt(Math.min(1, u)).z * (1 - taper));
  }
  bodyGeo.computeVertexNormals();
  const bodyMesh = new THREE.Mesh(bodyGeo, pancMat);
  bodyMesh.castShadow = true;
  pancGrp.add(bodyMesh);

  pancGrp.traverse(c => {
    if (c.isMesh) {
      c.userData = { atlasKey: 'pancreas', name: 'Pancreas & Duodenum (Endocrine & Exocrine)', system: 'Digestive System', type: 'organ', originalMaterial: c.material };
      allOrganMeshes.push(c);
      allInteractiveMeshes.push(c);
    }
  });
  layers.organs.add(pancGrp);
  searchableItems.push({ name: 'Pancreas', system: 'Digestive System', type: 'organ', mesh: pancGrp, atlasKey: 'pancreas' });

  // 4. THYROID GLAND WITH TRACHEAL CARTILAGE RINGS
  const thyrGrp = new THREE.Group();
  const trachMat = new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, roughness: 0.30, clearcoat: 0.70 });
  const fibroMat = new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, roughness: 0.45 });
  for (let r = 0; r < 6; r++) {
    const ringGeo = new THREE.TorusGeometry(0.0095, 0.0022, 12, 24, Math.PI * 1.5);
    ringGeo.rotateX(Math.PI / 2);
    ringGeo.rotateZ(Math.PI * 0.25);
    const ringMesh = new THREE.Mesh(ringGeo, trachMat);
    ringMesh.position.set(0, 1.440 + r * 0.006, 0.018);
    thyrGrp.add(ringMesh);
  }
  const tubeGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.045, 18);
  const tubeMesh = new THREE.Mesh(tubeGeo, fibroMat);
  tubeMesh.position.set(0, 1.455, 0.018);
  thyrGrp.add(tubeMesh);

  const thyrMat = new THREE.MeshPhysicalMaterial({
    color: 0xb45309,
    roughness: 0.32,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    sheen: 0.35,
    sheenColor: 0xf59e0b
  });

  [-1, 1].forEach(side => {
    const lobeGeo = new THREE.ConeGeometry(0.011, 0.028, 20);
    lobeGeo.rotateX(Math.PI);
    lobeGeo.scale(0.85, 1.0, 0.70);
    const lobe = new THREE.Mesh(lobeGeo, thyrMat);
    lobe.position.set(side * 0.014, 1.458, 0.024);
    lobe.rotation.set(0.15, side * 0.2, side * -0.12);
    lobe.castShadow = true;
    thyrGrp.add(lobe);
  });

  const isthGeo = new THREE.CylinderGeometry(0.0042, 0.0042, 0.016, 16);
  isthGeo.rotateZ(Math.PI / 2);
  const isth = new THREE.Mesh(isthGeo, thyrMat);
  isth.position.set(0, 1.450, 0.027);
  isth.castShadow = true;
  thyrGrp.add(isth);

  const pyrGeo = new THREE.ConeGeometry(0.0035, 0.016, 12);
  const pyr = new THREE.Mesh(pyrGeo, thyrMat);
  pyr.position.set(-0.003, 1.464, 0.027);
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

  // 5. URINARY BLADDER & BILATERAL URETERS
  const bladGrp = new THREE.Group();
  const bladGeo = new THREE.SphereGeometry(0.028, 32, 24);
  bladGeo.scale(1.15, 0.88, 1.05);
  const bladBpos = bladGeo.attributes.position;
  for (let i = 0; i < bladBpos.count; i++) {
    let y = bladBpos.getY(i);
    let z = bladBpos.getZ(i);
    if (y > 0 && z > 0) {
      bladBpos.setZ(i, z + 0.005 * (y / 0.025));
    }
  }
  bladGeo.computeVertexNormals();

  const bladMat = new THREE.MeshPhysicalMaterial({
    color: 0xc2410c,
    roughness: 0.30,
    clearcoat: 0.90,           // Glossy transitional urothelial fluid sheen
    clearcoatRoughness: 0.12,
    sheen: 0.4,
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
    const ureterMesh = buildTube(ureterPts, 0.0024, bladMat);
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

  // 6. LARGE INTESTINE & COLON WITH HAUSTRATIONS & VERMIFORM APPENDIX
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
  const colonCurve = new THREE.CatmullRomCurve3(colonPts);
  const colonGeo = new THREE.TubeGeometry(colonCurve, 140, 0.0140, 24, false);

  // Modulate TubeGeometry to sculpt genuine 3D Haustral pouches & Taeniae Coli indents!
  const cpos = colonGeo.attributes.position;
  const tubularSegs = 140;
  const radialSegs = 24;

  for (let j = 0; j <= tubularSegs; j++) {
    const u = j / tubularSegs;
    const haustraWave = Math.sin(u * Math.PI * 32);
    const pouchScale = 1.0 + Math.pow(Math.max(0, haustraWave), 0.65) * 0.42 - Math.pow(Math.max(0, -haustraWave), 0.65) * 0.16;
    const centerPt = colonCurve.getPointAt(u);

    for (let i = 0; i <= radialSegs; i++) {
      const idx = j * (radialSegs + 1) + i;
      const vx = cpos.getX(idx);
      const vy = cpos.getY(idx);
      const vz = cpos.getZ(idx);

      const dx = vx - centerPt.x;
      const dy = vy - centerPt.y;
      const dz = vz - centerPt.z;
      const origR = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (origR > 0.0001) {
        const theta = (i / radialSegs) * Math.PI * 2;
        const taeniaIndent = 1.0 - 0.22 * Math.pow(Math.cos(1.5 * theta), 2);
        const finalR = origR * pouchScale * taeniaIndent;
        const factor = finalR / origR;

        cpos.setXYZ(idx, centerPt.x + dx * factor, centerPt.y + dy * factor, centerPt.z + dz * factor);
      }
    }
  }
  colonGeo.computeVertexNormals();

  const colonMat = new THREE.MeshPhysicalMaterial({
    map: texColon,
    normalMap: normColon,
    normalScale: new THREE.Vector2(0.8, 0.8),
    color: 0xffffff,
    roughness: 0.32,
    clearcoat: 0.85,
    clearcoatRoughness: 0.15,
    sheen: 0.3,
    sheenColor: 0xffbbbb
  });
  const colonMesh = new THREE.Mesh(colonGeo, colonMat);
  colonMesh.castShadow = true;
  colonMesh.receiveShadow = true;

  const cecumGeo = new THREE.SphereGeometry(0.019, 24, 20);
  cecumGeo.scale(1.15, 1.25, 1.1);
  const cecumMesh = new THREE.Mesh(cecumGeo, colonMat);
  cecumMesh.position.set(-0.065, 0.985, 0.022);
  cecumMesh.castShadow = true;

  const appPts = [
    new THREE.Vector3(-0.065, 0.970, 0.020),
    new THREE.Vector3(-0.060, 0.952, 0.024),
    new THREE.Vector3(-0.054, 0.942, 0.022),
    new THREE.Vector3(-0.052, 0.934, 0.016)
  ];
  const appCurve = new THREE.CatmullRomCurve3(appPts);
  const appGeo = new THREE.TubeGeometry(appCurve, 20, 0.0035, 12, false);
  const appMat = new THREE.MeshPhysicalMaterial({ color: 0x9e3c2c, roughness: 0.35, clearcoat: 0.80 });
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

  // 7. SMALL INTESTINE (JEJUNOILEAL LOOPS)
  const siPts = [
    new THREE.Vector3(-0.018, 1.115, 0.015),
    new THREE.Vector3(-0.038, 1.100, 0.024),
    new THREE.Vector3(-0.042, 1.065, 0.028),
    new THREE.Vector3(-0.020, 1.075, 0.032),
    new THREE.Vector3(0.012, 1.085, 0.028),
    new THREE.Vector3(0.035, 1.060, 0.022),
    new THREE.Vector3(0.038, 1.025, 0.025),
    new THREE.Vector3(0.015, 1.035, 0.034),
    new THREE.Vector3(-0.015, 1.040, 0.032),
    new THREE.Vector3(-0.035, 1.015, 0.028),
    new THREE.Vector3(-0.032, 0.985, 0.026),
    new THREE.Vector3(-0.005, 0.995, 0.032),
    new THREE.Vector3(0.025, 0.980, 0.028),
    new THREE.Vector3(0.028, 0.950, 0.022),
    new THREE.Vector3(0.005, 0.960, 0.028),
    new THREE.Vector3(-0.022, 0.965, 0.026),
    new THREE.Vector3(-0.052, 0.980, 0.024)
  ];
  const siCurve = new THREE.CatmullRomCurve3(siPts);
  const siGeo = new THREE.TubeGeometry(siCurve, 180, 0.0078, 16, false);
  const siMat = new THREE.MeshPhysicalMaterial({
    map: texSmallIntestine,
    color: 0xffffff,
    roughness: 0.32,
    clearcoat: 0.88,
    clearcoatRoughness: 0.16,
    sheen: 0.35,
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

function buildCirculationAndNerves() {
  // AORTIC SYSTEM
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
  aorta.userData = { name: 'Aorta & Great Arterial Trunk', type: 'vessel', description: 'Main systemic arterial trunk originating from left ventricle.' };
  allInteractiveMeshes.push(aorta);
  searchableItems.push({ name: 'Aorta', system: 'Cardiovascular System', type: 'vessel', mesh: aorta });

  const celiacArtery = buildTube([
    new THREE.Vector3(-0.008, 1.18, -0.030),
    new THREE.Vector3(0.005, 1.185, 0.005),
    new THREE.Vector3(0.035, 1.190, -0.015)
  ], 0.0026, mats.artery);
  layers.vessels.add(celiacArtery);
  celiacArtery.userData = { name: 'Celiac Trunk & Splenic Artery', type: 'vessel' };
  allInteractiveMeshes.push(celiacArtery);

  [-1, 1].forEach(side => {
    const renalArt = buildTube([
      new THREE.Vector3(-0.008, 1.10, -0.028),
      new THREE.Vector3(side * 0.045, 1.09, -0.032)
    ], 0.0028, mats.artery);
    layers.vessels.add(renalArt);
    renalArt.userData = { name: `${side < 0 ? 'Right' : 'Left'} Renal Artery`, type: 'vessel' };
    allInteractiveMeshes.push(renalArt);

    const carotid = buildTube([
      new THREE.Vector3(side * 0.012, 1.36, -0.020),
      new THREE.Vector3(side * 0.026, 1.45, -0.012),
      new THREE.Vector3(side * 0.032, 1.55, -0.008),
      new THREE.Vector3(side * 0.022, 1.62, -0.018)
    ], 0.0030, mats.artery);
    layers.vessels.add(carotid);
    carotid.userData = { name: `${side < 0 ? 'Right' : 'Left'} Common & Internal Carotid Artery`, type: 'vessel' };
    allInteractiveMeshes.push(carotid);
    searchableItems.push({ name: `${side < 0 ? 'Right' : 'Left'} Carotid Artery`, system: 'Cardiovascular System', type: 'vessel', mesh: carotid });

    const facialArt = buildTube([
      new THREE.Vector3(side * 0.032, 1.55, -0.008),
      new THREE.Vector3(side * 0.042, 1.58, 0.012),
      new THREE.Vector3(side * 0.036, 1.65, 0.018)
    ], 0.0018, mats.artery);
    layers.vessels.add(facialArt);
    facialArt.userData = { name: `${side < 0 ? 'Right' : 'Left'} Facial & Superficial Temporal Artery`, type: 'vessel' };
    allInteractiveMeshes.push(facialArt);

    // Full Upper Limb Arterial Tree
    const armArtery = buildTube([
      new THREE.Vector3(side * 0.015, 1.37, -0.020),
      new THREE.Vector3(side * 0.075, 1.38, -0.008),
      new THREE.Vector3(side * 0.135, 1.34, -0.010),
      new THREE.Vector3(side * 0.180, 1.25, 0.005),
      new THREE.Vector3(side * 0.225, 1.12, 0.008),
      new THREE.Vector3(side * 0.250, 0.98, 0.015),
      new THREE.Vector3(side * 0.265, 0.88, 0.018)
    ], 0.0028, mats.artery);
    layers.vessels.add(armArtery);
    armArtery.userData = { name: `${side < 0 ? 'Right' : 'Left'} Brachial & Radial Artery`, type: 'vessel' };
    allInteractiveMeshes.push(armArtery);
    searchableItems.push({ name: `${side < 0 ? 'Right' : 'Left'} Brachial Artery`, system: 'Cardiovascular System', type: 'vessel', mesh: armArtery });

    const ulnarArtery = buildTube([
      new THREE.Vector3(side * 0.225, 1.12, 0.008),
      new THREE.Vector3(side * 0.235, 0.98, -0.005),
      new THREE.Vector3(side * 0.255, 0.88, 0.010)
    ], 0.0024, mats.artery);
    layers.vessels.add(ulnarArtery);
    ulnarArtery.userData = { name: `${side < 0 ? 'Right' : 'Left'} Ulnar Artery`, type: 'vessel' };
    allInteractiveMeshes.push(ulnarArtery);

    // Full Lower Limb Arterial Tree
    const legArtery = buildTube([
      new THREE.Vector3(0.000, 0.98, -0.024),
      new THREE.Vector3(side * 0.038, 0.92, -0.018),
      new THREE.Vector3(side * 0.062, 0.85, 0.015),
      new THREE.Vector3(side * 0.075, 0.72, 0.020),
      new THREE.Vector3(side * 0.068, 0.52, -0.015),
      new THREE.Vector3(side * 0.062, 0.35, -0.018),
      new THREE.Vector3(side * 0.055, 0.15, -0.015),
      new THREE.Vector3(side * 0.050, 0.05, 0.025)
    ], 0.0034, mats.artery);
    layers.vessels.add(legArtery);
    legArtery.userData = { name: `${side < 0 ? 'Right' : 'Left'} Femoral & Popliteal Artery`, type: 'vessel' };
    allInteractiveMeshes.push(legArtery);
    searchableItems.push({ name: `${side < 0 ? 'Right' : 'Left'} Femoral Artery`, system: 'Cardiovascular System', type: 'vessel', mesh: legArtery });

    const antTibial = buildTube([
      new THREE.Vector3(side * 0.068, 0.52, -0.015),
      new THREE.Vector3(side * 0.065, 0.35, 0.015),
      new THREE.Vector3(side * 0.052, 0.15, 0.025),
      new THREE.Vector3(side * 0.048, 0.06, 0.045)
    ], 0.0025, mats.artery);
    layers.vessels.add(antTibial);
    antTibial.userData = { name: `${side < 0 ? 'Right' : 'Left'} Anterior Tibial & Dorsalis Pedis Artery`, type: 'vessel' };
    allInteractiveMeshes.push(antTibial);
  });

  // VENOUS SYSTEM
  const ivc = buildTube([
    new THREE.Vector3(-0.005, 0.98, -0.022),
    new THREE.Vector3(-0.018, 1.10, -0.026),
    new THREE.Vector3(-0.018, 1.22, -0.026),
    new THREE.Vector3(-0.005, 1.285, 0.010)
  ], 0.0055, mats.vein);
  layers.vessels.add(ivc);
  ivc.userData = { name: 'Inferior Vena Cava (IVC)', type: 'vessel', description: 'Primary venous trunk returning blood from abdomen and lower limbs.' };
  allInteractiveMeshes.push(ivc);
  searchableItems.push({ name: 'Inferior Vena Cava (IVC)', system: 'Cardiovascular System', type: 'vessel', mesh: ivc });

  const svc = buildTube([
    new THREE.Vector3(-0.005, 1.30, 0.015),
    new THREE.Vector3(-0.008, 1.34, 0.005),
    new THREE.Vector3(0.000, 1.37, -0.010)
  ], 0.0052, mats.vein);
  layers.vessels.add(svc);
  svc.userData = { name: 'Superior Vena Cava (SVC)', type: 'vessel' };
  allInteractiveMeshes.push(svc);
  searchableItems.push({ name: 'Superior Vena Cava (SVC)', system: 'Cardiovascular System', type: 'vessel', mesh: svc });

  [-1, 1].forEach(side => {
    const jugular = buildTube([
      new THREE.Vector3(side * 0.016, 1.35, -0.005),
      new THREE.Vector3(side * 0.032, 1.45, -0.008),
      new THREE.Vector3(side * 0.040, 1.55, -0.010),
      new THREE.Vector3(side * 0.030, 1.62, -0.020)
    ], 0.0038, mats.vein);
    layers.vessels.add(jugular);
    jugular.userData = { name: `${side < 0 ? 'Right' : 'Left'} Internal Jugular Vein`, type: 'vessel' };
    allInteractiveMeshes.push(jugular);

    const armVein = buildTube([
      new THREE.Vector3(side * 0.025, 1.36, -0.010),
      new THREE.Vector3(side * 0.125, 1.35, -0.005),
      new THREE.Vector3(side * 0.170, 1.25, 0.010),
      new THREE.Vector3(side * 0.220, 1.12, 0.012),
      new THREE.Vector3(side * 0.245, 0.98, 0.015),
      new THREE.Vector3(side * 0.260, 0.88, 0.018)
    ], 0.0032, mats.vein);
    layers.vessels.add(armVein);
    armVein.userData = { name: `${side < 0 ? 'Right' : 'Left'} Axillary & Basilic Vein`, type: 'vessel' };
    allInteractiveMeshes.push(armVein);

    // GREAT SAPHENOUS VEIN
    const saphenous = buildTube([
      new THREE.Vector3(-0.005, 0.98, -0.022),
      new THREE.Vector3(side * 0.035, 0.91, -0.016),
      new THREE.Vector3(side * 0.058, 0.83, 0.016),
      new THREE.Vector3(side * 0.065, 0.68, 0.018),
      new THREE.Vector3(side * 0.052, 0.48, 0.008),
      new THREE.Vector3(side * 0.045, 0.28, 0.015),
      new THREE.Vector3(side * 0.038, 0.10, 0.022),
      new THREE.Vector3(side * 0.035, 0.04, 0.035)
    ], 0.0032, mats.vein);
    layers.vessels.add(saphenous);
    saphenous.userData = { name: `${side < 0 ? 'Right' : 'Left'} Great Saphenous Vein`, type: 'vessel', description: 'Longest vein in human body.' };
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
  spinalCord.userData = { name: 'Spinal Cord (Medulla Spinalis)', type: 'nerve', description: 'Central neural highway.' };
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

function applyVisibility() {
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

    if (currentDissectLevel === 0) {
      mesh.visible = false; // Skeleton only
    } else if (currentDissectLevel === 1) {
      // Deep muscles only
      mesh.visible = !mesh.userData.isSuperficialSheet;
    } else {
      // Full musculature (Level 2 & 3)
      mesh.visible = true;
    }
  });

  // Update physical positions based on floating slider
  updateMuscleDisplacement();

  // 3. Organs
  layers.organs.visible = layerVisibilityState.organs;
  allOrganMeshes.forEach(mesh => {
    mesh.visible = layerVisibilityState.organs && !hiddenMeshes.has(mesh);
  });

  // 4. Vessels & Nerves (with individual hidden check!)
  layers.vessels.visible = layerVisibilityState.vessels;
  layers.vessels.traverse(child => {
    if (child.isMesh) {
      child.visible = layerVisibilityState.vessels && !hiddenMeshes.has(child);
    }
  });

  layers.nerves.visible = layerVisibilityState.nerves;
  layers.nerves.traverse(child => {
    if (child.isMesh) {
      child.visible = layerVisibilityState.nerves && !hiddenMeshes.has(child);
    }
  });

  // 5. Ghost Material if active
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

  // Preserve persistent cyan selection glow on active structure without mutating shared materials
  if (currentlyHighlightedMesh) {
    applyHighlightMaterials(currentlyHighlightedMesh);
  }
}

// Dissection Depth Slider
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

// Floating Layer Separation Slider
const explodeSlider = document.getElementById('explode-slider');
const explodeBadge = document.getElementById('explode-badge');

explodeSlider.addEventListener('input', e => {
  const val = parseInt(e.target.value, 10);
  explodeAmount = val / 100.0;
  if (val === 0) {
    explodeBadge.textContent = 'Resting (0cm)';
  } else if (val < 50) {
    explodeBadge.textContent = `Floating (+${Math.round(explodeAmount * 22)}cm)`;
  } else {
    explodeBadge.textContent = `Exploded (+${Math.round(explodeAmount * 22)}cm)`;
  }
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
      dissectSlider.value = 3;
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
  const visibleMeshes = allInteractiveMeshes.filter(m => m.visible);
  const intersects = raycaster.intersectObjects(visibleMeshes, false);

  if (intersects.length > 0) {
    const mesh = intersects[0].object;
    if (mesh !== hoveredMesh) {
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
  if (dist > tapThreshold) return;

  // Sync raycast coordinates to the exact click/tap location
  getMouseNDC(e.clientX, e.clientY);

  raycaster.setFromCamera(mouse, camera);
  const visibleMeshes = allInteractiveMeshes.filter(m => m.visible);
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
  const visibleMeshes = allInteractiveMeshes.filter(m => m.visible);
  const intersects = raycaster.intersectObjects(visibleMeshes, false);

  if (intersects.length > 0) {
    selectStructure(intersects[0].object);
    zoomToMesh(intersects[0].object);
  }
});

function selectStructure(mesh) {
  if (!mesh) return;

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
      isoBtn.innerHTML = '↩️ Exit Isolate';
      isoBtn.classList.add('active');
    } else {
      isoBtn.innerHTML = '🎯 Isolate';
      isoBtn.classList.remove('active');
    }
  }

  const floatBtn = document.getElementById('action-float-single');
  const isolateOiBtn = document.getElementById('action-isolate-oi');

  if (data.type === 'muscle') {
    floatBtn.style.display = 'inline-flex';
    floatBtn.textContent = data.isFloatingIndividually ? '📌 Return' : '🚀 Float Out';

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
            isolateOiBtn.innerHTML = '↩️ Exit Bone Isolation';
          } else {
            isolateOiBtn.classList.remove('active');
            isolateOiBtn.innerHTML = '🦴 Isolate with Bones';
          }
          isolateOiBtn.onclick = () => {
            if (isolatedMuscleWithBones && isolatedMuscleWithBones.muscle === mesh) {
              isolatedMuscleWithBones = null;
              isolateOiBtn.classList.remove('active');
              isolateOiBtn.innerHTML = '🦴 Isolate with Bones';
            } else {
              isolatedMuscleWithBones = { muscle: mesh, oi: muscleOI };
              isolatedMesh = null;
              if (isoBtn) {
                isoBtn.innerHTML = '🎯 Isolate';
                isoBtn.classList.remove('active');
              }
              isolateOiBtn.classList.add('active');
              isolateOiBtn.innerHTML = '↩️ Exit Bone Isolation';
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

  selectionHud.classList.add('visible');

  // On mobile, show compact selection HUD first and open inspector sheet on tap of "Info"
  if (!isMobileViewport()) {
    showMedicalInspector(data);
  } else {
    collapseMobileDock();
  }
  applyVisibility();
}

function deselectStructure() {
  clearSelectionHighlight();
  selectedMesh = null;
  if (isolatedMesh) {
    isolatedMesh = null;
    const isoBtn = document.getElementById('action-isolate');
    if (isoBtn) {
      isoBtn.innerHTML = '🎯 Isolate';
      isoBtn.classList.remove('active');
    }
  }
  if (isolatedMuscleWithBones) {
    isolatedMuscleWithBones = null;
    const isolateOiBtn = document.getElementById('action-isolate-oi');
    if (isolateOiBtn) {
      isolateOiBtn.classList.remove('active');
      isolateOiBtn.innerHTML = '🦴 Isolate with Bones';
    }
  }
  hideOiVisuals();
  const isolateOiBtn = document.getElementById('action-isolate-oi');
  if (isolateOiBtn) isolateOiBtn.style.display = 'none';
  selectionHud.classList.remove('visible');
  document.getElementById('medical-inspector').classList.remove('visible');
  applyVisibility();
}

function hideStructure(targetMesh) {
  if (!targetMesh) return;
  // If organ model with atlasKey, hide all submeshes belonging to this organ!
  if (targetMesh.userData && targetMesh.userData.atlasKey) {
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
  isolatedMesh = null;
  isolatedMuscleWithBones = null;
  hiddenMeshes.clear();
  allMuscleMeshes.forEach(m => m.userData.isFloatingIndividually = false);
  explodeSlider.value = 0;
  explodeAmount = 0.0;
  explodeBadge.textContent = 'Resting (0cm)';

  const isoBtn = document.getElementById('action-isolate');
  if (isoBtn) {
    isoBtn.innerHTML = '🎯 Isolate';
    isoBtn.classList.remove('active');
  }
  const isolateOiBtn = document.getElementById('action-isolate-oi');
  if (isolateOiBtn) {
    isolateOiBtn.classList.remove('active');
    isolateOiBtn.innerHTML = '🦴 Isolate with Bones';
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
  document.getElementById('action-float-single').textContent = selectedMesh.userData.isFloatingIndividually ? '📌 Return' : '🚀 Float Out';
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
      isoBtn.innerHTML = '🎯 Isolate';
      isoBtn.classList.remove('active');
    }
  } else {
    // Toggle ON
    isolatedMesh = selectedMesh;
    isolatedMuscleWithBones = null;
    if (isoBtn) {
      isoBtn.innerHTML = '↩️ Exit Isolate';
      isoBtn.classList.add('active');
    }
    zoomToMesh(selectedMesh);
  }
  applyVisibility();
});

// Hide Structure with Top Toolbar Unhide Counter
document.getElementById('action-hide').addEventListener('click', () => {
  if (!selectedMesh) return;
  hideStructure(selectedMesh);
});

document.getElementById('action-ghost').addEventListener('click', () => {
  isGhostMode = !isGhostMode;
  document.getElementById('ghost-toggle-btn').classList.toggle('active', isGhostMode);
  applyVisibility();
});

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
  isGhostMode = !isGhostMode;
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
    closeCompetingMobilePanels('inspector');
    showMedicalInspector(selectedMesh.userData);
  }
});

function showMedicalInspector(data) {
  const atlasKey = data.atlasKey;
  const atlasEntry = ATLAS_DB[atlasKey];
  const resolved = resolveMedicalStructure(data);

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
  } else if (resolved && resolved.type === 'muscle') {
    inspLatin.textContent = resolved.latin || 'Musculus';
    inspName.textContent = resolved.name;
    inspSysBadge.textContent = 'Muscular System';
    inspRegBadge.textContent = resolved.region || resolved.functionalGroup || 'Musculoskeletal';

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">📍 Origin & Insertion (O&I)</div>
        <div class="oiia-grid">
          <div class="oiia-k" style="color: #ef4444; font-weight: 700;">🔴 Origin</div>
          <div class="oiia-v">${resolved.origin} <br><small style="color: #94a3b8;">Bones: ${(resolved.originBones || []).join(', ')}</small></div>
          <div class="oiia-k" style="color: #38bdf8; font-weight: 700;">🔵 Insertion</div>
          <div class="oiia-v">${resolved.insertion} <br><small style="color: #94a3b8;">Bones: ${(resolved.insertionBones || []).join(', ')}</small></div>
        </div>
      </div>

      <div>
        <div class="insp-section-title">⚡ Biomechanics & Innervation (A&I)</div>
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
        <div class="clinical-card-title">🚨 Biomechanical & Clinical Pearl</div>
        <p>${resolved.clinical}</p>
      </div>` : ''}

      ${data.description ? `
      <div>
        <div class="insp-section-title">📖 Structural Overview</div>
        <p>${data.description.replace(/\\n\\n/g, '<br><br>')}</p>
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
          <div class="insp-section-title">💪 Muscular Attachments (${attachedMuscles.length})</div>
          <div style="font-size: 11px; color: #cbd5e1; line-height: 1.6; max-height: 140px; overflow-y: auto; background: rgba(0,0,0,0.25); padding: 8px; border-radius: 6px;">
            ${attachedMuscles.slice(0, 15).map(m => `• <strong>${m.name}</strong> (${(m.originBones || []).some(b => b.toLowerCase().includes(resolved.name.toLowerCase())) ? 'Origin' : 'Insertion'})`).join('<br>')}
            ${attachedMuscles.length > 15 ? `<br><em>+ ${attachedMuscles.length - 15} more muscular attachments...</em>` : ''}
          </div>
        </div>
      `;
    }

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">📖 Anatomical Overview</div>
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
        <div class="clinical-card-title">🚨 USMLE High-Yield Clinical Pearl</div>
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
        <div class="insp-section-title">📖 Structural Overview</div>
        <p>${resolved.desc || data.description || 'Systemic anatomical conduit.'}</p>
      </div>

      ${resolved.flowDirection ? `
      <div class="oiia-grid" style="margin-top: 12px;">
        <div class="oiia-k" style="color: ${resolved.type === 'vessel' ? '#ef4444' : '#eab308'}; font-weight: 700;">
          ${resolved.type === 'vessel' ? 'Hemodynamics' : 'Innervation'}
        </div>
        <div class="oiia-v">${resolved.flowDirection}</div>
      </div>` : ''}

      ${resolved.clinical ? `
      <div class="clinical-card">
        <div class="clinical-card-title">🚨 USMLE High-Yield Clinical Pearl</div>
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
        <div class="insp-section-title">📖 Anatomical Overview</div>
        <p>${resolved.desc}</p>
      </div>

      ${resolved.clinical ? `
      <div class="clinical-card">
        <div class="clinical-card-title">🚨 Clinical High-Yield Pearl</div>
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

    let descHtml = data.description ? `<p>${data.description.replace(/\\n\\n/g, '<br><br>')}</p>` : '<p>High-resolution anatomical mesh from Z-Anatomy atlas.</p>';

    inspBody.innerHTML = `
      <div>
        <div class="insp-section-title">🔍 Description</div>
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
  controls.autoRotate = isAutoRotating;
  controls.autoRotateSpeed = 1.8;
  document.getElementById('autorotate-btn').classList.toggle('active', isAutoRotating);
});

function zoomCameraTo(targetPos, targetLookAt, duration = 1.0) {
  cancelCameraTween();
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

function getScaledViewportPos(vp) {
  const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
  if (aspect >= 0.8) return vp.pos;
  const scale = Math.min(1.55, 0.85 / aspect);
  return vp.target.clone().add(vp.pos.clone().sub(vp.target).multiplyScalar(scale));
}

document.querySelectorAll('.angle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.angle-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const vp = viewports[btn.dataset.cam];
    if (vp) zoomCameraTo(getScaledViewportPos(vp), vp.target);
  });
});

document.getElementById('brand-btn').addEventListener('click', () => {
  zoomCameraTo(getScaledViewportPos(viewports.anterior), viewports.anterior.target);
  deselectStructure();
});

document.getElementById('clean-view-btn').addEventListener('click', () => {
  document.body.classList.add('clean-mode');
});
document.getElementById('exit-clean-btn').addEventListener('click', () => {
  document.body.classList.remove('clean-mode');
});

document.getElementById('reload-btn').addEventListener('click', () => {
  window.location.reload();
});

/* ──────────────────────────────────────────────────────────────
   15. AUTOCOMPLETE SEARCH BAR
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
    searchResults.innerHTML = matches.map((m, idx) => `
      <div class="search-item" data-idx="${idx}">
        <div>
          <div class="search-item-title">${escapeHtml(m.name)}</div>
          <div class="search-item-sub">${escapeHtml(m.system)}</div>
        </div>
        <span style="font-size: 11px; color: var(--accent-cyan);">→</span>
      </div>
    `).join('');
    searchResults.classList.add('visible');

    searchResults.querySelectorAll('.search-item').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.dataset.idx, 10);
        const match = matches[idx];
        if (match && match.mesh) {
          if (match.atlasKey && !match.mesh.userData.atlasKey) {
            match.mesh.userData.atlasKey = match.atlasKey;
          }
          if (match.name && !match.mesh.userData.name) {
            match.mesh.userData.name = match.name;
          }
          if (match.type && !match.mesh.userData.type) {
            match.mesh.userData.type = match.type;
          }
          selectStructure(match.mesh);
          zoomToMesh(match.mesh);
          searchResults.classList.remove('visible');
          searchInput.value = '';
          searchInput.blur();
          // Also open medical inspector when explicitly chosen via search
          closeCompetingMobilePanels('inspector');
          showMedicalInspector(match.mesh.userData);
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
   16. FINAL INITIALIZATION & ANIMATION LOOP
   ────────────────────────────────────────────────────────────── */
function finishSceneLoading() {
  loadBar.style.width = '100%';
  loadMsg.textContent = 'Photorealistic Atlas Ready!';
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

// Safety watchdog to guarantee loader overlay dismissal under any condition
setTimeout(() => {
  if (loaderOverlay && !loaderOverlay.classList.contains('hidden')) {
    console.warn('Watchdog: removing loader overlay');
    loaderOverlay.classList.add('hidden');
    loaderOverlay.style.display = 'none';
  }
}, 4000);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  controls.update();

  if (crossSectionEngine && crossSectionEngine.enabled && typeof crossSectionEngine.update === 'function') {
    crossSectionEngine.update(dt);
  }

  if (arterialPulseEngine && typeof arterialPulseEngine.update === 'function') {
    arterialPulseEngine.update(dt);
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
