/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 🔬 3D MULTI-PLANAR RECONSTRUCTION (MPR) & CROSS-SECTION SLICING ENGINE
 * ───────────────────────────────────────────────────────────────────────────────
 * High-performance, real-time medical clipping plane engine for human anatomy.
 * Supports Axial (Transverse), Coronal (Frontal), and Sagittal (Median) slicing,
 * real-time normal flipping (invert section), animated holographic cutting visualizer
 * with millimeter grid & scanlines, and an exhaustive anatomical landmark lookup table.
 *
 * @author Human Anatomy 3D Atlas Suite
 * @version 1.0.0
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import * as THREE_MODULE from 'three';

// Resolve THREE instance (module, window global, or injected)
const getThree = (injectedThree) => {
  if (injectedThree) return injectedThree;
  if (typeof THREE_MODULE !== 'undefined' && Object.keys(THREE_MODULE).length > 0) return THREE_MODULE;
  if (typeof window !== 'undefined' && window.THREE) return window.THREE;
  return THREE_MODULE;
};

/* ─────────────────────────────────────────────────────────────────────────────
   1. ANATOMICAL LANDMARK & CLINICAL SCAN DATABASE
   ───────────────────────────────────────────────────────────────────────────── */
export const ANATOMICAL_LANDMARKS = {
  axial: [
    {
      min: 1.78,
      max: 1.86,
      level: 'Cranial Vertex / Calvaria (Superior Parietal & Frontal Bones)',
      structures: 'Superior sagittal sinus, cerebral falx (falx cerebri), parietal bone diploë, corona radiata vertex, arachnoid granulations',
      clinicalScan: 'Non-contrast Brain CT - Vertex convexity slices, subdural hematoma & meningioma screening',
      tag: 'Vertex'
    },
    {
      min: 1.72,
      max: 1.78,
      level: 'Centrum Semiovale / Superior Cerebral Cortex',
      structures: 'Centrum semiovale (subcortical white matter), superior frontal & parietal gyri, precentral & postcentral motor-sensory strips, cingulate sulcus',
      clinicalScan: 'Brain MRI T1/T2/FLAIR - Subcortical white matter ischemic changes (Fazekas scale)',
      tag: 'Centrum Semiovale'
    },
    {
      min: 1.66,
      max: 1.72,
      level: 'Lateral Ventricles & Corpus Callosum',
      structures: 'Body and anterior horns of lateral ventricles, genu & splenium of corpus callosum, caudate nucleus body, internal capsule superior fibers, choroid plexus',
      clinicalScan: 'Axial Brain CT/MRI - Evans index calculation for hydrocephalus, subependymal giant cell astrocytoma screening',
      tag: 'Ventricular Body'
    },
    {
      min: 1.60,
      max: 1.66,
      level: 'Basal Ganglia & Thalamus / 3rd Ventricle',
      structures: 'Putamen, globus pallidus, thalamus, 3rd ventricle, head of caudate nucleus, anterior & posterior limbs of internal capsule, insular cortex, pineal gland calcification',
      clinicalScan: 'Axial Brain CT - ASPECTS scoring for acute MCA ischemic stroke, lenticulostriate hypertensive hemorrhage',
      tag: 'Basal Ganglia'
    },
    {
      min: 1.54,
      max: 1.60,
      level: 'Suprasellar Cistern, Midbrain & Circle of Willis',
      structures: 'Cerebral peduncles (mesencephalon), substantia nigra, red nucleus, basilar artery apex, Circle of Willis, optic chiasm, pituitary stalk & gland, temporal lobes (uncus)',
      clinicalScan: 'CTA Head & CT Perfusion - Basilar tip & anterior communicating artery aneurysm evaluation, uncal herniation',
      tag: 'Circle of Willis'
    },
    {
      min: 1.48,
      max: 1.54,
      level: 'Pons, Cerebellum & 4th Ventricle (Posterior Fossa)',
      structures: 'Pons, cerebellopontine angle (CPA), 4th ventricle, cerebellar hemispheres, cerebellar vermis, petrous temporal bones, internal acoustic canal (IAC - CN VII & VIII)',
      clinicalScan: 'High-Resolution IAC CT / MRI - Vestibular schwannoma (acoustic neuroma), basilar artery occlusion, pontine hemorrhage',
      tag: 'Pons & Cerebellum'
    },
    {
      min: 1.42,
      max: 1.48,
      level: 'Foramen Magnum, Medulla Oblongata & C1 (Atlas)',
      structures: 'Medulla oblongata, cerebellar tonsils, dens (odontoid process) of C2 axis, anterior & posterior arches of C1 atlas, vertebral arteries (V3/V4), mastoid air cells, sphenoid & maxillary sinuses',
      clinicalScan: 'C-Spine Trauma CT - Atlanto-occipital dislocation, Jefferson C1 fracture, type II odontoid fracture, tonsillar herniation',
      tag: 'Foramen Magnum'
    },
    {
      min: 1.36,
      max: 1.42,
      level: 'C3-C4 - Mid-Cervical Spine & Carotid Bifurcation',
      structures: 'Carotid bifurcation into Internal & External Carotid Arteries (carotid bulb), internal jugular veins, hyoid bone, epiglottis, pharynx, spinal cord within cervical spinal canal',
      clinicalScan: 'Neck CTA - NASCET carotid artery stenosis grading, vulnerable plaque ulceration, retropharyngeal abscess',
      tag: 'Carotid Bifurcation'
    },
    {
      min: 1.30,
      max: 1.36,
      level: 'C6-C7 - Cricoid Cartilage & Thyroid Gland',
      structures: 'Cricoid cartilage, thyroid gland (isthmus, right & left lobes), vocal cords / subglottic larynx, esophagus, trachea, common carotid arteries, vertebral arteries in transverse foramina',
      clinicalScan: 'Neck CT with IV Contrast - Thyroid nodules (TIRADS), vocal cord paralysis, deep neck infection',
      tag: 'Thyroid Gland'
    },
    {
      min: 1.24,
      max: 1.30,
      level: 'T1-T2 - Superior Thoracic Aperture (Thoracic Inlet)',
      structures: 'Lung apices, clavicular heads, sternoclavicular joints, right & left brachiocephalic (innominate) veins, brachiocephalic trunk, left common carotid, left subclavian artery, trachea, esophagus',
      clinicalScan: 'Chest CT - Thoracic inlet syndrome, apical Pancoast tumor, central venous catheter tip position clearance',
      tag: 'Thoracic Inlet'
    },
    {
      min: 1.18,
      max: 1.24,
      level: 'T3-T4 - Thoracic Plane of Ludwig (Angle of Louis)',
      structures: 'Sternal angle (Angle of Louis), Aortic Arch, tracheal carina bifurcation into primary bronchi, superior vena cava (SVC), azygos vein arch emptying into SVC, pulmonary trunk bifurcation',
      clinicalScan: 'Standard CT Chest - Landmark dividing superior from inferior mediastinum; Stanford Type A vs Type B aortic dissection border',
      tag: 'Ludwig Plane (T4)'
    },
    {
      min: 1.12,
      max: 1.18,
      level: 'T5-T6 - Pulmonary Arterial Trunk & Main Hila',
      structures: 'Main pulmonary trunk dividing into right and left pulmonary arteries (saddle pulmonary embolism site), ascending aorta, descending thoracic aorta, left atrium, pulmonary hila, pulmonary veins',
      clinicalScan: 'CT Pulmonary Angiography (CTPA) - Gold-standard acute pulmonary embolism (PE) diagnosis & right ventricular strain',
      tag: 'Pulmonary Trunk'
    },
    {
      min: 1.06,
      max: 1.12,
      level: 'T7-T8 - Mid-Cardiac Four-Chamber Plane',
      structures: 'Left ventricle (thick posterior-lateral wall), right ventricle (anterior beneath sternum), left atrium, right atrium, interventricular septum, mitral & tricuspid valves, descending thoracic aorta, lower lobes of lungs',
      clinicalScan: 'Coronary CTA & Cardiac MRI - Four-chamber view, myocardial infarction territory mapping, valve calcification',
      tag: 'Cardiac 4-Chamber'
    },
    {
      min: 1.00,
      max: 1.06,
      level: 'T9-T10 - Diaphragmatic Dome & Gastroesophageal Junction',
      structures: 'Central dome of diaphragm, inferior vena cava (caval foramen), esophagus entering gastric cardia (GE junction), gastric fundus, hepatic dome (Segments VII, VIII, II), superior pole of spleen',
      clinicalScan: 'Thoraco-Abdominal CT - Hiatal hernia, diaphragmatic rupture in blunt trauma, Mallory-Weiss GE junction pathology',
      tag: 'GE Junction & Diaphragm'
    },
    {
      min: 0.94,
      max: 1.00,
      level: 'T12-L1 - Celiac Axis & Transpyloric Plane (Addison)',
      structures: 'Celiac trunk trifurcation (common hepatic, splenic, left gastric arteries), gastric body & antrum, duodenal bulb (L1), pancreas body & tail, spleen, left & right adrenal (suprarenal) glands, liver hilum',
      clinicalScan: 'Triphasic Abdominal CT - Pancreatic ductal adenocarcinoma, celiac artery compression (MALS), adrenal adenoma protocol',
      tag: 'Celiac Axis / L1'
    },
    {
      min: 0.88,
      max: 0.94,
      level: 'L1-L2 - Renal Hila & Superior Mesenteric Artery (SMA)',
      structures: 'Superior mesenteric artery (SMA) & vein (SMV), left and right kidneys with renal pelvis, left renal vein crossing anterior to aorta under SMA, head of pancreas, descending (2nd) duodenum, IVC',
      clinicalScan: 'Abdominal CTA - Renal artery stenosis, Nutcracker syndrome (left renal vein entrapment), mesenteric ischemia',
      tag: 'Renal Hila / SMA'
    },
    {
      min: 0.82,
      max: 0.88,
      level: 'L3 - Subcostal Plane & Umbilical Approach',
      structures: 'Inferior poles of kidneys, horizontal (3rd) duodenum crossing aorta, transverse colon, abdominal aorta prior to bifurcation, inferior vena cava, jejunal & ileal mesenteric loops, psoas major, conus medullaris',
      clinicalScan: 'Abdomen/Pelvis CT - Infrarenal abdominal aortic aneurysm (AAA) measurement, duodenal hematoma',
      tag: 'Subcostal / L3'
    },
    {
      min: 0.76,
      max: 0.82,
      level: 'L4-L5 - Aortic Bifurcation & Iliac Crests',
      structures: 'Bifurcation of abdominal aorta into right & left common iliac arteries (L4 level), confluence of common iliac veins into IVC (L5), iliac crests, ascending & descending colon, cauda equina in thecal sac',
      clinicalScan: 'Lumbar Spine CT / Pelvic CTA - L4-L5 disc herniation / radiculopathy, Leriche aortoiliac occlusive syndrome',
      tag: 'Aortic Bifurcation'
    },
    {
      min: 0.70,
      max: 0.76,
      level: 'S1-S2 - Sacroiliac (SI) Joints & Pelvic Inlet (Brim)',
      structures: 'Sacral promontory, sacroiliac joints, internal and external iliac arteries/veins, cecum & vermiform appendix (right lower quadrant), sigmoid colon, iliopsoas muscles, sacral plexus nerves',
      clinicalScan: 'CT Abdomen/Pelvis - Acute appendicitis with appendicolith, sacroiliitis (ankylosing spondylitis), pelvic brim lymphadenopathy',
      tag: 'Sacroiliac / Pelvic Inlet'
    },
    {
      min: 0.64,
      max: 0.70,
      level: 'Mid-Pelvis - Bladder, Rectum & Reproductive Organs',
      structures: 'Urinary bladder (trigone), lower ureters, rectum (mesorectum), prostate gland & seminal vesicles (male) / uterus & ovaries/adnexa (female), femoral heads in acetabula, obturator internus',
      clinicalScan: 'Pelvic MRI - Prostate PIRADS localization, rectal cancer circumferential resection margin (CRM), uterine fibroids',
      tag: 'Mid-Pelvis'
    },
    {
      min: 0.58,
      max: 0.64,
      level: 'Pubic Symphysis & Femoral Triangles (Groin)',
      structures: 'Pubic symphysis, femoral neurovascular bundle (Femoral Nerve, Artery, Vein, Canal: NAVEL), greater trochanter of femur, perineum & ischiorectal fossa, pectineus, adductor longus, gluteus maximus',
      clinicalScan: 'Pelvis / Extremity CTA - Femoral arterial catheterization access site, pubic rami fractures, inguinal vs femoral hernia',
      tag: 'Femoral Triangle'
    },
    {
      min: 0.50,
      max: 0.58,
      level: 'Proximal Thigh & Subtrochanteric Femoral Shaft',
      structures: 'Femoral diaphysis cortex, quadriceps femoris (rectus femoris, vastus lateralis, medialis, intermedius), hamstring group, profunda femoris & superficial femoral vessels, sciatic nerve in posterior compartment',
      clinicalScan: 'Thigh MRI / CT - Subtrochanteric atypical femur fracture, deep vein thrombosis (DVT) in femoral vein, soft tissue sarcoma',
      tag: 'Proximal Thigh'
    },
    {
      min: 0.42,
      max: 0.50,
      level: 'Mid-Thigh (Adductor / Subsartorial Hunter Canal)',
      structures: 'Mid-femoral diaphysis, subsartorial adductor canal (containing superficial femoral artery, femoral vein, saphenous nerve), sartorius muscle, vastus medialis, semimembranosus/semitendinosus, sciatic nerve',
      clinicalScan: 'Lower Extremity Arterial Doppler / CTA - Superficial femoral artery (SFA) atherosclerotic occlusion, Hunter canal compression',
      tag: 'Mid-Thigh'
    },
    {
      min: 0.35,
      max: 0.42,
      level: 'Knee Joint, Menisci & Popliteal Fossa',
      structures: 'Distal femoral condyles, patella & patellofemoral joint, patellar tendon, tibial plateau, anterior & posterior cruciate ligaments (ACL, PCL), medial & lateral menisci, popliteal artery/vein, tibial nerve',
      clinicalScan: 'Knee MRI - Complete ACL tear, bucket-handle meniscal tear, popliteal (Baker) cyst, Schatzker tibial plateau fracture',
      tag: 'Knee Joint'
    },
    {
      min: 0.25,
      max: 0.35,
      level: 'Proximal Crus (Leg) - Tibia & Fibula',
      structures: 'Proximal tibial shaft, fibular head and neck (common fibular nerve course), anterior compartment (tibialis anterior), lateral compartment (fibularis muscles), posterior compartment (gastrocnemius, soleus), anterior/posterior tibial vessels',
      clinicalScan: 'Lower Leg CT / Compartment Pressure - Acute traumatic anterior compartment syndrome, fibular neck fracture with foot drop',
      tag: 'Proximal Leg'
    },
    {
      min: 0.15,
      max: 0.25,
      level: 'Distal Crus & Calcaneal (Achilles) Tendon',
      structures: 'Distal tibia and fibular shafts, crural interosseous membrane, Achilles tendon, tibialis posterior tendon, flexor digitorum longus, flexor hallucis longus, posterior tibial neurovascular bundle',
      clinicalScan: 'Ankle / Leg MRI - Achilles tendon complete rupture (gap measurement), tendonitis, stress fracture of tibia',
      tag: 'Achilles Tendon'
    },
    {
      min: 0.05,
      max: 0.15,
      level: 'Talocrural Joint & Tarsus (Ankle)',
      structures: 'Talus (talar dome), medial & lateral malleoli, calcaneus, anterior talofibular ligament (ATFL), calcaneofibular ligament (CFL), deltoid ligament, tarsal tunnel (posterior tibial nerve)',
      clinicalScan: 'Ankle CT / MRI - Bimalleolar / Trimalleolar ankle fracture (Weber classification), osteochondral lesion of talus (OLT)',
      tag: 'Ankle / Tarsus'
    },
    {
      min: -0.05,
      max: 0.05,
      level: 'Plantar Pedis & Metatarsals (Foot Sole)',
      structures: 'Metatarsal bones 1-5, proximal/middle/distal phalanges, plantar aponeurosis (fascia), intrinsic plantar flexor muscles, sesamoid bones beneath 1st metatarsal head, lateral/medial plantar nerves',
      clinicalScan: 'Foot MRI / CT - Lisfranc fracture-dislocation, plantar fasciitis, diabetic foot neuropathic ulceration & osteomyelitis',
      tag: 'Plantar Pedis'
    }
  ],

  coronal: [
    {
      min: 0.18,
      max: 0.30,
      level: 'Anterior Abdominal & Thoracic Wall (Pre-Sternal / Rectus Plane)',
      structures: 'Subcutaneous adipose, pectoralis major muscle, rectus abdominis muscle, anterior rectus sheath, pubic crest, anterior cortical table of sternum, costal margins',
      clinicalScan: 'Anterior Chest/Abdominal Wall CT - Rectus sheath hematoma, ventral / epigastric / umbilical hernia defect sizing',
      tag: 'Anterior Wall'
    },
    {
      min: 0.12,
      max: 0.18,
      level: 'Retrosternal & Anterior Thoraco-Abdominal Visceral Wall',
      structures: 'Sternum (manubrium, body, xiphoid), costal cartilages, anterior mediastinum (thymic bed), internal thoracic (mammary) vessels, transversus thoracis muscle, parietal peritoneum',
      clinicalScan: 'Coronal Chest CT - Anterior mediastinal "4 Ts" mass protocol (Thymoma, Teratoma, Thyroid substernal goiter, Terrible lymphoma)',
      tag: 'Retrosternal'
    },
    {
      min: 0.05,
      max: 0.12,
      level: 'Anterior Visceral Organ Layer (Ventricles, Liver Anterior, Ascending/Descending Colon)',
      structures: 'Right ventricle (sternocostal surface), left anterior descending artery (LAD), hepatic segments IV, V, VI, gallbladder fundus, greater omentum, transverse colon, mobile small bowel loops',
      clinicalScan: 'Coronal Contrast Abdominal CT - Small bowel obstruction transition point, gallbladder cholecystitis, hepatic anterior lobe lesions',
      tag: 'Anterior Viscera'
    },
    {
      min: -0.02,
      max: 0.05,
      level: 'Mid-Coronal Organ Core (Great Vessels, Trachea, Hilar Axis, Liver & Spleen Core)',
      structures: 'Ascending aorta, aortic arch, superior vena cava (SVC), pulmonary arterial bifurcation, carina & primary bronchi, right and left cardiac atria, portal vein bifurcation, hepatic veins, celiac trunk, spleen',
      clinicalScan: 'Coronal CT Angiography Chest & Abdomen - Aortic arch aneurysm, tracheobronchial arborization, portal hypertension & varices',
      tag: 'Organ Core / Hilum'
    },
    {
      min: -0.09,
      max: -0.02,
      level: 'Retroperitoneum & Posterior Mediastinum (Kidneys, Adrenals, Aorta, Esophagus)',
      structures: 'Descending thoracic & abdominal aorta, Inferior Vena Cava (IVC), left & right kidneys with cortico-medullary differentiation, adrenal glands, renal vessels, esophagus, azygos vein, thoracic duct',
      clinicalScan: 'Coronal CT Urogram / Renal Protocol CT - Bilateral renal symmetry, nephrolithiasis, renal cell carcinoma (RCC) staging',
      tag: 'Retroperitoneum'
    },
    {
      min: -0.16,
      max: -0.09,
      level: 'Vertebral Column & Spinal Canal (Cervical to Sacral Bodies, Cauda Equina)',
      structures: 'Cervical, thoracic, lumbar vertebral bodies, intervertebral discs, anterior & posterior longitudinal ligaments, spinal cord & cauda equina within spinal canal, pedicles, psoas major attachments',
      clinicalScan: 'Coronal Spine CT / MRI - Scoliosis Cobb angle quantification, burst compression fractures, spinal canal central stenosis',
      tag: 'Vertebral Column'
    },
    {
      min: -0.30,
      max: -0.16,
      level: 'Posterior Musculature & Neural Arches (Laminae, Spinous Processes, Erector Spinae)',
      structures: 'Vertebral laminae, spinous processes, facet (zygapophyseal) joints, transverse processes, erector spinae muscle column (iliocostalis, longissimus, spinalis), trapezius, latissimus dorsi, gluteal musculature',
      clinicalScan: 'Coronal Spine & Pelvis CT - Spondylolysis (pars interarticularis fracture), posterior element comminution, paraspinal denervation',
      tag: 'Posterior Wall'
    }
  ],

  sagittal: [
    {
      min: -0.65,
      max: -0.32,
      level: 'Left Lateral Arm & Deltoid Abduction Plane',
      structures: 'Left deltoid muscle, glenohumeral joint lateral capsule, biceps brachii, triceps, humerus diaphysis, lateral thoracic rib cage (ribs 4-9), lateral femoral epicondyle, iliotibial (IT) band',
      clinicalScan: 'Sagittal Shoulder / Upper Extremity MRI - Rotator cuff full-thickness tears, subacromial impingement, humeral shaft trauma',
      tag: 'Left Extremity'
    },
    {
      min: -0.32,
      max: -0.18,
      level: 'Left Mid-Clavicular / Flank (Lateral Thorax & Left Kidney Cortex)',
      structures: 'Left lung superior & inferior lobes, cardiac apex, spleen lateral parenchyma, left kidney lateral cortex, left colic (splenic) flexure, left psoas and iliacus muscles, left femoral head and neck',
      clinicalScan: 'Sagittal Chest / Abdomen CT - Left lung basal atelectasis vs consolidation, splenic trauma subcapsular hematoma, femoral neck fracture',
      tag: 'Left Flank'
    },
    {
      min: -0.18,
      max: -0.06,
      level: 'Left Para-Sagittal Plane (Left Ventricle, Aorta, Spleen & Left Hilum)',
      structures: 'Left cerebral hemisphere, left orbit, left pulmonary artery & main bronchus, aortic arch & descending thoracic aorta, left ventricle (inflow/outflow), left atrium, spleen hilum, left adrenal, left renal hilum',
      clinicalScan: 'Sagittal Cardiac MRI / CTA - Coarctation of aorta, left ventricular ejection fraction, left pulmonary artery branching',
      tag: 'Left Para-Sagittal'
    },
    {
      min: -0.06,
      max: 0.06,
      level: 'Mid-Sagittal / Median Anatomical Plane (CNS Axis & Thoraco-Abdominal Midline)',
      structures: 'Corpus callosum (rostrum, genu, body, splenium), brainstem (midbrain, pons, medulla), 4th ventricle, cerebellar vermis, pituitary gland, nasal septum, oral cavity & tongue, trachea, esophagus, sternum, vertebral column (C1-Coccyx), spinal cord, pubic symphysis',
      clinicalScan: 'Sagittal Brain & Full-Spine MRI - Chiari malformations, pituitary adenoma sellar expansion, spinal cord compression / disc protrusion',
      tag: 'Mid-Sagittal'
    },
    {
      min: 0.06,
      max: 0.18,
      level: 'Right Para-Sagittal Plane (Caval Axis, Right Atrium, Hepatic Hilum & Gallbladder)',
      structures: 'Right cerebral hemisphere, right orbit, superior & inferior vena cava entering right atrium, right pulmonary artery & bronchus, liver caudate & right lobes, gallbladder, portal vein, right kidney & renal hilum',
      clinicalScan: 'Sagittal Abdominal Ultrasound / CT - IVC thrombosis / filter evaluation, gallbladder cholelithiasis, portal vein velocity',
      tag: 'Right Para-Sagittal'
    },
    {
      min: 0.18,
      max: 0.32,
      level: 'Right Mid-Clavicular / Hepatic Flank (Right Lung 3 Lobes & Liver Parenchyma)',
      structures: 'Right lung upper, middle, and lower lobes, horizontal & oblique pulmonary fissures, hepatic segments V, VI, VII, VIII, hepatic flexure of colon, right kidney, right hip joint',
      clinicalScan: 'Sagittal Chest & Liver CT - Right lung nodule fissure relationship, hepatic colorectal metastasis surgical resection planning',
      tag: 'Right Flank'
    },
    {
      min: 0.32,
      max: 0.65,
      level: 'Right Lateral Arm & Deltoid Abduction Plane',
      structures: 'Right deltoid, glenohumeral joint, biceps, triceps, humerus diaphysis, lateral ribs, right lateral thigh & iliotibial (IT) band',
      clinicalScan: 'Sagittal Shoulder / Arm MRI - Supraspinatus tendon tear, acromioclavicular joint separation, humeral trauma',
      tag: 'Right Extremity'
    }
  ]
};

