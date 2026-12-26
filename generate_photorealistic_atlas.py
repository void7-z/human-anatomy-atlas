import os

html_code = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
<meta name="theme-color" content="#080a0f" />
<meta name="color-scheme" content="dark" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
<meta http-equiv="Pragma" content="no-cache" />
<meta http-equiv="Expires" content="0" />
<title>Anatomy Atlas — Interactive 3D Human Dissection Studio</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500&display=swap" rel="stylesheet">

<style>
/* ══════════════════════════════════════════════════════════════
   DESIGN SYSTEM — CLINICAL OBSIDIAN STUDIO
   Restrained monochrome surfaces, hairline borders, single accent,
   crisp SVG iconography, high-contrast medical typography.
   ══════════════════════════════════════════════════════════════ */
:root {
  color-scheme: dark;

  /* Surfaces */
  --bg-canvas: #080a0f;
  --surface-1: rgba(13, 16, 23, 0.78);
  --surface-2: rgba(19, 24, 34, 0.86);
  --surface-3: rgba(255, 255, 255, 0.06);
  --surface-hover: rgba(255, 255, 255, 0.09);
  --surface-active: rgba(255, 255, 255, 0.13);

  /* Borders */
  --border-subtle: rgba(255, 255, 255, 0.075);
  --border-default: rgba(255, 255, 255, 0.12);
  --border-strong: rgba(255, 255, 255, 0.2);

  /* Typography */
  --text-primary: #f1f5f9;
  --text-secondary: #9aa6b8;
  --text-tertiary: #6e7b8f;
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  --font-serif: 'Newsreader', Georgia, "Times New Roman", serif;

  /* Restrained Surgical Accents */
  --accent: #38bdf8;
  --accent-dim: rgba(56, 189, 248, 0.14);
  --accent-border: rgba(56, 189, 248, 0.36);
  --accent-ink: #04131c;

  /* Semantic Indicators (used sparingly as small dots or callout rules) */
  --sem-bone: #e7dfc8;
  --sem-muscle: #e05252;
  --sem-organ: #d98254;
  --sem-vessel: #38bdf8;
  --sem-nerve: #d9b84e;
  --sem-live: #10b981;
  --sem-danger: #f43f5e;
  --sem-amber: #f59e0b;

  /* Consistent Geometry & Depth */
  --radius-xl: 18px;
  --radius-lg: 14px;
  --radius-md: 10px;
  --radius-sm: 7px;
  --radius-full: 999px;

  --shadow-float:
    0 18px 42px rgba(0, 0, 0, 0.55),
    0 2px 8px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  --shadow-popover:
    0 24px 60px rgba(0, 0, 0, 0.68),
    0 0 0 1px rgba(255, 255, 255, 0.08);
  --blur: blur(22px) saturate(160%);

  /* Motion */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-std: cubic-bezier(0.2, 0, 0, 1);

  /* Layout metrics */
  --edge: 16px;
  --target-size: 32px;
}

@media (pointer: coarse) {
  :root {
    --target-size: 40px;
  }
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}

html, body {
  width: 100%;
  height: 100%;
  height: 100dvh;
  overflow: hidden;
  overflow-x: clip;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.4;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overscroll-behavior: none;
  user-select: none;
  -webkit-user-select: none;
}

/* Subtle darkroom vignette behind the 3D WebGL scene */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 2;
  background: radial-gradient(ellipse 75% 80% at 50% 50%, transparent 45%, rgba(4, 6, 10, 0.52) 100%);
}

input, textarea {
  user-select: text;
  -webkit-user-select: text;
}

button, .sys-tab, .angle-btn, .search-item, .brand-badge {
  font-family: inherit;
  touch-action: manipulation;
}

button:focus-visible,
.sys-tab:focus-visible,
.angle-btn:focus-visible,
input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Clean custom scrollbar inside panels */
.scroll-y {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.14) transparent;
}
.scroll-y::-webkit-scrollbar { width: 5px; }
.scroll-y::-webkit-scrollbar-track { background: transparent; }
.scroll-y::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.14);
  border-radius: 999px;
}
.scroll-y::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.25); }

.svg-icon {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  display: block;
}
.svg-icon-sm {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  display: block;
}

/* ── WebGL Viewport ── */
#canvas-container {
  position: fixed;
  inset: 0;
  z-index: 1;
  touch-action: none;
}
#canvas-container canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

/* ── Shared Floating Surface ── */
.hud-pill {
  pointer-events: auto;
  background: var(--surface-1);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-float);
}

/* ══════════════════════════════════════════════════════════════
   1. TOP NAVIGATION BAR (Compact single-row header)
   ══════════════════════════════════════════════════════════════ */
#top-bar {
  position: fixed;
  top: max(14px, env(safe-area-inset-top));
  left: max(var(--edge), env(safe-area-inset-left));
  right: max(var(--edge), env(safe-area-inset-right));
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  z-index: 30;
  pointer-events: none;
}

/* Brand Mark */
.brand-badge {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 7px;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: border-color 0.2s var(--ease-std), background 0.2s var(--ease-std);
}
.brand-badge:hover {
  border-color: var(--border-default);
  background: var(--surface-2);
}
.brand-icon {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  background: linear-gradient(145deg, rgba(56, 189, 248, 0.22), rgba(14, 165, 233, 0.06));
  border: 1px solid rgba(56, 189, 248, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
}
.brand-text-col {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}
.brand-title {
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}
.brand-tag {
  font-size: 9px;
  font-family: var(--font-mono);
  font-weight: 500;
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--border-subtle);
  padding: 1px 5px;
  border-radius: 4px;
  letter-spacing: 0.04em;
}
.brand-subtitle {
  font-size: 10.5px;
  color: var(--text-tertiary);
  white-space: nowrap;
}

/* Segmented System Switcher */
#system-tabs {
  justify-self: center;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: var(--radius-full);
}
.sys-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border-radius: var(--radius-full);
  border: 1px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.16s var(--ease-std), background 0.16s var(--ease-std), border-color 0.16s var(--ease-std);
}
.sys-tab:hover {
  color: var(--text-primary);
  background: var(--surface-3);
}
.sys-tab.active {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.11);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
  font-weight: 600;
}
.sys-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  opacity: 0.65;
  transition: opacity 0.16s var(--ease-std), transform 0.16s var(--ease-std);
}
.sys-tab.active .sys-dot {
  opacity: 1;
  transform: scale(1.15);
}

