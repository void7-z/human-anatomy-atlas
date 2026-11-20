# 🫀 3D Photorealistic Human Anatomy Atlas & Virtual Dissection Suite

An interactive, clinically accurate 3D Human Anatomy Atlas built with Three.js, Draco geometry compression, and USMLE medical curriculum standards. Features real-time physiological simulations, multi-planar reconstruction (CT/MRI slices), interactive surgical scalpel dissection, and a comprehensive database of 850+ anatomical structures.

![Anatomy Atlas](https://img.shields.io/badge/WebGL-Three.js_r160-38bdf8?style=for-the-badge&logo=three.js)
![Medical Education](https://img.shields.io/badge/Medical_Curriculum-USMLE_Step_1-ef4444?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Live_Production-10b981?style=for-the-badge)

---

## 🚀 Key Features

### 1. 🧬 Multi-Layer Musculoskeletal & Visceral Systems
- **269 Articulated Bones:** Complete axial and appendicular skeleton.
- **557 Detailed Muscle Meshes:** Multi-layer muscular anatomy categorized by superficial, intermediate, and deep strata with distinct physiological red shades and glistening collagenous tendon terminations.
- **Complete Visceral Organs:** Photorealistic 3D models of Brain, Heart, Lungs, Kidneys, Liver, Stomach, Spleen, Pancreas, Gallbladder, Urinary Bladder, and Large & Small Intestine.
- **Cardiovascular & Neural Networks:** Systemic arterial tree (Aorta, Carotids, Brachial, Femoral), venous drainage (IVC, SVC, Jugular, Great Saphenous), and peripheral nervous pathways (Spinal Cord, Sciatic nerves).

### 2. 🩺 Interactive Surgical Scalpel Engine (Virtual Dissection)
- Procedural **No. 10 Bard-Parker surgical blade and handle** with real-time 3D anatomical surface tracking.
- Authentic $45^\circ$ tissue parting posture and smooth incision path tracing.
- Excises superficial muscle layers upon completing an incision stroke, revealing deep visceral and skeletal structures beneath.
- Web Audio API procedural tissue parting and restitching audio synthesizer (0 external sound assets).
- Real-time Dissection HUD with Layer counter, Incision Length (cm), Undo Cut, and Restitch All.

### 3. 💓 Physiological Arterial Blood Flow Pulse (75 BPM)
- High-fidelity **Wiggers diagram** hemodynamics synchronized with cardiac ejection.
- Realistic Windkessel compliance radial dilation along the arterial tree.
- Longitudinal arterial perfusion wave propagating from aortic root to peripheral branches.
- Real-time cardiac cycle synchronization: ventricular contraction synchronized with systolic ejection.

### 4. ✂️ Multi-Planar Reconstruction (CT/MRI Slices)
- Real-time WebGL local clipping planes for cross-sectional medical imaging.
- Interactive **Axial (Transverse)**, **Sagittal**, and **Coronal (Frontal)** cross-section planes with depth adjustment.

### 5. 🔍 Clinical USMLE Medical Curator & Search
- Instant autocomplete search across **850+ structures**.
- Full Terminologia Anatomica nomenclature, regional localization, arterial supply, venous drainage, innervation, histology, and USMLE high-yield clinical pearls.
- Muscle **Origin & Insertion (O&I)** visualizer: dynamic 3D origin/insertion anchors, connecting dashed arc, and "Isolate with Bones" mode.

---

## 🛠️ Technology Stack
- **Rendering:** Three.js (WebGL 2.0 / WebGL 1.0)
- **Geometry Compression:** Google Draco 3D Compression (`.wasm`)
- **Shaders:** GLSL custom vertex & fragment shaders (`onBeforeCompile`)
- **Audio:** Web Audio API Procedural Synthesizer
- **Deployment:** GitHub Pages (Static zero-config hosting)

---

## 📄 License
MIT License. Created for medical students, healthcare professionals, educators, and anatomy researchers.