/* ─────────────────────────────────────────────────────────────────────────────
   2. HOLOGRAPHIC SHADER DEFINITION
   ───────────────────────────────────────────────────────────────────────────── */
const HOLOGRAPHIC_VERTEX_SHADER = `
varying vec2 vUv;
varying vec3 vWorldPosition;
varying vec3 vNormal;

void main() {
  vUv = uv;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPos.xyz;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

const HOLOGRAPHIC_FRAGMENT_SHADER = `
varying vec2 vUv;
varying vec3 vWorldPosition;
varying vec3 vNormal;

uniform float uTime;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform vec3 uColorAmbient;
uniform float uGridScale;
uniform float uScanlineSpeed;
uniform float uBorderWidth;
uniform float uOpacity;
uniform float uInverted;

void main() {
  vec2 centeredUv = vUv - 0.5;
  vec2 absUv = abs(centeredUv);

  // 1. Dual-frequency coordinate grid (mm & cm simulation)
  vec2 gridUv = vUv * uGridScale;
  vec2 gridFract = abs(fract(gridUv - 0.5) - 0.5);
  vec2 gridDeriv = fwidth(gridUv);
  vec2 gridLine = smoothstep(gridDeriv * 1.4, vec2(0.0), gridFract);
  float minorGrid = max(gridLine.x, gridLine.y) * 0.22;

  // Major centimeter grid lines (every 5 subdivisions)
  vec2 majorGridFract = abs(fract(gridUv * 0.2 - 0.5) - 0.5);
  vec2 majorGridLine = smoothstep(gridDeriv * 0.4, vec2(0.0), majorGridFract);
  float majorGrid = max(majorGridLine.x, majorGridLine.y) * 0.55;

  // 2. High-Tech Center Reticle & Concentric Aiming Rings
  float distCenter = length(centeredUv);
  float crosshairX = smoothstep(0.0035, 0.0, abs(centeredUv.y)) * step(abs(centeredUv.x), 0.48);
  float crosshairY = smoothstep(0.0035, 0.0, abs(centeredUv.x)) * step(abs(centeredUv.y), 0.48);
  float reticleCenter = max(crosshairX, crosshairY) * 0.65;

  float ring1 = smoothstep(0.005, 0.0, abs(distCenter - 0.06)) * 0.75;
  float ring2 = smoothstep(0.003, 0.0, abs(distCenter - 0.14)) * 0.45;
  float centerReticle = reticleCenter + ring1 + ring2;

  // 3. Luminous Animated Medical Scanline Bar
  float scanPos = fract(uTime * uScanlineSpeed);
  float scanDist = abs(vUv.y - scanPos);
  float scanline = smoothstep(0.05, 0.0, scanDist) * 0.85;

  // High-frequency CRT phosphor shimmer
  float crt = sin(vUv.y * 320.0 + uTime * 5.0) * 0.04 + 0.96;

  // 4. Pulsating Neon Border Edge Glow
  float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
  float borderPulse = 1.0 + 0.25 * sin(uTime * 3.6);
  float borderEdge = smoothstep(uBorderWidth, 0.0, edgeDist) * borderPulse;

  // Corner HUD brackets
  float cornerX = step(0.44, absUv.x);
  float cornerY = step(0.44, absUv.y);
  float cornerBracket = cornerX * cornerY * 0.8;

  // 5. Plane Surface Ambient & Subtle Radial Glow
  float planeFill = max(0.0, (1.0 - distCenter * 1.4) * 0.08);

  // 6. Directional Normal Inversion Hue Shift
  float invertTone = uInverted > 0.5 ? 0.2 : 0.0;

  // 7. Composite color formulation
  float totalIntensity = (minorGrid + majorGrid + centerReticle + scanline + borderEdge * 1.5 + cornerBracket + planeFill) * crt;
  totalIntensity = clamp(totalIntensity, 0.0, 1.0);

  vec3 col = mix(uColorSecondary, uColorPrimary, clamp(scanline * 1.3 + borderEdge * 0.85 + centerReticle, 0.0, 1.0));
  if (invertTone > 0.0) {
    col = mix(col, vec3(col.r * 1.2, col.g * 0.8, col.b * 1.1), 0.25);
  }
  col += uColorAmbient * planeFill;

  // Razor electric highlight on bright intersections
  col += vec3(1.0) * (pow(borderEdge, 2.5) * 0.55 + pow(scanline, 2.2) * 0.45);

  float finalAlpha = clamp(totalIntensity * uOpacity, 0.0, 0.95);
  if (finalAlpha < 0.015) discard;

  gl_FragColor = vec4(col, finalAlpha);
}
`;

/* ─────────────────────────────────────────────────────────────────────────────
   3. COLOR THEMES
   ───────────────────────────────────────────────────────────────────────────── */
export const COLOR_THEMES = {
  cyan: {
    name: 'Electric Cyan',
    primary: [0.0, 0.92, 1.0],      // #00ebff
    secondary: [0.0, 0.38, 1.0],    // #0060ff
    ambient: [0.0, 0.08, 0.20],     // subtle dark cyan
    hex: 0x00ebff
  },
  amber: {
    name: 'Medical CT Amber',
    primary: [1.0, 0.65, 0.0],      // #ffa600
    secondary: [1.0, 0.22, 0.0],    // #ff3800
    ambient: [0.20, 0.08, 0.0],     // subtle dark amber
    hex: 0xffa600
  },
  emerald: {
    name: 'Bioluminescent Emerald',
    primary: [0.0, 1.0, 0.60],      // #00ff99
    secondary: [0.0, 0.65, 0.35],    // #00a659
    ambient: [0.0, 0.16, 0.08],     // subtle dark green
    hex: 0x00ff99
  }
};

/* ─────────────────────────────────────────────────────────────────────────────
   4. AXIS CONFIGURATIONS
   ───────────────────────────────────────────────────────────────────────────── */
export const AXIS_CONFIGS = {
  axial: {
    axis: 'axial',
    name: 'Axial / Transverse Plane (Y-Axis)',
    description: 'Horizontal anatomical cross-section perpendicular to long body axis (Cranial to Caudal).',
    min: 0.0,           // Plantar pedis (feet)
    max: 1.85,          // Cranial vertex (skull)
    defaultPos: 0.65,   // ~1.20m (T4 Thoracic plane)
    width: 1.25,        // X span
    height: 0.70,       // Z span
    meshRotation: [-Math.PI / 2, 0, 0],
    defaultNormal: [0, 1, 0], // Keeps inferior (Y <= pos), clips superior (Y > pos)
    unit: 'm (Y)',
    invertLabelTrue: 'Viewing Superior Half (Cranial View)',
    invertLabelFalse: 'Viewing Inferior Half (Standard CT View)'
  },
  coronal: {
    axis: 'coronal',
    name: 'Coronal / Frontal Plane (Z-Axis)',
    description: 'Vertical anatomical cross-section dividing body into Anterior (Ventral) and Posterior (Dorsal).',
    min: -0.25,         // Posterior (Spine)
    max: 0.25,          // Anterior (Sternum)
    defaultPos: 0.50,   // ~0.00m (Mid-coronal organ core)
    width: 1.25,        // X span
    height: 1.95,       // Y span
    meshRotation: [0, 0, 0],
    defaultNormal: [0, 0, 1], // Keeps posterior (Z <= pos), clips anterior (Z > pos)
    unit: 'm (Z)',
    invertLabelTrue: 'Viewing Anterior Half (Ventral View)',
    invertLabelFalse: 'Viewing Posterior Half (Dorsal View)'
  },
  sagittal: {
    axis: 'sagittal',
    name: 'Sagittal / Median Plane (X-Axis)',
    description: 'Vertical anatomical cross-section dividing body into Left and Right halves.',
    min: -0.60,         // Anatomical Left
    max: 0.60,          // Anatomical Right
    defaultPos: 0.50,   // 0.00m (Mid-sagittal)
    width: 0.70,        // Z span
    height: 1.95,       // Y span
    meshRotation: [0, Math.PI / 2, 0],
    defaultNormal: [1, 0, 0], // Keeps left (X <= pos), clips right (X > pos)
    unit: 'm (X)',
    invertLabelTrue: 'Viewing Right Half (From Left)',
    invertLabelFalse: 'Viewing Left Half (From Right)'
  }
};

/* ─────────────────────────────────────────────────────────────────────────────
   5. CROSS-SECTION ENGINE CLASS
   ───────────────────────────────────────────────────────────────────────────── */
export class CrossSectionEngine {
  /**
   * Initializes the 3D Cross-Section Slicing Engine.
   * @param {Object} options
   * @param {THREE.Scene} options.scene - Active Three.js scene
   * @param {THREE.WebGLRenderer} options.renderer - Active Three.js renderer
   * @param {THREE.Camera} options.camera - Active Three.js camera
   * @param {Object} [options.THREE] - Optional injected Three.js instance
   */
  constructor(options = {}) {
    this.THREE = getThree(options.THREE);
    this.scene = options.scene || null;
    this.renderer = options.renderer || null;
    this.camera = options.camera || null;

    // Engine State
    this.enabled = false;
    this.axis = 'axial';
    this.normalizedPos = AXIS_CONFIGS.axial.defaultPos;
    this.inverted = false;
    this.visualPlaneVisible = true;
    this.theme = 'cyan';
    this.scanlineSpeed = 0.35;
    this.arrowHelperVisible = true;
    this.elapsedTime = 0;

    // Callbacks & listeners
    this._listeners = new Map();

    // Three.js Slicing Plane
    this.clippingPlane = new this.THREE.Plane(new this.THREE.Vector3(0, 1, 0), -1.2);

    // Holographic Visual Helper System
    this.helperGroup = new this.THREE.Group();
    this.helperGroup.name = 'MPR_HolographicCuttingVisualizer';
    this.helperGroup.visible = false;

    // Build the holographic cutting visualizer mesh & border
    this._initHolographicVisualizer();

    // DOM HUD elements reference
    this.uiContainer = null;
    this.uiElements = null;

    // Setup initial renderer state
    if (this.renderer) {
      this.renderer.localClippingEnabled = true;
    }
  }

  /* ───────────────────────────────────────────────────────────────────────────
     VISUAL HELPER INITIALIZATION
     ─────────────────────────────────────────────────────────────────────────── */
  _initHolographicVisualizer() {
    const config = AXIS_CONFIGS[this.axis];
    const theme = COLOR_THEMES[this.theme];

    // 1. Holographic Shader Material
    this.shaderUniforms = {
      uTime: { value: 0.0 },
      uColorPrimary: { value: new this.THREE.Color(...theme.primary) },
      uColorSecondary: { value: new this.THREE.Color(...theme.secondary) },
      uColorAmbient: { value: new this.THREE.Color(...theme.ambient) },
      uGridScale: { value: 20.0 },
      uScanlineSpeed: { value: this.scanlineSpeed },
      uBorderWidth: { value: 0.035 },
      uOpacity: { value: 0.88 },
      uInverted: { value: this.inverted ? 1.0 : 0.0 }
    };

    this.shaderMaterial = new this.THREE.ShaderMaterial({
      uniforms: this.shaderUniforms,
      vertexShader: HOLOGRAPHIC_VERTEX_SHADER,
      fragmentShader: HOLOGRAPHIC_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: this.THREE.DoubleSide,
      blending: this.THREE.AdditiveBlending,
      clipping: false // Crucial: Helper plane MUST NOT be clipped!
    });

    // 2. Plane Geometry & Mesh
    this.planeGeometry = new this.THREE.PlaneGeometry(config.width, config.height, 1, 1);
    this.planeMesh = new this.THREE.Mesh(this.planeGeometry, this.shaderMaterial);
    this.planeMesh.renderOrder = 999; // Render atop organs
    this.helperGroup.add(this.planeMesh);

    // 3. Crisp Neon Outer Border LineLoop
    this._rebuildBorderLine(config.width, config.height, theme.hex);

    // 4. Center Normal Vector Direction Arrow
    const arrowDir = new this.THREE.Vector3(0, 1, 0);
    this.arrowHelper = new this.THREE.ArrowHelper(arrowDir, new this.THREE.Vector3(0, 0, 0), 0.22, theme.hex);
    this.arrowHelper.visible = this.arrowHelperVisible;
    this.helperGroup.add(this.arrowHelper);

    // Apply initial transform
    this._updateHelperTransform();
  }

  _rebuildBorderLine(w, h, hex) {
    if (this.borderLine) {
      this.helperGroup.remove(this.borderLine);
      if (this.borderLine.geometry) this.borderLine.geometry.dispose();
      if (this.borderLine.material) this.borderLine.material.dispose();
      this.borderLine = null;
    }

    const hw = w * 0.5;
    const hh = h * 0.5;
    const pts = [
      new this.THREE.Vector3(-hw, -hh, 0.001),
      new this.THREE.Vector3(hw, -hh, 0.001),
      new this.THREE.Vector3(hw, hh, 0.001),
      new this.THREE.Vector3(-hw, hh, 0.001),
      new this.THREE.Vector3(-hw, -hh, 0.001)
    ];

    const borderGeo = new this.THREE.BufferGeometry().setFromPoints(pts);
    const borderMat = new this.THREE.LineBasicMaterial({
      color: hex,
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    });

    this.borderLine = new this.THREE.LineLoop(borderGeo, borderMat);
    this.borderLine.renderOrder = 1000;
    this.helperGroup.add(this.borderLine);
  }

  /* ───────────────────────────────────────────────────────────────────────────
     CORE SLICING & MATHEMATICAL UPDATES
     ─────────────────────────────────────────────────────────────────────────── */
  /**
   * Calculates world coordinate from normalized position (0.0 to 1.0).
   * @param {string} axis
   * @param {number} normalizedPos
   * @returns {number}
   */
  getWorldPosition(axis = this.axis, normalizedPos = this.normalizedPos) {
    const config = AXIS_CONFIGS[axis] || AXIS_CONFIGS.axial;
    return this.THREE.MathUtils.lerp(config.min, config.max, normalizedPos);
  }

  /**
   * Calculates normalized position from world coordinate.
   * @param {string} axis
   * @param {number} worldPos
   * @returns {number}
   */
  getNormalizedPosition(axis = this.axis, worldPos = 0) {
    const config = AXIS_CONFIGS[axis] || AXIS_CONFIGS.axial;
    const clamped = this.THREE.MathUtils.clamp(worldPos, config.min, config.max);
    return (clamped - config.min) / (config.max - config.min);
  }

  /**
   * Updates plane equation and helper mesh transforms.
   */
  _updateSlice() {
    const config = AXIS_CONFIGS[this.axis];
    const worldPos = this.getWorldPosition();

    // 1. Compute Normal Vector based on axis and inversion flag
    const normal = new this.THREE.Vector3(...config.defaultNormal);
    if (this.inverted) {
      normal.negate();
    }

    // 2. Compute Coplanar Point on plane
    const coplanarPoint = new this.THREE.Vector3();
    if (this.axis === 'axial') {
      coplanarPoint.set(0, worldPos, 0);
    } else if (this.axis === 'coronal') {
      coplanarPoint.set(0, 0.925, worldPos);
    } else if (this.axis === 'sagittal') {
      coplanarPoint.set(worldPos, 0.925, 0);
    }

    // 3. Set Plane Equation: normal.dot(P) + constant = 0
    this.clippingPlane.setFromNormalAndCoplanarPoint(normal, coplanarPoint);

    // 4. Update Visual Helper Position & Rotation
    this._updateHelperTransform();

    // 5. Update Shader Uniforms
    if (this.shaderUniforms) {
      this.shaderUniforms.uInverted.value = this.inverted ? 1.0 : 0.0;
    }

    // 6. Notify callbacks and update HUD
    this._dispatch('change', this.getCurrentLevelInfo());
    this._updateUIElements();
  }

  _updateHelperTransform() {
    if (!this.helperGroup) return;

    const config = AXIS_CONFIGS[this.axis];
    const worldPos = this.getWorldPosition();

    // Position helper group at the cross section center
    if (this.axis === 'axial') {
      this.helperGroup.position.set(0, worldPos, 0);
    } else if (this.axis === 'coronal') {
      this.helperGroup.position.set(0, 0.925, worldPos);
    } else if (this.axis === 'sagittal') {
      this.helperGroup.position.set(worldPos, 0.925, 0);
    }

    // Set rotation
    this.helperGroup.rotation.set(...config.meshRotation);

    // Update normal arrow orientation
    if (this.arrowHelper) {
      // Local normal relative to helper plane's local space (Z is plane normal)
      const localNormal = new this.THREE.Vector3(0, 0, this.inverted ? -1 : 1);
      this.arrowHelper.setDirection(localNormal);
      this.arrowHelper.position.set(0, 0, 0);
    }
  }

  /* ───────────────────────────────────────────────────────────────────────────
     PUBLIC CONTROL METHODS
     ─────────────────────────────────────────────────────────────────────────── */
  /**
   * Enables the MPR cross-section slicing engine.
   * @param {string} [axis] - 'axial' | 'coronal' | 'sagittal'
   * @param {number} [normalizedPos] - 0.0 to 1.0
   * @returns {CrossSectionEngine}
   */
  enable(axis, normalizedPos) {
    this.enabled = true;

    if (axis && AXIS_CONFIGS[axis]) {
      this.axis = axis;
    }
    if (typeof normalizedPos === 'number') {
      this.normalizedPos = this.THREE.MathUtils.clamp(normalizedPos, 0.0, 1.0);
    }

    // Enable renderer local clipping
    if (this.renderer) {
      this.renderer.localClippingEnabled = true;
      if (!this.renderer.clippingPlanes) {
        this.renderer.clippingPlanes = [];
      }
      if (!this.renderer.clippingPlanes.includes(this.clippingPlane)) {
        this.renderer.clippingPlanes.push(this.clippingPlane);
      }
    }

    // Mount visual helper into scene
    if (this.scene && !this.scene.children.includes(this.helperGroup)) {
      this.scene.add(this.helperGroup);
    }
    this.helperGroup.visible = this.visualPlaneVisible;

    // Switch geometry to match axis if necessary
    this._rebuildHelperForAxis();

    this._updateSlice();
    this._dispatch('enable', this.getCurrentLevelInfo());
    return this;
  }

  /**
   * Disables the MPR cross-section slicing engine.
   * @returns {CrossSectionEngine}
   */
  disable() {
    this.enabled = false;

    // Remove clipping plane from renderer
    if (this.renderer && this.renderer.clippingPlanes) {
      const idx = this.renderer.clippingPlanes.indexOf(this.clippingPlane);
      if (idx !== -1) {
        this.renderer.clippingPlanes.splice(idx, 1);
      }
    }

    // Hide helper group
    if (this.helperGroup) {
      this.helperGroup.visible = false;
    }

    this._dispatch('disable', null);
    this._updateUIElements();
    return this;
  }

  /**
   * Sets active cutting plane axis.
   * @param {'axial' | 'coronal' | 'sagittal'} axis
   * @returns {CrossSectionEngine}
   */
  setAxis(axis) {
    if (!AXIS_CONFIGS[axis]) {
      console.warn(`[CrossSectionEngine] Unknown axis: "${axis}". Expected: 'axial', 'coronal', or 'sagittal'.`);
      return this;
    }

    if (this.axis === axis) return this;

    this.axis = axis;
    this.normalizedPos = AXIS_CONFIGS[axis].defaultPos;
    this._rebuildHelperForAxis();
    this._updateSlice();
    return this;
  }

  _rebuildHelperForAxis() {
    const config = AXIS_CONFIGS[this.axis];
    const theme = COLOR_THEMES[this.theme];

    // Recreate plane geometry with new dimensions
    if (this.planeGeometry) this.planeGeometry.dispose();
    this.planeGeometry = new this.THREE.PlaneGeometry(config.width, config.height, 1, 1);
    this.planeMesh.geometry = this.planeGeometry;

    // Recreate outer neon border
    this._rebuildBorderLine(config.width, config.height, theme.hex);

    // Apply transformation
    this._updateHelperTransform();
  }

  /**
   * Sets slider position (0.0 to 1.0).
   * @param {number} normalizedPos
   * @returns {CrossSectionEngine}
   */
  setPosition(normalizedPos) {
    if (typeof normalizedPos !== 'number' || isNaN(normalizedPos)) return this;
    this.normalizedPos = this.THREE.MathUtils.clamp(normalizedPos, 0.0, 1.0);
    this._updateSlice();
    return this;
  }

  /**
   * Sets position via world coordinate in meters.
   * @param {number} worldPos
   * @returns {CrossSectionEngine}
   */
  setWorldPosition(worldPos) {
    const norm = this.getNormalizedPosition(this.axis, worldPos);
    return this.setPosition(norm);
  }

  /**
   * Flips clipping normal vector so users can view the opposite cross-section half.
   * @returns {CrossSectionEngine}
   */
  toggleInvert() {
    this.inverted = !this.inverted;
    this._updateSlice();
    this._dispatch('invert', { inverted: this.inverted });
    return this;
  }

  /**
   * Toggles visibility of the holographic cutting plane helper.
   * @param {boolean} [visible]
   * @returns {CrossSectionEngine}
   */
  toggleVisualPlane(visible) {
    if (typeof visible === 'boolean') {
      this.visualPlaneVisible = visible;
    } else {
      this.visualPlaneVisible = !this.visualPlaneVisible;
    }

    if (this.helperGroup) {
      this.helperGroup.visible = this.enabled && this.visualPlaneVisible;
    }

    this._dispatch('visual', { visible: this.visualPlaneVisible });
    this._updateUIElements();
    return this;
  }

  /**
   * Sets visualizer holographic color theme.
   * @param {'cyan' | 'amber' | 'emerald'} themeName
   * @returns {CrossSectionEngine}
   */
  setColorTheme(themeName) {
    if (!COLOR_THEMES[themeName]) return this;
    this.theme = themeName;
    const theme = COLOR_THEMES[themeName];

    if (this.shaderUniforms) {
      if (typeof this.shaderUniforms.uColorPrimary.value.setRGB === 'function') {
        this.shaderUniforms.uColorPrimary.value.setRGB(...theme.primary);
        this.shaderUniforms.uColorSecondary.value.setRGB(...theme.secondary);
        this.shaderUniforms.uColorAmbient.value.setRGB(...theme.ambient);
      } else {
        this.shaderUniforms.uColorPrimary.value.set(theme.hex);
        this.shaderUniforms.uColorSecondary.value.set(theme.hex);
      }
    }

    if (this.borderLine && this.borderLine.material) {
      this.borderLine.material.color.set(theme.hex);
    }
    if (this.arrowHelper) {
      this.arrowHelper.setColor(theme.hex);
    }

    this._dispatch('theme', { theme: this.theme });
    this._updateUIElements();
    return this;
  }

  /**
   * Increments shader animation time. Call this in your main render loop.
   * @param {number} [deltaTime=0.016]
   */
  update(deltaTime = 0.016) {
    this.elapsedTime += deltaTime;
    if (this.shaderUniforms) {
      this.shaderUniforms.uTime.value = this.elapsedTime;
    }
  }

  /* ───────────────────────────────────────────────────────────────────────────
     ANATOMICAL & CT LANDMARK LOOKUP TABLE
     ─────────────────────────────────────────────────────────────────────────── */
  /**
   * Looks up anatomical level, visible structures, and clinical scan equivalent.
   * @param {string} axis - 'axial' | 'coronal' | 'sagittal'
   * @param {number} position - World position in meters along the axis
   * @returns {Object}
   */
  getAnatomicalLevel(axis = this.axis, position = this.getWorldPosition()) {
    const list = ANATOMICAL_LANDMARKS[axis] || ANATOMICAL_LANDMARKS.axial;

    // Search interval
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (position >= item.min && position <= item.max) {
        return {
          found: true,
          axis,
          worldPos: position,
          level: item.level,
          structures: item.structures,
          clinicalScan: item.clinicalScan,
          tag: item.tag,
          min: item.min,
          max: item.max
        };
      }
    }

    // Fallback to closest boundary if outside range
    if (position > list[0].max) {
      const top = list[0];
      return {
        found: true,
        axis,
        worldPos: position,
        level: top.level,
        structures: top.structures,
        clinicalScan: top.clinicalScan,
        tag: top.tag,
        min: top.min,
        max: top.max
      };
    }
    const btm = list[list.length - 1];
    return {
      found: true,
      axis,
      worldPos: position,
      level: btm.level,
      structures: btm.structures,
      clinicalScan: btm.clinicalScan,
      tag: btm.tag,
      min: btm.min,
      max: btm.max
    };
  }

  /**
   * Returns complete status and anatomical context for the current slicing state.
   * @returns {Object}
   */
  getCurrentLevelInfo() {
    const worldPos = this.getWorldPosition();
    const info = this.getAnatomicalLevel(this.axis, worldPos);
    const config = AXIS_CONFIGS[this.axis];

    let preservedLabel = this.inverted ? config.invertLabelTrue : config.invertLabelFalse;

    return {
      enabled: this.enabled,
      axis: this.axis,
      axisName: config.name,
      normalizedPos: this.normalizedPos,
      percent: Math.round(this.normalizedPos * 100),
      worldPos: Number(worldPos.toFixed(3)),
      formattedPos: `${worldPos >= 0 ? '+' : ''}${worldPos.toFixed(2)} m (${Math.round(worldPos * 1000)} mm)`,
      inverted: this.inverted,
      preservedHalf: preservedLabel,
      visualPlaneVisible: this.visualPlaneVisible,
      theme: this.theme,
      themeName: COLOR_THEMES[this.theme].name,
      level: info.level,
      structures: info.structures,
      clinicalScan: info.clinicalScan,
      tag: info.tag,
      normal: this.clippingPlane.normal.toArray(),
      constant: Number(this.clippingPlane.constant.toFixed(4))
    };
  }

  /* ───────────────────────────────────────────────────────────────────────────
     EVENT HANDLING & HOOKS
     ─────────────────────────────────────────────────────────────────────────── */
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
    const callbacks = this._listeners.get(event);
    for (let i = 0; i < callbacks.length; i++) {
      try {
        callbacks[i](data);
      } catch (err) {
        console.error(`[CrossSectionEngine] Error in '${event}' event listener:`, err);
      }
    }
  }

  /* ───────────────────────────────────────────────────────────────────────────
     6. GLASSMORPHIC MEDICAL HUD UI BUILDER
     ─────────────────────────────────────────────────────────────────────────── */
  /**
   * Generates and mounts an interactive medical MPR HUD panel.
   * @param {HTMLElement} [parentContainer] - Default: document.body
   * @returns {HTMLElement} - Root element of the HUD panel
   */
  createUIElements(parentContainer) {
    if (typeof document === 'undefined') return null;

    const container = parentContainer || document.body;

    // Remove existing HUD if previously created
    const existing = document.getElementById('mpr-hud-panel');
    if (existing) existing.remove();

    // Inject CSS styles once
    this._injectStyles();

    // Create root panel
    const hud = document.createElement('div');
    hud.id = 'mpr-hud-panel';
    hud.className = 'mpr-hud';
    hud.innerHTML = `
      <div class="mpr-header">
        <div class="mpr-title-group">
          <span class="mpr-badge-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>
            </svg>
          </span>
          <div class="mpr-title-col">
            <div class="mpr-title">MPR Cross-Section</div>
            <div class="mpr-subtitle">CT / MRI Multi-Planar Slicing</div>
          </div>
        </div>
        <div class="mpr-actions">
          <button class="mpr-icon-btn" id="mpr-btn-minimize" title="Minimize Panel" aria-label="Minimize panel">–</button>
          <button class="mpr-icon-btn close" id="mpr-btn-close" title="Close MPR" aria-label="Close MPR slicing panel">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>

      <div class="mpr-body" id="mpr-body">
        <!-- 1. Axis Selection Tabs -->
        <div class="mpr-section-title">CUTTING PLANE AXIS</div>
        <div class="mpr-axis-tabs">
          <button class="mpr-tab ${this.axis === 'axial' ? 'active' : ''}" data-axis="axial">
            <span class="tab-axis-code">AX</span> Axial (Y)
          </button>
          <button class="mpr-tab ${this.axis === 'coronal' ? 'active' : ''}" data-axis="coronal">
            <span class="tab-axis-code">COR</span> Coronal (Z)
          </button>
          <button class="mpr-tab ${this.axis === 'sagittal' ? 'active' : ''}" data-axis="sagittal">
            <span class="tab-axis-code">SAG</span> Sagittal (X)
          </button>
        </div>

        <!-- 2. Slice Position Slider & Fine Stepping -->
        <div class="mpr-slider-row">
          <div class="mpr-slider-header">
            <span class="mpr-label">SLICE POSITION</span>
            <span class="mpr-pos-readout" id="mpr-pos-readout">0.00 m (0 mm)</span>
          </div>
          <div class="mpr-slider-container">
            <button class="mpr-step-btn" id="mpr-step-down" title="Step -10mm">◀</button>
            <input type="range" class="mpr-range-slider" id="mpr-range-slider" min="0" max="1000" step="1" value="${Math.round(this.normalizedPos * 1000)}" />
            <button class="mpr-step-btn" id="mpr-step-up" title="Step +10mm">▶</button>
          </div>
        </div>

        <!-- 3. Quick Landmark Presets -->
        <div class="mpr-presets-wrap">
          <div class="mpr-sublabel">ANATOMICAL PRESETS</div>
          <div class="mpr-presets" id="mpr-preset-chips"></div>
        </div>

        <!-- 4. Control Toggles (Invert & Visualizer) -->
        <div class="mpr-toggles-row">
          <button class="mpr-toggle-btn ${this.inverted ? 'active' : ''}" id="mpr-btn-invert" title="Flip clipping normal vector">Invert Half</button>
          <button class="mpr-toggle-btn ${this.visualPlaneVisible ? 'active' : ''}" id="mpr-btn-visual" title="Show or hide cutting plane grid">Plane Grid</button>
        </div>

        <!-- 5. Hologram Theme Switcher -->
        <div class="mpr-theme-row">
          <span class="mpr-sublabel">THEME</span>
          <div class="mpr-theme-pills">
            <button class="mpr-theme-pill cyan ${this.theme === 'cyan' ? 'active' : ''}" data-theme="cyan">Cyan</button>
            <button class="mpr-theme-pill amber ${this.theme === 'amber' ? 'active' : ''}" data-theme="amber">Amber</button>
            <button class="mpr-theme-pill emerald ${this.theme === 'emerald' ? 'active' : ''}" data-theme="emerald">Emerald</button>
          </div>
        </div>

        <!-- 6. Anatomical Intelligence & Clinical CT Reference Card -->
        <div class="mpr-info-card">
          <div class="mpr-info-header">
            <span class="mpr-info-badge" id="mpr-info-badge">T4 - Ludwig</span>
            <span class="mpr-plane-view" id="mpr-preserved-view">Inferior View</span>
          </div>
          <div class="mpr-info-level" id="mpr-info-level">Vertebral / Regional Level</div>
          <div class="mpr-info-section">
            <div class="mpr-info-sub">Key Visible Structures:</div>
            <div class="mpr-info-desc" id="mpr-info-structures">Loading anatomical landmark...</div>
          </div>
          <div class="mpr-info-section">
            <div class="mpr-info-sub">Clinical Scan Equivalent:</div>
            <div class="mpr-info-scan" id="mpr-info-scan">Standard CT Chest</div>
          </div>
        </div>
      </div>
    `;

    container.appendChild(hud);
    this.uiContainer = hud;

    // Cache UI elements
    this.uiElements = {
      hud,
      body: hud.querySelector('#mpr-body'),
      tabs: hud.querySelectorAll('.mpr-tab'),
      slider: hud.querySelector('#mpr-range-slider'),
      readout: hud.querySelector('#mpr-pos-readout'),
      stepDown: hud.querySelector('#mpr-step-down'),
      stepUp: hud.querySelector('#mpr-step-up'),
      presetChips: hud.querySelector('#mpr-preset-chips'),
      btnInvert: hud.querySelector('#mpr-btn-invert'),
      btnVisual: hud.querySelector('#mpr-btn-visual'),
      themePills: hud.querySelectorAll('.mpr-theme-pill'),
      infoBadge: hud.querySelector('#mpr-info-badge'),
      infoLevel: hud.querySelector('#mpr-info-level'),
      infoStructures: hud.querySelector('#mpr-info-structures'),
      infoScan: hud.querySelector('#mpr-info-scan'),
      preservedView: hud.querySelector('#mpr-preserved-view'),
      btnMinimize: hud.querySelector('#mpr-btn-minimize'),
      btnClose: hud.querySelector('#mpr-btn-close')
    };

    // Attach UI Event Listeners
    this._attachUIEvents();

    // Populate presets and update info card
    this._renderPresetChips();
    this._updateUIElements();

    return hud;
  }

  _attachUIEvents() {
    const el = this.uiElements;
    if (!el) return;

    // Axis Tabs
    if (el.tabs) {
      el.tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const axis = tab.getAttribute('data-axis');
          this.setAxis(axis);
          el.tabs.forEach(t => t.classList.toggle('active', t === tab));
          this._renderPresetChips();
        });
      });
    }

    // Slider Dragging
    if (el.slider) {
      el.slider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value) / 1000.0;
        this.setPosition(val);
      });
    }

    // Step Buttons (+-10mm)
    if (el.stepDown) {
      el.stepDown.addEventListener('click', () => {
        const current = this.getWorldPosition();
        this.setWorldPosition(current - 0.01);
      });
    }
    if (el.stepUp) {
      el.stepUp.addEventListener('click', () => {
        const current = this.getWorldPosition();
        this.setWorldPosition(current + 0.01);
      });
    }

    // Invert Normal
    if (el.btnInvert) {
      el.btnInvert.addEventListener('click', () => {
        this.toggleInvert();
        el.btnInvert.classList.toggle('active', this.inverted);
      });
    }

    // Visual Hologram Toggle
    if (el.btnVisual) {
      el.btnVisual.addEventListener('click', () => {
        this.toggleVisualPlane();
        el.btnVisual.classList.toggle('active', this.visualPlaneVisible);
      });
    }

    // Theme Pills
    if (el.themePills) {
      el.themePills.forEach(pill => {
        pill.addEventListener('click', () => {
          const theme = pill.getAttribute('data-theme');
          this.setColorTheme(theme);
          el.themePills.forEach(p => p.classList.toggle('active', p === pill));
        });
      });
    }

    // Minimize / Expand
    if (el.btnMinimize && el.body) {
      el.btnMinimize.addEventListener('click', () => {
        el.body.classList.toggle('minimized');
        el.btnMinimize.textContent = el.body.classList.contains('minimized') ? '□' : '_';
      });
    }

    // Close / Disable
    if (el.btnClose) {
      el.btnClose.addEventListener('click', () => {
        this.disable();
        if (this.uiContainer) {
          this.uiContainer.style.display = 'none';
        }
      });
    }
  }

  _renderPresetChips() {
    const el = this.uiElements;
    if (!el || !el.presetChips) return;

    const landmarks = ANATOMICAL_LANDMARKS[this.axis] || [];
    el.presetChips.innerHTML = '';

    landmarks.forEach(lm => {
      const chip = document.createElement('button');
      chip.className = 'mpr-chip';
      chip.textContent = lm.tag || lm.level.split('-')[0].trim();
      chip.title = `${lm.level}\n${lm.clinicalScan}`;

      chip.addEventListener('click', () => {
        const midWorldPos = (lm.min + lm.max) * 0.5;
        this.setWorldPosition(midWorldPos);
      });

      el.presetChips.appendChild(chip);
    });
  }

  _updateUIElements() {
    const el = this.uiElements;
    if (!el) return;

    const info = this.getCurrentLevelInfo();

    // Slider value
    if (el.slider) {
      el.slider.value = Math.round(this.normalizedPos * 1000);
    }

    // Position Readout
    if (el.readout) {
      el.readout.textContent = info.formattedPos;
    }

    // Level & Clinical Info Card
    if (el.infoBadge) el.infoBadge.textContent = info.tag || 'Cross-Section';
    if (el.infoLevel) el.infoLevel.textContent = info.level;
    if (el.infoStructures) el.infoStructures.textContent = info.structures;
    if (el.infoScan) el.infoScan.textContent = info.clinicalScan;
    if (el.preservedView) el.preservedView.textContent = info.preservedHalf;

    // Toggle button active states
    if (el.btnInvert) el.btnInvert.classList.toggle('active', this.inverted);
    if (el.btnVisual) el.btnVisual.classList.toggle('active', this.visualPlaneVisible);

    // Update active tab
    if (el.tabs) {
      el.tabs.forEach(tab => {
        tab.classList.toggle('active', tab.getAttribute('data-axis') === this.axis);
      });
    }

    // Highlight active preset chip if matching
    if (el.presetChips) {
      const chips = el.presetChips.querySelectorAll('.mpr-chip');
      chips.forEach(chip => {
        chip.classList.toggle('active', chip.textContent === info.tag);
      });
    }
  }

  _injectStyles() {
    if (document.getElementById('mpr-engine-styles')) return;

    const style = document.createElement('style');
    style.id = 'mpr-engine-styles';
    style.textContent = `
      .mpr-hud {
        position: fixed;
        top: 68px;
        right: 16px;
        width: 344px;
        max-width: calc(100vw - 32px);
        background: rgba(12, 15, 22, 0.90);
        backdrop-filter: blur(28px) saturate(175%);
        -webkit-backdrop-filter: blur(28px) saturate(175%);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        color: #f1f5f9;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        z-index: 55;
        overflow: hidden;
        transition: transform 0.25s ease, opacity 0.25s ease;
        user-select: none;
      }
      .mpr-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 14px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.075);
      }
      .mpr-title-group {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .mpr-badge-icon {
        width: 28px;
        height: 28px;
        border-radius: 8px;
        background: rgba(56, 189, 248, 0.12);
        border: 1px solid rgba(56, 189, 248, 0.28);
        color: #38bdf8;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .mpr-title {
        font-size: 12.5px;
        font-weight: 600;
        letter-spacing: -0.01em;
        color: #f1f5f9;
      }
      .mpr-subtitle {
        font-size: 10.5px;
        color: #6e7b8f;
      }
      .mpr-actions {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .mpr-icon-btn {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 6px;
        color: #cbd5e1;
        width: 26px;
        height: 26px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 0.75rem;
        transition: all 0.2s;
      }
      .mpr-icon-btn:hover {
        background: rgba(255, 255, 255, 0.15);
        color: #fff;
      }
      .mpr-icon-btn.close:hover {
        background: rgba(239, 68, 68, 0.35);
        border-color: rgba(239, 68, 68, 0.6);
        color: #fca5a5;
      }
      .mpr-body {
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        max-height: calc(100dvh - 216px);
        overflow-y: auto;
      }
      .mpr-body.minimized {
        display: none;
      }
      .mpr-section-title {
        font-size: 0.65rem;
        font-weight: 700;
        color: #64748b;
        letter-spacing: 0.06em;
      }
      .mpr-axis-tabs {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 6px;
      }
      .mpr-tab {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 8px;
        padding: 8px 6px;
        color: #94a3b8;
        font-size: 0.75rem;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        transition: all 0.2s;
      }
      .mpr-tab .tab-axis-code {
        font-size: 0.65rem;
        font-family: 'JetBrains Mono', monospace;
        color: #64748b;
      }
      .mpr-tab:hover {
        background: rgba(255, 255, 255, 0.08);
        color: #f8fafc;
        border-color: rgba(56, 189, 248, 0.3);
      }
      .mpr-tab.active {
        background: linear-gradient(135deg, rgba(37, 99, 235, 0.4), rgba(56, 189, 248, 0.3));
        border-color: #38bdf8;
        color: #ffffff;
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.25);
      }
      .mpr-tab.active .tab-axis-code {
        color: #7dd3fc;
      }
      .mpr-slider-row {
        background: rgba(0, 0, 0, 0.25);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-radius: 10px;
        padding: 10px 12px;
      }
      .mpr-slider-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
      }
      .mpr-label {
        font-size: 0.68rem;
        font-weight: 700;
        color: #94a3b8;
        letter-spacing: 0.04em;
      }
      .mpr-pos-readout {
        font-size: 0.75rem;
        font-family: 'JetBrains Mono', monospace;
        font-weight: 600;
        color: #38bdf8;
      }
      .mpr-slider-container {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .mpr-step-btn {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 6px;
        color: #94a3b8;
        width: 28px;
        height: 28px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.65rem;
        transition: all 0.15s;
        flex-shrink: 0;
      }
      .mpr-step-btn:hover {
        background: rgba(56, 189, 248, 0.2);
        color: #fff;
        border-color: #38bdf8;
      }
      .mpr-range-slider {
        flex: 1;
        -webkit-appearance: none;
        appearance: none;
        height: 6px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.12);
        outline: none;
        cursor: pointer;
      }
      .mpr-range-slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 10px #38bdf8;
        cursor: pointer;
        transition: transform 0.15s;
      }
      .mpr-range-slider::-webkit-slider-thumb:hover {
        transform: scale(1.25);
      }
      .mpr-sublabel {
        font-size: 0.62rem;
        font-weight: 700;
        color: #64748b;
        letter-spacing: 0.05em;
        margin-bottom: 6px;
      }
      .mpr-presets {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        max-height: 80px;
        overflow-y: auto;
      }
      .mpr-chip {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        padding: 4px 9px;
        font-size: 0.66rem;
        color: #cbd5e1;
        cursor: pointer;
        transition: all 0.15s;
        white-space: nowrap;
      }
      .mpr-chip:hover {
        background: rgba(56, 189, 248, 0.18);
        color: #38bdf8;
        border-color: rgba(56, 189, 248, 0.4);
      }
      .mpr-chip.active {
        background: rgba(56, 189, 248, 0.28);
        color: #ffffff;
        border-color: #38bdf8;
        box-shadow: 0 0 8px rgba(56, 189, 248, 0.3);
      }
      .mpr-toggles-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .mpr-toggle-btn {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 8px;
        padding: 8px 10px;
        color: #cbd5e1;
        font-size: 0.72rem;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        transition: all 0.2s;
      }
      .mpr-toggle-btn:hover {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(56, 189, 248, 0.35);
      }
      .mpr-toggle-btn.active {
        background: rgba(56, 189, 248, 0.2);
        border-color: #38bdf8;
        color: #38bdf8;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.25);
      }
      .mpr-theme-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .mpr-theme-pills {
        display: flex;
        gap: 6px;
      }
      .mpr-theme-pill {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 6px;
        padding: 3px 8px;
        font-size: 0.65rem;
        color: #94a3b8;
        cursor: pointer;
        transition: all 0.15s;
      }
      .mpr-theme-pill.cyan.active {
        background: rgba(0, 235, 255, 0.2);
        border-color: #00ebff;
        color: #00ebff;
      }
      .mpr-theme-pill.amber.active {
        background: rgba(255, 166, 0, 0.2);
        border-color: #ffa600;
        color: #ffa600;
      }
      .mpr-theme-pill.emerald.active {
        background: rgba(0, 255, 153, 0.2);
        border-color: #00ff99;
        color: #00ff99;
      }
      .mpr-info-card {
        background: linear-gradient(180deg, rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.95));
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 12px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .mpr-info-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .mpr-info-badge {
        background: rgba(56, 189, 248, 0.18);
        border: 1px solid rgba(56, 189, 248, 0.35);
        border-radius: 6px;
        padding: 2px 7px;
        font-size: 0.65rem;
        font-weight: 700;
        color: #38bdf8;
        font-family: 'JetBrains Mono', monospace;
      }
      .mpr-plane-view {
        font-size: 0.65rem;
        color: #a855f7;
        font-weight: 600;
      }
      .mpr-info-level {
        font-size: 0.78rem;
        font-weight: 700;
        color: #f8fafc;
        line-height: 1.25;
      }
      .mpr-info-section {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .mpr-info-sub {
        font-size: 0.62rem;
        font-weight: 700;
        color: #64748b;
        letter-spacing: 0.03em;
      }
      .mpr-info-desc {
        font-size: 0.7rem;
        color: #cbd5e1;
        line-height: 1.35;
      }
      .mpr-info-scan {
        font-size: 0.7rem;
        color: #f59e0b;
        font-weight: 600;
        line-height: 1.3;
      }
      .mpr-range-slider::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 10px #38bdf8;
        border: none;
        cursor: pointer;
      }
      @media (max-width: 768px) {
        .mpr-hud {
          position: fixed;
          top: auto;
          right: max(8px, env(safe-area-inset-right));
          left: max(8px, env(safe-area-inset-left));
          bottom: calc(max(10px, env(safe-area-inset-bottom)) + 58px);
          width: auto;
          max-width: none;
          max-height: 54dvh;
          border-radius: 18px;
          z-index: 65;
        }
        .mpr-header {
          padding: 10px 12px;
        }
        .mpr-body {
          padding: 10px 12px;
          gap: 10px;
          max-height: calc(54dvh - 54px);
          -webkit-overflow-scrolling: touch;
        }
        .mpr-icon-btn {
          width: 34px;
          height: 34px;
          font-size: 0.85rem;
        }
        .mpr-step-btn {
          width: 38px;
          height: 38px;
          font-size: 0.78rem;
        }
        .mpr-range-slider {
          height: 8px;
        }
        .mpr-range-slider::-webkit-slider-thumb {
          width: 24px;
          height: 24px;
        }
        .mpr-range-slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
        }
        .mpr-presets {
          flex-wrap: nowrap;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          padding-bottom: 2px;
        }
        .mpr-presets::-webkit-scrollbar {
          display: none;
        }
        .mpr-chip {
          padding: 7px 12px;
          font-size: 0.72rem;
          flex-shrink: 0;
        }
        .mpr-toggle-btn {
          min-height: 40px;
          font-size: 0.75rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ───────────────────────────────────────────────────────────────────────────
     7. CLEANUP & DESTRUCTION
     ─────────────────────────────────────────────────────────────────────────── */
  dispose() {
    this.disable();

    if (this.helperGroup && this.scene) {
      this.scene.remove(this.helperGroup);
    }

    if (this.planeGeometry) this.planeGeometry.dispose();
    if (this.shaderMaterial) this.shaderMaterial.dispose();
    if (this.borderLine) {
      if (this.borderLine.geometry) this.borderLine.geometry.dispose();
      if (this.borderLine.material) this.borderLine.material.dispose();
    }

    if (this.uiContainer) {
      this.uiContainer.remove();
      this.uiContainer = null;
    }

    this._listeners.clear();
  }
}