/* Right Header Group: Search + Minimal Utility Icons */
#top-right {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 8px;
  pointer-events: auto;
}

#search-container {
  position: relative;
  display: flex;
  align-items: center;
}
#search-icon {
  position: absolute;
  left: 11px;
  color: var(--text-tertiary);
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}
#search-input {
  width: 196px;
  height: 36px;
  background: var(--surface-1);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  padding: 0 42px 0 34px;
  font-size: 12.5px;
  color: var(--text-primary);
  font-family: var(--font-sans);
  outline: none;
  box-shadow: var(--shadow-float);
  transition: width 0.25s var(--ease-out), border-color 0.2s var(--ease-std), background 0.2s var(--ease-std);
}
#search-input::placeholder {
  color: var(--text-tertiary);
}
#search-input:focus {
  width: 264px;
  border-color: var(--accent-border);
  background: var(--surface-2);
}
.search-kbd {
  position: absolute;
  right: 10px;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-tertiary);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-subtle);
  padding: 1px 5px;
  border-radius: 5px;
  pointer-events: none;
  transition: opacity 0.15s ease;
}
#search-input:focus + .search-kbd,
#search-input:not(:placeholder-shown) + .search-kbd {
  opacity: 0;
}

#search-results {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 320px;
  max-height: 380px;
  overflow-y: auto;
  background: rgba(13, 16, 23, 0.96);
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-popover);
  display: none;
  flex-direction: column;
  padding: 4px;
  z-index: 80;
}
#search-results.visible { display: flex; }
.search-item {
  padding: 9px 12px;
  border-radius: var(--radius-md);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  transition: background 0.12s ease;
}
.search-item:hover {
  background: var(--surface-hover);
}
.search-item-title {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--text-primary);
}
.search-item-sub {
  font-size: 10.5px;
  color: var(--text-tertiary);
  margin-top: 1px;
}

.utility-cluster {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: var(--radius-full);
}
.icon-util-btn {
  width: 30px;
  height: 30px;
  border-radius: var(--radius-full);
  border: none;
  background: transparent;
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 0.15s ease, background 0.15s ease;
}
.icon-util-btn:hover {
  color: var(--text-primary);
  background: var(--surface-hover);
}

/* ══════════════════════════════════════════════════════════════
   2. LEFT SURGICAL TOOL RAIL (Minimal floating dock)
   ══════════════════════════════════════════════════════════════ */
#top-tools {
  position: fixed;
  left: max(var(--edge), env(safe-area-inset-left));
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 3px;
  padding: 6px;
  border-radius: var(--radius-lg);
  z-index: 25;
  pointer-events: auto;
}

.tool-btn {
  position: relative;
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: color 0.16s var(--ease-std), background 0.16s var(--ease-std), border-color 0.16s var(--ease-std);
}
.tool-btn:hover {
  color: var(--text-primary);
  background: var(--surface-hover);
}
.tool-btn.active {
  color: var(--accent);
  background: var(--accent-dim);
  border-color: var(--accent-border);
}
#scalpel-btn.active {
  color: #fb7185;
  background: rgba(244, 63, 94, 0.15);
  border-color: rgba(244, 63, 94, 0.38);
}
#pulse-btn.active {
  color: #34d399;
  background: rgba(16, 185, 129, 0.14);
  border-color: rgba(16, 185, 129, 0.35);
}
.tool-label {
  display: none;
  font-size: 11.5px;
  font-weight: 500;
}
.tool-live-dot {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--sem-live);
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.8);
  opacity: 0;
  transition: opacity 0.2s ease;
}
#pulse-btn.active .tool-live-dot {
  opacity: 1;
  animation: pulseDot 1.6s ease-in-out infinite;
}
@keyframes pulseDot {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.35); opacity: 1; }
}

/* Tool hover label tooltip on desktop rail */
@media (hover: hover) and (min-width: 769px) {
  .tool-btn::after {
    content: attr(data-tooltip);
    position: absolute;
    left: calc(100% + 10px);
    top: 50%;
    transform: translateY(-50%) translateX(-4px);
    background: rgba(13, 16, 23, 0.96);
    border: 1px solid var(--border-default);
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 500;
    padding: 5px 10px;
    border-radius: var(--radius-sm);
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    box-shadow: var(--shadow-popover);
    transition: opacity 0.14s ease, transform 0.14s ease;
  }
  .tool-btn:hover::after {
    opacity: 1;
    transform: translateY(-50%) translateX(0);
  }
}

.rail-divider {
  height: 1px;
  margin: 3px 6px;
  background: var(--border-subtle);
}

#unhide-all-btn {
  display: none;
  color: #fbbf24;
  background: rgba(245, 158, 11, 0.12);
  border-color: rgba(245, 158, 11, 0.32);
}
#unhide-all-btn:hover {
  background: rgba(245, 158, 11, 0.22);
}
.unhide-count {
  position: absolute;
  top: 3px;
  right: 3px;
  min-width: 15px;
  height: 15px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--sem-amber);
  color: #1c1100;
  font-size: 9px;
  font-weight: 700;
  font-family: var(--font-mono);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

/* ══════════════════════════════════════════════════════════════
   3. BOTTOM STUDIO CONSOLE (Views + Sliders + Layer Dots)
   ══════════════════════════════════════════════════════════════ */
#bottom-dock {
  position: fixed;
  bottom: max(16px, env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 25;
  pointer-events: none;
  max-width: calc(100vw - 32px);
}

.angle-row-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  pointer-events: none;
}

#angle-dock {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  pointer-events: auto;
  background: rgba(13, 16, 23, 0.72);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.42);
}
.angle-btn {
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-tertiary);
  padding: 5px 11px;
  font-size: 11px;
  font-weight: 500;
  border-radius: var(--radius-full);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.14s ease, background 0.14s ease, border-color 0.14s ease;
}
.angle-btn:hover {
  color: var(--text-primary);
  background: var(--surface-3);
}
.angle-btn.active {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.11);
  border-color: rgba(255, 255, 255, 0.1);
  font-weight: 600;
}

.dock-card {
  pointer-events: auto;
  background: var(--surface-1);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-float);
  padding: 9px 16px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.dock-divider {
  width: 1px;
  height: 22px;
  background: var(--border-subtle);
  flex-shrink: 0;
}

