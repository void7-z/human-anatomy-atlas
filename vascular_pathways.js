export function mapVascular({ THREE, addTube, registerMesh, bothSides, mirrorPts, materials, ganglionGeo, SPINE, LANDMARKS, hx, hy, hz, link }) {
  /* ═══════════════════════════════════════════════════════════════════════════
     1. SYSTEMIC ARTERIES (`subLayer: 'arteries'`, animated by ArterialPulseEngine)
     ═══════════════════════════════════════════════════════════════════════════ */
  const A = materials.artery;

  // Aorta (Ascending -> Arch -> Descending Thoracic -> Abdominal)
  addTube(
    [[hx - 0.006, hy + 0.015, hz + 0.004], [0.004, 1.338, 0.022], [-0.004, 1.364, 0.014]],
    0.0115, 0.011, A,
    { name: 'Ascending Aorta', subLayer: 'arteries', region: 'Thorax', description: 'Emerges from left ventricle giving rise to right and left coronary arteries.' },
    10, 10
  );

  addTube(
    [[-0.004, 1.364, 0.014], [-0.002, 1.384, 0.002], [0.008, 1.386, -0.018], [0.014, 1.368, -0.036]],
    0.011, 0.0102, A,
    { name: 'Aortic Arch', subLayer: 'arteries', region: 'Thorax', description: 'Curves posteriorly and left over the pulmonary trunk; gives brachiocephalic, L common carotid, and L subclavian.' },
    14, 10
  );

  addTube(
    [[0.014, 1.368, -0.036], [0.013, 1.320, -0.044], [0.010, 1.265, -0.042], [0.006, 1.210, -0.035], [0.003, 1.170, -0.025]],
    0.0102, 0.0088, A,
    { name: 'Descending Thoracic Aorta', subLayer: 'arteries', region: 'Thorax', description: 'Courses anterior-left of thoracic vertebrae T4-T12 through the aortic hiatus.' },
    18, 10
  );

  addTube(
    [[0.003, 1.170, -0.025], [0.002, 1.104, -0.015], [0.002, 1.060, -0.010], [0.002, 1.015, -0.009]],
    0.0088, 0.0074, A,
    { name: 'Abdominal Aorta', subLayer: 'arteries', region: 'Abdomen', description: 'Extends from T12 aortic hiatus to L4 bifurcation into common iliac arteries.' },
    16, 10
  );

  // Coronary Arteries hugging heart surface
  addTube(
    [[hx - 0.008, hy + 0.016, hz + 0.018], [hx - 0.022, hy + 0.006, hz + 0.024], [hx - 0.028, hy - 0.014, hz + 0.018], [hx - 0.012, hy - 0.030, hz - 0.004]],
    0.0020, 0.0011, A,
    { name: 'Right Coronary Artery (RCA)', subLayer: 'arteries', side: 'right', region: 'Heart', description: 'Follows right atrioventricular groove supplying SA node, RV, and inferior LV.' },
    14, 8
  );
  addTube(
    [[hx + 0.002, hy + 0.016, hz + 0.016], [hx + 0.014, hy + 0.014, hz + 0.022]],
    0.0022, 0.0020, A,
    { name: 'Left Main Coronary Artery (LCA)', subLayer: 'arteries', side: 'left', region: 'Heart', description: 'Short trunk bifurcating into LAD and LCx coronary arteries.' },
    8, 8
  );
  addTube(
    [[hx + 0.014, hy + 0.014, hz + 0.022], [hx + 0.022, hy - 0.006, hz + 0.030], [hx + 0.026, hy - 0.026, hz + 0.028], [hx + 0.022, hy - 0.042, hz + 0.020]],
    0.0019, 0.0009, A,
    { name: 'Left Anterior Descending Artery (LAD)', subLayer: 'arteries', side: 'left', region: 'Heart', description: 'Runs in anterior interventricular sulcus supplying anterior LV and septum.' },
    14, 8
  );
  addTube(
    [[hx + 0.014, hy + 0.014, hz + 0.022], [hx + 0.030, hy + 0.006, hz + 0.010], [hx + 0.032, hy - 0.010, hz - 0.010], [hx + 0.016, hy - 0.020, hz - 0.022]],
    0.0017, 0.0009, A,
    { name: 'Left Circumflex Artery (LCx)', subLayer: 'arteries', side: 'left', region: 'Heart', description: 'Curves around left atrioventricular groove supplying lateral and posterior LV.' },
    14, 8
  );

  // Great Vessels of Aortic Arch
  addTube(
    [[-0.002, 1.383, 0.004], [-0.014, 1.402, 0.004], [-0.024, 1.418, 0.002]],
    0.0052, 0.0045, A,
    { name: 'Brachiocephalic Trunk', subLayer: 'arteries', side: 'right', region: 'Thorax', description: 'First branch of aortic arch; splits into right subclavian and right common carotid.' },
    10, 8
  );

  bothSides((s, label, sideName) => {
    // Subclavian Artery
    const subStart = s === -1 ? [-0.024, 1.418, 0.002] : [0.011, 1.384, -0.014];
    addTube(
      [subStart, [s * 0.056, 1.422, -0.004], [s * 0.102, 1.408, -0.008], [s * 0.145, 1.386, -0.014]],
      0.0042, 0.0034, A,
      { name: `${label} Subclavian Artery`, subLayer: 'arteries', side: sideName, region: 'Thorax / Neck', description: 'Courses beneath clavicle supplying head (via vertebral), thorax, and upper limb.' },
      14, 8
    );

    // Internal Thoracic (Mammary) Artery
    addTube(
      [[s * 0.044, 1.414, 0.006], [s * 0.026, 1.375, 0.048], [s * 0.018, 1.300, 0.080], [s * 0.016, 1.230, 0.092]],
      0.0018, 0.0012, A,
      { name: `${label} Internal Thoracic Artery`, subLayer: 'arteries', side: sideName, region: 'Thorax', description: 'Descends deep to anterior chest wall lateral to sternum.' },
      14, 8
    );

    // Common Carotid Artery
    const ccStart = s === -1 ? [-0.024, 1.418, 0.002] : [0.002, 1.386, -0.002];
    addTube(
      [ccStart, [s * 0.026, 1.452, 0.002], [s * 0.028, 1.488, 0.006], [s * 0.028, 1.512, 0.008]],
      0.0038, 0.0032, A,
      { name: `${label} Common Carotid Artery`, subLayer: 'arteries', side: sideName, region: 'Neck', description: 'Ascends in carotid sheath to bifurcate near C4/hyoid into ICA and ECA.' },
      12, 8
    );

    // Internal Carotid Artery -> Circle of Willis
    addTube(
      [[s * 0.028, 1.512, 0.008], [s * 0.026, 1.545, 0.004], [s * 0.020, 1.572, 0.006], [s * 0.013, 1.592, 0.011]],
      0.0026, 0.0020, A,
      { name: `${label} Internal Carotid Artery`, subLayer: 'arteries', side: sideName, region: 'Head & Neck', description: 'Enters carotid canal to supply anterior and middle cerebral circulation.' },
      14, 8
    );

    // External Carotid Artery + Facial & Superficial Temporal branches
    addTube(
      [[s * 0.028, 1.512, 0.008], [s * 0.033, 1.538, 0.014], [s * 0.038, 1.565, 0.006]],
      0.0023, 0.0017, A,
      { name: `${label} External Carotid Artery`, subLayer: 'arteries', side: sideName, region: 'Head & Neck', description: 'Supplies superficial structures of face, scalp, and neck.' },
      10, 8
    );
    addTube(
      [[s * 0.033, 1.532, 0.014], [s * 0.031, 1.540, 0.036], [s * 0.020, 1.566, 0.048]],
      0.0012, 0.0007, A,
      { name: `${label} Facial Artery`, subLayer: 'arteries', side: sideName, region: 'Head & Neck', description: 'Crosses mandible anteriorly to supply superficial face and lips.' },
      10, 8
    );
    addTube(
      [[s * 0.038, 1.565, 0.006], [s * 0.044, 1.594, -0.001], [s * 0.040, 1.636, -0.012]],
      0.0013, 0.0007, A,
      { name: `${label} Superficial Temporal Artery`, subLayer: 'arteries', side: sideName, region: 'Head & Neck', description: 'Terminal branch of external carotid ascending across temporal scalp.' },
      10, 8
    );

    // Vertebral Artery ascending C6 -> C1 -> foramen magnum
    addTube(
      [[s * 0.042, 1.418, -0.008], [s * 0.018, 1.466, -0.032], [s * 0.017, 1.506, -0.026], [s * 0.019, 1.543, -0.022], [s * 0.010, 1.564, -0.018], [0, 1.572, -0.009]],
      0.0020, 0.0016, A,
      { name: `${label} Vertebral Artery`, subLayer: 'arteries', side: sideName, region: 'Neck / Cranium', description: 'Ascends through C6-C1 transverse foramina to join basilar artery.' },
      16, 8
    );

    // Upper Limb: Axillary -> Brachial -> Radial / Ulnar -> Superficial Palmar Arch
    addTube(
      [[s * 0.145, 1.386, -0.014], [s * 0.143, 1.370, -0.007], [s * 0.160, 1.350, -0.005], [s * 0.184, 1.292, -0.020]],
      0.0034, 0.0030, A,
      { name: `${label} Axillary Artery`, aliases: [`${label} Axillary & Brachial Artery`], subLayer: 'arteries', side: sideName, region: 'Upper Limb', description: 'Continuation of the subclavian artery from the lateral first rib to the inferior border of teres major.' },
      20, 8
    );
    addTube(
      [[s * 0.236, 1.095, -0.004], [s * 0.252, 1.028, 0.000], [s * 0.264, 0.946, 0.006], [s * 0.268, 0.890, 0.024], [s * 0.270, 0.858, 0.027]],
      0.0018, 0.0012, A,
      { name: `${label} Radial Artery`, subLayer: 'arteries', side: sideName, region: 'Upper Limb', description: 'Descends along lateral forearm past radius to wrist radial pulse site.' },
      16, 8
    );
    addTube(
      [[s * 0.236, 1.095, -0.004], [s * 0.228, 1.024, -0.008], [s * 0.234, 0.944, 0.004], [s * 0.246, 0.852, 0.030]],
      0.0019, 0.0013, A,
      { name: `${label} Ulnar Artery`, subLayer: 'arteries', side: sideName, region: 'Upper Limb', description: 'Descends along medial forearm past ulna entering hand via Guyon canal.' },
      16, 8
    );
    addTube(
      [[s * 0.246, 0.852, 0.030], [s * 0.256, 0.822, 0.034], [s * 0.276, 0.816, 0.034], [s * 0.282, 0.834, 0.028]],
      0.0011, 0.0009, A,
      { name: `${label} Superficial Palmar Arch`, subLayer: 'arteries', side: sideName, region: 'Hand', description: 'Anastomotic arterial arch formed mainly by ulnar artery anastomosing with radial.' },
      12, 8
    );
  });

  // Basilar Artery (anterior to pons/brainstem)
  addTube(
    [[0, 1.572, -0.009], [0, 1.582, -0.004], [0, 1.592, -0.001]],
    0.0020, 0.0017, A,
    { name: 'Basilar Artery', subLayer: 'arteries', region: 'Cranium', description: 'Formed by union of vertebral arteries; supplies brainstem, cerebellum, and posterior cerebrum.' },
    10, 8
  );

  // Complete Circle of Willis (around sphenoid floor & cerebral base)
  addTube(
    [[-0.008, 1.600, 0.024], [0.0, 1.601, 0.026], [0.008, 1.600, 0.024]],
    0.0009, 0.0009, A,
    { name: 'Anterior Communicating Artery (ACom)', subLayer: 'arteries', region: 'Cranium', description: 'Bridges left and right anterior cerebral arteries anteriorly in Circle of Willis.' },
    8, 8
  );

  bothSides((s, label, sideName) => {
    // Posterior Cerebral Artery (PCA)
    addTube(
      [[0, 1.592, -0.001], [s * 0.011, 1.593, -0.003], [s * 0.022, 1.595, -0.016], [s * 0.016, 1.599, -0.036]],
      0.0014, 0.0009, A,
      { name: `${label} Posterior Cerebral Artery (PCA)`, subLayer: 'arteries', side: sideName, region: 'Cranium', description: 'Terminal branch of basilar artery supplying occipital lobe and medial temporal lobe.' },
      12, 8
    );
    // Posterior Communicating Artery (PCom)
    addTube(
      [[s * 0.013, 1.592, 0.011], [s * 0.012, 1.592, 0.004], [s * 0.011, 1.593, -0.003]],
      0.0009, 0.0008, A,
      { name: `${label} Posterior Communicating Artery (PCom)`, subLayer: 'arteries', side: sideName, region: 'Cranium', description: 'Links internal carotid artery with posterior cerebral artery.' },
      8, 8
    );
    // Middle Cerebral Artery (MCA)
    addTube(
      [[s * 0.013, 1.592, 0.011], [s * 0.026, 1.596, 0.012], [s * 0.039, 1.606, 0.006], [s * 0.044, 1.622, -0.006]],
      0.0016, 0.0010, A,
      { name: `${label} Middle Cerebral Artery (MCA)`, subLayer: 'arteries', side: sideName, region: 'Cranium', description: 'Supplies lateral cerebral cortex including motor/sensory and speech areas.' },
      12, 8
    );
    // Anterior Cerebral Artery (ACA)
    addTube(
      [[s * 0.013, 1.592, 0.011], [s * 0.008, 1.600, 0.024], [s * 0.006, 1.616, 0.038], [s * 0.005, 1.636, 0.030]],
      0.0013, 0.0008, A,
      { name: `${label} Anterior Cerebral Artery (ACA)`, subLayer: 'arteries', side: sideName, region: 'Cranium', description: 'Supplies medial frontal and parietal cerebral cortex.' },
      12, 8
    );
  });

  // Visceral Branches of Abdominal Aorta
  addTube(
    [[0.003, 1.158, -0.022], [0.002, 1.162, 0.000]],
    0.0040, 0.0036, A,
    { name: 'Celiac Trunk', subLayer: 'arteries', region: 'Abdomen', description: 'Major foregut arterial trunk dividing into splenic, common hepatic, and left gastric arteries.' },
    8, 8
  );
  addTube(
    [[0.002, 1.162, 0.000], [0.026, 1.170, -0.008], [0.056, 1.179, -0.012], [0.078, 1.185, -0.015]],
    0.0028, 0.0018, A,
    { name: 'Splenic Artery', subLayer: 'arteries', side: 'left', region: 'Abdomen', description: 'Tortuous celiac branch coursing left to the spleen and pancreas.' },
    14, 8
  );
  addTube(
    [[0.002, 1.162, 0.000], [-0.020, 1.176, 0.010]],
    0.0028, 0.0018, A,
    { name: 'Common Hepatic Artery', subLayer: 'arteries', side: 'right', region: 'Abdomen', description: 'Gives off the gastroduodenal artery before continuing as the proper hepatic artery.' },
    12, 8
  );
  addTube(
    [[0.002, 1.162, 0.000], [0.020, 1.180, 0.016], [0.042, 1.174, 0.020]],
    0.0018, 0.0011, A,
    { name: 'Left Gastric Artery', subLayer: 'arteries', side: 'left', region: 'Abdomen', description: 'Smallest celiac branch supplying lesser curvature of stomach.' },
    10, 8
  );
  addTube(
    [[0.002, 1.132, -0.018], [0.005, 1.116, 0.008], [0.012, 1.070, 0.022], [0.018, 1.012, 0.018]],
    0.0036, 0.0016, A,
    { name: 'Superior Mesenteric Artery (SMA)', subLayer: 'arteries', region: 'Abdomen', description: 'Supplies midgut: distal duodenum, jejunum, ileum, and proximal colon.' },
    14, 8
  );
  addTube(
    [[0.004, 1.044, -0.009], [0.014, 1.024, 0.006], [0.022, 0.985, 0.008], [0.008, 0.946, -0.008]],
    0.0022, 0.0012, A,
    { name: 'Inferior Mesenteric Artery (IMA)', subLayer: 'arteries', side: 'left', region: 'Abdomen', description: 'Supplies hindgut: descending colon, sigmoid colon, and proximal rectum.' },
    14, 8
  );

  // Paired Renal & Gonadal Arteries + Pelvic / Lower Limb Arterial Tree
  bothSides((s, label, sideName) => {
    const kidneyPt = s === -1 ? LANDMARKS.rightKidney : LANDMARKS.leftKidney;
    addTube(
      [[0.002, kidneyPt[1] + 0.002, -0.015], [s * 0.030, kidneyPt[1] + 0.001, -0.026], [kidneyPt[0], kidneyPt[1], kidneyPt[2]]],
      0.0029, 0.0024, A,
      { name: `${label} Renal Artery`, subLayer: 'arteries', side: sideName, region: 'Abdomen', description: 'Carries blood from abdominal aorta toward renal hilum and segmental branches.' },
      10, 8
    );

    addTube(
      [[s * 0.004, 1.062, -0.010], [s * 0.022, 1.010, -0.004], [s * 0.038, 0.940, 0.006], [s * 0.044, 0.870, 0.020]],
      0.0012, 0.0008, A,
      { name: `${label} Gonadal Artery`, subLayer: 'arteries', side: sideName, region: 'Abdomen / Pelvis', description: 'Descends retroperitoneally toward pelvic brim to supply gonads.' },
      12, 8
    );

    // Common Iliac
    addTube(
      [[0.002, 1.015, -0.009], [s * 0.026, 0.985, -0.009], [s * 0.048, 0.952, -0.008]],
      0.0056, 0.0046, A,
      { name: `${label} Common Iliac Artery`, subLayer: 'arteries', side: sideName, region: 'Pelvis', description: 'Terminal aortic bifurcation trunk splitting into internal and external iliac arteries.' },
      10, 8
    );
    // Internal Iliac
    addTube(
      [[s * 0.048, 0.952, -0.008], [s * 0.042, 0.916, -0.024], [s * 0.030, 0.876, -0.026]],
      0.0032, 0.0018, A,
      { name: `${label} Internal Iliac Artery`, subLayer: 'arteries', side: sideName, region: 'Pelvis', description: 'Primary arterial supply to pelvic viscera, pelvic wall, and gluteal muscles.' },
      10, 8
    );
    // External Iliac
    addTube(
      [[s * 0.048, 0.952, -0.008], [s * 0.048, 0.927, 0.014], [s * 0.063, 0.910, 0.037], [s * 0.082, 0.872, 0.043]],
      0.0042, 0.0036, A,
      { name: `${label} External Iliac Artery`, subLayer: 'arteries', side: sideName, region: 'Pelvis', description: 'Passes beneath inguinal ligament to become the femoral artery.' },
      10, 8
    );
    // Femoral Artery
    addTube(
      [[s * 0.082, 0.872, 0.043], [s * 0.079, 0.831, 0.038], [s * 0.078, 0.785, 0.021], [s * 0.069, 0.680, 0.007], [s * 0.054, 0.565, -0.020], [s * 0.052, 0.525, -0.035], [s * 0.074, 0.495, -0.054]],
      0.0036, 0.0029, A,
      { name: `${label} Femoral Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb', description: 'Main artery of lower limb coursing anteromedially through femoral triangle and adductor canal.' },
      18, 8
    );
    // Profunda Femoris
    addTube(
      [[s * 0.078, 0.795, 0.022], [s * 0.076, 0.770, -0.011], [s * 0.091, 0.720, -0.032], [s * 0.095, 0.625, -0.036], [s * 0.094, 0.555, -0.039]],
      0.0025, 0.0012, A,
      { name: `${label} Profunda Femoris Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb', description: 'Deep artery of the thigh supplying quadriceps, hamstrings, and adductors.' },
      14, 8
    );
    // Popliteal Artery
    addTube(
      [[s * 0.074, 0.495, -0.054], [s * 0.076, 0.470, -0.066], [s * 0.078, 0.442, -0.069], [s * 0.078, 0.390, -0.066]],
      0.0029, 0.0024, A,
      { name: `${label} Popliteal Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb', description: 'Traverses posterior knee fossa; divides into anterior tibial artery and tibioperoneal trunk.' },
      10, 8
    );
    // Anterior Tibial -> Dorsalis Pedis
    addTube(
      [[s * 0.078, 0.390, -0.066], [s * 0.094, 0.367, -0.044], [s * 0.099, 0.357, -0.023], [s * 0.098, 0.335, -0.010], [s * 0.094, 0.251, -0.009], [s * 0.085, 0.145, -0.007], [s * 0.078, 0.068, -0.005]],
      0.0019, 0.0010, A,
      { name: `${label} Anterior Tibial Artery`, aliases: [`${label} Anterior Tibial & Dorsalis Pedis Artery`], subLayer: 'arteries', side: sideName, region: 'Lower Limb / Foot', description: 'Supplies anterior leg compartment and continues onto dorsum of foot as dorsalis pedis.' },
      18, 8
    );
    // Posterior Tibial
    addTube(
      [[s * 0.077, 0.345, -0.048], [s * 0.075, 0.275, -0.049], [s * 0.069, 0.166, -0.053], [s * 0.058, 0.120, -0.062], [s * 0.046, 0.080, -0.052], [s * 0.048, 0.054, -0.038], [s * 0.052, 0.034, -0.011]],
      0.0020, 0.0012, A,
      { name: `${label} Posterior Tibial Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb / Foot', description: 'Passes behind medial malleolus through tarsal tunnel and divides into medial and lateral plantar arteries.' },
      16, 8
    );
    // Fibular (Peroneal) Artery
    addTube(
      [[s * 0.077, 0.345, -0.048], [s * 0.098, 0.275, -0.046], [s * 0.093, 0.160, -0.051], [s * 0.088, 0.110, -0.064], [s * 0.092, 0.069, -0.065]],
      0.0015, 0.0009, A,
      { name: `${label} Fibular (Peroneal) Artery`, subLayer: 'arteries', side: sideName, region: 'Lower Limb', description: 'Descends along medial aspect of fibula supplying lateral leg compartment.' },
      14, 8
    );
    // Plantar Arch
    addTube(
      [[s * 0.109, 0.020, 0.039], [s * 0.096, 0.020, 0.051], [s * 0.083, 0.020, 0.056], [s * 0.071, 0.020, 0.056]],
      0.0011, 0.0007, A,
      { name: `${label} Plantar Arch`, subLayer: 'arteries', side: sideName, region: 'Foot', description: 'Deep arterial arch across sole supplying metatarsals and digits.' },
      10, 8
    );
  });

  /* ═══════════════════════════════════════════════════════════════════════════
     2. PULMONARY CIRCUIT (`subLayer: 'pulmonary'`)
     ═══════════════════════════════════════════════════════════════════════════ */
  addTube(
    [[hx + 0.004, hy + 0.016, hz + 0.014], [0.020, 1.338, 0.022], [0.016, 1.356, 0.008]],
    0.0102, 0.0096, materials.pulmArtery,
    { name: 'Pulmonary Trunk', subLayer: 'pulmonary', region: 'Thorax', description: 'Carries deoxygenated blood from right ventricle to pulmonary bifurcation.' },
    10, 10
  );
  addTube(
    [[0.016, 1.356, 0.008], [-0.016, 1.352, 0.004], [-0.056, 1.338, -0.004], [-0.088, 1.326, -0.008]],
    0.0072, 0.0052, materials.pulmArtery,
    { name: 'Right Pulmonary Artery', subLayer: 'pulmonary', side: 'right', region: 'Thorax', description: 'Courses posteriorly behind ascending aorta to right lung hilum.' },
    12, 8
  );
  addTube(
    [[0.016, 1.356, 0.008], [0.044, 1.350, 0.000], [0.072, 1.336, -0.006], [0.092, 1.326, -0.008]],
    0.0072, 0.0052, materials.pulmArtery,
    { name: 'Left Pulmonary Artery', subLayer: 'pulmonary', side: 'left', region: 'Thorax', description: 'Short horizontal trunk entering left lung hilum below aortic arch.' },
    12, 8
  );

  // 4 Oxygenated Pulmonary Veins (bright coral-crimson, NOT pulsed by Windkessel)
  bothSides((s, label, sideName) => {
    const la = [0.010 + s * 0.012, 1.300, -0.004];
    addTube(
      [[s * 0.086, 1.316, -0.010], [s * 0.056, 1.310, -0.008], la],
      0.0046, 0.0050, materials.pulmVein,
      { name: `${label} Superior Pulmonary Vein`, subLayer: 'pulmonary', side: sideName, region: 'Thorax', description: 'Returns oxygenated blood from upper lung lobe(s) to left atrium.' },
      10, 8
    );
    addTube(
      [[s * 0.084, 1.278, -0.014], [s * 0.052, 1.286, -0.010], [la[0], la[1] - 0.008, la[2] - 0.004]],
      0.0044, 0.0048, materials.pulmVein,
      { name: `${label} Inferior Pulmonary Vein`, subLayer: 'pulmonary', side: sideName, region: 'Thorax', description: 'Returns oxygenated blood from lower lung lobe to left atrium.' },
      10, 8
    );
  });

  /* ═══════════════════════════════════════════════════════════════════════════
     3. SYSTEMIC VEINS & DURAL SINUSES (`subLayer: 'veins'`)
     ═══════════════════════════════════════════════════════════════════════════ */
  const V = materials.vein;

  // Superior & Inferior Vena Cava
  addTube(
    [[-0.024, 1.392, 0.014], [-0.020, 1.352, 0.014], [-0.014, 1.312, 0.014]],
    0.0095, 0.0105, V,
    { name: 'Superior Vena Cava (SVC)', subLayer: 'veins', side: 'right', region: 'Thorax', description: 'Drains head, neck, upper limbs, and thorax into right atrium.' },
    10, 10
  );
  addTube(
    [[-0.014, 1.015, -0.008], [-0.018, 1.085, -0.014], [-0.022, 1.158, -0.012], [-0.022, 1.218, -0.004], [-0.014, 1.268, 0.008]],
    0.0100, 0.0112, V,
    { name: 'Inferior Vena Cava (IVC)', subLayer: 'veins', side: 'right', region: 'Abdomen / Thorax', description: 'Major venous trunk right of aorta returning lower body blood to right atrium.' },
    18, 10
  );

  // Brachiocephalic Veins (Left crosses obliquely anterior to arch branches)
  addTube(
    [[-0.036, 1.428, 0.008], [-0.030, 1.410, 0.012], [-0.024, 1.392, 0.014]],
    0.0068, 0.0074, V,
    { name: 'Right Brachiocephalic Vein', subLayer: 'veins', side: 'right', region: 'Thorax', description: 'Formed by union of right internal jugular and right subclavian veins.' },
    8, 8
  );
  addTube(
    [[0.036, 1.428, 0.008], [0.012, 1.414, 0.020], [-0.010, 1.402, 0.020], [-0.024, 1.392, 0.014]],
    0.0064, 0.0072, V,
    { name: 'Left Brachiocephalic Vein', subLayer: 'veins', side: 'left', region: 'Thorax', description: 'Crosses midline obliquely anterior to aortic arch branches to join SVC.' },
    12, 8
  );

  // Azygos & Hemiazygos Veins
  addTube(
    [[-0.014, 1.160, -0.034], [-0.016, 1.260, -0.044], [-0.018, 1.352, -0.040], [-0.020, 1.372, -0.008], [-0.020, 1.366, 0.012]],
    0.0028, 0.0036, V,
    { name: 'Azygos Vein', subLayer: 'veins', side: 'right', region: 'Thorax', description: 'Ascends right side of thoracic vertebrae arching anteriorly into posterior SVC.' },
    16, 8
  );
  addTube(
    [[0.018, 1.155, -0.034], [0.018, 1.225, -0.044], [0.002, 1.260, -0.044], [-0.016, 1.262, -0.044]],
    0.0022, 0.0024, V,
    { name: 'Hemiazygos Vein', subLayer: 'veins', side: 'left', region: 'Thorax', description: 'Drains lower left posterior thoracic wall across spine into azygos vein.' },
    12, 8
  );

  // Superior Sagittal Sinus (smooth midline dural venous sinus arch)
  addTube(
    [
      [0, 1.646, 0.052],
      [0, 1.668, 0.032],
      [0, 1.681, 0.004],
      [0, 1.678, -0.025],
      [0, 1.656, -0.046],
      [0, 1.628, -0.052],
      [0, 1.608, -0.048]
    ],
    0.0022, 0.0036, V,
    { name: 'Superior Sagittal Sinus', subLayer: 'veins', region: 'Cranium', description: 'Midline dural venous sinus draining superior cerebral hemispheres to confluence of sinuses.' },
    22, 10
  );

  bothSides((s, label, sideName) => {
    // Transverse & Sigmoid Sinuses -> jugular foramen
    addTube(
      [[0, 1.608, -0.048], [s * 0.024, 1.604, -0.042], [s * 0.038, 1.596, -0.024]],
      0.0030, 0.0028, V,
      { name: `${label} Transverse Sinus`, aliases: [`${label} Transverse & Sigmoid Sinus`], subLayer: 'veins', side: sideName, region: 'Cranium', description: 'Carries blood laterally from the confluence of sinuses into the sigmoid sinus.' },
      14, 8
    );
    // Internal Jugular Vein
    addTube(
      [[s * 0.036, 1.552, -0.004], [s * 0.037, 1.495, 0.004], [s * 0.036, 1.428, 0.008]],
      0.0036, 0.0046, V,
      { name: `${label} Internal Jugular Vein`, subLayer: 'veins', side: sideName, region: 'Neck', description: 'Principal deep venous drainage of brain, face, and neck within carotid sheath.' },
      12, 8
    );
    // External Jugular Vein
    addTube(
      [[s * 0.044, 1.552, 0.008], [s * 0.048, 1.492, 0.012], [s * 0.056, 1.426, 0.008]],
      0.0020, 0.0022, V,
      { name: `${label} External Jugular Vein`, subLayer: 'veins', side: sideName, region: 'Neck', description: 'Superficial neck vein draining scalp and face into subclavian vein.' },
      10, 8
    );
    // Subclavian Vein
    addTube(
      [[s * 0.148, 1.384, -0.004], [s * 0.104, 1.408, 0.006], [s * 0.056, 1.426, 0.008], [s * 0.036, 1.428, 0.008]],
      0.0040, 0.0048, V,
      { name: `${label} Subclavian Vein`, subLayer: 'veins', side: sideName, region: 'Thorax', description: 'Continues axillary vein anterior to subclavian artery beneath clavicle.' },
      12, 8
    );
    // Hepatic Veins
    addTube(
      [[-0.045 + s * 0.008, 1.216, 0.014], [-0.022, 1.218, -0.004]],
      0.0028, 0.0036, V,
      { name: `${label} Hepatic Vein`, subLayer: 'veins', side: sideName, region: 'Abdomen', description: 'Short trunks returning processed liver blood directly into IVC.' },
      8, 8
    );
    // Renal Veins (Left explicitly crosses ANTERIOR to abdominal aorta!)
    const kidneyPt = s === -1 ? LANDMARKS.rightKidney : LANDMARKS.leftKidney;
    const rvPts = s === -1
      ? [[kidneyPt[0], kidneyPt[1] - 0.004, kidneyPt[2] + 0.006], [-0.036, kidneyPt[1] - 0.003, -0.016], [-0.018, kidneyPt[1], -0.012]]
      : [[kidneyPt[0], kidneyPt[1] - 0.004, kidneyPt[2] + 0.006], [0.026, kidneyPt[1] - 0.003, 0.000], [0.002, kidneyPt[1] - 0.002, 0.004], [-0.018, kidneyPt[1] - 0.001, -0.012]];
    addTube(
      rvPts,
      0.0032, 0.0038, V,
      { name: `${label} Renal Vein`, subLayer: 'veins', side: sideName, region: 'Abdomen', description: s === 1 ? 'Crosses anterior to abdominal aorta (nutcracker angle) to enter IVC.' : 'Short direct venous trunk draining right kidney into IVC.' },
      12, 8
    );
    // Iliac Veins
    addTube(
      [[s * 0.042, 0.946, -0.012], [s * 0.016, 0.982, -0.012], [-0.014, 1.015, -0.008]],
      0.0048, 0.0058, V,
      { name: `${label} Common Iliac Vein`, subLayer: 'veins', side: sideName, region: 'Pelvis', description: 'Drains lower limb and pelvic veins into inferior vena cava.' },
      10, 8
    );
    addTube(
      [[s * 0.075, 0.870, 0.044], [s * 0.055, 0.910, 0.035], [s * 0.045, 0.927, 0.009], [s * 0.042, 0.946, -0.012]],
      0.0040, 0.0046, V,
      { name: `${label} External Iliac Vein`, subLayer: 'veins', side: sideName, region: 'Pelvis', description: 'Continuation of femoral vein ascending along pelvic brim.' },
      10, 8
    );
    addTube(
      [[s * 0.026, 0.874, -0.028], [s * 0.036, 0.914, -0.026], [s * 0.042, 0.946, -0.012]],
      0.0024, 0.0032, V,
      { name: `${label} Internal Iliac Vein`, subLayer: 'veins', side: sideName, region: 'Pelvis', description: 'Drains pelvic venous plexuses into common iliac vein.' },
      10, 8
    );

    // Upper Limb Deep & Superficial Veins
    addTube(
      [[s * 0.186, 1.294, -0.012], [s * 0.172, 1.350, -0.010], [s * 0.148, 1.384, -0.004]],
      0.0032, 0.0038, V,
      { name: `${label} Axillary Vein`, aliases: [`${label} Axillary & Brachial Vein`], subLayer: 'veins', side: sideName, region: 'Upper Limb', description: 'Receives brachial and basilic return and continues at the first rib as the subclavian vein.' },
      18, 8
    );
    addTube(
      [[s * 0.278, 0.862, 0.026], [s * 0.272, 0.960, 0.016], [s * 0.258, 1.090, 0.012], [s * 0.232, 1.210, 0.006], [s * 0.204, 1.320, 0.008], [s * 0.168, 1.376, 0.004]],
      0.0014, 0.0020, V,
      { name: `${label} Cephalic Vein`, subLayer: 'veins', side: sideName, region: 'Upper Limb', description: 'Superficial lateral vein ascending deltopectoral groove to axillary vein.' },
      18, 8
    );
    addTube(
      [[s * 0.240, 0.858, 0.026], [s * 0.222, 0.960, 0.010], [s * 0.214, 1.088, 0.006], [s * 0.192, 1.188, -0.002], [s * 0.186, 1.294, -0.012]],
      0.0014, 0.0021, V,
      { name: `${label} Basilic Vein`, subLayer: 'veins', side: sideName, region: 'Upper Limb', description: 'Superficial medial vein piercing deep fascia to join brachial vein.' },
      16, 8
    );
    addTube(
      [[s * 0.258, 1.080, 0.014], [s * 0.236, 1.098, 0.016], [s * 0.214, 1.106, 0.010]],
      0.0015, 0.0015, V,
      { name: `${label} Median Cubital Vein`, subLayer: 'veins', side: sideName, region: 'Upper Limb', description: 'Oblique superficial vein in cubital fossa connecting cephalic and basilic veins.' },
      8, 8
    );

    // Lower Limb Deep & Superficial Veins
    addTube(
      [[s * 0.084, 0.390, -0.071], [s * 0.084, 0.443, -0.076], [s * 0.080, 0.495, -0.060]],
      0.0026, 0.0031, V,
      { name: `${label} Popliteal Vein`, subLayer: 'veins', side: sideName, region: 'Lower Limb', description: 'Runs superficial to popliteal artery behind knee before becoming femoral vein.' },
      10, 8
    );
    addTube(
      [[s * 0.080, 0.495, -0.060], [s * 0.058, 0.521, -0.042], [s * 0.059, 0.567, -0.026], [s * 0.064, 0.680, 0.001], [s * 0.072, 0.785, 0.015], [s * 0.073, 0.831, 0.035], [s * 0.075, 0.870, 0.044]],
      0.0031, 0.0040, V,
      { name: `${label} Femoral Vein`, subLayer: 'veins', side: sideName, region: 'Lower Limb', description: 'Primary deep venous trunk of the thigh medial to femoral artery.' },
      16, 8
    );
    addTube(
      [[s * 0.045, 0.070, -0.009], [s * 0.047, 0.210, -0.010], [s * 0.036, 0.380, -0.010], [s * 0.027, 0.444, -0.030], [s * 0.049, 0.540, 0.006], [s * 0.054, 0.710, 0.026], [s * 0.072, 0.840, 0.042]],
      0.0014, 0.0022, V,
      { name: `${label} Great Saphenous Vein`, subLayer: 'veins', side: sideName, region: 'Lower Limb', description: 'Longest superficial vein ascending medial leg and thigh to saphenous opening.' },
      22, 8
    );
    addTube(
      [[s * 0.113, 0.056, -0.060], [s * 0.099, 0.105, -0.078], [s * 0.094, 0.200, -0.084], [s * 0.088, 0.330, -0.092], [s * 0.084, 0.415, -0.077]],
      0.0012, 0.0017, V,
      { name: `${label} Small Saphenous Vein`, subLayer: 'veins', side: sideName, region: 'Lower Limb', description: 'Superficial vein ascending posterior calf to drain into popliteal vein.' },
      14, 8
    );
  });

  /* ═══════════════════════════════════════════════════════════════════════════
     4. HEPATIC PORTAL SYSTEM (`subLayer: 'portal'`, royal purple)
     ═══════════════════════════════════════════════════════════════════════════ */
  const P = materials.portal;

  addTube(
    [[-0.006, 1.132, 0.006], [-0.018, 1.164, 0.012], [-0.032, 1.196, 0.016], [-0.046, 1.210, 0.016]],
    0.0056, 0.0048, P,
    { name: 'Hepatic Portal Vein', subLayer: 'portal', side: 'right', region: 'Abdomen', description: 'Delivers nutrient-rich venous blood from GI tract and spleen to liver sinusoids.' },
    12, 10
  );
  addTube(
    [[0.006, 1.015, 0.022], [0.004, 1.072, 0.020], [-0.002, 1.110, 0.012], [-0.006, 1.132, 0.006]],
    0.0032, 0.0046, P,
    { name: 'Superior Mesenteric Vein (SMV)', subLayer: 'portal', region: 'Abdomen', description: 'Drains small intestine and proximal colon right of SMA to form hepatic portal vein.' },
    14, 8
  );
  addTube(
    [[0.078, 1.185, -0.015], [0.052, 1.168, -0.008], [0.022, 1.148, 0.000], [-0.006, 1.132, 0.006]],
    0.0026, 0.0038, P,
    { name: 'Splenic Vein', subLayer: 'portal', side: 'left', region: 'Abdomen', description: 'Drains spleen, pancreas, and stomach posterior to pancreas into portal confluence.' },
    14, 8
  );
  addTube(
    [[0.028, 0.960, 0.004], [0.032, 1.045, 0.004], [0.028, 1.118, 0.002], [0.022, 1.148, 0.000]],
    0.0020, 0.0026, P,
    { name: 'Inferior Mesenteric Vein (IMV)', subLayer: 'portal', side: 'left', region: 'Abdomen', description: 'Drains distal colon and rectum superiorly into splenic vein.' },
    14, 8
  );
  addTube(
    [[0.036, 1.178, 0.016], [0.016, 1.174, 0.014], [-0.018, 1.164, 0.012]],
    0.0018, 0.0022, P,
    { name: 'Left Gastric Vein', subLayer: 'portal', side: 'left', region: 'Abdomen', description: 'Drains lesser curvature of stomach into hepatic portal vein (portosystemic shunt site).' },
    10, 8
  );


  // Parent points toward the heart, including for veins. Centerlines follow
  // flow, so a tributary normally attaches by its last point. Collateral
  // arches have two connections and do not prescribe a fixed flow direction.
  const ascending = 'Ascending Aorta';
  const arch = 'Aortic Arch';
  const thoracic = 'Descending Thoracic Aorta';
  const abdominal = 'Abdominal Aorta';
  const svc = 'Superior Vena Cava (SVC)';
  const ivc = 'Inferior Vena Cava (IVC)';
  const sma = 'Superior Mesenteric Artery (SMA)';
  const ima = 'Inferior Mesenteric Artery (IMA)';
  const portal = 'Hepatic Portal Vein';
  const smv = 'Superior Mesenteric Vein (SMV)';
  const imv = 'Inferior Mesenteric Vein (IMV)';
  const rca = 'Right Coronary Artery (RCA)';
  const lca = 'Left Main Coronary Artery (LCA)';
  const lad = 'Left Anterior Descending Artery (LAD)';
  const lcx = 'Left Circumflex Artery (LCx)';

  link(arch, ascending);
  link(thoracic, arch);
  link(abdominal, thoracic);
  link(rca, ascending, 'start', 0);
  link(lca, ascending, 'start', 0);
  link(lad, lca);
  link(lcx, lca);
  link('Brachiocephalic Trunk', arch);
  link('Basilar Artery', 'Right Vertebral Artery');
  link('Basilar Artery', 'Left Vertebral Artery');
  link('Anterior Communicating Artery (ACom)', 'Right Anterior Cerebral Artery (ACA)');
  link('Anterior Communicating Artery (ACom)', 'Left Anterior Cerebral Artery (ACA)', 'end');
  for (const branch of ['Celiac Trunk', sma, ima]) link(branch, abdominal);
  for (const branch of ['Splenic Artery', 'Common Hepatic Artery', 'Left Gastric Artery']) link(branch, 'Celiac Trunk');
  link('Azygos Vein', svc, 'end');
  link('Hemiazygos Vein', 'Azygos Vein', 'end');
  link('Superior Sagittal Sinus', 'Right Transverse Sinus', 'end');
  link('Superior Sagittal Sinus', 'Left Transverse Sinus', 'end');
  link(smv, portal, 'end');
  link('Splenic Vein', portal, 'end');
  link(imv, 'Splenic Vein', 'end');
  link('Left Gastric Vein', portal, 'end');
  // Intrahepatic microcirculation is deliberately not drawn as a shunt.
  link(portal, 'Right Hepatic Vein', 'functional');
  link(portal, 'Left Hepatic Vein', 'functional');

  // Additional centerlines in atlas millimetres. A negative x denotes the
  // patient's right. Only paired series use a reflection of the x coordinate.
  function vessel(name, parent, mat, region, description, radius, points, mirror = 1) {
    const subLayer = mat === A ? 'arteries' : mat === V ? 'veins' : mat === P ? 'portal' : 'pulmonary';
    const side = name.startsWith('Left ') ? 'left' : name.startsWith('Right ') ? 'right' : 'center';
    const vein = mat === V || mat === P || mat === materials.pulmVein;
    const r = radius / 1000;
    const centerline = points.map(([x,y,z]) => [mirror*x/1000, y/1000, z/1000]);
    addTube(centerline, vein ? r * .75 : r, vein ? r : r * .72, mat,
      { name, subLayer, side, region, description }, Math.max(6, points.length * 3), 7);
    if (parent) link(name, parent, vein ? 'end' : 'start');
  }

  const central = (region, mat) => (name, parent, r, points, desc) =>
    vessel(name, parent, mat, region, desc, r, points);
  const heartA = central('Heart', A);
  const heartV = central('Heart', V);
  heartA('Right Marginal Artery', rca, 1.1, [[-13,1281,40],[-8,1269,48],[12,1253,45]], 'Follows the acute margin of the right ventricle toward the apex.');
  heartA('Posterior Interventricular Artery (PDA)', rca, 1.1, [[3,1265,18],[18,1258,19],[37,1253,36]], 'Right-dominant pattern. Descends in the posterior interventricular sulcus.');
  heartA('Obtuse Marginal Artery', lcx, 1.1, [[45,1301,32],[53,1275,36],[49,1256,38]], 'Supplies the lateral left ventricular wall.');
  heartA('First Diagonal Artery', lad, 1, [[37,1289,52],[47,1280,48],[51,1264,39]], 'Courses obliquely over the anterolateral left ventricle.');
  heartV('Coronary Sinus', null, 3.3, [[44,1291,10],[21,1291,5],[-5,1285,9]], 'Runs in the posterior atrioventricular groove and empties directly into the right atrium.');
  heartV('Great Cardiac Vein', 'Coronary Sinus', 2, [[40,1254,44],[43,1289,54],[41,1306,40],[49,1300,21],[44,1291,10]], 'Ascends alongside the LAD and turns into the left atrioventricular groove.');
  heartV('Middle Cardiac Vein', 'Coronary Sinus', 1.7, [[36,1254,34],[19,1262,13],[6,1287,7]], 'Returns from the apex in the posterior interventricular sulcus.');
  heartV('Small Cardiac Vein', 'Coronary Sinus', 1.2, [[-8,1267,42],[-15,1282,29],[-2,1286,8]], 'Drains the right margin along the right atrioventricular groove.');
  heartV('Posterior Vein of Left Ventricle', 'Coronary Sinus', 1.2, [[42,1265,18],[33,1279,9],[28,1291,7]], 'Drains the diaphragmatic surface of the left ventricle.');

  const gut = central('Abdomen', A);
  const foregut = 'Gastroduodenal Artery';
  const hepatic = 'Proper Hepatic Artery';
  gut(hepatic, 'Common Hepatic Artery', 2, [[-20,1176,10],[-28,1186,15],[-37,1196,18]], 'Ascends in the hepatoduodenal ligament and divides at the porta hepatis.');
  gut('Right Hepatic Artery', hepatic, 1.5, [[-37,1196,18],[-49,1202,15],[-69,1209,21]], 'Supplies the right functional liver.');
  gut('Left Hepatic Artery', hepatic, 1.3, [[-37,1196,18],[-23,1207,18],[-3,1211,23]], 'Supplies the left functional liver.');
  gut('Cystic Artery', 'Right Hepatic Artery', .75, [[-49,1202,15],[-55,1196,27],[-55,1183,33]], 'Typical origin in the hepatocystic triangle with branches to the gallbladder.');
  gut('Right Gastric Artery', hepatic, .95, [[-28,1186,15],[-6,1179,24],[19,1176,24],[42,1174,20]], 'Courses along the lesser curvature to meet the left gastric artery.');
  link('Right Gastric Artery', 'Left Gastric Artery', 'end');
  gut(foregut, 'Common Hepatic Artery', 1.85, [[-20,1176,10],[-24,1163,10],[-24,1150,14]], 'Descends posterior to the proximal duodenum.');
  gut('Right Gastro-omental Artery', foregut, 1.1, [[-24,1150,14],[-5,1140,26],[24,1134,32],[45,1139,29]], 'Supplies the greater curvature from the pyloric side.');
  gut('Left Gastro-omental Artery', 'Splenic Artery', 1.1, [[72,1183,-14],[74,1161,15],[63,1146,25],[45,1139,29]], 'Follows the greater curvature from the splenic side.');
  link('Left Gastro-omental Artery', 'Right Gastro-omental Artery', 'end', -1);
  gut('Short Gastric Arteries', 'Splenic Artery', .95, [[74,1184,-14],[68,1190,4],[59,1194,12]], 'Representative fundic branch of the distal splenic artery.');
  gut('Superior Pancreaticoduodenal Artery', foregut, 1, [[-24,1150,14],[-35,1141,20],[-33,1123,16]], 'Representative arcade along the duodenal loop and pancreatic head.');
  gut('Inferior Pancreaticoduodenal Artery', sma, 1, [[5,1116,8],[-15,1110,15],[-33,1123,16]], 'Connects midgut and foregut supply at the pancreatic head.');
  link('Inferior Pancreaticoduodenal Artery', 'Superior Pancreaticoduodenal Artery', 'end', -1);
  gut('Middle Colic Artery', sma, 1.35, [[4,1120,3],[7,1138,29],[4,1148,48]], 'Passes through the transverse mesocolon to the transverse colon.');
  gut('Right Colic Artery', sma, 1.1, [[10,1081,21],[-29,1088,29],[-74,1094,40]], 'Direct SMA origin shown for this variable supply of ascending colon.');
  gut('Ileocolic Artery', sma, 1.2, [[14,1050,21],[-29,1023,28],[-71,998,43]], 'Supplies distal ileum, cecum and proximal ascending colon.');
  gut('Appendicular Artery', 'Ileocolic Artery', .65, [[-64,1002,41],[-62,985,38],[-52,977,32]], 'Runs through the mesoappendix.');
  gut('Left Colic Artery', ima, 1.15, [[12,1028,4],[42,1067,14],[78,1097,36]], 'Ascending and descending branches supply distal transverse and descending colon.');
  gut('Sigmoid Arteries', ima, 1, [[22,985,8],[41,985,21],[55,981,36]], 'Representative sigmoid mesocolon supply.');
  gut('Superior Rectal Artery', ima, 1.2, [[8,946,-8],[6,913,-20],[4,874,-24]], 'Terminal continuation of the IMA to the upper rectum.');
  const marginal = 'Marginal Artery of Drummond';
  gut(marginal, 'Ileocolic Artery', .85, [[-71,998,43],[-74,1094,40],[-68,1150,46],[4,1148,48],[75,1151,44],[78,1097,36],[74,1010,38],[55,981,36]], 'Continuous variant of the colic arcade linking SMA and IMA territories.');
  for (const [index,parent] of [[1,'Right Colic Artery'],[3,'Middle Colic Artery'],[5,'Left Colic Artery'],[7,'Sigmoid Arteries']]) link(marginal,parent,index,-1);

  const portalV = central('Abdomen', P);
  for (const [name,x,y] of [['Jejunal',52,1092],['Ileal',-27,1012]]) {
    const v = y + (x > 0 ? -12 : 17);
    gut(name+' Arteries', sma, 1.1, [[12,v,20],[x*.65,v,30],[x,y,43]], 'Representative mesenteric branch supplying the '+(x>0 ? 'jejunum.' : 'ileum.'));
    portalV(name+' Veins', smv, 1.3, [[x,y,47],[x*.65,v-5,35],[5,v,21]], 'Drains the associated small bowel arcades into the superior mesenteric vein.');
  }
  for (const [name,drain,points] of [
    ['Middle Colic', smv, [[5,1145,48],[6,1121,24],[-1,1111,13]]],
    ['Right Colic', smv, [[-70,1090,41],[-30,1081,29],[4,1071,20]]],
    ['Ileocolic', smv, [[-71,994,42],[-34,1011,27],[6,1024,22]]],
    ['Left Colic', imv, [[74,1095,37],[55,1091,28],[31,1085,4]]],
    ['Sigmoid', imv, [[54,974,34],[39,966,23],[28,960,4]]],
    ['Superior Rectal', imv, [[1,874,-22],[5,921,-13],[28,960,4]]],
    ['Right Gastric', portal, [[12,1178,25],[-10,1174,21],[-24,1178,14]]],
    ['Left Gastro-omental', 'Splenic Vein', [[44,1136,31],[70,1152,18],[76,1183,-13]]],
    ['Right Gastro-omental', smv, [[32,1135,31],[-22,1144,17],[-2,1116,11]]],
    ['Pancreatic', 'Splenic Vein', [[29,1156,10],[33,1155,0]]]
  ]) portalV(name+' Vein', drain, 1.4, points, 'Drains '+name.toLowerCase()+' territory to the '+drain+'.');
  central('Liver',V)('Middle Hepatic Vein', ivc, 3.1, [[-44,1200,35],[-39,1212,21],[-22,1218,-4]], 'Drains central hepatic segments toward the inferior vena cava.');

  const headV = central('Cranium',V);
  headV('Straight Sinus','Left Transverse Sinus',2.5,[[0,1616,-14],[0,1612,-33],[0,1608,-48]],'Collects the inferior sagittal sinus and great cerebral vein at the falcotentorial junction.');
  headV('Inferior Sagittal Sinus','Straight Sinus',1.5,[[0,1624,31],[0,1626,12],[0,1616,-14]],'Follows the free margin of the falx cerebri.');
  headV('Great Cerebral Vein of Galen','Straight Sinus',2,[[0,1611,-8],[0,1616,-14]],'Short collector of the internal cerebral veins.');
  central('Thorax',V)('Accessory Hemiazygos Vein','Azygos Vein',2,[[19,1350,-44],[19,1279,-45],[-16,1279,-44]],'Drains middle left posterior intercostal veins across the spine to the azygos.');
  bothSides((s, label, sideName) => {
    const right = s === -1;
    const n = name => label + ' ' + name;
    const a = (name, parent) => link(n(name), n(parent));
    const v = (name, parent) => link(n(name), n(parent), 'end');
    const series = (region, mat) => (name, parent, r, points, desc) =>
      vessel(n(name), parent, mat, region, desc, r, points, s);

    for (const branch of ['Common Carotid Artery','Subclavian Artery']) link(n(branch), right ? 'Brachiocephalic Trunk' : arch);
    for (const branch of ['Vertebral Artery','Internal Thoracic Artery','Axillary Artery']) a(branch,'Subclavian Artery');
    for (const branch of ['Internal Carotid Artery','External Carotid Artery']) a(branch,'Common Carotid Artery');
    a('Facial Artery','External Carotid Artery');
    a('Superficial Temporal Artery','External Carotid Artery');
    for (const branch of ['Anterior Cerebral Artery (ACA)','Middle Cerebral Artery (MCA)','Posterior Communicating Artery (PCom)']) a(branch,'Internal Carotid Artery');
    link(n('Posterior Cerebral Artery (PCA)'), 'Basilar Artery');
    v('Posterior Communicating Artery (PCom)','Posterior Cerebral Artery (PCA)');
    a('Radial Artery','Brachial Artery');
    a('Ulnar Artery','Brachial Artery');
    a('Superficial Palmar Arch','Ulnar Artery');
    for (const branch of ['Renal Artery','Common Iliac Artery','Gonadal Artery']) link(n(branch),abdominal);
    a('Internal Iliac Artery','Common Iliac Artery');
    a('External Iliac Artery','Common Iliac Artery');
    a('Femoral Artery','External Iliac Artery');
    a('Profunda Femoris Artery','Femoral Artery');
    a('Popliteal Artery','Femoral Artery');
    a('Anterior Tibial Artery','Popliteal Artery');
    a('Posterior Tibial Artery','Tibioperoneal Trunk');
    a('Fibular (Peroneal) Artery','Tibioperoneal Trunk');
    a('Plantar Arch','Lateral Plantar Artery');
    link(n('Pulmonary Artery'),'Pulmonary Trunk');
    link(n('Brachiocephalic Vein'),svc,'end');
    for (const branch of ['Hepatic Vein','Renal Vein','Common Iliac Vein']) link(n(branch),ivc,'end');
    v('Transverse Sinus','Sigmoid Sinus');
    v('Internal Jugular Vein','Brachiocephalic Vein');
    v('External Jugular Vein','Subclavian Vein');
    v('Subclavian Vein','Brachiocephalic Vein');
    v('Axillary Vein','Subclavian Vein');
    v('Basilic Vein','Axillary Vein');
    v('Cephalic Vein','Axillary Vein');
    a('Median Cubital Vein','Cephalic Vein');
    v('Median Cubital Vein','Basilic Vein');
    v('Internal Iliac Vein','Common Iliac Vein');
    v('External Iliac Vein','Common Iliac Vein');
    v('Femoral Vein','External Iliac Vein');
    v('Great Saphenous Vein','Femoral Vein');
    v('Small Saphenous Vein','Popliteal Vein');
    v('Popliteal Vein','Femoral Vein');

    const head = series('Head & Neck',A);
    const neck = series('Head & Neck',V);
    const eca = n('External Carotid Artery');
    head('Superior Thyroid Artery',eca,1.1,[[29,1517,9],[25,1498,15],[17,1476,22]],'Descends to the upper thyroid pole.');
    head('Ascending Pharyngeal Artery',eca,.75,[[29,1519,9],[21,1540,5],[17,1564,1]],'Ascends medial to the carotid sheath along the pharynx.');
    head('Lingual Artery',eca,1,[[31,1525,12],[21,1528,29],[9,1538,46]],'Passes deep to hyoglossus to supply the tongue.');
    head('Occipital Artery',eca,1.15,[[33,1536,14],[39,1551,-21],[32,1570,-49],[21,1611,-60]],'Passes behind the mastoid to the posterior scalp.');
    head('Posterior Auricular Artery',eca,.8,[[36,1551,9],[45,1564,-8],[49,1585,-12]],'Ascends behind the ear.');
    head('Maxillary Artery',eca,1.55,[[38,1565,6],[31,1562,18],[24,1566,32]],'Terminal deep facial supply through the infratemporal fossa.');
    head('Middle Meningeal Artery',n('Maxillary Artery'),1,[[34,1563,12],[29,1588,10],[46,1605,9],[42,1646,6]],'Passes through foramen spinosum to the dura.');
    head('Ophthalmic Artery',n('Internal Carotid Artery'),1,[[14,1589,10],[19,1596,25],[24,1594,45]],'Enters the orbit through the optic canal.');
    head('Posterior Inferior Cerebellar Artery (PICA)',n('Vertebral Artery'),1,[[9,1565,-17],[15,1571,-27],[27,1577,-38]],'Curves around the medulla to the inferior cerebellum.');
    head('Anterior Inferior Cerebellar Artery (AICA)','Basilar Artery',.9,[[0,1577,-6],[14,1578,-11],[26,1580,-23]],'Supplies the anteroinferior cerebellum and lateral pons.');
    head('Superior Cerebellar Artery','Basilar Artery',1,[[0,1589,-2],[17,1590,-8],[27,1589,-32]],'Travels around the midbrain to the superior cerebellum.');
    head('Thyrocervical Trunk',n('Subclavian Artery'),1.7,[[47,1417,-3],[44,1431,0]],'Short proximal subclavian branch to the neck and shoulder.');
    head('Inferior Thyroid Artery',n('Thyrocervical Trunk'),1,[[44,1431,0],[36,1451,0],[17,1453,19]],'Ascends then turns medially to the lower thyroid pole.');
    head('Suprascapular Artery',n('Thyrocervical Trunk'),1,[[44,1431,0],[95,1415,-26],[126,1384,-49],[121,1341,-61]],'Crosses the base of the neck to the scapular fossae.');
    head('Transverse Cervical Artery',n('Thyrocervical Trunk'),1,[[44,1431,0],[82,1418,-38],[96,1380,-68]],'Crosses the posterior triangle toward trapezius.');
    neck('Sigmoid Sinus',n('Internal Jugular Vein'),3,[[38,1596,-24],[34,1576,-14],[36,1552,-4]],'Descends from transverse sinus to the jugular bulb.');
    neck('Internal Cerebral Vein','Great Cerebral Vein of Galen',1.5,[[6,1611,17],[4,1609,3],[0,1611,-8]],'Drains deep cerebral structures.');
    neck('Superior Cerebral Vein','Superior Sagittal Sinus',1.2,[[42,1628,-8],[24,1662,-8],[0,1679,-9]],'Representative cortical bridging vein to the superior sagittal sinus.');
    neck('Inferior Petrosal Sinus',n('Internal Jugular Vein'),1.3,[[12,1588,2],[21,1574,-4],[36,1552,-4]],'Drains the cavernous sinus into the jugular bulb.');
    neck('Cavernous Sinus',n('Inferior Petrosal Sinus'),2.2,[[12,1590,19],[12,1588,2]],'Paired parasellar venous channels receiving orbital drainage.');
    neck('Superior Ophthalmic Vein',n('Cavernous Sinus'),1,[[24,1597,45],[20,1599,30],[12,1590,19]],'Orbital drainage via the superior orbital fissure.');
    neck('Superior Petrosal Sinus',n('Sigmoid Sinus'),1.2,[[12,1588,2],[24,1592,-11],[38,1596,-24]],'Connects cavernous and transverse-sigmoid systems along the petrous ridge.');
    a('Superior Petrosal Sinus','Cavernous Sinus');
    neck('Common Facial Vein',n('Internal Jugular Vein'),1.9,[[37,1529,23],[36,1510,6]],'Joins the internal jugular in the neck.');
    neck('Facial Vein',n('Common Facial Vein'),1.6,[[15,1588,54],[30,1558,48],[37,1529,23]],'Descends from the medial orbital region across the mandible.');
    neck('Retromandibular Vein',n('Common Facial Vein'),1.8,[[43,1562,7],[44,1544,11],[37,1529,23]],'Formed within the parotid, with the anterior division shown entering the common facial vein.');
    neck('Posterior Division of Retromandibular Vein',n('External Jugular Vein'),1.3,[[44,1544,11],[46,1541,9]],'Joins posterior auricular drainage to form the external jugular.');
    a('Posterior Division of Retromandibular Vein','Retromandibular Vein');
    neck('Superficial Temporal Vein',n('Retromandibular Vein'),1.25,[[43,1634,-10],[48,1595,0],[43,1562,7]],'Scalp return into the retromandibular vein.');
    neck('Maxillary Vein',n('Retromandibular Vein'),1.4,[[24,1560,32],[36,1559,17],[43,1562,7]],'Drains the pterygoid plexus.');

    const lungA = series('Thorax',materials.pulmArtery);
    const lungV = series('Thorax',materials.pulmVein);
    for (const [lobe,y,z] of [['Upper',1370,-18],['Lower',1247,-31],['Middle',1294,37]]) {
      if (!right && lobe === 'Middle') continue;
      const upper = lobe==='Upper';
      const lower = lobe==='Lower';
      lungA(lobe+' Lobar Pulmonary Artery',n('Pulmonary Artery'),3.5,[[upper?65:87,upper?1337:1327,-7],[86,y*.5+662,z*.6],[99,y,z]],'Carries deoxygenated blood to the '+lobe.toLowerCase()+' lobe.');
      lungV(lobe+' Lobe Pulmonary Venous Tributary',n((lower?'Inferior':'Superior')+' Pulmonary Vein'),2.7,[[93,y, z+7],[80,y*.5+650,z*.5],[70,lower?1282:1313,-10]],'Collects oxygenated blood from the '+lobe.toLowerCase()+' lobe.');
    }
    const chest = series('Thorax',A);
    const chestV = series('Thorax',V);
    chest('Costocervical Trunk',n('Subclavian Artery'),1.4,[[60,1421,-4],[41,1419,-34]],'Courses posteriorly toward the neck and upper thoracic wall.');
    chest('Supreme Intercostal Artery',n('Costocervical Trunk'),1.25,[[41,1419,-34],[28,1410,-46],[23,1397,-53]],'Supplies the first two posterior intercostal spaces.');
    chest('Musculophrenic Artery',n('Internal Thoracic Artery'),1.05,[[16,1230,92],[53,1207,75],[98,1171,34]],'Follows the costal margin to the diaphragm.');
    chest('Superior Epigastric Artery',n('Internal Thoracic Artery'),1.1,[[16,1230,92],[25,1160,81],[31,1075,74]],'Descends in the rectus sheath.');
    chestV('Internal Thoracic Vein',n('Brachiocephalic Vein'),2,[[21,1231,90],[22,1312,83],[31,1380,49],[32,1418,12]],'Collects anterior chest wall return.');
    chestV('Superior Intercostal Vein',right?'Azygos Vein':n('Brachiocephalic Vein'),1.7,[[23,1368,-54],[31,1377,-34],[23,right?1370:1408,right?-9:18]],'Collects upper posterior intercostal venous drainage.');
    for (let i=1;i<=11;i++) {
      const y = Math.round(SPINE['T'+i][1]*1000)-16;
      const z = Math.round(SPINE['T'+i][2]*1000)+13;
      const x = i<3 ? 79+i*10 : (i<6 ? 117 : 130);
      const origin = i<3 ? n('Supreme Intercostal Artery') : thoracic;
      const drain = i===1 ? n('Brachiocephalic Vein') : i<=4 ? n('Superior Intercostal Vein') :
        right ? 'Azygos Vein' : i<=8 ? 'Accessory Hemiazygos Vein' : 'Hemiazygos Vein';
      chest('T'+i+' Posterior Intercostal Artery',origin,.92,[[i<3?25:s*10,y,z],[44,y-5,z-17],[x*.84,y-15,z-4],[x,y-32,6],[x*.71,y-48,53]],'Curves around intercostal space '+i+' below its rib.');
      chestV('T'+i+' Posterior Intercostal Vein',drain,1.05,[[x*.71,y-45,56],[x+3,y-29,8],[x*.84,y-12,z-1],[44,y-2,z-13],[19,y+3,z+2]],'Returns blood from intercostal space '+i+'.');
    }

    const arm = series('Upper Limb',A);
    const armV = series('Upper Limb',V);
    const ax = n('Axillary Artery');
    const br = n('Brachial Artery');
    arm('Brachial Artery',ax,3,[[184,1292,-20],[194,1222,-16],[214,1152,-10],[236,1095,-4]],'From the lower border of teres major to the radial and ulnar bifurcation in the cubital fossa.');
    arm('Superior Thoracic Artery',ax,1,[[149,1382,-14],[115,1377,4],[94,1366,22]],'Supplies the upper anterior thoracic wall.');
    arm('Thoracoacromial Trunk',ax,1.5,[[163,1363,-17],[158,1371,9],[143,1387,24]],'Short trunk supplying the pectoral and deltoid regions.');
    arm('Lateral Thoracic Artery',ax,1.2,[[168,1356,-17],[141,1337,11],[132,1263,18]],'Descends along the thoracic wall near the border of pectoralis minor.');
    arm('Subscapular Artery',ax,1.8,[[176,1330,-19],[151,1312,-39]],'Divides into thoracodorsal and circumflex scapular branches.');
    arm('Thoracodorsal Artery',n('Subscapular Artery'),1.15,[[151,1312,-39],[133,1269,-53],[125,1216,-43]],'Supplies latissimus dorsi along the posterior axillary fold.');
    arm('Circumflex Scapular Artery',n('Subscapular Artery'),1.2,[[151,1312,-39],[142,1337,-63],[121,1341,-61]],'Passes through the triangular space into the scapular collateral network.');
    link(n('Circumflex Scapular Artery'),n('Suprascapular Artery'),'end',-1);
    arm('Posterior Circumflex Humeral Artery',ax,1.25,[[170,1327,-14],[168,1324,-44],[195,1320,-48],[216,1326,-25]],'Traverses the quadrangular space with the axillary nerve.');
    arm('Anterior Circumflex Humeral Artery',ax,.9,[[176,1327,-19],[190,1323,0],[211,1326,-6],[216,1326,-25]],'Circles the anterior surgical neck of the humerus.');
    link(n('Anterior Circumflex Humeral Artery'),n('Posterior Circumflex Humeral Artery'),'end',-1);
    arm('Profunda Brachii Artery',br,1.65,[[188,1261,-19],[183,1242,-47],[200,1213,-59],[226,1172,-51]],'Follows the radial nerve around the humeral shaft.');
    arm('Radial Collateral Artery',n('Profunda Brachii Artery'),1,[[220,1172,-42],[234,1140,-24],[243,1119,-12]],'Descends lateral to the humerus to join the radial recurrent artery.');
    arm('Radial Recurrent Artery',n('Radial Artery'),.9,[[238,1085,-3],[248,1099,-7],[243,1119,-12]],'Returns toward the lateral epicondyle.');
    link(n('Radial Recurrent Artery'),n('Radial Collateral Artery'),'end',-1);
    arm('Superior Ulnar Collateral Artery',br,1.1,[[201,1198,-14],[195,1155,-29],[181,1106,-33]],'Follows the ulnar nerve behind the medial epicondyle.');
    arm('Posterior Ulnar Recurrent Artery',n('Ulnar Artery'),.9,[[235,1087,-4],[193,1085,-16],[181,1106,-33]],'Connects with the superior ulnar collateral behind the elbow.');
    link(n('Posterior Ulnar Recurrent Artery'),n('Superior Ulnar Collateral Artery'),'end',-1);
    arm('Common Interosseous Artery',n('Ulnar Artery'),1.15,[[233,1066,-6],[227,1055,-16]],'Short common stem for the interosseous arteries.');
    for (const [part,z] of [['Anterior',-9],['Posterior',-28]]) arm(part+' Interosseous Artery',n('Common Interosseous Artery'),.85,[[227,1055,-16],[241,1007,z],[246,952,z+4],[251,917,z+12],[255,880,z+20]],'Supplies the '+part.toLowerCase()+' forearm compartment.');
    arm('Superficial Palmar Branch of Radial Artery',n('Radial Artery'),.95,[[270,858,22],[274,844,31],[282,834,28]],'Completes the ulnar-dominant superficial arch in this pattern.');
    link(n('Superficial Palmar Branch of Radial Artery'),n('Superficial Palmar Arch'),'end',-1);
    arm('Deep Palmar Arch',n('Radial Artery'),1.15,[[270,858,22],[286,845,12],[280,829,23],[263,830,27],[248,837,24]],'Radial continuation through the first interosseous space to the deep ulnar branch.');
    arm('Deep Branch of Ulnar Artery',n('Ulnar Artery'),.85,[[246,852,30],[243,841,26],[248,837,24]],'Completes the deep palmar arch.');
    link(n('Deep Branch of Ulnar Artery'),n('Deep Palmar Arch'),'end',-1);
    arm('Princeps Pollicis Artery',n('Deep Palmar Arch'),.85,[[285,843,14],[302,828,25],[315,802,35]],'Radial branch supplying the thumb.');
    armV('Brachial Vein',n('Axillary Vein'),3.2,[[242,1092,0],[218,1150,-6],[198,1224,-10],[186,1294,-12]],'Paired deep veins represented by one trunk from the cubital fossa to the basilic confluence.');
    armV('Radial Vein',n('Brachial Vein'),1.7,[[274,860,28],[270,896,17],[266,949,1],[258,1027,-1],[242,1092,0]],'Deep radial venae comitantes represented by one course.');
    armV('Ulnar Vein',n('Brachial Vein'),1.8,[[247,855,25],[237,946,0],[232,1029,-11],[242,1092,0]],'Deep ulnar venae comitantes represented by one course.');
    armV('Deep Palmar Venous Arch',n('Radial Vein'),1.2,[[247,855,25],[248,832,22],[271,825,21],[274,860,28]],'Communicates with both radial and ulnar deep veins.');
    a('Deep Palmar Venous Arch','Ulnar Vein');
    armV('Dorsal Venous Network of Hand',n('Cephalic Vein'),1.5,[[240,858,26],[241,822,9],[273,819,10],[278,862,26]],'Superficial plexus with cephalic and basilic outflow.');
    a('Dorsal Venous Network of Hand','Basilic Vein');
    armV('Median Antebrachial Vein',n('Basilic Vein'),1.2,[[261,826,37],[246,965,18],[214,1088,6]],'Variable superficial drainage of the anterior forearm.');
    for (let i=1;i<=3;i++) {
      const x = 288 - i*13;
      arm('Common Palmar Digital Artery '+i,n('Superficial Palmar Arch'),.72,[[x,820,34],[x,802,37],[x-1,786,40]],'Supplies adjacent sides of digits '+(i+1)+' and '+(i+2)+' via proper digital arteries.');
      for (const [digit,dx] of [['Radial',6],['Ulnar',-6]]) {
        arm('Proper Palmar Digital Artery '+i+' ('+digit+' Branch)',n('Common Palmar Digital Artery '+i),.48,[[x-1,786,40],[x+dx,778,41],[x+dx,738+(dx<0?i*7:2),48]],'Longitudinal digital branch supplying one side of a finger.');
      }
    }

    const viscera = series('Abdomen',A);
    const visceraV = series('Abdomen',V);
    const ky = right ? 1085 : 1108;
    viscera('Inferior Phrenic Artery',abdominal,1.2,[[s*3,1166,-24],[25,1185,-22],[63,1212,-16]],'Supplies the diaphragm from below.');
    viscera('Superior Suprarenal Arteries',n('Inferior Phrenic Artery'),.74,[[25,1185,-22],[38,1163,-28],[46,ky+32,-32]],'Representative descending branch to the adrenal gland.');
    viscera('Middle Suprarenal Artery',abdominal,.8,[[s*3,1145,-22],[25,ky+36,-24],[44,ky+31,-32]],'Direct adrenal branch of the abdominal aorta.');
    viscera('Inferior Suprarenal Artery',n('Renal Artery'),.75,[[34,ky+1,-27],[42,ky+14,-29],[47,ky+29,-31]],'Ascending renal arterial branch to the adrenal gland.');
    visceraV('Suprarenal Vein',right?ivc:n('Renal Vein'),1.55,[[45,ky+31,-28],[32,ky+16,-15],[right?19:26,ky+(right?13:-3),right?-14:0]],right?'Short direct right adrenal return to the IVC.':'Drains into the left renal vein.');
    visceraV('Gonadal Vein',right?ivc:n('Renal Vein'),1.8,[[42,870,18],[42,956,7],[32,1022,1],[right?17:26,ky-(right?22:3),right?-12:0]],right?'Direct caval return inferior to the right renal vein.':'Joins the left renal vein before reaching the IVC.');
    for (const [division,dy,z] of [['Anterior',4,7],['Posterior',0,-8]]) {
      viscera(division+' Division of Renal Artery',n('Renal Artery'),1.75,[[55,ky,-35],[62,ky+dy,-35+z]],'Renal hilar division giving rise to segmental end arteries.');
      for (const [part,y] of division==='Anterior' ? [['Superior',25],['Anterosuperior',12],['Anteroinferior',-10],['Inferior',-25]] : [['Posterior',3]]) {
        viscera(part+' Segmental Renal Artery',n(division+' Division of Renal Artery'),1.05,[[62,ky+dy,-35+z],[68,ky+y*.6,-35+z],[76,ky+y,-35+z]],'Supplies the '+part.toLowerCase()+' renal segment in the five-segment pattern.');
      }
    }
    visceraV('Ascending Lumbar Vein',right?'Azygos Vein':'Hemiazygos Vein',1.65,[[25,983,-11],[26,1066,-23],[right?14:18,right?1160:1155,-34]],'Longitudinal connection of lumbar veins with the azygos system.');
    a('Ascending Lumbar Vein','Common Iliac Vein');
    for (let i=1;i<=4;i++) {
      const y = Math.round(SPINE['L'+i][1]*1000);
      viscera('L'+i+' Lumbar Artery',abdominal,1.2,[[s*2,y,-12],[28,y-4,-29],[69,y-9,-16],[104,y-14,8]],'Segmental branch to posterior abdominal wall.');
      visceraV('L'+i+' Lumbar Vein',ivc,1.35,[[93,y-12,-22],[46,y-3,-35],[24,y,-19],[-s*17,y,-13]],'Posterior abdominal wall tributary communicating with the ascending lumbar vein.');
      link(n('L'+i+' Lumbar Vein'),n('Ascending Lumbar Vein'),2);
    }

    const pelvis = series('Pelvis',A);
    const pelvicV = series('Pelvis',V);
    const ant = n('Anterior Division of Internal Iliac Artery');
    const post = n('Posterior Division of Internal Iliac Artery');
    pelvis('Anterior Division of Internal Iliac Artery',n('Internal Iliac Artery'),2,[[30,876,-26],[33,858,-9]],'Principal pelvic visceral and perineal supply.');
    pelvis('Posterior Division of Internal Iliac Artery',n('Internal Iliac Artery'),1.85,[[30,876,-26],[41,882,-40]],'Supplies iliolumbar, lateral sacral and superior gluteal arteries.');
    for (const [branch,parent,points] of [
      ['Superior Gluteal',post,[[41,882,-40],[77,900,-62],[118,916,-61]]],
      ['Iliolumbar',post,[[41,882,-40],[32,931,-20],[52,974,4]]],
      ['Lateral Sacral',post,[[41,882,-40],[24,878,-56],[14,855,-69]]],
      ['Inferior Gluteal',ant,[[33,858,-9],[35,873,-52],[60,862,-72],[85,835,-74]]],
      ['Obturator',ant,[[33,858,-9],[44,853,11],[64,834,0]]],
      ['Internal Pudendal',ant,[[33,858,-9],[35,872,-57],[45,853,-61],[34,842,-42],[20,827,6]]],
      ['Middle Rectal',ant,[[33,858,-9],[18,857,-14],[7,851,-17]]],
      ['Superior Vesical',ant,[[33,858,-9],[26,884,16],[14,888,26]]]
    ]) {
      pelvis(branch+' Artery',parent,1.3,points,'Supplies the '+branch.toLowerCase()+' territory from the '+parent.toLowerCase()+'.');
      pelvicV(branch+' Vein',n('Internal Iliac Vein'),1.55,points.slice().reverse().map(([x,y,z])=>[x-4,y+2,z+3]),'Representative pelvic return from the '+branch.toLowerCase()+' territory.');
    }
    pelvis('Inferior Epigastric Artery',n('External Iliac Artery'),1.3,[[80,878,16],[52,918,46],[34,994,69],[31,1075,74]],'Ascends deep to rectus abdominis to meet the superior epigastric artery.');
    link(n('Inferior Epigastric Artery'),n('Superior Epigastric Artery'),'end',-1);
    pelvicV('Inferior Epigastric Vein',n('External Iliac Vein'),1.5,[[30,1071,69],[40,965,62],[74,883,15]],'Deep anterior abdominal wall drainage.');

    const leg = series('Lower Limb',A), legV = series('Lower Limb',V);
    const thigh = n('Profunda Femoris Artery');
    const pop = n('Popliteal Artery');
    leg('Medial Circumflex Femoral Artery',thigh,1.7,[[76,793,7],[62,815,-20],[84,837,-43],[101,850,-42]],'Curves behind the upper femur to the retinacular supply of the femoral head.');
    leg('Lateral Circumflex Femoral Artery',thigh,1.8,[[76,793,7],[103,797,17],[139,801,14]],'Passes laterally deep to sartorius and rectus femoris.');
    leg('Descending Branch of Lateral Circumflex Femoral Artery',n('Lateral Circumflex Femoral Artery'),1.15,[[139,801,14],[137,667,13],[124,541,2],[117,475,-3]],'Supplies vastus lateralis and joins the genicular anastomosis.');
    for (let i=1;i<=3;i++) {
      const y = 801-64*i;
      leg('Perforating Artery '+i+' of Profunda Femoris',thigh,1.12,[[98,y,-37],[113,y-12,-42],[134,y-33,-40]],'Pierces adductor magnus to supply posterior thigh.');
    }
    leg('Descending Genicular Artery',n('Femoral Artery'),1.05,[[55,544,-20],[36,506,-15],[30,465,-4]],'Branches near the distal adductor canal to the medial knee.');
    for (const [side,x,above] of [['Medial',30,'Descending Genicular Artery'],['Lateral',117,'Descending Branch of Lateral Circumflex Femoral Artery']]) {
      const sup = 'Superior '+side+' Genicular Artery';
      const inf = 'Inferior '+side+' Genicular Artery';
      const border = side === 'Medial' ? 24 : 129;
      leg(sup,pop,1,[[78,475,-66],[border,475,-51],[x,side==='Medial'?465:475,-4]],'Winds around the '+side.toLowerCase()+' femoral condyle into the periarticular network.');
      link(n(sup),n(above),'end',-1);
      leg(inf,pop,.9,[[79,417,-67],[border,414,-57],[border,420,2],[x,460,-3]],'Passes around the proximal tibia and joins the superior genicular circulation.');
      link(n(inf),n(sup),'end',-1);
    }
    leg('Middle Genicular Artery',pop,.95,[[78,443,-68],[78,441,-59],[78,440,-37]],'Penetrates posterior capsule to supply cruciate ligaments.');
    leg('Tibioperoneal Trunk',pop,2.2,[[78,390,-66],[79,370,-54],[77,345,-48]],'Short continuation of the popliteal artery after anterior tibial origin.');
    leg('Anterior Tibial Recurrent Artery',n('Anterior Tibial Artery'),.85,[[99,359,-20],[108,376,-12],[117,403,-10],[129,420,2]],'Ascends near the lateral tibial condyle to the genicular network.');
    link(n('Anterior Tibial Recurrent Artery'),n('Inferior Lateral Genicular Artery'),'end',2);
    leg('Dorsalis Pedis Artery',n('Anterior Tibial Artery'),1.4,[[78,68,-5],[76,63,9],[72,52,42],[69,45,66]],'Continues anterior tibial supply over the dorsum toward the first intermetatarsal interval.');
    leg('Medial Plantar Artery',n('Posterior Tibial Artery'),1,[[52,34,-11],[53,23,15],[56,21,59],[57,20,97]],'Follows the medial plantar compartment toward the great toe.');
    leg('Lateral Plantar Artery',n('Posterior Tibial Artery'),1.3,[[52,34,-11],[83,19,-1],[110,18,23],[109,20,39]],'Crosses the sole laterally and turns medially into the deep plantar arch.');
    leg('Deep Plantar Branch',n('Dorsalis Pedis Artery'),.95,[[69,45,66],[70,32,64],[71,20,56]],'Passes through the first intermetatarsal interval to complete the deep plantar arch.');
    link(n('Deep Plantar Branch'),n('Plantar Arch'),'end',-1);
    leg('Arcuate Artery',n('Dorsalis Pedis Artery'),.86,[[73,55,37],[92,48,40],[109,43,42]],'Courses laterally across the bases of the metatarsals.');
    for(let i=1;i<=4;i++) {
      const x=57+i*12;
      leg('Dorsal Metatarsal Artery '+i,n(i===1?'Dorsalis Pedis Artery':'Arcuate Artery'),.62,[[x,i===1?45:48,i===1?66:40],[x,37,78],[x,29,97-i*4]],'Dorsal supply to adjacent toes in web space '+i+'.');
      leg('Plantar Metatarsal Artery '+i,n('Plantar Arch'),.64,[[x,20,57],[x,15,73],[x,15,97-i*4]],'Plantar supply to adjacent toes in web space '+i+'.');
      leg('Plantar Perforating Branch '+i,n('Plantar Metatarsal Artery '+i),.42,[[x,15,73],[x,27,75],[x,37,78]],'Connects the plantar and dorsal systems in the intermetatarsal space.');
      link(n('Plantar Perforating Branch '+i),n('Dorsal Metatarsal Artery '+i),'end',1);
    }

    // Single representative centerlines for paired deep venae comitantes.
    legV('Deep Femoral Vein',n('Femoral Vein'),2.6,[[98,566,-41],[99,650,-38],[94,745,-35],[72,785,15]],'Drains deep thigh tributaries into the femoral vein.');
    legV('Medial Circumflex Femoral Vein',n('Deep Femoral Vein'),1.55,[[100,851,-47],[76,825,-40],[71,791,12]],'Collects deep medial hip return.');
    legV('Lateral Circumflex Femoral Vein',n('Deep Femoral Vein'),1.6,[[135,811,20],[99,800,18],[72,785,15]],'Collects lateral thigh and hip return.');
    legV('Tibioperoneal Venous Trunk',n('Popliteal Vein'),2.4,[[82,345,-52],[84,370,-59],[84,390,-71]],'Common channel of posterior tibial and fibular veins in this configuration.');
    legV('Anterior Tibial Vein',n('Popliteal Vein'),1.8,[[82,70,-4],[89,130,-10],[97,254,-13],[101,348,-18],[101,363,-44],[84,390,-71]],'Deep anterior compartment return through proximal interosseous membrane to popliteal vein.');
    legV('Fibular Vein',n('Tibioperoneal Venous Trunk'),1.45,[[90,71,-69],[90,160,-54],[96,261,-52],[82,345,-52]],'Accompanies the fibular artery to the deep venous confluence.');
    legV('Posterior Tibial Vein',n('Tibioperoneal Venous Trunk'),1.85,[[48,36,-14],[45,76,-54],[60,140,-56],[72,242,-50],[82,345,-52]],'Ascends from the plantar veins behind the medial malleolus.');
    legV('Deep Dorsal Vein of Foot',n('Anterior Tibial Vein'),1.3,[[77,48,65],[80,60,14],[82,70,-4]],'Deep dorsal return with dorsalis pedis.');
    for (const [part,x] of [['Medial',55],['Lateral',107]]) {
      legV(part+' Plantar Vein',n('Posterior Tibial Vein'),1.2,[[x,16,77],[x,18,25],[48,36,-14]],'Drains the '+part.toLowerCase()+' plantar compartment.');
    }
    legV('Medial Marginal Vein',n('Great Saphenous Vein'),1.3,[[49,35,85],[45,50,28],[45,70,-9]],'Medial continuation of the dorsal venous arch anterior to the medial malleolus.');
    legV('Lateral Marginal Vein',n('Small Saphenous Vein'),1.25,[[121,33,72],[123,39,3],[113,56,-60]],'Lateral continuation of the dorsal arch toward the small saphenous vein.');
    legV('Dorsal Venous Arch of Foot',n('Medial Marginal Vein'),1.25,[[121,33,72],[93,45,69],[66,45,76],[49,35,85]],'Superficial transverse collection network with medial and lateral outflow.');
    a('Dorsal Venous Arch of Foot','Lateral Marginal Vein');
    for(let i=1;i<=4;i++) {
      const x=57+i*12;
      legV('Dorsal Metatarsal Vein '+i,n('Dorsal Venous Arch of Foot'),.72,[[x,31,112-i*5],[x,39,88],[x,44,74]],'Dorsal digital tributaries to the superficial arch.');
    }
  });
}
