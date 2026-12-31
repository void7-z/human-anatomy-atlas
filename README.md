# 🫀 3D Photorealistic Human Anatomy Atlas & Virtual Dissection Suite

Explore a 3D human body, follow nerves and blood vessels, and practice virtual dissection in the [interactive atlas](https://void7-z.github.io/human-anatomy-atlas/). The model is an educational illustration. It has not been clinically validated.

![Anatomy Atlas](https://img.shields.io/badge/WebGL-Three.js_r160-38bdf8?style=for-the-badge&logo=three.js)
![Medical Education](https://img.shields.io/badge/Medical_Curriculum-USMLE_Step_1-ef4444?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Live_Production-10b981?style=for-the-badge)

---

## Run the atlas

Serve the project directory over HTTP with `python3 -m http.server 8080 --bind 127.0.0.1`, then open [the atlas](http://127.0.0.1:8080/). Use a current browser with WebGL enabled. No package install or build step is required.

### Study controls

- Open the model controls at the upper left. Under **Dissection**, use **Depth** to peel back muscle layers or **Explode** to separate them. Choose **Scalpel** on the right to make a cut.
- Select a body system to apply a preset. Use the eye beside a system to change just that layer.
- Select a label or tap a pin on small screens to inspect a landmark. **Show labels** toggles these guides. The labels cover selected landmarks. You can still select structures directly on the model.
- Press `/` or `Cmd/Ctrl + K` to search. Use the arrow keys and Enter to open a result in isolation. **Exit Isolate** restores its surroundings.
- Choose **Save** on a selection to revisit it from **Saved**. Bookmarks stay in the current browser for this site. If browser storage is disabled, they last for the session.
- The guide in the header lists navigation controls. Focus mode hides the interface until you press Escape or use **Exit focus mode**.

### Explore the nervous and vascular systems

Choose **Nervous** or **Vascular** for a full-body view. Open **Map** to filter structures, show organ outlines, adjust animation or select a regional view. Search for a structure such as *Left Sciatic Nerve* and use the inspector to follow its connections. **Trace Path** highlights the route toward its origin or collecting vessel. On a phone, close the inspector to see the trace controls.

The atlas includes **981 neural structures** and **547 vascular structures**. Of the **1,829 links**, 1,815 connect at shared points on the model. The other 14 represent functional relationships across a gap. They appear separately in the inspector and do not create a continuous tube in a trace. Branch hierarchy and animation illustrate relationships and do not establish the direction of every signal or flow.

- The [neural map and sources](neural_sources.md) cover central pathways, 12 pairs of cranial nerves, 31 paired spinal levels, major plexuses and selected peripheral and autonomic branches.
- The [vascular map and sources](vascular_sources.md) cover systemic arteries and venous return, pulmonary circulation, coronary vessels and the hepatic portal system.

Routes, positions and diameters are schematic. Some paths may overlap nearby bones. Fine terminal branches, capillaries, individual axons and anatomical variants are outside the scope of this model.

### Maintaining the viewer

`generate_photorealistic_atlas.py` contains the HTML template and scene logic. Run it to regenerate `index.html` after changing the template. The interface also uses `atlas.css` and `atlas-ui.js`. Deploy these alongside the existing scripts, `models/`, `draco/`, and `assets/`.

Use Node.js 22.12 or later to run the checks from the repository root. Both use the same local Three.js build as the browser.

```sh
node tests/pathway-audit.mjs
node tests/pulse-dissection.mjs
```

The pathway audit checks geometry, junctions, reachability, trace results and search compatibility with 291 original names. The second check exercises pulse timing, scalpel assembly, incision, undo and restitching.

The local assets include Three.js 0.160.0 with OrbitControls, GLTFLoader and DRACOLoader, a subset of Lucide icons, and the Inter variable font. Their licenses are in `assets/`. The system thumbnails are generated illustrations for navigation.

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
- Instant autocomplete search across **2,300+ structures**.
- Selected structures include Latin names, regional details, supply, drainage, innervation and clinical notes.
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