/* Precision Hairline Sliders */
.slider-box {
  display: flex;
  align-items: center;
  gap: 10px;
}
.slider-label {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--text-secondary);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}
.hud-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 118px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  outline: none;
  cursor: pointer;
}
.hud-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #f8fafc;
  border: 2px solid #0f172a;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.25);
  cursor: pointer;
  transition: transform 0.12s ease, background 0.12s ease;
}
.hud-slider::-webkit-slider-thumb:hover {
  transform: scale(1.18);
  background: var(--accent);
}
.hud-slider::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #f8fafc;
  border: 2px solid #0f172a;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.55);
  cursor: pointer;
}
.hud-badge {
  font-size: 10.5px;
  font-family: var(--font-mono);
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  padding: 2px 7px;
  border-radius: 6px;
  min-width: 98px;
  text-align: center;
  white-space: nowrap;
}
.hud-badge.explode {
  color: #fbbf24;
  min-width: 92px;
}

/* Monochrome Layer Toggles with Restrained 6px Semantic Dots */
.system-toggles {
  display: flex;
  align-items: center;
  gap: 4px;
}
.sys-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-tertiary);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.14s ease, background 0.14s ease, border-color 0.14s ease;
}
.sys-toggle-btn:hover {
  color: var(--text-secondary);
  background: var(--surface-3);
}
.sys-toggle-btn.active {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.075);
  border-color: var(--border-subtle);
}
.layer-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--text-tertiary);
  opacity: 0.4;
  flex-shrink: 0;
  transition: opacity 0.14s ease, background 0.14s ease;
}
.sys-toggle-btn.active .layer-dot { opacity: 1; }
.sys-toggle-btn.active.bone-tog .layer-dot { background: var(--sem-bone); }
.sys-toggle-btn.active.muscle-tog .layer-dot { background: var(--sem-muscle); }
.sys-toggle-btn.active.organ-tog .layer-dot { background: var(--sem-organ); }
.sys-toggle-btn.active.vessel-tog .layer-dot { background: var(--sem-vessel); }
.sys-toggle-btn.active.nerve-tog .layer-dot { background: var(--sem-nerve); }

/* Mobile controls toggle (hidden on desktop) */
#mobile-dock-toggle {
  display: none;
  pointer-events: auto;
  background: var(--surface-2);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
  border: 1px solid var(--border-default);
  color: var(--text-primary);
  border-radius: var(--radius-full);
  padding: 0 14px;
  height: 36px;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: var(--shadow-float);
}

/* ══════════════════════════════════════════════════════════════
   4. CONTEXTUAL SELECTION BAR
   ══════════════════════════════════════════════════════════════ */
#selection-hud {
  position: fixed;
  bottom: 122px;
  left: 50%;
  transform: translateX(-50%) translateY(12px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  background: rgba(14, 18, 26, 0.92);
  backdrop-filter: blur(26px) saturate(180%);
  -webkit-backdrop-filter: blur(26px) saturate(180%);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-popover);
  padding: 7px 10px 7px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 40;
  max-width: calc(100vw - 32px);
  transition: opacity 0.22s var(--ease-out), transform 0.22s var(--ease-out), visibility 0.22s ease;
}
#selection-hud.visible {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
  pointer-events: auto;
}
.sel-title-group {
  display: flex;
  flex-direction: column;
  padding-right: 12px;
  border-right: 1px solid var(--border-subtle);
  max-width: 220px;
  min-width: 0;
}
.sel-name {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sel-meta {
  font-size: 10px;
  font-family: var(--font-mono);
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sel-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}
.sel-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 11px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: var(--surface-3);
  color: var(--text-primary);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.sel-btn:hover {
  background: var(--surface-active);
  border-color: var(--border-default);
}
.sel-btn.accent {
  background: var(--accent-dim);
  border-color: var(--accent-border);
  color: #7dd3fc;
}
.sel-btn.accent:hover {
  background: rgba(56, 189, 248, 0.24);
}
.sel-btn.active {
  background: var(--accent) !important;
  border-color: var(--accent) !important;
  color: var(--accent-ink) !important;
  font-weight: 600;
}
.sel-btn.oi-btn.active {
  background: rgba(56, 189, 248, 0.25) !important;
  border-color: var(--accent) !important;
  color: #e0f2fe !important;
}
.sel-btn.float-btn {
  color: #fcd34d;
  background: rgba(245, 158, 11, 0.12);
  border-color: rgba(245, 158, 11, 0.28);
}
.sel-btn.float-btn:hover {
  background: rgba(245, 158, 11, 0.22);
}

/* ══════════════════════════════════════════════════════════════
   5. EDITORIAL MEDICAL INSPECTOR (Right Drawer / Mobile Sheet)
   ══════════════════════════════════════════════════════════════ */
#medical-inspector {
  position: fixed;
  top: 68px;
  right: max(var(--edge), env(safe-area-inset-right));
  width: 368px;
  max-height: calc(100dvh - 208px);
  background: rgba(12, 15, 22, 0.90);
  backdrop-filter: blur(28px) saturate(175%);
  -webkit-backdrop-filter: blur(28px) saturate(175%);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-popover);
  display: flex;
  flex-direction: column;
  z-index: 35;
  transform: translateX(400px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: transform 0.3s var(--ease-out), opacity 0.22s ease, visibility 0.3s ease;
  overflow: hidden;
}
#medical-inspector.visible {
  transform: translateX(0);
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.insp-drag-handle {
  display: none;
  width: 36px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.22);
  margin: 8px auto 2px;
  flex-shrink: 0;
}

.insp-header {
  padding: 18px 18px 14px;
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}
.insp-title-box {
  flex: 1;
  min-width: 0;
}
.insp-latin {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 13.5px;
  color: var(--accent);
  margin-bottom: 3px;
}
.insp-name {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  line-height: 1.2;
  text-wrap: balance;
}
.insp-badge-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 9px;
}
.insp-badge {
  font-size: 10px;
  font-family: var(--font-mono);
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 5px;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
}
.insp-badge.system {
  color: #bae6fd;
  border-color: rgba(56, 189, 248, 0.28);
  background: rgba(56, 189, 248, 0.1);
}
.insp-close {
  width: 30px;
  height: 30px;
  border-radius: var(--radius-full);
  border: 1px solid transparent;
  background: var(--surface-3);
  color: var(--text-secondary);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.14s ease, color 0.14s ease;
}
.insp-close:hover {
  background: var(--surface-active);
  color: var(--text-primary);
}

.insp-body {
  padding: 16px 18px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 12.5px;
  line-height: 1.6;
  color: #cbd5e1;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.14) transparent;
}
.insp-body::-webkit-scrollbar { width: 5px; }
.insp-body::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.14); border-radius: 999px; }

.insp-section-title {
  font-size: 10px;
  font-weight: 600;
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-tertiary);
  margin-bottom: 7px;
}

.oiia-grid {
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 8px 12px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 12px;
}
.oiia-k {
  font-size: 10.5px;
  font-family: var(--font-mono);
  font-weight: 500;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding-top: 1px;
}
.oiia-v {
  color: var(--text-primary);
  font-size: 12.5px;
  line-height: 1.48;
}

.clinical-card {
  background: rgba(244, 63, 94, 0.06);
  border: 1px solid rgba(244, 63, 94, 0.18);
  border-left: 3px solid var(--sem-danger);
  border-radius: 4px var(--radius-md) var(--radius-md) 4px;
  padding: 11px 13px;
}
.clinical-card-title {
  font-size: 10px;
  font-family: var(--font-mono);
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #fda4af;
  text-transform: uppercase;
  margin-bottom: 4px;
}
.clinical-card p {
  font-size: 12.5px;
  color: #e2e8f0;
  line-height: 1.55;
}

.insp-wiki-link {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--surface-3);
  color: var(--text-primary);
  text-decoration: none;
  font-size: 12px;
  font-weight: 500;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.insp-wiki-link:hover {
  background: var(--surface-hover);
  border-color: var(--border-default);
}

/* ══════════════════════════════════════════════════════════════
   6. TOOLTIP, CLEAN MODE, LOADER & RECOVERY
   ══════════════════════════════════════════════════════════════ */
#hover-tooltip {
  position: fixed;
  pointer-events: none;
  background: rgba(12, 15, 22, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-sm);
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-primary);
  z-index: 60;
  box-shadow: var(--shadow-popover);
  transform: translate(12px, -110%);
  opacity: 0;
  transition: opacity 0.12s ease;
  white-space: nowrap;
}
#hover-tooltip.visible { opacity: 1; }
#hover-tooltip .sys-sub {
  font-size: 9.5px;
  font-family: var(--font-mono);
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 1px;
}

#loader-overlay {
  position: fixed;
  inset: 0;
  background: var(--bg-canvas);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 120;
  transition: opacity 0.55s var(--ease-out);
}
#loader-overlay.hidden {
  opacity: 0;
  pointer-events: none;
}
.loader-emblem {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: linear-gradient(145deg, rgba(56, 189, 248, 0.16), rgba(14, 165, 233, 0.04));
  border: 1px solid rgba(56, 189, 248, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  margin-bottom: 20px;
  animation: gentlePulse 2s ease-in-out infinite;
}
@keyframes gentlePulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.18); }
  50% { box-shadow: 0 0 0 10px rgba(56, 189, 248, 0); }
}
.loader-title {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}
.loader-subtitle {
  font-size: 12.5px;
  color: var(--text-tertiary);
  margin-top: 4px;
  margin-bottom: 22px;
}
.loader-progress-track {
  width: 220px;
  height: 2px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  overflow: hidden;
}
.loader-progress-bar {
  width: 0%;
  height: 100%;
  background: var(--accent);
  transition: width 0.25s var(--ease-out);
}
.loader-status-text {
  font-size: 10.5px;
  font-family: var(--font-mono);
  color: var(--text-secondary);
  margin-top: 12px;
  letter-spacing: 0.02em;
}

body.clean-mode #top-bar,
body.clean-mode #top-tools,
body.clean-mode #bottom-dock,
body.clean-mode #selection-hud,
body.clean-mode #medical-inspector {
  opacity: 0 !important;
  pointer-events: none !important;
}
#exit-clean-btn {
  position: fixed;
  top: max(14px, env(safe-area-inset-top));
  right: max(var(--edge), env(safe-area-inset-right));
  z-index: 90;
  display: none;
  pointer-events: auto;
  height: 36px;
  padding: 0 14px;
  border-radius: var(--radius-full);
  background: var(--surface-2);
  border: 1px solid var(--border-default);
  color: var(--text-primary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  align-items: center;
  gap: 6px;
  box-shadow: var(--shadow-float);
}
body.clean-mode #exit-clean-btn { display: inline-flex; }

#webgl-lost-banner {
  position: fixed;
  inset: 0;
  background: rgba(8, 10, 15, 0.96);
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  z-index: 200;
  padding: 24px;
  text-align: center;
}
#webgl-lost-banner.visible { display: flex; }
.restore-btn {
  margin-top: 8px;
  height: 40px;
  padding: 0 18px;
  border-radius: var(--radius-full);
  border: 1px solid var(--accent-border);
  background: var(--accent-dim);
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

/* ── Neurovascular Atlas Studio Panel ── */
#nv-hud-panel {
  position: fixed;
  top: 68px;
  left: 72px;
  width: 292px;
  max-height: calc(100dvh - 196px);
  background: rgba(12, 15, 22, 0.90);
  backdrop-filter: blur(26px) saturate(175%);
  -webkit-backdrop-filter: blur(26px) saturate(175%);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  box-shadow: var(--shadow-popover);
  color: var(--text-primary);
  z-index: 48;
  display: none;
  flex-direction: column;
  overflow: hidden;
}
#nv-hud-panel.visible { display: flex; }
.nv-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-bottom: 1px solid var(--border-subtle);
}
.nv-title-box {
  display: flex;
  align-items: center;
  gap: 10px;
}
.nv-icon {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--accent-dim);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.nv-title { font-size: 12.5px; font-weight: 600; color: var(--text-primary); letter-spacing: -0.01em; }
.nv-sub { font-size: 10.5px; color: var(--text-tertiary); font-family: var(--font-mono); }
.nv-body {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(255,255,255,0.14) transparent;
}
.nv-sec-label {
  font-size: 9.5px;
  font-family: var(--font-mono);
  font-weight: 600;
  color: var(--text-tertiary);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nv-chip-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.nv-sub-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--border-subtle);
  background: rgba(255,255,255,0.03);
  color: var(--text-tertiary);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.14s ease;
}
.nv-sub-btn:hover { color: var(--text-secondary); background: var(--surface-3); }
.nv-sub-btn.active {
  color: var(--text-primary);
  background: rgba(255,255,255,0.08);
  border-color: var(--border-default);
}
.nv-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  opacity: 0.35;
}
.nv-sub-btn.active .nv-dot { opacity: 1; }
.nv-control-card {
  background: rgba(255,255,255,0.025);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.nv-bpm-readout {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  color: #34d399;
}
.nv-bpm-presets {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
}
.nv-mini-btn {
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--border-subtle);
  background: rgba(255,255,255,0.03);
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.14s ease;
}
.nv-mini-btn:hover { background: var(--surface-hover); color: var(--text-primary); }
.nv-mini-btn.active {
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(16, 185, 129, 0.42);
  color: #6ee7b7;
}
.nv-seg {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3px;
  padding: 3px;
  background: rgba(0,0,0,0.28);
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
}
.nv-seg-btn {
  height: 27px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--text-tertiary);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.14s ease;
}
.nv-seg-btn.active {
  background: var(--accent-dim);
  color: #7dd3fc;
  box-shadow: inset 0 0 0 1px var(--accent-border);
}
.nv-preset-btn {
  height: 27px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid var(--border-subtle);
  background: rgba(255,255,255,0.035);
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.14s ease;
}
.nv-preset-btn:hover {
  background: var(--accent-dim);
  border-color: var(--accent-border);
  color: #e0f2fe;
}
#nv-panel-btn.active {
  color: var(--accent);
  background: var(--accent-dim);
  border-color: var(--accent-border);
}
@media (max-width: 768px) {
  /* Keep NV panel comfortably scrollable on phones */
  #nv-hud-panel {
    top: auto;
    left: max(10px, env(safe-area-inset-left));
    right: max(10px, env(safe-area-inset-right));
    bottom: calc(max(10px, env(safe-area-inset-bottom)) + 52px);
    width: auto;
    max-height: 58dvh;
    z-index: 65;
  }
  .nv-sub-btn, .nv-preset-btn { height: 34px; font-size: 11.5px; }
  .nv-mini-btn, .nv-seg-btn { height: 34px; }
  .nv-body { -webkit-overflow-scrolling: touch; }
}

@media (hover: none) {
  #hover-tooltip { display: none !important; }
}

/* ══════════════════════════════════════════════════════════════
   7. RESPONSIVE BREAKPOINTS (Tablet & Mobile Studio)
   ══════════════════════════════════════════════════════════════ */
@media (max-width: 1180px) {
  #top-bar {
    grid-template-columns: auto 1fr;
    gap: 8px;
  }
  #system-tabs {
    grid-column: 1 / -1;
    order: 3;
    justify-self: center;
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }
  #system-tabs::-webkit-scrollbar { display: none; }
  .brand-subtitle { display: none; }
  .dock-card {
    padding: 8px 12px;
    gap: 12px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .dock-divider { display: none; }
}

@media (max-width: 768px) {
  #top-bar {
    top: max(8px, env(safe-area-inset-top));
    left: max(10px, env(safe-area-inset-left));
    right: max(10px, env(safe-area-inset-right));
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .brand-badge {
    padding: 4px 10px 4px 5px;
    gap: 7px;
  }
  .brand-icon { width: 24px; height: 24px; }
  .brand-title { font-size: 12px; }
  .brand-tag, .brand-subtitle { display: none; }

  #top-right {
    flex: 1;
    justify-content: flex-end;
    min-width: 0;
    gap: 6px;
  }
  #search-container {
    flex: 1;
    max-width: 210px;
    min-width: 120px;
  }
  #search-input {
    width: 100%;
    height: 36px;
    font-size: 16px; /* prevents iOS auto-zoom */
    padding: 0 12px 0 32px;
  }
  #search-input:focus {
    width: 100%;
  }
  .search-kbd { display: none; }
  #search-results {
    position: fixed;
    top: calc(max(8px, env(safe-area-inset-top)) + 48px);
    left: max(10px, env(safe-area-inset-left));
    right: max(10px, env(safe-area-inset-right));
    width: auto;
    max-height: 48dvh;
  }
  .search-item {
    min-height: 44px;
    padding: 10px 12px;
  }
  .utility-cluster {
    padding: 2px;
  }
  .icon-util-btn {
    width: 32px;
    height: 32px;
  }

  #system-tabs {
    width: 100%;
    justify-content: flex-start;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding: 3px;
    border-radius: var(--radius-md);
  }
  .sys-tab {
    flex-shrink: 0;
    height: 32px;
    padding: 0 11px;
    font-size: 11.5px;
    border-radius: 7px;
  }

  /* Left tool rail becomes a compact top horizontal chip bar on mobile */
  #top-tools {
    position: fixed;
    top: calc(max(8px, env(safe-area-inset-top)) + 88px);
    left: max(10px, env(safe-area-inset-left));
    right: max(10px, env(safe-area-inset-right));
    transform: none;
    flex-direction: row;
    align-items: center;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding: 4px;
    border-radius: var(--radius-md);
    gap: 4px;
  }
  #top-tools::-webkit-scrollbar { display: none; }
  #system-tabs, #top-tools, #angle-dock {
    -webkit-mask-image: linear-gradient(to right, #000 90%, transparent 100%);
    mask-image: linear-gradient(to right, #000 90%, transparent 100%);
  }
  @media (max-width: 480px) {
    .brand-text-col { display: none; }
    .brand-badge { padding: 4px; }
    #search-container { max-width: none; }
  }
  .tool-btn {
    width: auto;
    height: 34px;
    padding: 0 10px;
    gap: 6px;
    flex-shrink: 0;
    border-radius: 7px;
  }
  .tool-label { display: inline; }
  .tool-live-dot {
    position: static;
    width: 5px;
    height: 5px;
    order: -1;
    display: none;
  }
  #pulse-btn.active .tool-live-dot { display: inline-block; }
  .rail-divider {
    width: 1px;
    height: 18px;
    margin: 0 2px;
    flex-shrink: 0;
  }
  .unhide-count {
    position: static;
    margin-left: 2px;
  }

  /* Bottom console collapses cleanly on mobile */
  #bottom-dock {
    left: max(10px, env(safe-area-inset-left));
    right: max(10px, env(safe-area-inset-right));
    bottom: max(10px, env(safe-area-inset-bottom));
    transform: none;
    max-width: none;
    align-items: stretch;
    gap: 6px;
  }
  .angle-row-wrap {
    width: 100%;
    gap: 6px;
  }
  #angle-dock {
    flex: 1;
    min-width: 0;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  #angle-dock::-webkit-scrollbar { display: none; }
  .angle-btn {
    flex-shrink: 0;
    padding: 6px 10px;
    font-size: 11px;
    min-height: 30px;
  }
  #mobile-dock-toggle {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    flex-shrink: 0;
  }
  .dock-card {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 12px 14px;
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
    height: 6px;
    grid-column: 1 / -1;
    order: 3;
  }
  .hud-slider::-webkit-slider-thumb { width: 22px; height: 22px; }
  .hud-slider::-moz-range-thumb { width: 22px; height: 22px; }
  .hud-badge { justify-self: end; }
  .system-toggles {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .system-toggles::-webkit-scrollbar { display: none; }
  .sys-toggle-btn {
    flex-shrink: 0;
    height: 36px;
    padding: 0 11px;
  }

  /* Contextual Selection Bar */
  #selection-hud {
    left: max(10px, env(safe-area-inset-left));
    right: max(10px, env(safe-area-inset-right));
    bottom: calc(max(10px, env(safe-area-inset-bottom)) + 48px);
    transform: translateY(14px);
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding: 10px 12px;
    max-width: none;
  }
  #selection-hud.visible { transform: translateY(0); }
  .sel-title-group {
    border-right: none;
    border-bottom: 1px solid var(--border-subtle);
    padding-right: 0;
    padding-bottom: 6px;
    max-width: none;
  }
  .sel-actions {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .sel-actions::-webkit-scrollbar { display: none; }
  .sel-btn {
    flex-shrink: 0;
    height: 36px;
    padding: 0 12px;
  }

  /* Mobile Inspector Bottom Sheet */
  #medical-inspector {
    top: auto;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    max-height: 58dvh;
    border-radius: 20px 20px 0 0;
    border-left: none;
    border-right: none;
    border-bottom: none;
    padding-bottom: env(safe-area-inset-bottom);
    transform: translateY(105%);
    z-index: 70;
  }
  #medical-inspector.visible { transform: translateY(0); }
  .insp-drag-handle { display: block; }
  .insp-header { padding: 8px 16px 12px; }
  .insp-name { font-size: 17px; }
  .insp-close { width: 36px; height: 36px; }
  .insp-body {
    padding: 12px 16px 20px;
    -webkit-overflow-scrolling: touch;
  }
  .oiia-grid {
    grid-template-columns: 74px 1fr;
  }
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
  <div class="loader-emblem" aria-hidden="true">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2L4 20h3.5l1.6-4h5.8l1.6 4H20L12 2z"/>
      <path d="M10.1 13l1.9-5 1.9 5"/>
    </svg>
  </div>
  <div class="loader-title">Anatomy Atlas</div>
  <div class="loader-subtitle">Preparing 3D dissection studio</div>
  <div class="loader-progress-track">
    <div class="loader-progress-bar" id="load-bar"></div>
  </div>
  <div class="loader-status-text" id="load-msg">Initializing shaders...</div>
</div>

<!-- TOP NAVIGATION BAR -->
<header id="top-bar">
  <div class="hud-pill brand-badge" id="brand-btn" role="button" tabindex="0" title="Reset camera & selection">
    <div class="brand-icon" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3l7 18-3.4-1.6L12 10l-3.6 9.4L5 21l7-18z"/>
      </svg>
    </div>
    <div class="brand-text-col">
      <div class="brand-title">Anatomy Atlas <span class="brand-tag">PRO</span></div>
      <div class="brand-subtitle">3D Dissection Studio</div>
    </div>
  </div>

  <nav class="hud-pill" id="system-tabs" aria-label="Anatomical systems">
    <button type="button" class="sys-tab active" data-system="composite" title="All Anatomical Systems">All</button>
    <button type="button" class="sys-tab" data-system="skeleton" title="Skeletal System"><span class="sys-dot" style="background:var(--sem-bone)"></span>Skeleton</button>
    <button type="button" class="sys-tab" data-system="muscles" title="Muscular System"><span class="sys-dot" style="background:var(--sem-muscle)"></span>Muscles</button>
    <button type="button" class="sys-tab" data-system="visceral" title="Visceral Organs"><span class="sys-dot" style="background:var(--sem-organ)"></span>Organs</button>
    <button type="button" class="sys-tab" data-system="vascular" title="Cardiovascular System"><span class="sys-dot" style="background:var(--sem-vessel)"></span>Vascular</button>
    <button type="button" class="sys-tab" data-system="nervous" title="Nervous System"><span class="sys-dot" style="background:var(--sem-nerve)"></span>Nervous</button>
  </nav>

  <div id="top-right">
    <div id="search-container">
      <span id="search-icon" aria-hidden="true">
        <svg class="svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>
      </span>
      <input type="text" id="search-input" placeholder="Search anatomy..." autocomplete="off" aria-label="Search anatomical structures" />
      <span class="search-kbd" aria-hidden="true">⌘K</span>
      <div id="search-results" role="listbox"></div>
    </div>

    <div class="hud-pill utility-cluster">
      <button type="button" class="icon-util-btn" id="clean-view-btn" title="Focus Mode (Hide UI)" aria-label="Hide interface for unobstructed view">
        <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
        </svg>
      </button>
      <button type="button" class="icon-util-btn" id="reload-btn" title="Reload Atlas" aria-label="Reload atlas">
        <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>
        </svg>
      </button>
    </div>
  </div>
</header>

<!-- LEFT SURGICAL TOOL RAIL -->
<aside class="hud-pill" id="top-tools" aria-label="Dissection tools">
  <button type="button" class="tool-btn active" id="pulse-btn" data-tooltip="Arterial Pulse (75 BPM)" aria-label="Toggle Arterial Blood Flow Pulse">
    <span class="tool-live-dot" aria-hidden="true"></span>
    <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
    <span class="tool-label">Pulse</span>
  </button>

  <button type="button" class="tool-btn" id="scalpel-btn" data-tooltip="Surgical Scalpel" aria-label="Toggle Surgical Scalpel Dissection">
    <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="m14.5 6.5 3 3"/><path d="M4 20l4.5-1 10-10a2.12 2.12 0 1 0-3-3l-10 10L4 20z"/>
    </svg>
    <span class="tool-label">Scalpel</span>
  </button>

  <button type="button" class="tool-btn" id="nv-panel-btn" data-tooltip="Neurovascular Map" aria-label="Toggle Neurovascular Atlas Controls">
    <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="19" r="2.2"/>
      <path d="M12 7.2V12m0 0L7 17.2m5-5.2 5 5.2"/>
    </svg>
    <span class="tool-label">Map</span>
  </button>

  <button type="button" class="tool-btn" id="mpr-btn" data-tooltip="CT / MRI Slices" aria-label="Toggle CT/MRI Multi-Planar Slices">
    <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>
    </svg>
    <span class="tool-label">Slices</span>
  </button>

  <div class="rail-divider" aria-hidden="true"></div>

  <button type="button" class="tool-btn" id="ghost-toggle-btn" data-tooltip="Ghost Mode" aria-label="Toggle Ghost Mode">
    <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3" stroke-dasharray="2 2"/>
    </svg>
    <span class="tool-label">Ghost</span>
  </button>

  <button type="button" class="tool-btn" id="autorotate-btn" data-tooltip="Auto-Orbit" aria-label="Toggle 360 degree auto rotation">
    <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>
    </svg>
    <span class="tool-label">Orbit</span>
  </button>

  <button type="button" class="tool-btn unhide-btn" id="unhide-all-btn" data-tooltip="Restore Hidden" aria-label="Restore all hidden anatomical structures">
    <svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
    </svg>
    <span class="tool-label">Restore</span>
    <span class="unhide-count" id="hidden-count-badge">0</span>
  </button>
</aside>

<button type="button" id="exit-clean-btn" aria-label="Exit focus mode">
  <svg class="svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 6 6 18M6 6l12 12"/>
  </svg>
  Exit Focus Mode
</button>

<!-- BOTTOM STUDIO CONSOLE -->
<div id="bottom-dock" class="mobile-collapsed">
  <div class="angle-row-wrap">
    <div id="angle-dock" role="group" aria-label="Camera views">
      <button type="button" class="angle-btn active" data-cam="anterior">Anterior</button>
      <button type="button" class="angle-btn" data-cam="posterior">Posterior</button>
      <button type="button" class="angle-btn" data-cam="left">Left</button>
      <button type="button" class="angle-btn" data-cam="right">Right</button>
      <button type="button" class="angle-btn" data-cam="thorax">Thorax</button>
      <button type="button" class="angle-btn" data-cam="abdomen">Abdomen</button>
      <button type="button" class="angle-btn" data-cam="pelvis">Pelvis</button>
      <button type="button" class="angle-btn" data-cam="head">Head</button>
    </div>
    <button type="button" id="mobile-dock-toggle" aria-expanded="false">Controls ▲</button>
  </div>

  <div class="dock-card">
    <div class="slider-box">
      <label class="slider-label" for="dissect-slider">Dissect</label>
      <input type="range" id="dissect-slider" class="hud-slider" min="0" max="3" step="1" value="3" />
      <div class="hud-badge" id="dissect-badge">Full Musculature</div>
    </div>

    <div class="dock-divider" aria-hidden="true"></div>

    <div class="slider-box">
      <label class="slider-label" for="explode-slider">Explode</label>
      <input type="range" id="explode-slider" class="hud-slider" min="0" max="100" step="1" value="0" />
      <div class="hud-badge explode" id="explode-badge">Resting (0cm)</div>
    </div>

    <div class="dock-divider" aria-hidden="true"></div>

    <div class="system-toggles" role="group" aria-label="Layer visibility toggles">
      <button type="button" class="sys-toggle-btn active bone-tog" data-layer="bones"><span class="layer-dot"></span>Bone</button>
      <button type="button" class="sys-toggle-btn active muscle-tog" data-layer="muscles"><span class="layer-dot"></span>Muscle</button>
      <button type="button" class="sys-toggle-btn active organ-tog" data-layer="organs"><span class="layer-dot"></span>Organs</button>
      <button type="button" class="sys-toggle-btn active vessel-tog" data-layer="vessels"><span class="layer-dot"></span>Vessels</button>
      <button type="button" class="sys-toggle-btn active nerve-tog" data-layer="nerves"><span class="layer-dot"></span>Nerves</button>
    </div>
  </div>
</div>

<!-- CONTEXTUAL SELECTION BAR -->
<div id="selection-hud" role="region" aria-label="Selected structure actions">
  <div class="sel-title-group">
    <div class="sel-name" id="hud-sel-name">Structure</div>
    <div class="sel-meta" id="hud-sel-meta">Anatomical System</div>
  </div>
  <div class="sel-actions">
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

<!-- RIGHT EDITORIAL MEDICAL INSPECTOR -->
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
        <div class="nv-sub" id="nv-stats-label">291 vessels &amp; nerves</div>
      </div>
    </div>
    <button type="button" class="insp-close" id="nv-btn-close" aria-label="Close neurovascular panel">
      <svg class="svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>
  </div>

  <div class="nv-body">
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
      <div class="nv-sec-label" style="margin-bottom:0;"><span>Neural Impulse Flow</span></div>
      <div class="nv-seg" role="group" aria-label="Neural action potential mode">
        <button type="button" class="nv-seg-btn" data-impulse="off">Off</button>
        <button type="button" class="nv-seg-btn active" data-impulse="motor">Motor →</button>
        <button type="button" class="nv-seg-btn" data-impulse="sensory">← Sensory</button>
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
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { getMuscleOI, getMusclesByBone } from './muscle_oi_module.js?v=3.0';
import { CrossSectionEngine } from './cross_section_engine.js?v=3.0';
import { ArterialPulseEngine } from './arterial_pulse_engine.js?v=3.0';
import { SurgicalScalpelEngine } from './surgical_scalpel_engine.js?v=3.0';
import { buildNeurovascularSystem, NEUROVASCULAR_SUBLAYERS } from './neurovascular_system.js?v=3.0';
import { 
  computeWeldedSmoothNormals, 
  taubinSmoothGeometry, 
  buildOrganicTube 
} from './geometry_smoother.js?v=3.0';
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
camera.position.set(0, initialAspect < 0.8 ? 1.12 : 1.04, (initialAspect < 0.8 ? 2.85 : 3.22) * initialDistScale);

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
controls.target.set(0, initialAspect < 0.8 ? 0.95 : 0.86, 0);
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
      closeCompetingMobilePanels('scalpel');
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
  loadMsg.textContent = 'Mounting 826 Photorealistic Anatomical Structures...';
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
    loadMsg.textContent = 'Calibrating Multi-Layer Muscle Physics...';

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
    const totalCount = neurovascularSystem.stats.total ?? neurovascularSystem.stats.totalMeshes ?? 0;
    statsLabel.textContent = `${totalCount} vessels & nerves`;
  }
  // Add friendly "Circle of Willis" search alias if not already indexed
  if (!searchableItems.some(i => i.name.toLowerCase().includes('circle of willis'))) {
    const willisMesh = allInteractiveMeshes.find(m => /anterior communicating|cerebral artery|basilar/i.test(m.userData?.name || ''));
    if (willisMesh) {
      searchableItems.push({ name: 'Circle of Willis (Cerebral Arterial Circle)', system: 'Cardiovascular System', type: 'vessel', mesh: willisMesh });
    }
  }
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
        closeCompetingMobilePanels('nv');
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

  // Build sub-layer toggle chips
  const renderSubChips = () => {
    if (vascWrap) vascWrap.innerHTML = '';
    if (nervWrap) nervWrap.innerHTML = '';
    NEUROVASCULAR_SUBLAYERS.forEach(sl => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nv-sub-btn' + (nvSubLayerState[sl.id] ? ' active' : '');
      btn.dataset.sublayer = sl.id;
      btn.innerHTML = `<span class="nv-dot" style="background:${sl.color}"></span>${escapeHtml(sl.label)}`;
      btn.addEventListener('click', () => {
        nvSubLayerState[sl.id] = !nvSubLayerState[sl.id];
        btn.classList.toggle('active', nvSubLayerState[sl.id]);
        // Auto-enable parent layer when toggling a sublayer on
        if (nvSubLayerState[sl.id]) {
          if (sl.group === 'vascular') layerVisibilityState.vessels = true;
          if (sl.group === 'nervous') layerVisibilityState.nerves = true;
          document.querySelectorAll('.sys-toggle-btn').forEach(b => {
            b.classList.toggle('active', !!layerVisibilityState[b.dataset.layer]);
          });
        }
        applyVisibility();
      });
      if (sl.group === 'vascular' && vascWrap) vascWrap.appendChild(btn);
      if (sl.group === 'nervous' && nervWrap) nervWrap.appendChild(btn);
    });
  };
  window._syncNvSubChips = () => {
    document.querySelectorAll('.nv-sub-btn').forEach(b => {
      b.classList.toggle('active', !!nvSubLayerState[b.dataset.sublayer]);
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
      chip.addEventListener('click', () => {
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
  } else if ((isGhostMode || tracePathMode) && selectedMesh) {
    const selSub = selectedMesh.userData?.subLayer;
    allInteractiveMeshes.forEach(mesh => {
      if (mesh.visible) {
        if (mesh === selectedMesh) {
          mesh.material = mesh.userData.originalMaterial;
        } else if (tracePathMode && selSub && mesh.userData?.subLayer === selSub && (mesh.userData?.type === 'vessel' || mesh.userData?.type === 'nerve')) {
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
    // Clear trace mode when switching top system tabs
    tracePathMode = false;
    const np = document.getElementById('nv-hud-panel');
    const nb = document.getElementById('nv-panel-btn');
    if ((sys === 'vascular' || sys === 'nervous') && !isMobileViewport()) {
      if (np) np.classList.add('visible');
      if (nb) nb.classList.add('active');
    } else if (sys !== 'vascular' && sys !== 'nervous') {
      if (np) np.classList.remove('visible');
      if (nb) nb.classList.remove('active');
    }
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
    const nvp = document.getElementById('nv-hud-panel'); if (nvp) nvp.classList.remove('visible');
    const nvb = document.getElementById('nv-panel-btn'); if (nvb) nvb.classList.remove('active');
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
  tracePathMode = false;
  isGhostMode = false;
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
  explodeBadge.textContent = 'Resting (0cm)';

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
document.getElementById('action-hide').addEventListener('click', () => {
  if (!selectedMesh) return;
  hideStructure(selectedMesh);
});

document.getElementById('action-ghost').addEventListener('click', () => {
  isGhostMode = !isGhostMode;
  document.getElementById('ghost-toggle-btn').classList.toggle('active', isGhostMode);
  applyVisibility();
});

const traceActionBtn = document.getElementById('action-trace-path');
if (traceActionBtn) {
  traceActionBtn.addEventListener('click', () => {
    if (!selectedMesh) return;
    tracePathMode = !tracePathMode;
    isGhostMode = tracePathMode;
    traceActionBtn.classList.toggle('active', tracePathMode);
    traceActionBtn.textContent = tracePathMode ? 'Exit Trace' : 'Trace Path';
    const ghostBtn = document.getElementById('ghost-toggle-btn');
    if (ghostBtn) ghostBtn.classList.toggle('active', isGhostMode);
    if (tracePathMode) zoomToMesh(selectedMesh);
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

    let descHtml = data.description ? `<p>${data.description.replace(/\\n\\n/g, '<br><br>')}</p>` : '<p>High-resolution anatomical mesh from Z-Anatomy atlas.</p>';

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
  anterior: { pos: new THREE.Vector3(0, 1.04, 3.22), target: new THREE.Vector3(0, 0.86, 0) },
  posterior: { pos: new THREE.Vector3(0, 1.04, -3.22), target: new THREE.Vector3(0, 0.86, 0) },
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

// Keyboard shortcuts: Cmd/Ctrl+K or '/' focuses search, Escape dismisses overlays
window.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  } else if (e.key === '/' && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  } else if (e.key === 'Escape') {
    searchResults.classList.remove('visible');
    searchInput.blur();
    document.getElementById('medical-inspector').classList.remove('visible');
    if (document.body.classList.contains('clean-mode')) {
      document.body.classList.remove('clean-mode');
    }
  }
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
