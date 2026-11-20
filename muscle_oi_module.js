/**
 * Medical-Grade Muscle Origin, Insertion, Action, and Innervation (O&I&A&I) Module
 * For the Photorealistic 3D Human Anatomy Atlas.
 *
 * Terminology: Terminologia Anatomica (TA2), Gray's Anatomy, Moore's Anatomy.
 * Coordinates: Relative 3D vectors [x, y, z] aligned with body.glb (Height ~1.85m, Head top Y=1.80, Feet Y=0.05)
 * Reference side: Right side (x < 0). For left side visual markers, reflect X coordinate ([-x, y, z]).
 */

export const MUSCLE_OI_DATABASE = [
  {
    "id": "pectoralis_major",
    "name": "Pectoralis Major",
    "latinName": "Musculus pectoralis major",
    "origin": "Clavicular head: anterior border of medial half of clavicle; Sternocostal head: anterior surface of sternum, costal cartilages of ribs 1-6, and aponeurosis of external abdominal oblique.",
    "insertion": "Crest of greater tubercle of humerus (lateral lip of intertubercular / bicipital sulcus).",
    "originBones": [
      "Clavicle",
      "Sternum",
      "Costal Cartilages",
      "Ribs"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Powerful adduction and medial (internal) rotation of arm at glenohumeral joint; clavicular head flexes arm; sternocostal head extends flexed arm back to anatomical position; accessory muscle of deep inspiration.",
    "innervation": "Lateral and medial pectoral nerves (C5, C6, C7, C8, T1)",
    "bloodSupply": "Pectoral branch of thoracoacromial artery, lateral thoracic artery, and anterior perforating branches of internal thoracic artery.",
    "functionalGroup": "Shoulder Adductors / Flexors / Internal Rotators",
    "originAnchor": [
      -0.035,
      1.335,
      0.075
    ],
    "insertionAnchor": [
      -0.185,
      1.295,
      0.015
    ]
  },
  {
    "id": "pectoralis_major_clavicular_head",
    "name": "Pectoralis Major (Clavicular Head)",
    "latinName": "Pars clavicularis musculi pectoralis majoris",
    "origin": "Anterior surface of medial half of clavicle.",
    "insertion": "Lateral lip of intertubercular groove of humerus (anterior lamina of tendon).",
    "originBones": [
      "Clavicle"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Flexes and horizontally adducts the humerus; assists in medial rotation of arm.",
    "innervation": "Lateral pectoral nerve (C5, C6)",
    "bloodSupply": "Pectoral branch of thoracoacromial artery and deltoid branch.",
    "functionalGroup": "Shoulder Flexors / Horizontal Adductors",
    "originAnchor": [
      -0.055,
      1.395,
      0.035
    ],
    "insertionAnchor": [
      -0.185,
      1.305,
      0.015
    ]
  },
  {
    "id": "pectoralis_major_sternocostal_head",
    "name": "Pectoralis Major (Sternocostal Head)",
    "latinName": "Pars sternocostalis musculi pectoralis majoris",
    "origin": "Anterior surface of manubrium and body of sternum, superior six costal cartilages, and aponeurosis of external oblique.",
    "insertion": "Lateral lip of intertubercular sulcus of humerus (posterior lamina of tendon, forming a U-shaped trough).",
    "originBones": [
      "Sternum",
      "Costal Cartilages",
      "Ribs"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Adducts and medially rotates humerus; extends flexed arm against resistance; depresses pectoral girdle.",
    "innervation": "Medial and lateral pectoral nerves (C7, C8, T1)",
    "bloodSupply": "Pectoral branch of thoracoacromial artery and perforating branches of internal thoracic artery.",
    "functionalGroup": "Shoulder Adductors / Depressors",
    "originAnchor": [
      -0.025,
      1.285,
      0.085
    ],
    "insertionAnchor": [
      -0.185,
      1.29,
      0.012
    ]
  },
  {
    "id": "pectoralis_minor",
    "name": "Pectoralis Minor",
    "latinName": "Musculus pectoralis minor",
    "origin": "Anterior surfaces and superior margins of ribs 3, 4, and 5 near their costochondral junctions, and overlying intercostal fascia.",
    "insertion": "Medial border and superior surface of coracoid process of scapula.",
    "originBones": [
      "Ribs",
      "Costal Cartilages"
    ],
    "insertionBones": [
      "Scapula"
    ],
    "action": "Stabilizes scapula by pulling it anteroinferiorly against thoracic wall; protracts and rotates scapula downward; accessory inspiratory muscle when scapula is fixed.",
    "innervation": "Medial pectoral nerve (C8, T1; with C7 fibers from lateral pectoral nerve)",
    "bloodSupply": "Pectoral and deltoid branches of thoracoacromial artery, superior thoracic artery, and lateral thoracic artery.",
    "functionalGroup": "Scapular Depressors / Protractors",
    "originAnchor": [
      -0.085,
      1.285,
      0.08
    ],
    "insertionAnchor": [
      -0.16,
      1.37,
      0.02
    ]
  },
  {
    "id": "subclavius",
    "name": "Subclavius",
    "latinName": "Musculus subclavius",
    "origin": "Junction of first rib and its costal cartilage.",
    "insertion": "Subclavian groove on inferior surface of middle third of shaft of clavicle.",
    "originBones": [
      "First Rib",
      "Costal Cartilages"
    ],
    "insertionBones": [
      "Clavicle"
    ],
    "action": "Anchors and depresses the clavicle toward sternum, stabilizing the sternoclavicular joint during upper limb movements; cushions underlying subclavian vessels and brachial plexus against clavicular fracture.",
    "innervation": "Nerve to subclavius (C5, C6 from superior trunk of brachial plexus)",
    "bloodSupply": "Clavicular branch of thoracoacromial artery and suprascapular artery.",
    "functionalGroup": "Clavicular Stabilizers / Depressors",
    "originAnchor": [
      -0.045,
      1.385,
      0.04
    ],
    "insertionAnchor": [
      -0.095,
      1.398,
      0.005
    ]
  },
  {
    "id": "deltoid",
    "name": "Deltoid",
    "latinName": "Musculus deltoideus",
    "origin": "Anterior border and superior surface of lateral third of clavicle (anterior fibers); lateral margin and superior surface of acromion (middle fibers); inferior lip of crest of spine of scapula (posterior fibers).",
    "insertion": "Deltoid tuberosity on lateral surface of mid-shaft of humerus.",
    "originBones": [
      "Clavicle",
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Major abductor of arm past first 15 degrees (middle multipennate fibers); anterior fibers flex and medially rotate arm; posterior fibers extend and laterally rotate arm; stabilizes glenohumeral joint against downward displacement.",
    "innervation": "Axillary nerve (C5, C6; posterior cord of brachial plexus)",
    "bloodSupply": "Posterior humeral circumflex artery, deltoid branch of thoracoacromial artery, and anterior humeral circumflex artery.",
    "functionalGroup": "Shoulder Abductors / Flexors / Extensors",
    "originAnchor": [
      -0.165,
      1.395,
      -0.02
    ],
    "insertionAnchor": [
      -0.215,
      1.255,
      -0.025
    ]
  },
  {
    "id": "deltoid_anterior",
    "name": "Deltoid (Anterior / Clavicular Part)",
    "latinName": "Pars clavicularis musculi deltoidei",
    "origin": "Anterior border and superior surface of lateral third of clavicle.",
    "insertion": "Deltoid tuberosity of humerus (anterior aspect).",
    "originBones": [
      "Clavicle"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Flexes, horizontally adducts, and medially rotates the humerus at the glenohumeral joint.",
    "innervation": "Axillary nerve (C5, C6)",
    "bloodSupply": "Deltoid branch of thoracoacromial artery and anterior humeral circumflex artery.",
    "functionalGroup": "Shoulder Flexors / Horizontal Adductors",
    "originAnchor": [
      -0.135,
      1.395,
      0.015
    ],
    "insertionAnchor": [
      -0.21,
      1.26,
      -0.015
    ]
  },
  {
    "id": "deltoid_middle",
    "name": "Deltoid (Middle / Acromial Part)",
    "latinName": "Pars acromialis musculi deltoidei",
    "origin": "Lateral border and superior surface of acromion of scapula (multipennate architecture).",
    "insertion": "Deltoid tuberosity of humerus (central aspect).",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Primary, powerful abductor of the arm from 15 to 90 degrees at the glenohumeral joint.",
    "innervation": "Axillary nerve (C5, C6)",
    "bloodSupply": "Posterior humeral circumflex artery and thoracoacromial artery.",
    "functionalGroup": "Primary Shoulder Abductors",
    "originAnchor": [
      -0.205,
      1.39,
      -0.025
    ],
    "insertionAnchor": [
      -0.22,
      1.255,
      -0.025
    ]
  },
  {
    "id": "deltoid_posterior",
    "name": "Deltoid (Posterior / Spinal Part)",
    "latinName": "Pars spinalis musculi deltoidei",
    "origin": "Inferior lip of crest of spine of scapula.",
    "insertion": "Deltoid tuberosity of humerus (posterior aspect).",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Extends, horizontally abducts, and laterally rotates the humerus at the glenohumeral joint.",
    "innervation": "Axillary nerve (C5, C6)",
    "bloodSupply": "Posterior humeral circumflex artery and circumflex scapular artery branches.",
    "functionalGroup": "Shoulder Extensors / Horizontal Abductors",
    "originAnchor": [
      -0.145,
      1.37,
      -0.08
    ],
    "insertionAnchor": [
      -0.21,
      1.255,
      -0.035
    ]
  },
  {
    "id": "supraspinatus",
    "name": "Supraspinatus",
    "latinName": "Musculus supraspinatus",
    "origin": "Supraspinous fossa of posterior scapula and overlying supraspinatus fascia.",
    "insertion": "Superior facet of greater tubercle of humerus and superior fibrous capsule of glenohumeral joint.",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Initiates and governs the first 0 to 15 degrees of arm abduction; stabilizes humeral head within the glenoid fossa (rotator cuff dynamic stabilizer); prevents inferior subluxation.",
    "innervation": "Suprascapular nerve (C5, C6; superior trunk of brachial plexus)",
    "bloodSupply": "Suprascapular artery and dorsal scapular artery.",
    "functionalGroup": "Rotator Cuff / Shoulder Abduction Initiators",
    "originAnchor": [
      -0.13,
      1.395,
      -0.065
    ],
    "insertionAnchor": [
      -0.195,
      1.385,
      -0.025
    ]
  },
  {
    "id": "infraspinatus",
    "name": "Infraspinatus",
    "latinName": "Musculus infraspinatus",
    "origin": "Infraspinous fossa of posterior scapula and dense infraspinous fascia.",
    "insertion": "Middle facet of greater tubercle of humerus and posterior glenohumeral capsule.",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Primary lateral (external) rotator of the arm at the glenohumeral joint; dynamic stabilizer of humeral head preventing posterior and superior translation during throwing/overhead actions.",
    "innervation": "Suprascapular nerve (C5, C6)",
    "bloodSupply": "Suprascapular artery and circumflex scapular artery.",
    "functionalGroup": "Rotator Cuff / Lateral (External) Rotators",
    "originAnchor": [
      -0.125,
      1.33,
      -0.085
    ],
    "insertionAnchor": [
      -0.195,
      1.365,
      -0.035
    ]
  },
  {
    "id": "teres_minor",
    "name": "Teres Minor",
    "latinName": "Musculus teres minor",
    "origin": "Middle two-thirds of lateral (axillary) border of posterior surface of scapula and adjacent intermuscular septa.",
    "insertion": "Inferior facet of greater tubercle of humerus and posterior shoulder joint capsule.",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Laterally rotates arm and weakly adducts arm; reinforces posterior shoulder capsule and stabilizes humeral head in glenoid cavity.",
    "innervation": "Axillary nerve (posterior branch; C5, C6)",
    "bloodSupply": "Circumflex scapular artery and posterior humeral circumflex artery.",
    "functionalGroup": "Rotator Cuff / Lateral Rotators",
    "originAnchor": [
      -0.145,
      1.32,
      -0.07
    ],
    "insertionAnchor": [
      -0.19,
      1.345,
      -0.035
    ]
  },
  {
    "id": "subscapularis",
    "name": "Subscapularis",
    "latinName": "Musculus subscapularis",
    "origin": "Subscapular fossa on anterior (costal) surface of scapula and tendinous intramuscular laminae.",
    "insertion": "Lesser tubercle of humerus and anterior capsule of glenohumeral joint.",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Primary medial (internal) rotator of the arm at the glenohumeral joint; adducts arm; holds humeral head tightly in glenoid fossa, preventing anterior dislocation.",
    "innervation": "Upper and lower subscapular nerves (C5, C6, C7; posterior cord of brachial plexus)",
    "bloodSupply": "Subscapular artery and lateral thoracic artery.",
    "functionalGroup": "Rotator Cuff / Medial (Internal) Rotators",
    "originAnchor": [
      -0.12,
      1.33,
      -0.045
    ],
    "insertionAnchor": [
      -0.175,
      1.36,
      -0.005
    ]
  },
  {
    "id": "teres_major",
    "name": "Teres Major",
    "latinName": "Musculus teres major",
    "origin": "Posterior surface of inferior angle of scapula and lower third of lateral (axillary) border.",
    "insertion": "Medial lip of intertubercular (bicipital) sulcus of humerus (crest of lesser tubercle).",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Adducts and medially rotates arm at glenohumeral joint; assists in extending arm from flexed position; stabilizes humeral head.",
    "innervation": "Lower subscapular nerve (C5, C6, C7)",
    "bloodSupply": "Circumflex scapular artery and thoracodorsal artery.",
    "functionalGroup": "Shoulder Adductors / Internal Rotators",
    "originAnchor": [
      -0.125,
      1.265,
      -0.08
    ],
    "insertionAnchor": [
      -0.18,
      1.305,
      -0.02
    ]
  },
  {
    "id": "latissimus_dorsi",
    "name": "Latissimus Dorsi",
    "latinName": "Musculus latissimus dorsi",
    "origin": "Spinous processes of lower six thoracic vertebrae (T7-T12), thoracolumbar fascia, posterior third of outer lip of iliac crest, ribs 9-12, and often slip from inferior angle of scapula.",
    "insertion": "Floor of intertubercular (bicipital) sulcus of humerus (between teres major and pectoralis major tendons).",
    "originBones": [
      "Vertebrae",
      "Ilium",
      "Ribs",
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Extends, adducts, and medially rotates the humerus at the glenohumeral joint ('swimmer's / climbing muscle'); depresses and retracts pectoral girdle; powerful expiratory cough muscle.",
    "innervation": "Thoracodorsal nerve (middle subscapular nerve; C6, C7, C8; posterior cord)",
    "bloodSupply": "Thoracodorsal artery (branch of subscapular artery) and posterior intercostal arteries.",
    "functionalGroup": "Back / Shoulder Adductors / Extensors",
    "originAnchor": [
      -0.045,
      1.05,
      -0.085
    ],
    "insertionAnchor": [
      -0.18,
      1.315,
      -0.015
    ]
  },
  {
    "id": "trapezius",
    "name": "Trapezius",
    "latinName": "Musculus trapezius",
    "origin": "External occipital protuberance, superior nuchal line, ligamentum nuchae, and spinous processes of C7-T12 vertebrae and supraspinous ligaments.",
    "insertion": "Lateral third of posterior border of clavicle, medial margin of acromion, and superior lip of spine of scapula.",
    "originBones": [
      "Occipital Bone",
      "Vertebrae"
    ],
    "insertionBones": [
      "Clavicle",
      "Scapula"
    ],
    "action": "Elevates, retracts (adducts), and upwardly rotates the scapula during abduction above 90 degrees; superior fibers elevate; middle fibers retract; inferior fibers depress and assist upward rotation; stabilizes scapula against thoracic wall.",
    "innervation": "Spinal accessory nerve (Cranial Nerve XI; motor) and ventral rami of C3, C4 spinal nerves (proprioception and pain)",
    "bloodSupply": "Transverse cervical artery (superficial branch / superficial cervical artery), dorsal scapular artery, and posterior intercostal branches.",
    "functionalGroup": "Scapular Elevators / Retractors / Upward Rotators",
    "originAnchor": [
      -0.015,
      1.38,
      -0.085
    ],
    "insertionAnchor": [
      -0.14,
      1.385,
      -0.045
    ]
  },
  {
    "id": "trapezius_upper",
    "name": "Trapezius (Upper / Descending Part)",
    "latinName": "Pars descendens musculi trapezii",
    "origin": "Medial third of superior nuchal line, external occipital protuberance, and ligamentum nuchae (C1-C6).",
    "insertion": "Posterior border and superior surface of lateral third of clavicle.",
    "originBones": [
      "Occipital Bone",
      "Vertebrae"
    ],
    "insertionBones": [
      "Clavicle"
    ],
    "action": "Elevates scapula and pectoral girdle; upwardly rotates glenoid cavity; extends neck and laterally flexes head to ipsilateral side when acting unilaterally.",
    "innervation": "Spinal accessory nerve (CN XI; motor) and sensory branches from C3, C4",
    "bloodSupply": "Superficial branch of transverse cervical artery.",
    "functionalGroup": "Scapular Elevators / Neck Extensors",
    "originAnchor": [
      -0.015,
      1.545,
      -0.075
    ],
    "insertionAnchor": [
      -0.13,
      1.405,
      0.005
    ]
  },
  {
    "id": "trapezius_middle",
    "name": "Trapezius (Middle / Transverse Part)",
    "latinName": "Pars transversa musculi trapezii",
    "origin": "Spinous processes and supraspinous ligaments of C7 to T4 vertebrae.",
    "insertion": "Medial margin of acromion process and superior lip of crest of spine of scapula.",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Scapula"
    ],
    "action": "Powerfully retracts (adducts) scapula toward vertebral column; stabilizes scapular position.",
    "innervation": "Spinal accessory nerve (CN XI) and C3, C4",
    "bloodSupply": "Transverse cervical artery.",
    "functionalGroup": "Scapular Retractors",
    "originAnchor": [
      -0.01,
      1.415,
      -0.085
    ],
    "insertionAnchor": [
      -0.155,
      1.385,
      -0.06
    ]
  },
  {
    "id": "trapezius_lower",
    "name": "Trapezius (Lower / Ascending Part)",
    "latinName": "Pars ascendens musculi trapezii",
    "origin": "Spinous processes and supraspinous ligaments of T5 to T12 vertebrae.",
    "insertion": "Deltoid tubercle on smooth triangular surface at root of spine of scapula.",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Scapula"
    ],
    "action": "Depresses scapula and cooperates with upper trapezius and serratus anterior to upwardly rotate glenoid fossa for full humeral overhead elevation.",
    "innervation": "Spinal accessory nerve (CN XI) and C3, C4",
    "bloodSupply": "Dorsal scapular artery and deep branch of transverse cervical artery.",
    "functionalGroup": "Scapular Depressors / Upward Rotators",
    "originAnchor": [
      -0.01,
      1.22,
      -0.09
    ],
    "insertionAnchor": [
      -0.12,
      1.36,
      -0.075
    ]
  },
  {
    "id": "rhomboid_major",
    "name": "Rhomboid Major",
    "latinName": "Musculus rhomboideus major",
    "origin": "Spinous processes of thoracic vertebrae T2 to T5 and intervening supraspinous ligaments.",
    "insertion": "Medial (vertebral) border of scapula from level of spine down to inferior angle.",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Scapula"
    ],
    "action": "Retracts (adducts) and downwardly rotates scapula (depressing glenoid cavity); secures medial border of scapula against posterior thoracic wall.",
    "innervation": "Dorsal scapular nerve (C4, C5; from C5 ventral ramus)",
    "bloodSupply": "Dorsal scapular artery (or deep branch of transverse cervical artery).",
    "functionalGroup": "Scapular Retractors / Downward Rotators",
    "originAnchor": [
      -0.01,
      1.345,
      -0.08
    ],
    "insertionAnchor": [
      -0.095,
      1.31,
      -0.075
    ]
  },
  {
    "id": "rhomboid_minor",
    "name": "Rhomboid Minor",
    "latinName": "Musculus rhomboideus minor",
    "origin": "Inferior end of ligamentum nuchae and spinous processes of C7 and T1 vertebrae.",
    "insertion": "Small smooth triangular area on medial border of scapula at root of spine of scapula.",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Scapula"
    ],
    "action": "Retracts and elevates medial border of scapula; rotates glenoid cavity downward; stabilizes scapula against thoracic wall.",
    "innervation": "Dorsal scapular nerve (C4, C5)",
    "bloodSupply": "Dorsal scapular artery and deep branch of transverse cervical artery.",
    "functionalGroup": "Scapular Retractors / Elevators",
    "originAnchor": [
      -0.01,
      1.41,
      -0.075
    ],
    "insertionAnchor": [
      -0.095,
      1.375,
      -0.07
    ]
  },
  {
    "id": "serratus_anterior",
    "name": "Serratus Anterior",
    "latinName": "Musculus serratus anterior",
    "origin": "Fleshy slips from outer surfaces and superior borders of upper 8 to 9 ribs (ribs 1-8/9) and deep fascia covering intercostal spaces.",
    "insertion": "Costal (anterior) surface of entire medial border of scapula, with prominent insertion of lower 5 slips at the inferior angle.",
    "originBones": [
      "Ribs"
    ],
    "insertionBones": [
      "Scapula"
    ],
    "action": "Primary protractor of scapula ('boxer's muscle'); rotates scapula upward so glenoid cavity faces superiorly for arm elevation above horizontal; prevents winging of scapula by tethering medial border against thorax.",
    "innervation": "Long thoracic nerve of Bell (C5, C6, C7; courses down external thoracic surface)",
    "bloodSupply": "Lateral thoracic artery and thoracodorsal artery.",
    "functionalGroup": "Scapular Protractors / Upward Rotators",
    "originAnchor": [
      -0.115,
      1.23,
      0.05
    ],
    "insertionAnchor": [
      -0.1,
      1.28,
      -0.065
    ]
  },
  {
    "id": "levator_scapulae",
    "name": "Levator Scapulae",
    "latinName": "Musculus levator scapulae",
    "origin": "Posterior tubercles of transverse processes of atlas (C1) and axis (C2), and transverse processes of C3 and C4 vertebrae.",
    "insertion": "Medial border of scapula superior to spine (from superior angle to root of spine).",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Scapula"
    ],
    "action": "Elevates medial border and superior angle of scapula; rotates glenoid cavity inferiorly (downward rotation); with scapula fixed, laterally flexes cervical vertebral column ipsilaterally.",
    "innervation": "Dorsal scapular nerve (C5) and direct branches from cervical spinal nerves C3, C4",
    "bloodSupply": "Transverse cervical artery, vertebral artery, and ascending cervical artery.",
    "functionalGroup": "Scapular Elevators / Downward Rotators",
    "originAnchor": [
      -0.035,
      1.51,
      -0.035
    ],
    "insertionAnchor": [
      -0.095,
      1.41,
      -0.065
    ]
  },
  {
    "id": "coracobrachialis",
    "name": "Coracobrachialis",
    "latinName": "Musculus coracobrachialis",
    "origin": "Apex of coracoid process of scapula (conjoint tendon with short head of biceps brachii).",
    "insertion": "Middle third of medial surface and border of shaft of humerus (opposite deltoid tuberosity).",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Humerus"
    ],
    "action": "Flexes and adducts the arm at the glenohumeral joint; helps resist anterior dislocation of humeral head; pierced by musculocutaneous nerve.",
    "innervation": "Musculocutaneous nerve (C5, C6, C7; enters upper belly)",
    "bloodSupply": "Muscular branches of brachial artery and anterior humeral circumflex artery.",
    "functionalGroup": "Shoulder Flexors / Adductors",
    "originAnchor": [
      -0.16,
      1.375,
      0.01
    ],
    "insertionAnchor": [
      -0.185,
      1.23,
      -0.02
    ]
  },
  {
    "id": "biceps_brachii",
    "name": "Biceps Brachii",
    "latinName": "Musculus biceps brachii",
    "origin": "Long head: supraglenoid tubercle of scapula and glenoid labrum (intra-articular course through bicipital groove); Short head: apex of coracoid process of scapula.",
    "insertion": "Radial tuberosity of radius and deep antebrachial fascia via bicipital aponeurosis (lacertus fibrosus).",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Radius"
    ],
    "action": "Chief, powerful supinator of the flexed forearm; major flexor of elbow joint; weak flexor of arm at glenohumeral joint; long head stabilizes humeral head in glenoid socket.",
    "innervation": "Musculocutaneous nerve (C5, C6; terminal branch of lateral cord)",
    "bloodSupply": "Muscular branches of brachial artery and anterior humeral circumflex artery.",
    "functionalGroup": "Forearm Supinators / Elbow Flexors",
    "originAnchor": [
      -0.168,
      1.385,
      -0.01
    ],
    "insertionAnchor": [
      -0.235,
      1.055,
      -0.015
    ]
  },
  {
    "id": "biceps_brachii_long_head",
    "name": "Biceps Brachii (Long Head)",
    "latinName": "Caput longum musculi bicipitis brachii",
    "origin": "Supraglenoid tubercle of scapula and superior glenoid labrum.",
    "insertion": "Radial tuberosity of radius (posterior rough part separated by bursa).",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Radius"
    ],
    "action": "Supinates and flexes forearm; stabilizes humeral head during arm elevation; resists upward dislodgement.",
    "innervation": "Musculocutaneous nerve (C5, C6)",
    "bloodSupply": "Anterior humeral circumflex artery and brachial artery branches.",
    "functionalGroup": "Forearm Supinators / Elbow Flexors",
    "originAnchor": [
      -0.175,
      1.39,
      -0.025
    ],
    "insertionAnchor": [
      -0.235,
      1.055,
      -0.015
    ]
  },
  {
    "id": "biceps_brachii_short_head",
    "name": "Biceps Brachii (Short Head)",
    "latinName": "Caput breve musculi bicipitis brachii",
    "origin": "Apex of coracoid process of scapula (conjoint tendon with coracobrachialis).",
    "insertion": "Radial tuberosity and antebrachial fascia via bicipital aponeurosis.",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Radius"
    ],
    "action": "Flexes and supinates the forearm; assists in shoulder flexion and adduction.",
    "innervation": "Musculocutaneous nerve (C5, C6)",
    "bloodSupply": "Brachial artery muscular branches.",
    "functionalGroup": "Elbow Flexors / Supinators",
    "originAnchor": [
      -0.16,
      1.375,
      0.01
    ],
    "insertionAnchor": [
      -0.235,
      1.055,
      -0.015
    ]
  },
  {
    "id": "brachialis",
    "name": "Brachialis",
    "latinName": "Musculus brachialis",
    "origin": "Distal half of anterior surface of shaft of humerus and medial and lateral intermuscular septa.",
    "insertion": "Coronoid process and tuberosity of ulna.",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Ulna"
    ],
    "action": "Primary, workhorse flexor of the elbow joint in all forearm positions (supination, pronation, or neutral); pure elbow flexion.",
    "innervation": "Musculocutaneous nerve (C5, C6; major motor); lateral edge supplied by radial nerve (C7; sensory / proprioception)",
    "bloodSupply": "Recurrent radial artery and muscular branches of brachial artery.",
    "functionalGroup": "Pure Elbow Flexors",
    "originAnchor": [
      -0.205,
      1.185,
      -0.02
    ],
    "insertionAnchor": [
      -0.22,
      1.065,
      -0.018
    ]
  },
  {
    "id": "triceps_brachii",
    "name": "Triceps Brachii",
    "latinName": "Musculus triceps brachii",
    "origin": "Long head: infraglenoid tubercle of scapula; Lateral head: posterior humerus superior to radial groove; Medial head: posterior humerus inferior to radial groove and medial intermuscular septum.",
    "insertion": "Posterior surface of olecranon process of ulna and deep antebrachial fascia.",
    "originBones": [
      "Scapula",
      "Humerus"
    ],
    "insertionBones": [
      "Ulna"
    ],
    "action": "Major, powerful extensor of the elbow joint; long head extends and adducts arm at glenohumeral joint and resists downward displacement of humeral head.",
    "innervation": "Radial nerve (C6, C7, C8; branches from posterior cord via radial groove)",
    "bloodSupply": "Profunda brachii artery (deep brachial artery), posterior circumflex humeral artery, and superior ulnar collateral artery.",
    "functionalGroup": "Primary Elbow Extensors",
    "originAnchor": [
      -0.188,
      1.265,
      -0.05
    ],
    "insertionAnchor": [
      -0.225,
      1.095,
      -0.055
    ]
  },
  {
    "id": "triceps_brachii_long_head",
    "name": "Triceps Brachii (Long Head)",
    "latinName": "Caput longum musculi tricipitis brachii",
    "origin": "Infraglenoid tubercle of scapula and adjacent glenoid labrum.",
    "insertion": "Common triceps tendon into olecranon of ulna.",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Ulna"
    ],
    "action": "Extends elbow; extends and adducts arm at shoulder; stabilizes inferior glenohumeral joint.",
    "innervation": "Radial nerve (C6, C7, C8)",
    "bloodSupply": "Profunda brachii artery and posterior circumflex humeral artery.",
    "functionalGroup": "Elbow Extensors / Shoulder Extensors",
    "originAnchor": [
      -0.165,
      1.34,
      -0.055
    ],
    "insertionAnchor": [
      -0.225,
      1.095,
      -0.055
    ]
  },
  {
    "id": "triceps_brachii_lateral_head",
    "name": "Triceps Brachii (Lateral Head)",
    "latinName": "Caput laterale musculi tricipitis brachii",
    "origin": "Posterior surface of shaft of humerus superior and lateral to radial groove, and lateral intermuscular septum.",
    "insertion": "Olecranon process of ulna via common aponeurosis.",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Ulna"
    ],
    "action": "Extends the elbow joint against resistance.",
    "innervation": "Radial nerve (C6, C7, C8)",
    "bloodSupply": "Profunda brachii artery.",
    "functionalGroup": "Elbow Extensors",
    "originAnchor": [
      -0.205,
      1.27,
      -0.05
    ],
    "insertionAnchor": [
      -0.225,
      1.095,
      -0.055
    ]
  },
  {
    "id": "triceps_brachii_medial_head",
    "name": "Triceps Brachii (Medial Head)",
    "latinName": "Caput mediale musculi tricipitis brachii",
    "origin": "Posterior surface of shaft of humerus inferior and medial to radial groove, extending down to olecranon fossa.",
    "insertion": "Olecranon of ulna and capsule of elbow joint.",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Ulna"
    ],
    "action": "Primary active workhorse elbow extensor for unresisted extension across all positions.",
    "innervation": "Radial nerve (C7, C8)",
    "bloodSupply": "Profunda brachii artery and superior ulnar collateral artery.",
    "functionalGroup": "Elbow Extensors",
    "originAnchor": [
      -0.195,
      1.185,
      -0.045
    ],
    "insertionAnchor": [
      -0.225,
      1.095,
      -0.055
    ]
  },
  {
    "id": "anconeus",
    "name": "Anconeus",
    "latinName": "Musculus anconeus",
    "origin": "Posterior surface of lateral epicondyle of humerus.",
    "insertion": "Lateral surface of olecranon process and superior fourth of posterior surface of shaft of ulna.",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Ulna"
    ],
    "action": "Assists triceps in extending elbow; abducts ulna during pronation to maintain axis of rotation; stabilizes elbow joint capsule.",
    "innervation": "Radial nerve (via branch to medial head of triceps; C7, C8, T1)",
    "bloodSupply": "Recurrent interosseous artery and middle collateral artery.",
    "functionalGroup": "Elbow Extensors / Joint Stabilizers",
    "originAnchor": [
      -0.225,
      1.095,
      -0.045
    ],
    "insertionAnchor": [
      -0.225,
      1.06,
      -0.055
    ]
  },
  {
    "id": "brachioradialis",
    "name": "Brachioradialis",
    "latinName": "Musculus brachioradialis",
    "origin": "Proximal two-thirds of lateral supracondylar ridge of humerus and lateral intermuscular septum.",
    "insertion": "Lateral surface of distal radius immediately proximal to radial styloid process.",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Radius"
    ],
    "action": "Flexes elbow joint most effectively when forearm is in midprone (neutral) position ('beer drinker's muscle'); acts as shunt muscle resisting centrifugal disarticulation of radius.",
    "innervation": "Radial nerve (C5, C6; directly before dividing into superficial and deep branches)",
    "bloodSupply": "Radial recurrent artery and radial collateral branch of profunda brachii.",
    "functionalGroup": "Elbow Flexors (Neutral Forearm)",
    "originAnchor": [
      -0.215,
      1.155,
      -0.025
    ],
    "insertionAnchor": [
      -0.275,
      0.885,
      -0.005
    ]
  },
  {
    "id": "pronator_teres",
    "name": "Pronator Teres",
    "latinName": "Musculus pronator teres",
    "origin": "Humeral head: medial epicondyle of humerus (common flexor tendon); Ulnar head: medial border of coronoid process of ulna.",
    "insertion": "Rough impression on middle third of lateral surface of shaft of radius (pronator tuberosity).",
    "originBones": [
      "Humerus",
      "Ulna"
    ],
    "insertionBones": [
      "Radius"
    ],
    "action": "Pronates the forearm and weakly flexes the elbow joint.",
    "innervation": "Median nerve (C6, C7; passes between its two heads)",
    "bloodSupply": "Anterior ulnar recurrent artery and branches of brachial/radial arteries.",
    "functionalGroup": "Forearm Pronators / Elbow Flexors",
    "originAnchor": [
      -0.205,
      1.095,
      -0.025
    ],
    "insertionAnchor": [
      -0.245,
      1.01,
      -0.01
    ]
  },
  {
    "id": "flexor_carpi_radialis",
    "name": "Flexor Carpi Radialis",
    "latinName": "Musculus flexor carpi radialis",
    "origin": "Medial epicondyle of humerus via common flexor tendon and deep antebrachial fascia.",
    "insertion": "Base of second metacarpal bone, with slip to base of third metacarpal bone.",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Metacarpals"
    ],
    "action": "Flexes and radial deviates (abducts) the wrist joint; synergist in elbow flexion.",
    "innervation": "Median nerve (C6, C7)",
    "bloodSupply": "Radial artery and anterior ulnar recurrent artery.",
    "functionalGroup": "Wrist Flexors / Radial Deviators",
    "originAnchor": [
      -0.205,
      1.09,
      -0.025
    ],
    "insertionAnchor": [
      -0.265,
      0.775,
      0.025
    ]
  },
  {
    "id": "palmaris_longus",
    "name": "Palmaris Longus",
    "latinName": "Musculus palmaris longus",
    "origin": "Medial epicondyle of humerus via common flexor tendon.",
    "insertion": "Flexor retinaculum of hand and apex of palmar aponeurosis.",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Palmar Aponeurosis"
    ],
    "action": "Tenses palmar aponeurosis; weakly flexes wrist joint; anatomical landmark for median nerve.",
    "innervation": "Median nerve (C7, C8)",
    "bloodSupply": "Anterior ulnar recurrent artery.",
    "functionalGroup": "Palmar Tensors / Wrist Flexors",
    "originAnchor": [
      -0.205,
      1.09,
      -0.022
    ],
    "insertionAnchor": [
      -0.255,
      0.785,
      0.02
    ]
  },
  {
    "id": "flexor_carpi_ulnaris",
    "name": "Flexor Carpi Ulnaris",
    "latinName": "Musculus flexor carpi ulnaris",
    "origin": "Humeral head: medial epicondyle of humerus; Ulnar head: medial margin of olecranon process and proximal two-thirds of posterior border of ulna.",
    "insertion": "Pisiform bone, and via pisohamate and pisometacarpal ligaments into hook of hamate and base of 5th metacarpal.",
    "originBones": [
      "Humerus",
      "Ulna"
    ],
    "insertionBones": [
      "Pisiform",
      "Hamate",
      "Metacarpals"
    ],
    "action": "Flexes and ulnar deviates (adducts) the wrist joint.",
    "innervation": "Ulnar nerve (C7, C8, T1; passes between its humeral and ulnar heads)",
    "bloodSupply": "Posterior ulnar recurrent artery and ulnar artery.",
    "functionalGroup": "Wrist Flexors / Ulnar Deviators",
    "originAnchor": [
      -0.21,
      1.085,
      -0.035
    ],
    "insertionAnchor": [
      -0.245,
      0.77,
      0.01
    ]
  },
  {
    "id": "flexor_digitorum_superficialis",
    "name": "Flexor Digitorum Superficialis",
    "latinName": "Musculus flexor digitorum superficialis",
    "origin": "Humeroulnar head: medial epicondyle of humerus, ulnar collateral ligament, and coronoid process; Radial head: superior half of anterior border of radius.",
    "insertion": "Bifurcating tendons into sides of middle phalanges of medial four digits (digits 2-5).",
    "originBones": [
      "Humerus",
      "Ulna",
      "Radius"
    ],
    "insertionBones": [
      "Phalanges of Hand"
    ],
    "action": "Flexes proximal interphalangeal (PIP) joints of fingers 2-5; flexes metacarpophalangeal (MCP) joints and wrist joint.",
    "innervation": "Median nerve (C7, C8, T1)",
    "bloodSupply": "Ulnar artery and radial artery.",
    "functionalGroup": "Finger Flexors (PIP)",
    "originAnchor": [
      -0.215,
      1.08,
      -0.02
    ],
    "insertionAnchor": [
      -0.26,
      0.71,
      0.015
    ]
  },
  {
    "id": "flexor_digitorum_profundus",
    "name": "Flexor Digitorum Profundus",
    "latinName": "Musculus flexor digitorum profundus",
    "origin": "Proximal three-quarters of anterior and medial surfaces of shaft of ulna and adjacent interosseous membrane.",
    "insertion": "Bases of distal phalanges of medial four digits (digits 2-5; perforates FDS tendons).",
    "originBones": [
      "Ulna"
    ],
    "insertionBones": [
      "Phalanges of Hand"
    ],
    "action": "Sole flexor of distal interphalangeal (DIP) joints of fingers 2-5; flexes PIP, MCP, and wrist joints.",
    "innervation": "Medial half (digits 4-5): Ulnar nerve (C8, T1); Lateral half (digits 2-3): Anterior interosseous nerve from median nerve (C8, T1)",
    "bloodSupply": "Anterior interosseous artery and muscular branches of ulnar artery.",
    "functionalGroup": "Finger Flexors (DIP)",
    "originAnchor": [
      -0.22,
      1.01,
      -0.025
    ],
    "insertionAnchor": [
      -0.26,
      0.67,
      0.01
    ]
  },
  {
    "id": "flexor_pollicis_longus",
    "name": "Flexor Pollicis Longus",
    "latinName": "Musculus flexor pollicis longus",
    "origin": "Anterior surface of shaft of radius (middle half) and adjacent interosseous membrane.",
    "insertion": "Palmar surface of base of distal phalanx of thumb (pollex).",
    "originBones": [
      "Radius"
    ],
    "insertionBones": [
      "Phalanges of Hand"
    ],
    "action": "Flexes interphalangeal (IP) joint of thumb; flexes MCP and carpometacarpal joints of thumb.",
    "innervation": "Anterior interosseous nerve (branch of median nerve; C7, C8)",
    "bloodSupply": "Anterior interosseous artery and radial artery.",
    "functionalGroup": "Thumb Flexors",
    "originAnchor": [
      -0.245,
      0.98,
      -0.015
    ],
    "insertionAnchor": [
      -0.285,
      0.72,
      0.035
    ]
  },
  {
    "id": "pronator_quadratus",
    "name": "Pronator Quadratus",
    "latinName": "Musculus pronator quadratus",
    "origin": "Distal fourth of anterior surface of shaft of ulna.",
    "insertion": "Distal fourth of anterior surface of shaft of radius.",
    "originBones": [
      "Ulna"
    ],
    "insertionBones": [
      "Radius"
    ],
    "action": "Primary initiator of forearm pronation; binds distal radius and ulna together.",
    "innervation": "Anterior interosseous nerve (branch of median nerve; C7, C8)",
    "bloodSupply": "Anterior interosseous artery.",
    "functionalGroup": "Forearm Pronators",
    "originAnchor": [
      -0.235,
      0.88,
      -0.015
    ],
    "insertionAnchor": [
      -0.26,
      0.88,
      -0.01
    ]
  },
  {
    "id": "extensor_carpi_radialis_longus",
    "name": "Extensor Carpi Radialis Longus",
    "latinName": "Musculus extensor carpi radialis longus",
    "origin": "Distal third of lateral supracondylar ridge of humerus and lateral intermuscular septum.",
    "insertion": "Dorsal surface of base of second metacarpal bone (radial side).",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Metacarpals"
    ],
    "action": "Extends and radial deviates (abducts) wrist joint; stabilizes wrist during fist clenching.",
    "innervation": "Radial nerve (C6, C7; before bifurcation into deep and superficial branches)",
    "bloodSupply": "Radial artery and radial recurrent artery.",
    "functionalGroup": "Wrist Extensors / Radial Deviators",
    "originAnchor": [
      -0.215,
      1.12,
      -0.03
    ],
    "insertionAnchor": [
      -0.275,
      0.77,
      0.03
    ]
  },
  {
    "id": "extensor_carpi_radialis_brevis",
    "name": "Extensor Carpi Radialis Brevis",
    "latinName": "Musculus extensor carpi radialis brevis",
    "origin": "Lateral epicondyle of humerus via common extensor tendon, radial collateral ligament, and antebrachial fascia.",
    "insertion": "Dorsal surface of base of third metacarpal bone (radial side).",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Metacarpals"
    ],
    "action": "Extends and abducts wrist joint; essential stabilizer of wrist in extension during powerful gripping.",
    "innervation": "Deep branch of radial nerve (C7, C8)",
    "bloodSupply": "Radial recurrent artery and posterior interosseous artery.",
    "functionalGroup": "Wrist Extensors",
    "originAnchor": [
      -0.22,
      1.095,
      -0.04
    ],
    "insertionAnchor": [
      -0.27,
      0.77,
      0.025
    ]
  },
  {
    "id": "extensor_digitorum",
    "name": "Extensor Digitorum",
    "latinName": "Musculus extensor digitorum",
    "origin": "Lateral epicondyle of humerus via common extensor tendon, adjacent intermuscular septa, and antebrachial fascia.",
    "insertion": "Extensor expansions (dorsal hoods) of medial four digits (digits 2-5), inserting into middle and distal phalanges.",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Phalanges of Hand"
    ],
    "action": "Extends medial four digits at MCP, PIP, and DIP joints; assists in extending wrist joint.",
    "innervation": "Posterior interosseous nerve (continuation of deep branch of radial nerve; C7, C8)",
    "bloodSupply": "Posterior interosseous artery and radial recurrent artery.",
    "functionalGroup": "Finger Extensors / Wrist Extensors",
    "originAnchor": [
      -0.22,
      1.09,
      -0.045
    ],
    "insertionAnchor": [
      -0.265,
      0.73,
      0.02
    ]
  },
  {
    "id": "extensor_digiti_minimi",
    "name": "Extensor Digiti Minimi",
    "latinName": "Musculus extensor digiti minimi",
    "origin": "Lateral epicondyle of humerus via common extensor tendon and intermuscular septa.",
    "insertion": "Extensor expansion of fifth digit (little finger).",
    "originBones": [
      "Humerus"
    ],
    "insertionBones": [
      "Phalanges of Hand"
    ],
    "action": "Extends the fifth digit (little finger) at MCP and IP joints; assists in wrist extension.",
    "innervation": "Posterior interosseous nerve (C7, C8)",
    "bloodSupply": "Posterior interosseous artery.",
    "functionalGroup": "Finger Extensors (Little Finger)",
    "originAnchor": [
      -0.22,
      1.085,
      -0.048
    ],
    "insertionAnchor": [
      -0.245,
      0.735,
      0.005
    ]
  },
  {
    "id": "extensor_carpi_ulnaris",
    "name": "Extensor Carpi Ulnaris",
    "latinName": "Musculus extensor carpi ulnaris",
    "origin": "Lateral epicondyle of humerus (common extensor tendon) and posterior border of ulna via common aponeurosis.",
    "insertion": "Tubercle on medial (ulnar) base of fifth metacarpal bone.",
    "originBones": [
      "Humerus",
      "Ulna"
    ],
    "insertionBones": [
      "Metacarpals"
    ],
    "action": "Extends and ulnar deviates (adducts) wrist joint.",
    "innervation": "Posterior interosseous nerve (C7, C8)",
    "bloodSupply": "Posterior interosseous artery.",
    "functionalGroup": "Wrist Extensors / Ulnar Deviators",
    "originAnchor": [
      -0.22,
      1.085,
      -0.05
    ],
    "insertionAnchor": [
      -0.24,
      0.77,
      -0.005
    ]
  },
  {
    "id": "supinator",
    "name": "Supinator",
    "latinName": "Musculus supinator",
    "origin": "Lateral epicondyle of humerus, radial collateral ligament, annular ligament of radius, and supinator crest of ulna.",
    "insertion": "Lateral, posterior, and anterior surfaces of proximal third of shaft of radius.",
    "originBones": [
      "Humerus",
      "Ulna"
    ],
    "insertionBones": [
      "Radius"
    ],
    "action": "Supinates forearm in all elbow positions without requiring elbow flexion (slow, unresisted supination); pierced by deep branch of radial nerve.",
    "innervation": "Deep branch of radial nerve / posterior interosseous nerve (C6, C7)",
    "bloodSupply": "Radial recurrent artery and posterior interosseous recurrent artery.",
    "functionalGroup": "Forearm Supinators",
    "originAnchor": [
      -0.225,
      1.075,
      -0.04
    ],
    "insertionAnchor": [
      -0.245,
      1.045,
      -0.015
    ]
  },
  {
    "id": "abductor_pollicis_longus",
    "name": "Abductor Pollicis Longus",
    "latinName": "Musculus abductor pollicis longus",
    "origin": "Posterior surface of middle third of shaft of ulna, middle third of shaft of radius, and interosseous membrane.",
    "insertion": "Radial base of first metacarpal bone and trapezium bone.",
    "originBones": [
      "Ulna",
      "Radius"
    ],
    "insertionBones": [
      "Metacarpals",
      "Carpal Bones"
    ],
    "action": "Abducts and extends thumb at carpometacarpal joint; forms lateral border of anatomical snuffbox.",
    "innervation": "Posterior interosseous nerve (C7, C8)",
    "bloodSupply": "Posterior interosseous artery.",
    "functionalGroup": "Thumb Abductors / Extensors",
    "originAnchor": [
      -0.235,
      0.96,
      -0.035
    ],
    "insertionAnchor": [
      -0.278,
      0.775,
      0.035
    ]
  },
  {
    "id": "extensor_pollicis_brevis",
    "name": "Extensor Pollicis Brevis",
    "latinName": "Musculus extensor pollicis brevis",
    "origin": "Posterior surface of shaft of radius (distal to APL) and adjacent interosseous membrane.",
    "insertion": "Dorsal surface of base of proximal phalanx of thumb.",
    "originBones": [
      "Radius"
    ],
    "insertionBones": [
      "Phalanges of Hand"
    ],
    "action": "Extends proximal phalanx of thumb at MCP joint; extends carpometacarpal joint; lateral border of anatomical snuffbox.",
    "innervation": "Posterior interosseous nerve (C7, C8)",
    "bloodSupply": "Posterior interosseous artery.",
    "functionalGroup": "Thumb Extensors (MCP)",
    "originAnchor": [
      -0.245,
      0.92,
      -0.03
    ],
    "insertionAnchor": [
      -0.285,
      0.745,
      0.035
    ]
  },
  {
    "id": "extensor_pollicis_longus",
    "name": "Extensor Pollicis Longus",
    "latinName": "Musculus extensor pollicis longus",
    "origin": "Posterior surface of middle third of shaft of ulna and interosseous membrane.",
    "insertion": "Dorsal surface of base of distal phalanx of thumb (hooks around Lister's tubercle).",
    "originBones": [
      "Ulna"
    ],
    "insertionBones": [
      "Phalanges of Hand"
    ],
    "action": "Extends distal phalanx of thumb at IP joint; extends MCP and CMC joints; forms medial border of anatomical snuffbox.",
    "innervation": "Posterior interosseous nerve (C7, C8)",
    "bloodSupply": "Posterior interosseous artery.",
    "functionalGroup": "Thumb Extensors (IP)",
    "originAnchor": [
      -0.235,
      0.94,
      -0.04
    ],
    "insertionAnchor": [
      -0.29,
      0.71,
      0.035
    ]
  },
  {
    "id": "extensor_indicis",
    "name": "Extensor Indicis",
    "latinName": "Musculus extensor indicis",
    "origin": "Posterior surface of distal third of shaft of ulna and adjacent interosseous membrane.",
    "insertion": "Extensor expansion of index finger (digit 2).",
    "originBones": [
      "Ulna"
    ],
    "insertionBones": [
      "Phalanges of Hand"
    ],
    "action": "Extends index finger independently; assists in wrist extension.",
    "innervation": "Posterior interosseous nerve (C7, C8)",
    "bloodSupply": "Posterior interosseous artery.",
    "functionalGroup": "Finger Extensors (Index)",
    "originAnchor": [
      -0.235,
      0.89,
      -0.035
    ],
    "insertionAnchor": [
      -0.275,
      0.73,
      0.03
    ]
  },
  {
    "id": "rectus_abdominis",
    "name": "Rectus Abdominis",
    "latinName": "Musculus rectus abdominis",
    "origin": "Pubic crest, pubic tubercle, and anterior aspect of pubic symphysis.",
    "insertion": "Xiphoid process of sternum and costal cartilages of ribs 5, 6, and 7.",
    "originBones": [
      "Pubis"
    ],
    "insertionBones": [
      "Sternum",
      "Costal Cartilages",
      "Ribs"
    ],
    "action": "Flexes lumbar spine (trunk flexion); compresses abdominal viscera; stabilizes pelvis during ambulation; tenses anterior abdominal wall.",
    "innervation": "Thoracoabdominal nerves (anterior rami of T7-T11 intercostal nerves) and subcostal nerve (T12)",
    "bloodSupply": "Superior epigastric artery (internal thoracic) and inferior epigastric artery (external iliac).",
    "functionalGroup": "Trunk Flexors / Abdominal Wall",
    "originAnchor": [
      -0.025,
      0.865,
      0.055
    ],
    "insertionAnchor": [
      -0.025,
      1.235,
      0.105
    ]
  },
  {
    "id": "external_abdominal_oblique",
    "name": "External Abdominal Oblique",
    "latinName": "Musculus obliquus externus abdominis",
    "origin": "External surfaces and inferior borders of lower eight ribs (ribs 5 to 12; interdigitating with serratus anterior and latissimus dorsi).",
    "insertion": "Anterior half of outer lip of iliac crest, pubic tubercle, and broad aponeurosis inserting into linea alba.",
    "originBones": [
      "Ribs"
    ],
    "insertionBones": [
      "Ilium",
      "Pubis",
      "Linea Alba"
    ],
    "action": "Bilaterally: flexes trunk and compresses abdominal viscera (increases intra-abdominal pressure); Unilaterally: laterally flexes vertebral column ipsilaterally and rotates trunk to CONTRALATERAL side.",
    "innervation": "Inferior six thoracoabdominal nerves (T7-T11) and subcostal nerve (T12)",
    "bloodSupply": "Lower posterior intercostal arteries, subcostal artery, deep circumflex iliac artery, and superficial epigastric artery.",
    "functionalGroup": "Trunk Rotators / Lateral Flexors / Core Stabilizers",
    "originAnchor": [
      -0.105,
      1.18,
      0.045
    ],
    "insertionAnchor": [
      -0.045,
      0.89,
      0.075
    ]
  },
  {
    "id": "internal_abdominal_oblique",
    "name": "Internal Abdominal Oblique",
    "latinName": "Musculus obliquus internus abdominis",
    "origin": "Anterior two-thirds of intermediate line of iliac crest, lateral two-thirds of inguinal ligament, and thoracolumbar fascia.",
    "insertion": "Inferior borders of ribs 10-12, linea alba via aponeurosis, and pecten pubis via conjoint tendon (falx inguinalis).",
    "originBones": [
      "Ilium",
      "Inguinal Ligament",
      "Thoracolumbar Fascia"
    ],
    "insertionBones": [
      "Ribs",
      "Pubis",
      "Linea Alba"
    ],
    "action": "Bilaterally: flexes trunk and compresses viscera; Unilaterally: rotates trunk to IPSILATERAL side and laterally flexes vertebral column.",
    "innervation": "Thoracoabdominal nerves (T7-T11), subcostal nerve (T12), and iliohypogastric / ilioinguinal nerves (L1)",
    "bloodSupply": "Inferior epigastric artery, deep circumflex iliac artery, and subcostal artery.",
    "functionalGroup": "Trunk Rotators (Ipsilateral) / Abdominal Wall",
    "originAnchor": [
      -0.09,
      0.905,
      0.015
    ],
    "insertionAnchor": [
      -0.04,
      1.05,
      0.08
    ]
  },
  {
    "id": "transversus_abdominis",
    "name": "Transversus Abdominis",
    "latinName": "Musculus transversus abdominis",
    "origin": "Internal surfaces of costal cartilages of ribs 7-12 (interdigitating with diaphragm), thoracolumbar fascia, anterior two-thirds of internal lip of iliac crest, and lateral third of inguinal ligament.",
    "insertion": "Linea alba via broad aponeurosis, pubic crest, and pecten pubis (forming conjoint tendon with internal oblique).",
    "originBones": [
      "Costal Cartilages",
      "Ribs",
      "Ilium",
      "Thoracolumbar Fascia"
    ],
    "insertionBones": [
      "Pubis",
      "Linea Alba"
    ],
    "action": "Compresses and supports abdominal viscera ('anatomical weight belt'); stabilizes lumbar spine and sacroiliac joints during all limb loading; essential for forced expiration, coughing, and defecation.",
    "innervation": "Inferior thoracoabdominal nerves (T7-T11), subcostal nerve (T12), iliohypogastric and ilioinguinal nerves (L1)",
    "bloodSupply": "Deep circumflex iliac artery and inferior epigastric artery.",
    "functionalGroup": "Core Stabilizers / Visceral Compressors",
    "originAnchor": [
      -0.085,
      0.99,
      0.005
    ],
    "insertionAnchor": [
      -0.03,
      1.02,
      0.075
    ]
  },
  {
    "id": "pyramidalis",
    "name": "Pyramidalis",
    "latinName": "Musculus pyramidalis",
    "origin": "Anterior surface of body of pubis and anterior pubic ligament.",
    "insertion": "Linea alba, midway between umbilicus and pubis.",
    "originBones": [
      "Pubis"
    ],
    "insertionBones": [
      "Linea Alba"
    ],
    "action": "Tenses the lower linea alba; landmark for midline infraumbilical surgical incision.",
    "innervation": "Subcostal nerve (T12)",
    "bloodSupply": "Inferior epigastric artery.",
    "functionalGroup": "Abdominal Wall Tensors",
    "originAnchor": [
      -0.015,
      0.86,
      0.06
    ],
    "insertionAnchor": [
      -0.01,
      0.915,
      0.068
    ]
  },
  {
    "id": "erector_spinae",
    "name": "Erector Spinae",
    "latinName": "Musculus erector spinae",
    "origin": "Broad thick tendon attached to posterior surface of sacrum, posterior iliac crest, sacroiliac ligaments, and spinous processes of lumbar and lower thoracic vertebrae.",
    "insertion": "Angles of ribs, transverse processes of thoracic and cervical vertebrae, spinous processes of vertebrae, and mastoid process of temporal bone.",
    "originBones": [
      "Sacrum",
      "Ilium",
      "Vertebrae"
    ],
    "insertionBones": [
      "Ribs",
      "Vertebrae",
      "Temporal Bone"
    ],
    "action": "Primary, massive extensor of the vertebral column; bilaterally: extends spine and maintains erect bipedal posture; unilaterally: laterally flexes spine.",
    "innervation": "Posterior (dorsal) rami of respective spinal nerves (C1-L5)",
    "bloodSupply": "Posterior branches of posterior intercostal, subcostal, and lumbar arteries.",
    "functionalGroup": "Primary Spinal Extensors / Postural Stabilizers",
    "originAnchor": [
      -0.045,
      0.925,
      -0.065
    ],
    "insertionAnchor": [
      -0.04,
      1.285,
      -0.075
    ]
  },
  {
    "id": "iliocostalis",
    "name": "Iliocostalis",
    "latinName": "Musculus iliocostalis",
    "origin": "Lateral column of erector spinae: iliac crest, sacrum, and angles of lower ribs.",
    "insertion": "Angles of ribs 1-12 and transverse processes of cervical vertebrae C4-C6.",
    "originBones": [
      "Ilium",
      "Sacrum",
      "Ribs"
    ],
    "insertionBones": [
      "Ribs",
      "Vertebrae"
    ],
    "action": "Extends and laterally flexes vertebral column; assists in rib depression during expiration.",
    "innervation": "Posterior rami of spinal nerves",
    "bloodSupply": "Posterior intercostal and lumbar arteries.",
    "functionalGroup": "Spinal Extensors / Lateral Flexors (Lateral Column)",
    "originAnchor": [
      -0.065,
      0.94,
      -0.065
    ],
    "insertionAnchor": [
      -0.06,
      1.25,
      -0.075
    ]
  },
  {
    "id": "longissimus",
    "name": "Longissimus",
    "latinName": "Musculus longissimus",
    "origin": "Intermediate column of erector spinae: thoracolumbar aponeurosis, transverse processes of lumbar and thoracic vertebrae, and articular processes of cervical vertebrae.",
    "insertion": "Transverse processes of thoracic/cervical vertebrae, ribs between tubercles and angles, and mastoid process of temporal bone.",
    "originBones": [
      "Sacrum",
      "Vertebrae"
    ],
    "insertionBones": [
      "Vertebrae",
      "Ribs",
      "Temporal Bone"
    ],
    "action": "Extends and laterally flexes thoracic and cervical spine; longissimus capitis extends and rotates head.",
    "innervation": "Posterior rami of spinal nerves",
    "bloodSupply": "Posterior intercostal, lumbar, and deep cervical arteries.",
    "functionalGroup": "Spinal Extensors (Intermediate Column)",
    "originAnchor": [
      -0.04,
      0.945,
      -0.06
    ],
    "insertionAnchor": [
      -0.035,
      1.3,
      -0.065
    ]
  },
  {
    "id": "spinalis",
    "name": "Spinalis",
    "latinName": "Musculus spinalis",
    "origin": "Medial column of erector spinae: spinous processes of upper lumbar and lower thoracic vertebrae.",
    "insertion": "Spinous processes of upper thoracic vertebrae and cervical vertebrae (axis C2).",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Vertebrae"
    ],
    "action": "Pure spinal extension; maintains sagittal alignment of vertebral column.",
    "innervation": "Posterior rami of spinal nerves",
    "bloodSupply": "Posterior intercostal and deep cervical arteries.",
    "functionalGroup": "Spinal Extensors (Medial Column)",
    "originAnchor": [
      -0.01,
      1.08,
      -0.065
    ],
    "insertionAnchor": [
      -0.008,
      1.32,
      -0.07
    ]
  },
  {
    "id": "multifidus",
    "name": "Multifidus",
    "latinName": "Musculus multifidus",
    "origin": "Posterior surface of sacrum, PSIS, sacroiliac ligaments, mammillary processes of lumbar vertebrae, transverse processes of thoracic vertebrae, and articular processes of C4-C7.",
    "insertion": "Spans 2 to 4 vertebral levels superiorly, inserting along entire length of spinous processes of vertebrae from L5 up to C2 (Axis).",
    "originBones": [
      "Sacrum",
      "Ilium",
      "Vertebrae"
    ],
    "insertionBones": [
      "Vertebrae"
    ],
    "action": "Major dynamic segmental stabilizer of the spine; stabilizes individual motion segments; bilaterally extends spine; unilaterally rotates vertebral column to CONTRALATERAL side.",
    "innervation": "Medial branches of posterior (dorsal) rami of spinal nerves",
    "bloodSupply": "Posterior branches of lumbar, posterior intercostal, deep cervical, and lateral sacral arteries.",
    "functionalGroup": "Deep Transversospinal / Segmental Spine Stabilizers",
    "originAnchor": [
      -0.025,
      0.95,
      -0.055
    ],
    "insertionAnchor": [
      -0.015,
      1.15,
      -0.055
    ]
  },
  {
    "id": "quadratus_lumborum",
    "name": "Quadratus Lumborum",
    "latinName": "Musculus quadratus lumborum",
    "origin": "Internal lip of iliac crest (posterior third) and iliolumbar ligament.",
    "insertion": "Inferior border of 12th rib (medial half) and transverse processes of lumbar vertebrae L1 to L4.",
    "originBones": [
      "Ilium"
    ],
    "insertionBones": [
      "Ribs",
      "Vertebrae"
    ],
    "action": "Unilaterally: laterally flexes vertebral column ('hip hiker' muscle); bilaterally: fixes 12th rib during inspiration to stabilize origin of diaphragm; assists extension of lumbar spine.",
    "innervation": "Anterior rami of T12 (subcostal nerve) and L1-L4 lumbar spinal nerves",
    "bloodSupply": "Lumbar arteries, iliolumbar artery, and subcostal artery.",
    "functionalGroup": "Spinal Lateral Flexors / Pelvic Elevators",
    "originAnchor": [
      -0.065,
      0.93,
      -0.035
    ],
    "insertionAnchor": [
      -0.045,
      1.12,
      -0.04
    ]
  },
  {
    "id": "diaphragm",
    "name": "Thoracoabdominal Diaphragm",
    "latinName": "Diaphragma",
    "origin": "Sternal part: posterior surface of xiphoid process; Costal part: inner surfaces of lower six costal cartilages and ribs (ribs 7-12); Lumbar part: right and left crura from L1-L3 vertebral bodies and medial/lateral arcuate ligaments.",
    "insertion": "Central tendon of the diaphragm (trefoil aponeurotic center).",
    "originBones": [
      "Sternum",
      "Costal Cartilages",
      "Ribs",
      "Vertebrae"
    ],
    "insertionBones": [
      "Central Tendon"
    ],
    "action": "Primary muscle of respiration; contraction flattens dome, expanding thoracic cavity vertically and increasing negative intrapleural pressure for inspiration; compresses abdominal viscera.",
    "innervation": "Phrenic nerve (C3, C4, C5; 'C3, 4, 5 keeps the diaphragm alive')",
    "bloodSupply": "Superior phrenic, inferior phrenic, musculophrenic, and pericardiophrenic arteries.",
    "functionalGroup": "Primary Respiratory Muscles",
    "originAnchor": [
      -0.01,
      1.16,
      0.025
    ],
    "insertionAnchor": [
      -0.005,
      1.215,
      0.01
    ]
  },
  {
    "id": "external_intercostals",
    "name": "External Intercostals",
    "latinName": "Musculi intercostales externi",
    "origin": "Inferior border of rib above (from rib tubercle to costochondral junction).",
    "insertion": "Superior border of rib below (fibers pass obliquely inferoanteriorly 'hands in pockets').",
    "originBones": [
      "Ribs"
    ],
    "insertionBones": [
      "Ribs"
    ],
    "action": "Elevates ribs during inspiration, increasing anteroposterior and transverse diameters of thoracic cage ('bucket-handle' and 'pump-handle' mechanics); stiffens intercostal spaces.",
    "innervation": "Intercostal nerves (T1-T11)",
    "bloodSupply": "Posterior intercostal arteries and anterior intercostal branches of internal thoracic artery.",
    "functionalGroup": "Inspiratory Thoracic Muscles",
    "originAnchor": [
      -0.095,
      1.26,
      0.025
    ],
    "insertionAnchor": [
      -0.09,
      1.225,
      0.035
    ]
  },
  {
    "id": "internal_intercostals",
    "name": "Internal Intercostals",
    "latinName": "Musculi intercostales interni",
    "origin": "Costal groove of rib above (from sternum posteriorly to angle of rib).",
    "insertion": "Superior border of rib below (fibers pass obliquely inferoposteriorly, perpendicular to externals).",
    "originBones": [
      "Ribs"
    ],
    "insertionBones": [
      "Ribs"
    ],
    "action": "Interchondral part elevates ribs (assists inspiration); interosseous part depresses ribs during active, forced expiration; stabilizes chest wall.",
    "innervation": "Intercostal nerves (T1-T11)",
    "bloodSupply": "Anterior and posterior intercostal arteries.",
    "functionalGroup": "Expiratory Thoracic Muscles",
    "originAnchor": [
      -0.085,
      1.245,
      0.035
    ],
    "insertionAnchor": [
      -0.08,
      1.215,
      0.025
    ]
  },
  {
    "id": "psoas_major",
    "name": "Psoas Major",
    "latinName": "Musculus psoas major",
    "origin": "Transverse processes of lumbar vertebrae L1-L5, lateral surfaces of vertebral bodies T12-L5, and intervening intervertebral discs.",
    "insertion": "Lesser trochanter of femur (conjoint tendon with iliacus as iliopsoas).",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Chief, powerful flexor of the thigh at hip joint; laterally flexes and stabilizes lumbar spine; flexes trunk on thigh from supine position.",
    "innervation": "Anterior rami of lumbar spinal nerves L1, L2, L3",
    "bloodSupply": "Lumbar branches of iliolumbar artery and lumbar arteries.",
    "functionalGroup": "Primary Hip Flexors / Lumbar Spine Stabilizers",
    "originAnchor": [
      -0.035,
      1.08,
      -0.025
    ],
    "insertionAnchor": [
      -0.075,
      0.79,
      -0.015
    ]
  },
  {
    "id": "iliacus",
    "name": "Iliacus",
    "latinName": "Musculus iliacus",
    "origin": "Superior two-thirds of iliac fossa, internal lip of iliac crest, anterior sacroiliac and iliolumbar ligaments, and ala of sacrum.",
    "insertion": "Lesser trochanter of femur via conjoint iliopsoas tendon.",
    "originBones": [
      "Ilium",
      "Sacrum"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Powerfully flexes thigh at hip joint with psoas major; stabilizes anterior hip joint capsule.",
    "innervation": "Femoral nerve (L2, L3; within iliac fossa)",
    "bloodSupply": "Iliac branches of iliolumbar artery and deep circumflex iliac artery.",
    "functionalGroup": "Primary Hip Flexors",
    "originAnchor": [
      -0.085,
      0.885,
      0.005
    ],
    "insertionAnchor": [
      -0.078,
      0.79,
      -0.015
    ]
  },
  {
    "id": "gluteus_maximus",
    "name": "Gluteus Maximus",
    "latinName": "Musculus gluteus maximus",
    "origin": "Posterior gluteal line of ilium, posterolateral surface of sacrum and coccyx, sacrotuberous ligament, and thoracolumbar fascia.",
    "insertion": "Iliotibial tract of tensor fasciae latae (superior/superficial 3/4) and gluteal tuberosity of femur (inferior/deep 1/4).",
    "originBones": [
      "Ilium",
      "Sacrum",
      "Coccyx"
    ],
    "insertionBones": [
      "Femur",
      "Tibia"
    ],
    "action": "Primary powerful extensor and lateral rotator of thigh at hip joint (rising from seated, climbing stairs, running); tenses iliotibial tract to stabilize knee; prevents forward trunk tilt.",
    "innervation": "Inferior gluteal nerve (L5, S1, S2; leaves pelvis through greater sciatic foramen below piriformis)",
    "bloodSupply": "Superior and inferior gluteal arteries, with anastomotic contributions from first perforating artery.",
    "functionalGroup": "Primary Hip Extensors / Lateral Rotators",
    "originAnchor": [
      -0.045,
      0.89,
      -0.075
    ],
    "insertionAnchor": [
      -0.125,
      0.76,
      -0.035
    ]
  },
  {
    "id": "gluteus_medius",
    "name": "Gluteus Medius",
    "latinName": "Musculus gluteus medius",
    "origin": "Outer surface of ilium between anterior and posterior gluteal lines and overlying gluteal aponeurosis.",
    "insertion": "Lateral and posterosuperior surface of greater trochanter of femur.",
    "originBones": [
      "Ilium"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Major abductor of thigh at hip; anterior fibers medially rotate thigh; posterior fibers laterally rotate thigh; essential pelvic stabilizer preventing pelvis from dropping to unsupported side during single-leg stance (Trendelenburg sign).",
    "innervation": "Superior gluteal nerve (L4, L5, S1; exits above piriformis)",
    "bloodSupply": "Superior gluteal artery and lateral circumflex femoral artery.",
    "functionalGroup": "Primary Hip Abductors / Pelvic Stabilizers",
    "originAnchor": [
      -0.11,
      0.915,
      -0.03
    ],
    "insertionAnchor": [
      -0.135,
      0.835,
      -0.025
    ]
  },
  {
    "id": "gluteus_minimus",
    "name": "Gluteus Minimus",
    "latinName": "Musculus gluteus minimus",
    "origin": "Outer surface of ilium between anterior and inferior gluteal lines, and margin of greater sciatic notch.",
    "insertion": "Anterior border of greater trochanter of femur and fibrous capsule of hip joint.",
    "originBones": [
      "Ilium"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Abducts and medially rotates thigh at hip; prevents pelvic drop during gait (synergist to gluteus medius); stabilizes femoral head.",
    "innervation": "Superior gluteal nerve (L4, L5, S1)",
    "bloodSupply": "Deep branch of superior gluteal artery.",
    "functionalGroup": "Hip Abductors / Medial Rotators",
    "originAnchor": [
      -0.105,
      0.895,
      -0.015
    ],
    "insertionAnchor": [
      -0.13,
      0.835,
      -0.015
    ]
  },
  {
    "id": "piriformis",
    "name": "Piriformis",
    "latinName": "Musculus piriformis",
    "origin": "Anterior surface of sacrum between S2-S4 anterior sacral foramina, gluteal surface of ilium near PSIS, and sacrotuberous ligament.",
    "insertion": "Superior border and medial aspect of greater trochanter of femur.",
    "originBones": [
      "Sacrum",
      "Ilium"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Laterally rotates extended thigh; abducts flexed thigh at hip; dynamic stabilizer of hip joint; anatomic landmark dividing greater sciatic foramen.",
    "innervation": "Nerve to piriformis (anterior rami of S1, S2)",
    "bloodSupply": "Superior and inferior gluteal arteries, and internal pudendal artery.",
    "functionalGroup": "Deep Hip Lateral Rotators / Stabilizers",
    "originAnchor": [
      -0.035,
      0.895,
      -0.045
    ],
    "insertionAnchor": [
      -0.125,
      0.84,
      -0.025
    ]
  },
  {
    "id": "obturator_internus",
    "name": "Obturator Internus",
    "latinName": "Musculus obturatorius internus",
    "origin": "Internal (pelvic) surface of obturator membrane and surrounding bony margins of obturator foramen.",
    "insertion": "Medial surface of greater trochanter of femur (proximal to trochanteric fossa), along with gemelli tendons.",
    "originBones": [
      "Ischium",
      "Pubis"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Laterally rotates extended thigh; abducts flexed thigh; stabilizes femoral head in acetabulum.",
    "innervation": "Nerve to obturator internus (L5, S1, S2)",
    "bloodSupply": "Obturator artery and inferior gluteal artery.",
    "functionalGroup": "Deep Hip Lateral Rotators",
    "originAnchor": [
      -0.065,
      0.865,
      -0.025
    ],
    "insertionAnchor": [
      -0.12,
      0.835,
      -0.025
    ]
  },
  {
    "id": "obturator_externus",
    "name": "Obturator Externus",
    "latinName": "Musculus obturatorius externus",
    "origin": "External surface of obturator membrane and surrounding anterior bony margin of pubic and ischial rami.",
    "insertion": "Trochanteric fossa of femur.",
    "originBones": [
      "Pubis",
      "Ischium"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Laterally rotates thigh at hip; adducts thigh; dynamic posteroinferior stabilizer of hip joint.",
    "innervation": "Posterior branch of obturator nerve (L3, L4)",
    "bloodSupply": "Obturator artery and medial circumflex femoral artery.",
    "functionalGroup": "Deep Hip Lateral Rotators",
    "originAnchor": [
      -0.055,
      0.845,
      0.005
    ],
    "insertionAnchor": [
      -0.115,
      0.815,
      -0.02
    ]
  },
  {
    "id": "gemellus_superior",
    "name": "Superior Gemellus",
    "latinName": "Musculus gemellus superior",
    "origin": "External surface of ischial spine.",
    "insertion": "Medial surface of greater trochanter of femur via conjoint tendon with obturator internus.",
    "originBones": [
      "Ischium"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Laterally rotates extended thigh and abducts flexed thigh; reinforces obturator internus.",
    "innervation": "Nerve to obturator internus (L5, S1, S2)",
    "bloodSupply": "Inferior gluteal artery.",
    "functionalGroup": "Deep Hip Lateral Rotators",
    "originAnchor": [
      -0.075,
      0.86,
      -0.04
    ],
    "insertionAnchor": [
      -0.12,
      0.835,
      -0.025
    ]
  },
  {
    "id": "gemellus_inferior",
    "name": "Inferior Gemellus",
    "latinName": "Musculus gemellus inferior",
    "origin": "Superior part of lateral border of ischial tuberosity.",
    "insertion": "Medial surface of greater trochanter of femur via conjoint tendon with obturator internus.",
    "originBones": [
      "Ischium"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Laterally rotates extended thigh and abducts flexed thigh; reinforces obturator internus.",
    "innervation": "Nerve to quadratus femoris (L4, L5, S1)",
    "bloodSupply": "Medial circumflex femoral artery and inferior gluteal artery.",
    "functionalGroup": "Deep Hip Lateral Rotators",
    "originAnchor": [
      -0.075,
      0.84,
      -0.04
    ],
    "insertionAnchor": [
      -0.12,
      0.835,
      -0.025
    ]
  },
  {
    "id": "quadratus_femoris",
    "name": "Quadratus Femoris",
    "latinName": "Musculus quadratus femoris",
    "origin": "Lateral border of ischial tuberosity.",
    "insertion": "Quadrate tubercle on intertrochanteric crest of femur.",
    "originBones": [
      "Ischium"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Powerfully laterally rotates thigh at hip; assists in thigh adduction; stabilizes femoral head in acetabulum.",
    "innervation": "Nerve to quadratus femoris (L4, L5, S1)",
    "bloodSupply": "Medial circumflex femoral artery and inferior gluteal artery.",
    "functionalGroup": "Deep Hip Lateral Rotators",
    "originAnchor": [
      -0.075,
      0.825,
      -0.045
    ],
    "insertionAnchor": [
      -0.115,
      0.815,
      -0.03
    ]
  },
  {
    "id": "tensor_fasciae_latae",
    "name": "Tensor Fasciae Latae",
    "latinName": "Musculus tensor fasciae latae",
    "origin": "Anterior part of outer lip of iliac crest and anterior superior iliac spine (ASIS).",
    "insertion": "Iliotibial tract (band), which inserts onto Gerdy's tubercle (tubercle of iliotibial tract) on lateral condyle of tibia.",
    "originBones": [
      "Ilium"
    ],
    "insertionBones": [
      "Tibia"
    ],
    "action": "Tenses the fascia lata and iliotibial tract; abducts, flexes, and medially rotates thigh at hip; stabilizes lateral knee joint in extension.",
    "innervation": "Superior gluteal nerve (L4, L5, S1)",
    "bloodSupply": "Ascending branch of lateral circumflex femoral artery and superior gluteal artery.",
    "functionalGroup": "Hip Abductors / Knee Stabilizers",
    "originAnchor": [
      -0.125,
      0.915,
      0.03
    ],
    "insertionAnchor": [
      -0.135,
      0.72,
      0.015
    ]
  },
  {
    "id": "sartorius",
    "name": "Sartorius",
    "latinName": "Musculus sartorius",
    "origin": "Anterior superior iliac spine (ASIS) and upper half of notch immediately inferior to it.",
    "insertion": "Proximal medial surface of shaft of tibia (pes anserinus, anterior to gracilis and semitendinosus).",
    "originBones": [
      "Ilium"
    ],
    "insertionBones": [
      "Tibia"
    ],
    "action": "Longest muscle in body ('tailor's muscle'); flexes, abducts, and laterally rotates thigh at hip; flexes leg at knee and medially rotates flexed leg.",
    "innervation": "Femoral nerve (L2, L3; anterior division)",
    "bloodSupply": "Muscular branches of femoral artery.",
    "functionalGroup": "Multi-joint Hip/Knee Flexors (Pes Anserinus)",
    "originAnchor": [
      -0.12,
      0.91,
      0.035
    ],
    "insertionAnchor": [
      -0.065,
      0.38,
      -0.01
    ]
  },
  {
    "id": "gracilis",
    "name": "Gracilis",
    "latinName": "Musculus gracilis",
    "origin": "Anterior body of pubis, inferior pubic ramus, and ramus of ischium.",
    "insertion": "Proximal medial surface of shaft of tibia (pes anserinus, between sartorius and semitendinosus).",
    "originBones": [
      "Pubis",
      "Ischium"
    ],
    "insertionBones": [
      "Tibia"
    ],
    "action": "Adducts thigh at hip; flexes leg at knee and medially rotates flexed leg.",
    "innervation": "Anterior branch of obturator nerve (L2, L3)",
    "bloodSupply": "Profunda femoris artery branches (medial circumflex) and descending genicular artery.",
    "functionalGroup": "Thigh Adductors / Knee Flexors (Pes Anserinus)",
    "originAnchor": [
      -0.03,
      0.84,
      0.03
    ],
    "insertionAnchor": [
      -0.062,
      0.375,
      -0.015
    ]
  },
  {
    "id": "pectineus",
    "name": "Pectineus",
    "latinName": "Musculus pectineus",
    "origin": "Pecten pubis (pectineal line of superior pubic ramus) and adjacent surface of pubis.",
    "insertion": "Pectineal line of femur (extending from lesser trochanter toward linea aspera).",
    "originBones": [
      "Pubis"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Adducts and flexes the thigh at hip joint; assists in medial rotation of thigh.",
    "innervation": "Femoral nerve (L2, L3); may also receive branch from obturator nerve (L2, L3; dual innervation)",
    "bloodSupply": "Medial circumflex femoral artery and obturator artery.",
    "functionalGroup": "Thigh Adductors / Hip Flexors",
    "originAnchor": [
      -0.055,
      0.855,
      0.025
    ],
    "insertionAnchor": [
      -0.085,
      0.775,
      -0.015
    ]
  },
  {
    "id": "adductor_longus",
    "name": "Adductor Longus",
    "latinName": "Musculus adductor longus",
    "origin": "Anterior surface of body of pubis immediately inferior to pubic crest and lateral to pubic symphysis.",
    "insertion": "Middle third of medial lip of linea aspera of femur.",
    "originBones": [
      "Pubis"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Adducts thigh at hip joint; assists in hip flexion; forms medial border of femoral triangle.",
    "innervation": "Anterior division of obturator nerve (L2, L3, L4)",
    "bloodSupply": "Profunda femoris artery and medial circumflex femoral artery.",
    "functionalGroup": "Primary Thigh Adductors",
    "originAnchor": [
      -0.035,
      0.845,
      0.035
    ],
    "insertionAnchor": [
      -0.085,
      0.64,
      -0.02
    ]
  },
  {
    "id": "adductor_brevis",
    "name": "Adductor Brevis",
    "latinName": "Musculus adductor brevis",
    "origin": "Anterior surface of body and inferior ramus of pubis.",
    "insertion": "Pectineal line and proximal part of medial lip of linea aspera of femur.",
    "originBones": [
      "Pubis"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Adducts thigh at hip joint; assists in hip flexion.",
    "innervation": "Obturator nerve (anterior or posterior branch; L2, L3, L4)",
    "bloodSupply": "Deep femoral artery (profunda femoris) and obturator artery.",
    "functionalGroup": "Thigh Adductors",
    "originAnchor": [
      -0.04,
      0.835,
      0.025
    ],
    "insertionAnchor": [
      -0.08,
      0.71,
      -0.02
    ]
  },
  {
    "id": "adductor_magnus",
    "name": "Adductor Magnus",
    "latinName": "Musculus adductor magnus",
    "origin": "Adductor part: ischiopubic ramus (inferior pubic ramus and ramus of ischium); Hamstring part: inferolateral aspect of ischial tuberosity.",
    "insertion": "Adductor part: gluteal tuberosity and along entire length of linea aspera and medial supracondylar line; Hamstring part: adductor tubercle on medial condyle of femur.",
    "originBones": [
      "Pubis",
      "Ischium"
    ],
    "insertionBones": [
      "Femur"
    ],
    "action": "Massive adductor of thigh; adductor part flexes thigh; hamstring part powerfully extends thigh at hip joint; adductor hiatus permits femoral vessels to enter popliteal fossa.",
    "innervation": "Dual innervation: Adductor part by posterior division of obturator nerve (L2, L3, L4); Hamstring part by tibial division of sciatic nerve (L4)",
    "bloodSupply": "Profunda femoris artery (perforating branches), medial circumflex femoral artery, and obturator artery.",
    "functionalGroup": "Thigh Adductors / Hip Extensors",
    "originAnchor": [
      -0.055,
      0.825,
      -0.015
    ],
    "insertionAnchor": [
      -0.075,
      0.52,
      -0.025
    ]
  },
  {
    "id": "rectus_femoris",
    "name": "Rectus Femoris",
    "latinName": "Musculus rectus femoris",
    "origin": "Straight head: anterior inferior iliac spine (AIIS); Reflected head: groove superior to acetabulum and fibrous hip joint capsule.",
    "insertion": "Base of patella via common quadriceps tendon, and into tibial tuberosity via patellar ligament.",
    "originBones": [
      "Ilium"
    ],
    "insertionBones": [
      "Patella",
      "Tibia"
    ],
    "action": "Extends leg at knee joint; flexes thigh at hip joint ('kicking muscle'); bi-articular quadriceps component.",
    "innervation": "Femoral nerve (posterior division; L2, L3, L4)",
    "bloodSupply": "Descending branch of lateral circumflex femoral artery.",
    "functionalGroup": "Quadriceps / Knee Extensors / Hip Flexors",
    "originAnchor": [
      -0.095,
      0.895,
      0.045
    ],
    "insertionAnchor": [
      -0.084,
      0.405,
      0.015
    ]
  },
  {
    "id": "vastus_lateralis",
    "name": "Vastus Lateralis",
    "latinName": "Musculus vastus lateralis",
    "origin": "Greater trochanter, intertrochanteric line, gluteal tuberosity, lateral lip of linea aspera, and lateral intermuscular septum.",
    "insertion": "Lateral base and border of patella, common quadriceps tendon, and lateral condyle of tibia via patellar retinaculum.",
    "originBones": [
      "Femur"
    ],
    "insertionBones": [
      "Patella",
      "Tibia"
    ],
    "action": "Largest quadriceps muscle; powerfully extends the leg at the knee joint.",
    "innervation": "Femoral nerve (L2, L3, L4)",
    "bloodSupply": "Descending branch of lateral circumflex femoral artery and perforating arteries.",
    "functionalGroup": "Quadriceps / Knee Extensors",
    "originAnchor": [
      -0.13,
      0.78,
      -0.015
    ],
    "insertionAnchor": [
      -0.095,
      0.42,
      0.01
    ]
  },
  {
    "id": "vastus_medialis",
    "name": "Vastus Medialis",
    "latinName": "Musculus vastus medialis",
    "origin": "Inferior part of intertrochanteric line, pectineal line, medial lip of linea aspera, and medial supracondylar line of femur.",
    "insertion": "Medial base and border of patella (distal horizontal fibers form VMO - vastus medialis oblique) and medial tibial condyle via retinaculum.",
    "originBones": [
      "Femur"
    ],
    "insertionBones": [
      "Patella",
      "Tibia"
    ],
    "action": "Extends the leg at the knee joint; distal oblique fibers (VMO) prevent lateral subluxation/patellar tracking syndrome.",
    "innervation": "Femoral nerve (L2, L3, L4)",
    "bloodSupply": "Femoral artery, profunda femoris branches, and descending genicular artery.",
    "functionalGroup": "Quadriceps / Knee Extensors / Patellar Stabilizers",
    "originAnchor": [
      -0.065,
      0.68,
      -0.01
    ],
    "insertionAnchor": [
      -0.075,
      0.42,
      0.01
    ]
  },
  {
    "id": "vastus_intermedius",
    "name": "Vastus Intermedius",
    "latinName": "Musculus vastus intermedius",
    "origin": "Anterior and lateral surfaces of proximal two-thirds of shaft of femur and lower lateral intermuscular septum.",
    "insertion": "Deep surface of quadriceps tendon, inserting into base of patella and tibial tuberosity.",
    "originBones": [
      "Femur"
    ],
    "insertionBones": [
      "Patella",
      "Tibia"
    ],
    "action": "Extends leg at knee joint; deep articularis genus fibers pull suprapatellar bursa superiorly during extension.",
    "innervation": "Femoral nerve (L2, L3, L4)",
    "bloodSupply": "Descending branch of lateral circumflex femoral artery.",
    "functionalGroup": "Quadriceps / Knee Extensors",
    "originAnchor": [
      -0.09,
      0.68,
      0.005
    ],
    "insertionAnchor": [
      -0.084,
      0.43,
      0.01
    ]
  },
  {
    "id": "biceps_femoris",
    "name": "Biceps Femoris",
    "latinName": "Musculus biceps femoris",
    "origin": "Long head: inferomedial impression on ischial tuberosity and sacrotuberous ligament; Short head: lateral lip of linea aspera and lateral supracondylar line of femur.",
    "insertion": "Lateral aspect of head of fibula, lateral condyle of tibia, and deep fascia of lateral leg.",
    "originBones": [
      "Ischium",
      "Femur"
    ],
    "insertionBones": [
      "Fibula",
      "Tibia"
    ],
    "action": "Flexes leg at knee joint and laterally rotates flexed leg; long head extends thigh at hip joint (e.g., during walking/running).",
    "innervation": "Long head: Tibial division of sciatic nerve (L5, S1, S2); Short head: Common fibular (peroneal) division of sciatic nerve (L5, S1)",
    "bloodSupply": "Perforating branches of profunda femoris artery, inferior gluteal artery, and superior lateral genicular artery.",
    "functionalGroup": "Hamstrings / Knee Flexors / Hip Extensors",
    "originAnchor": [
      -0.085,
      0.71,
      -0.045
    ],
    "insertionAnchor": [
      -0.115,
      0.38,
      -0.045
    ]
  },
  {
    "id": "biceps_femoris_long_head",
    "name": "Biceps Femoris (Long Head)",
    "latinName": "Caput longum musculi bicipitis femoris",
    "origin": "Common tendon with semitendinosus from inferomedial impression of ischial tuberosity.",
    "insertion": "Lateral head of fibula.",
    "originBones": [
      "Ischium"
    ],
    "insertionBones": [
      "Fibula"
    ],
    "action": "Extends hip joint; flexes knee joint; laterally rotates flexed knee.",
    "innervation": "Tibial nerve (L5, S1, S2)",
    "bloodSupply": "Perforating arteries of deep femoral artery.",
    "functionalGroup": "Hamstrings / Hip Extensors / Knee Flexors",
    "originAnchor": [
      -0.065,
      0.815,
      -0.055
    ],
    "insertionAnchor": [
      -0.115,
      0.38,
      -0.045
    ]
  },
  {
    "id": "biceps_femoris_short_head",
    "name": "Biceps Femoris (Short Head)",
    "latinName": "Caput breve musculi bicipitis femoris",
    "origin": "Middle third of lateral lip of linea aspera and lateral supracondylar line of femur.",
    "insertion": "Lateral head of fibula via conjoint tendon with long head.",
    "originBones": [
      "Femur"
    ],
    "insertionBones": [
      "Fibula"
    ],
    "action": "Pure knee flexion; laterally rotates flexed leg.",
    "innervation": "Common fibular (peroneal) nerve (L5, S1)",
    "bloodSupply": "Perforating branches of profunda femoris.",
    "functionalGroup": "Knee Flexors",
    "originAnchor": [
      -0.105,
      0.58,
      -0.035
    ],
    "insertionAnchor": [
      -0.115,
      0.38,
      -0.045
    ]
  },
  {
    "id": "semitendinosus",
    "name": "Semitendinosus",
    "latinName": "Musculus semitendinosus",
    "origin": "Posteriomedial impression of ischial tuberosity via common tendon with long head of biceps femoris.",
    "insertion": "Proximal medial surface of tibia (pes anserinus, posterior to gracilis and inferior to sartorius).",
    "originBones": [
      "Ischium"
    ],
    "insertionBones": [
      "Tibia"
    ],
    "action": "Flexes leg at knee joint and medially rotates flexed leg; extends thigh at hip joint; stabilizes pelvis in sagittal plane.",
    "innervation": "Tibial division of sciatic nerve (L5, S1, S2)",
    "bloodSupply": "Perforating branches of profunda femoris artery and inferior gluteal artery.",
    "functionalGroup": "Hamstrings / Knee Flexors / Pes Anserinus",
    "originAnchor": [
      -0.065,
      0.815,
      -0.055
    ],
    "insertionAnchor": [
      -0.06,
      0.37,
      -0.02
    ]
  },
  {
    "id": "semimembranosus",
    "name": "Semimembranosus",
    "latinName": "Musculus semimembranosus",
    "origin": "Superolateral impression on ischial tuberosity (flat membranous tendon).",
    "insertion": "Posterior groove on medial condyle of tibia, expanding into oblique popliteal ligament of knee and popliteus fascia.",
    "originBones": [
      "Ischium"
    ],
    "insertionBones": [
      "Tibia"
    ],
    "action": "Flexes leg at knee joint and medially rotates flexed leg; extends thigh at hip; reinforces posterior knee capsule against hyperextension.",
    "innervation": "Tibial division of sciatic nerve (L5, S1, S2)",
    "bloodSupply": "Profunda femoris perforators and superior medial genicular artery.",
    "functionalGroup": "Hamstrings / Knee Flexors / Hip Extensors",
    "originAnchor": [
      -0.07,
      0.825,
      -0.05
    ],
    "insertionAnchor": [
      -0.065,
      0.415,
      -0.035
    ]
  },
  {
    "id": "popliteus",
    "name": "Popliteus",
    "latinName": "Musculus popliteus",
    "origin": "Lateral surface of lateral condyle of femur (intracapsular popliteus tendon) and posterior horn of lateral meniscus.",
    "insertion": "Posterior surface of shaft of tibia superior to soleal line.",
    "originBones": [
      "Femur"
    ],
    "insertionBones": [
      "Tibia"
    ],
    "action": "'Unlocks' the fully extended knee joint by laterally rotating femur 5 degrees on fixed tibia (or medially rotating free tibia) to initiate knee flexion.",
    "innervation": "Tibial nerve (L4, L5, S1)",
    "bloodSupply": "Medial and lateral inferior genicular arteries.",
    "functionalGroup": "Knee 'Unlockers' / Rotators",
    "originAnchor": [
      -0.105,
      0.435,
      -0.03
    ],
    "insertionAnchor": [
      -0.075,
      0.39,
      -0.04
    ]
  },
  {
    "id": "tibialis_anterior",
    "name": "Tibialis Anterior",
    "latinName": "Musculus tibialis anterior",
    "origin": "Lateral condyle and proximal half to two-thirds of lateral surface of shaft of tibia, and anterior interosseous membrane.",
    "insertion": "Medial and inferior surfaces of medial (first) cuneiform bone and base of first metatarsal bone.",
    "originBones": [
      "Tibia"
    ],
    "insertionBones": [
      "Medial Cuneiform",
      "Metatarsals"
    ],
    "action": "Primary dorsiflexor of the ankle joint; inverts the foot at subtalar/transverse tarsal joints; supports medial longitudinal arch during gait.",
    "innervation": "Deep fibular (peroneal) nerve (L4, L5; anterior compartment)",
    "bloodSupply": "Anterior tibial artery.",
    "functionalGroup": "Anterior Leg / Ankle Dorsiflexors / Inverters",
    "originAnchor": [
      -0.09,
      0.36,
      0.01
    ],
    "insertionAnchor": [
      -0.055,
      0.035,
      0.035
    ]
  },
  {
    "id": "extensor_digitorum_longus",
    "name": "Extensor Digitorum Longus",
    "latinName": "Musculus extensor digitorum longus",
    "origin": "Lateral condyle of tibia, proximal three-fourths of anterior surface of fibula, and anterior interosseous membrane.",
    "insertion": "Dorsal extensor expansions of lateral four digits (digits 2-5), inserting into middle and distal phalanges.",
    "originBones": [
      "Tibia",
      "Fibula"
    ],
    "insertionBones": [
      "Phalanges of Foot"
    ],
    "action": "Extends lateral four toes at MTP and IP joints; dorsiflexes foot at ankle joint; everts foot.",
    "innervation": "Deep fibular (peroneal) nerve (L5, S1)",
    "bloodSupply": "Anterior tibial artery.",
    "functionalGroup": "Anterior Leg / Toe Extensors / Ankle Dorsiflexors",
    "originAnchor": [
      -0.1,
      0.34,
      -0.01
    ],
    "insertionAnchor": [
      -0.085,
      0.02,
      0.045
    ]
  },
  {
    "id": "extensor_hallucis_longus",
    "name": "Extensor Hallucis Longus",
    "latinName": "Musculus extensor hallucis longus",
    "origin": "Middle half of anterior surface of fibula and adjacent interosseous membrane.",
    "insertion": "Dorsal surface of base of distal phalanx of great toe (hallux).",
    "originBones": [
      "Fibula"
    ],
    "insertionBones": [
      "Phalanges of Foot"
    ],
    "action": "Extends great toe (hallux) at IP and MTP joints; dorsiflexes foot at ankle joint.",
    "innervation": "Deep fibular (peroneal) nerve (L4, L5, S1)",
    "bloodSupply": "Anterior tibial artery.",
    "functionalGroup": "Anterior Leg / Great Toe Extensors",
    "originAnchor": [
      -0.095,
      0.25,
      -0.015
    ],
    "insertionAnchor": [
      -0.055,
      0.02,
      0.065
    ]
  },
  {
    "id": "peroneus_tertius",
    "name": "Peroneus Tertius (Fibularis Tertius)",
    "latinName": "Musculus fibularis tertius",
    "origin": "Distal third of anterior surface of fibula and interosseous membrane.",
    "insertion": "Dorsal surface of shaft and base of fifth metatarsal bone.",
    "originBones": [
      "Fibula"
    ],
    "insertionBones": [
      "Metatarsals"
    ],
    "action": "Dorsiflexes and everts the foot at the ankle joint.",
    "innervation": "Deep fibular (peroneal) nerve (L5, S1)",
    "bloodSupply": "Anterior tibial artery.",
    "functionalGroup": "Anterior Leg / Ankle Dorsiflexors / Everters",
    "originAnchor": [
      -0.105,
      0.12,
      -0.02
    ],
    "insertionAnchor": [
      -0.095,
      0.025,
      0.025
    ]
  },
  {
    "id": "peroneus_longus",
    "name": "Peroneus Longus (Fibularis Longus)",
    "latinName": "Musculus fibularis longus",
    "origin": "Head and proximal two-thirds of lateral surface of fibula, lateral condyle of tibia, and intermuscular septa.",
    "insertion": "Plantar aspect of medial cuneiform bone and base of first metatarsal bone (runs across plantar foot in cuboid groove).",
    "originBones": [
      "Fibula",
      "Tibia"
    ],
    "insertionBones": [
      "Medial Cuneiform",
      "Metatarsals"
    ],
    "action": "Everts the foot; weakly plantarflexes foot at ankle joint; supports transverse and lateral longitudinal arches of foot.",
    "innervation": "Superficial fibular (peroneal) nerve (L5, S1, S2)",
    "bloodSupply": "Fibular (peroneal) artery and anterior tibial artery branches.",
    "functionalGroup": "Lateral Leg / Foot Everters",
    "originAnchor": [
      -0.115,
      0.37,
      -0.035
    ],
    "insertionAnchor": [
      -0.06,
      0.02,
      0.025
    ]
  },
  {
    "id": "peroneus_brevis",
    "name": "Peroneus Brevis (Fibularis Brevis)",
    "latinName": "Musculus fibularis brevis",
    "origin": "Distal two-thirds of lateral surface of shaft of fibula and adjacent intermuscular septa.",
    "insertion": "Tuberosity on lateral base of fifth metatarsal bone.",
    "originBones": [
      "Fibula"
    ],
    "insertionBones": [
      "Metatarsals"
    ],
    "action": "Powerfully everts the foot; assists in plantarflexion of ankle joint.",
    "innervation": "Superficial fibular (peroneal) nerve (L5, S1, S2)",
    "bloodSupply": "Fibular (peroneal) artery.",
    "functionalGroup": "Lateral Leg / Foot Everters",
    "originAnchor": [
      -0.11,
      0.22,
      -0.04
    ],
    "insertionAnchor": [
      -0.095,
      0.025,
      0.02
    ]
  },
  {
    "id": "gastrocnemius",
    "name": "Gastrocnemius",
    "latinName": "Musculus gastrocnemius",
    "origin": "Medial head: posterosuperior impression on medial femoral condyle and popliteal surface; Lateral head: posterolateral surface of lateral femoral condyle.",
    "insertion": "Posterior surface of calcaneus via Achilles (calcaneal) tendon.",
    "originBones": [
      "Femur"
    ],
    "insertionBones": [
      "Calcaneus"
    ],
    "action": "Powerful, fast-twitch plantarflexor of the ankle joint (propulsion in sprinting/jumping); flexes leg at knee joint.",
    "innervation": "Tibial nerve (S1, S2)",
    "bloodSupply": "Sural arteries (branches of popliteal artery).",
    "functionalGroup": "Superficial Posterior Leg / Ankle Plantarflexors",
    "originAnchor": [
      -0.085,
      0.485,
      -0.038
    ],
    "insertionAnchor": [
      -0.075,
      0.035,
      -0.07
    ]
  },
  {
    "id": "gastrocnemius_medial_head",
    "name": "Gastrocnemius (Medial Head)",
    "latinName": "Caput mediale musculi gastrocnemii",
    "origin": "Posterosuperior surface of medial femoral condyle and popliteal surface of femur.",
    "insertion": "Achilles tendon to calcaneal tuberosity.",
    "originBones": [
      "Femur"
    ],
    "insertionBones": [
      "Calcaneus"
    ],
    "action": "Plantarflexes ankle joint; flexes knee joint.",
    "innervation": "Tibial nerve (S1, S2)",
    "bloodSupply": "Medial sural artery.",
    "functionalGroup": "Ankle Plantarflexors / Knee Flexors",
    "originAnchor": [
      -0.06,
      0.485,
      -0.035
    ],
    "insertionAnchor": [
      -0.075,
      0.035,
      -0.07
    ]
  },
  {
    "id": "gastrocnemius_lateral_head",
    "name": "Gastrocnemius (Lateral Head)",
    "latinName": "Caput laterale musculi gastrocnemii",
    "origin": "Posterolateral surface of lateral femoral condyle and lateral supracondylar line.",
    "insertion": "Achilles tendon to calcaneal tuberosity.",
    "originBones": [
      "Femur"
    ],
    "insertionBones": [
      "Calcaneus"
    ],
    "action": "Plantarflexes ankle joint; flexes knee joint.",
    "innervation": "Tibial nerve (S1, S2)",
    "bloodSupply": "Lateral sural artery.",
    "functionalGroup": "Ankle Plantarflexors / Knee Flexors",
    "originAnchor": [
      -0.11,
      0.48,
      -0.04
    ],
    "insertionAnchor": [
      -0.075,
      0.035,
      -0.07
    ]
  },
  {
    "id": "soleus",
    "name": "Soleus",
    "latinName": "Musculus soleus",
    "origin": "Posterior surface of head and proximal third of shaft of fibula, soleal line and middle third of medial border of tibia, and tendinous arch between tibia and fibula.",
    "insertion": "Posterior surface of calcaneus via Achilles tendon (conjoint tendon with gastrocnemius as triceps surae).",
    "originBones": [
      "Fibula",
      "Tibia"
    ],
    "insertionBones": [
      "Calcaneus"
    ],
    "action": "Primary slow-twitch postural plantarflexor of ankle joint; prevents body from falling forward during quiet standing; pumps venous blood back to heart ('peripheral heart').",
    "innervation": "Tibial nerve (S1, S2)",
    "bloodSupply": "Posterior tibial artery, fibular (peroneal) artery, and sural arteries.",
    "functionalGroup": "Superficial Posterior Leg / Postural Plantarflexors",
    "originAnchor": [
      -0.085,
      0.35,
      -0.055
    ],
    "insertionAnchor": [
      -0.075,
      0.04,
      -0.07
    ]
  },
  {
    "id": "plantaris",
    "name": "Plantaris",
    "latinName": "Musculus plantaris",
    "origin": "Inferior aspect of lateral supracondylar line of femur (immediately above lateral head of gastrocnemius) and oblique popliteal ligament.",
    "insertion": "Posterior surface of calcaneus medial to Achilles tendon (runs along long slender tendon).",
    "originBones": [
      "Femur"
    ],
    "insertionBones": [
      "Calcaneus"
    ],
    "action": "Weakly assists gastrocnemius in ankle plantarflexion and knee flexion; rich in muscle spindles (high proprioceptive feedback function); tendon harvest source.",
    "innervation": "Tibial nerve (S1, S2)",
    "bloodSupply": "Lateral sural artery and superior lateral genicular artery.",
    "functionalGroup": "Posterior Leg / Proprioceptive Stabilizers",
    "originAnchor": [
      -0.105,
      0.495,
      -0.035
    ],
    "insertionAnchor": [
      -0.07,
      0.045,
      -0.068
    ]
  },
  {
    "id": "tibialis_posterior",
    "name": "Tibialis Posterior",
    "latinName": "Musculus tibialis posterior",
    "origin": "Posterior surface of interosseous membrane, lateral half of posterior surface of tibia (inferior to soleal line), and proximal two-thirds of medial surface of fibula.",
    "insertion": "Tuberosity of navicular bone, plantar surfaces of all three cuneiforms, cuboid, and bases of second, third, and fourth metatarsals.",
    "originBones": [
      "Tibia",
      "Fibula"
    ],
    "insertionBones": [
      "Navicular",
      "Cuneiforms",
      "Cuboid",
      "Metatarsals"
    ],
    "action": "Primary inverter of foot; plantarflexes foot at ankle joint; essential dynamic stabilizer of medial longitudinal arch (dysfunction causes acquired flatfoot deformity).",
    "innervation": "Tibial nerve (L4, L5; deep posterior compartment)",
    "bloodSupply": "Posterior tibial artery and fibular artery.",
    "functionalGroup": "Deep Posterior Leg / Inverters / Arch Stabilizers",
    "originAnchor": [
      -0.085,
      0.31,
      -0.035
    ],
    "insertionAnchor": [
      -0.06,
      0.03,
      -0.005
    ]
  },
  {
    "id": "flexor_digitorum_longus",
    "name": "Flexor Digitorum Longus",
    "latinName": "Musculus flexor digitorum longus",
    "origin": "Middle three-fifths of posterior surface of tibia (inferior to soleal line) and deep fascia.",
    "insertion": "Plantar surfaces of bases of distal phalanges of lateral four toes (digits 2-5).",
    "originBones": [
      "Tibia"
    ],
    "insertionBones": [
      "Phalanges of Foot"
    ],
    "action": "Flexes lateral four toes at DIP, PIP, and MTP joints; plantarflexes ankle joint; supports longitudinal arches during toe-off.",
    "innervation": "Tibial nerve (S1, S2)",
    "bloodSupply": "Posterior tibial artery.",
    "functionalGroup": "Deep Posterior Leg / Toe Flexors",
    "originAnchor": [
      -0.075,
      0.28,
      -0.04
    ],
    "insertionAnchor": [
      -0.07,
      0.01,
      0.045
    ]
  },
  {
    "id": "flexor_hallucis_longus",
    "name": "Flexor Hallucis Longus",
    "latinName": "Musculus flexor hallucis longus",
    "origin": "Distal two-thirds of posterior surface of shaft of fibula, lower interosseous membrane, and posterior intermuscular septum.",
    "insertion": "Plantar surface of base of distal phalanx of great toe (hallux; passes in groove beneath sustentaculum tali).",
    "originBones": [
      "Fibula"
    ],
    "insertionBones": [
      "Phalanges of Foot"
    ],
    "action": "Powerfully flexes great toe at IP and MTP joints; final push-off propulsor in walking/running; supports medial longitudinal arch.",
    "innervation": "Tibial nerve (S1, S2)",
    "bloodSupply": "Fibular (peroneal) artery and muscular branches of posterior tibial artery.",
    "functionalGroup": "Deep Posterior Leg / Great Toe Flexors",
    "originAnchor": [
      -0.095,
      0.22,
      -0.045
    ],
    "insertionAnchor": [
      -0.05,
      0.015,
      0.065
    ]
  },
  {
    "id": "sternocleidomastoid",
    "name": "Sternocleidomastoid",
    "latinName": "Musculus sternocleidomastoideus",
    "origin": "Sternal head: anterior surface of manubrium of sternum; Clavicular head: superior surface of medial third of clavicle.",
    "insertion": "Lateral surface of mastoid process of temporal bone and lateral half of superior nuchal line of occipital bone.",
    "originBones": [
      "Sternum",
      "Clavicle"
    ],
    "insertionBones": [
      "Temporal Bone",
      "Occipital Bone"
    ],
    "action": "Unilaterally: tilts head toward ipsilateral shoulder and rotates face toward CONTRALATERAL side; Bilaterally: flexes cervical spine (chin to chest) or hyperextends head; accessory inspiratory muscle.",
    "innervation": "Spinal accessory nerve (CN XI; motor) and sensory/proprioceptive branches from ventral rami of C2, C3",
    "bloodSupply": "Occipital artery, superior thyroid artery, and sternocleidomastoid branch of external carotid artery.",
    "functionalGroup": "Anterior Neck / Head Rotators / Flexors",
    "originAnchor": [
      -0.025,
      1.385,
      0.05
    ],
    "insertionAnchor": [
      -0.06,
      1.575,
      -0.025
    ]
  },
  {
    "id": "platysma",
    "name": "Platysma",
    "latinName": "Platysma",
    "origin": "Subcutaneous fascia and deep fascia covering superior aspects of pectoralis major and deltoid muscles (below clavicle).",
    "insertion": "Base of mandible, skin of lower face, modiolus, and blending with depressor labii inferioris and depressor anguli oris.",
    "originBones": [
      "Fascia"
    ],
    "insertionBones": [
      "Mandible"
    ],
    "action": "Depresses mandible and lower lip (expression of sadness, fright, or horror); tenses skin of anterior neck.",
    "innervation": "Cervical branch of facial nerve (CN VII)",
    "bloodSupply": "Submental branch of facial artery and suprascapular artery.",
    "functionalGroup": "Superficial Facial Expression / Neck Tensors",
    "originAnchor": [
      -0.095,
      1.37,
      0.02
    ],
    "insertionAnchor": [
      -0.035,
      1.53,
      0.065
    ]
  },
  {
    "id": "masseter",
    "name": "Masseter",
    "latinName": "Musculus masseter",
    "origin": "Superficial layer: anterior two-thirds of inferior border of zygomatic arch; Deep layer: posterior third of inferior border and whole medial surface of zygomatic arch.",
    "insertion": "Lateral surface of coronoid process, ramus, and angle of mandible.",
    "originBones": [
      "Zygomatic Bone",
      "Temporal Bone"
    ],
    "insertionBones": [
      "Mandible"
    ],
    "action": "Powerfully elevates (closes) the mandible to crush food between molars; superficial fibers assist in mandibular protraction.",
    "innervation": "Masseteric nerve (branch of mandibular division of trigeminal nerve; CN V3)",
    "bloodSupply": "Masseteric artery (branch of maxillary artery) and transverse facial artery.",
    "functionalGroup": "Mastication / Jaw Closers",
    "originAnchor": [
      -0.055,
      1.575,
      0.04
    ],
    "insertionAnchor": [
      -0.052,
      1.52,
      0.025
    ]
  },
  {
    "id": "temporalis",
    "name": "Temporalis",
    "latinName": "Musculus temporalis",
    "origin": "Whole floor of temporal fossa up to inferior temporal line (frontal, parietal, temporal, and sphenoid bones) and overlying deep temporal fascia.",
    "insertion": "Medial surface, apex, and anterior border of coronoid process of mandible, and anterior border of mandibular ramus.",
    "originBones": [
      "Temporal Bone",
      "Parietal Bone",
      "Frontal Bone",
      "Sphenoid Bone"
    ],
    "insertionBones": [
      "Mandible"
    ],
    "action": "Powerfully elevates mandible (jaw closure); posterior horizontal fibers retract (pull back) the protracted mandible; stabilizes TMJ during chewing.",
    "innervation": "Deep temporal nerves (branches of anterior trunk of mandibular nerve; CN V3)",
    "bloodSupply": "Deep temporal arteries (branches of maxillary artery) and middle temporal artery.",
    "functionalGroup": "Mastication / Jaw Closers / Retractors",
    "originAnchor": [
      -0.06,
      1.625,
      0.005
    ],
    "insertionAnchor": [
      -0.05,
      1.545,
      0.025
    ]
  },
  {
    "id": "medial_pterygoid",
    "name": "Medial Pterygoid",
    "latinName": "Musculus pterygoideus medialis",
    "origin": "Deep head: medial surface of lateral pterygoid plate of sphenoid and pyramidal process of palatine bone; Superficial head: tuberosity of maxilla.",
    "insertion": "Medial (internal) surface of ramus and angle of mandible (pterygoid tuberosity opposite masseter).",
    "originBones": [
      "Sphenoid Bone",
      "Palatine Bone",
      "Maxilla"
    ],
    "insertionBones": [
      "Mandible"
    ],
    "action": "Elevates mandible (closes jaw) with masseter to form a powerful muscular sling; assists in protrusion and side-to-side grinding movements.",
    "innervation": "Medial pterygoid nerve (from main trunk of mandibular nerve; CN V3)",
    "bloodSupply": "Pterygoid branches of maxillary artery and facial artery.",
    "functionalGroup": "Mastication / Jaw Closers / Grinders",
    "originAnchor": [
      -0.028,
      1.56,
      0.02
    ],
    "insertionAnchor": [
      -0.045,
      1.52,
      0.02
    ]
  },
  {
    "id": "lateral_pterygoid",
    "name": "Lateral Pterygoid",
    "latinName": "Musculus pterygoideus lateralis",
    "origin": "Superior head: infratemporal surface and crest of greater wing of sphenoid; Inferior head: lateral surface of lateral pterygoid plate of sphenoid bone.",
    "insertion": "Pterygoid fovea on anterior neck of condyloid process of mandible, and articular disc and capsule of temporomandibular joint (TMJ).",
    "originBones": [
      "Sphenoid Bone"
    ],
    "insertionBones": [
      "Mandible",
      "Articular Disc of TMJ"
    ],
    "action": "Bilateral contraction: protracts mandible and pulls articular disc forward to OPEN mouth (sole masticatory muscle that opens jaw); Unilateral: produces contralateral excursion for chewing/grinding.",
    "innervation": "Lateral pterygoid nerve (from anterior division of mandibular nerve; CN V3)",
    "bloodSupply": "Pterygoid branches of maxillary artery and ascending palatine artery.",
    "functionalGroup": "Mastication / Jaw Openers / Protractors",
    "originAnchor": [
      -0.032,
      1.57,
      0.02
    ],
    "insertionAnchor": [
      -0.052,
      1.565,
      0.005
    ]
  },
  {
    "id": "anterior_scalene",
    "name": "Anterior Scalene",
    "latinName": "Musculus scalenus anterior",
    "origin": "Anterior tubercles of transverse processes of vertebrae C3 to C6.",
    "insertion": "Scalene tubercle on inner border and superior surface of 1st rib (anterior to groove for subclavian artery).",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "First Rib"
    ],
    "action": "Elevates first rib during forced inspiration; unilaterally laterally flexes and rotates cervical spine; landmark between subclavian vein (anterior) and artery/brachial plexus (posterior).",
    "innervation": "Anterior rami of cervical spinal nerves C4, C5, C6",
    "bloodSupply": "Ascending cervical branch of inferior thyroid artery.",
    "functionalGroup": "Lateral Neck / Accessory Inspiratory / Scalene Triangle",
    "originAnchor": [
      -0.03,
      1.485,
      -0.015
    ],
    "insertionAnchor": [
      -0.05,
      1.405,
      0.01
    ]
  },
  {
    "id": "middle_scalene",
    "name": "Middle Scalene",
    "latinName": "Musculus scalenus medius",
    "origin": "Posterior tubercles of transverse processes of vertebrae C2 to C7.",
    "insertion": "Superior surface of 1st rib behind groove for subclavian artery (between tubercle and costal neck).",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "First Rib"
    ],
    "action": "Largest and longest scalene; elevates 1st rib during deep inspiration; laterally flexes cervical vertebral column ipsilaterally.",
    "innervation": "Anterior rami of cervical spinal nerves C3 to C8",
    "bloodSupply": "Cervical branches of inferior thyroid artery and ascending cervical artery.",
    "functionalGroup": "Lateral Neck / Accessory Inspiratory",
    "originAnchor": [
      -0.035,
      1.48,
      -0.025
    ],
    "insertionAnchor": [
      -0.058,
      1.4,
      0.005
    ]
  },
  {
    "id": "posterior_scalene",
    "name": "Posterior Scalene",
    "latinName": "Musculus scalenus posterior",
    "origin": "Posterior tubercles of transverse processes of vertebrae C4 to C6.",
    "insertion": "Outer surface of 2nd rib (posterior to tubercle for serratus anterior).",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Second Rib"
    ],
    "action": "Elevates 2nd rib during forced inspiration; laterally flexes lower cervical spine.",
    "innervation": "Anterior rami of cervical spinal nerves C6, C7, C8",
    "bloodSupply": "Ascending cervical artery and transverse cervical artery.",
    "functionalGroup": "Lateral Neck / Accessory Inspiratory",
    "originAnchor": [
      -0.035,
      1.47,
      -0.03
    ],
    "insertionAnchor": [
      -0.065,
      1.39,
      -0.01
    ]
  },
  {
    "id": "digastric",
    "name": "Digastric",
    "latinName": "Musculus digastricus",
    "origin": "Posterior belly: mastoid notch (digastric groove) on medial side of mastoid process of temporal bone; Anterior belly: digastric fossa on inner border of lower mandible near symphysis.",
    "insertion": "Intermediate tendon held to body and greater horn of hyoid bone by a fibro-aponeurotic pulley/sling.",
    "originBones": [
      "Temporal Bone",
      "Mandible"
    ],
    "insertionBones": [
      "Hyoid Bone"
    ],
    "action": "Depresses mandible to open mouth against resistance; elevates and stabilizes hyoid bone during deglutition (swallowing) and phonation.",
    "innervation": "Anterior belly: Nerve to mylohyoid (from inferior alveolar branch of mandibular nerve CN V3); Posterior belly: Digastric branch of facial nerve (CN VII)",
    "bloodSupply": "Submental branch of facial artery and muscular branches of occipital artery.",
    "functionalGroup": "Suprahyoid / Jaw Openers / Deglutition",
    "originAnchor": [
      -0.05,
      1.555,
      -0.02
    ],
    "insertionAnchor": [
      -0.015,
      1.5,
      0.035
    ]
  },
  {
    "id": "omohyoid",
    "name": "Omohyoid",
    "latinName": "Musculus omohyoideus",
    "origin": "Inferior belly: upper border of scapula medial to suprascapular notch and superior transverse scapular ligament; Intermediate tendon held to clavicle by fascial sling.",
    "insertion": "Superior belly: lower border of body of hyoid bone lateral to sternohyoid insertion.",
    "originBones": [
      "Scapula"
    ],
    "insertionBones": [
      "Hyoid Bone"
    ],
    "action": "Depresses, retracts, and steadies the hyoid bone; tenses deep cervical fascia (carotid sheath) during deep inspiration to prevent collapse of internal jugular vein.",
    "innervation": "Ansa cervicalis (superior belly by C1 via superior root; inferior belly by C1-C3 via inferior root)",
    "bloodSupply": "Superior thyroid artery, inferior thyroid artery, and transverse cervical artery.",
    "functionalGroup": "Infrahyoid ('Strap Muscles') / Hyoid Depressors",
    "originAnchor": [
      -0.105,
      1.395,
      -0.05
    ],
    "insertionAnchor": [
      -0.02,
      1.5,
      0.02
    ]
  },
  {
    "id": "sternohyoid",
    "name": "Sternohyoid",
    "latinName": "Musculus sternohyoideus",
    "origin": "Posterior surface of manubrium of sternum, posterior sternoclavicular ligament, and medial end of clavicle.",
    "insertion": "Inferior border of body of hyoid bone.",
    "originBones": [
      "Sternum",
      "Clavicle"
    ],
    "insertionBones": [
      "Hyoid Bone"
    ],
    "action": "Depresses hyoid bone after elevation during swallowing.",
    "innervation": "Ansa cervicalis (anterior rami of C1, C2, C3)",
    "bloodSupply": "Superior thyroid artery and lingual artery.",
    "functionalGroup": "Infrahyoid ('Strap Muscles') / Hyoid Depressors",
    "originAnchor": [
      -0.015,
      1.385,
      0.045
    ],
    "insertionAnchor": [
      -0.012,
      1.5,
      0.02
    ]
  },
  {
    "id": "sternothyroid",
    "name": "Sternothyroid",
    "latinName": "Musculus sternothyroideus",
    "origin": "Posterior surface of manubrium of sternum (inferior to sternohyoid) and posterior 1st costal cartilage.",
    "insertion": "Oblique line on lamina of thyroid cartilage.",
    "originBones": [
      "Sternum",
      "Costal Cartilages"
    ],
    "insertionBones": [
      "Thyroid Cartilage"
    ],
    "action": "Depresses larynx and thyroid cartilage after elevation in swallowing and vocalization.",
    "innervation": "Ansa cervicalis (C1, C2, C3)",
    "bloodSupply": "Superior thyroid artery.",
    "functionalGroup": "Infrahyoid ('Strap Muscles') / Laryngeal Depressors",
    "originAnchor": [
      -0.015,
      1.38,
      0.04
    ],
    "insertionAnchor": [
      -0.015,
      1.465,
      0.02
    ]
  },
  {
    "id": "thyrohyoid",
    "name": "Thyrohyoid",
    "latinName": "Musculus thyrohyoideus",
    "origin": "Oblique line on lamina of thyroid cartilage.",
    "insertion": "Inferior border of greater horn and adjacent body of hyoid bone.",
    "originBones": [
      "Thyroid Cartilage"
    ],
    "insertionBones": [
      "Hyoid Bone"
    ],
    "action": "Depresses hyoid bone; when hyoid is fixed, elevates larynx (important in high-pitch phonation).",
    "innervation": "Nerve to thyrohyoid (C1 fibers travelling with hypoglossal nerve CN XII)",
    "bloodSupply": "Superior thyroid artery and infrahyoid branch.",
    "functionalGroup": "Infrahyoid / Laryngeal Elevators",
    "originAnchor": [
      -0.015,
      1.465,
      0.02
    ],
    "insertionAnchor": [
      -0.015,
      1.498,
      0.02
    ]
  },
  {
    "id": "mylohyoid",
    "name": "Mylohyoid",
    "latinName": "Musculus mylohyoideus",
    "origin": "Mylohyoid line on medial surface of body of mandible.",
    "insertion": "Median fibrous raphe and anterior body of hyoid bone (forms muscular floor of oral cavity).",
    "originBones": [
      "Mandible"
    ],
    "insertionBones": [
      "Hyoid Bone"
    ],
    "action": "Elevates hyoid bone, floor of mouth, and tongue during initial phase of deglutition; depresses mandible when hyoid is fixed.",
    "innervation": "Nerve to mylohyoid (branch of inferior alveolar nerve from CN V3)",
    "bloodSupply": "Mylohyoid branch of inferior alveolar artery and sublingual artery.",
    "functionalGroup": "Suprahyoid / Oral Cavity Floor",
    "originAnchor": [
      -0.035,
      1.53,
      0.04
    ],
    "insertionAnchor": [
      -0.01,
      1.505,
      0.045
    ]
  },
  {
    "id": "geniohyoid",
    "name": "Geniohyoid",
    "latinName": "Musculus geniohyoideus",
    "origin": "Inferior mental spine (genial tubercle) on posterior surface of mandibular symphysis.",
    "insertion": "Anterior surface of body of hyoid bone.",
    "originBones": [
      "Mandible"
    ],
    "insertionBones": [
      "Hyoid Bone"
    ],
    "action": "Pulls hyoid bone anterosuperiorly, shortening oral cavity floor and widening pharynx for bolus entry; depresses mandible.",
    "innervation": "C1 spinal nerve fibers hitchhiking via hypoglossal nerve (CN XII)",
    "bloodSupply": "Sublingual branch of lingual artery.",
    "functionalGroup": "Suprahyoid / Pharyngeal Dilators",
    "originAnchor": [
      -0.005,
      1.52,
      0.055
    ],
    "insertionAnchor": [
      -0.005,
      1.503,
      0.035
    ]
  },
  {
    "id": "splenius_capitis",
    "name": "Splenius Capitis",
    "latinName": "Musculus splenius capitis",
    "origin": "Inferior half of ligamentum nuchae (C4-C6) and spinous processes of C7 to T3 vertebrae.",
    "insertion": "Mastoid process of temporal bone and rough surface of occipital bone immediately inferior to lateral third of superior nuchal line.",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Temporal Bone",
      "Occipital Bone"
    ],
    "action": "Unilaterally: laterally flexes and rotates head to IPSILATERAL side; Bilaterally: extends head and cervical spine.",
    "innervation": "Posterior (dorsal) rami of middle cervical spinal nerves (C3, C4, C5)",
    "bloodSupply": "Muscular branches of occipital artery and deep cervical artery.",
    "functionalGroup": "Posterior Neck / Head Rotators / Extensors",
    "originAnchor": [
      -0.015,
      1.43,
      -0.075
    ],
    "insertionAnchor": [
      -0.055,
      1.57,
      -0.03
    ]
  },
  {
    "id": "splenius_cervicis",
    "name": "Splenius Cervicis",
    "latinName": "Musculus splenius cervicis",
    "origin": "Spinous processes of thoracic vertebrae T3 to T6.",
    "insertion": "Posterior tubercles of transverse processes of vertebrae C1 to C3 (or C4).",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Vertebrae"
    ],
    "action": "Unilaterally: rotates and laterally flexes cervical spine ipsilaterally; Bilaterally: extends cervical vertebral column.",
    "innervation": "Posterior rami of lower cervical spinal nerves (C5, C6, C7, C8)",
    "bloodSupply": "Deep cervical artery and transverse cervical artery.",
    "functionalGroup": "Posterior Neck / Cervical Spine Extensors",
    "originAnchor": [
      -0.015,
      1.34,
      -0.08
    ],
    "insertionAnchor": [
      -0.035,
      1.51,
      -0.035
    ]
  }
];

// Fast lookup maps
const _BY_ID = new Map();
const _BY_NAME = new Map();
const _BY_BONE = new Map();

for (const m of MUSCLE_OI_DATABASE) {
  _BY_ID.set(m.id.toLowerCase(), m);
  _BY_NAME.set(m.name.toLowerCase(), m);
  _BY_NAME.set(m.latinName.toLowerCase(), m);

  // Index by origin and insertion bones
  const allBones = [...(m.originBones || []), ...(m.insertionBones || [])];
  for (const b of allBones) {
    const bKey = b.toLowerCase().trim();
    if (!_BY_BONE.has(bKey)) _BY_BONE.set(bKey, []);
    _BY_BONE.get(bKey).push(m);
  }
}

/**
 * Retrieve muscle O&I data by ID or formal English/Latin name.
 * Supports fuzzy key sanitization (case-insensitive, space/underscore agnostic).
 *
 * @param {string} name - Muscle key, English name, or Latin name.
 * @param {Object} [options]
 * @param {'right'|'left'} [options.side='right'] - 'right' for default coordinates, 'left' to mirror X coordinate.
 * @returns {Object|null} Complete muscle entry with side-adjusted anchors, or null if not found.
 */
export function getMuscleOI(name, options = { side: 'right' }) {
  if (!name || typeof name !== 'string') return null;
  const clean = name.trim().toLowerCase();
  const underscoreClean = clean.replace(/\s+/g, '_');
  const spaceClean = clean.replace(/_/g, ' ');

  let match = _BY_ID.get(clean) ||
              _BY_ID.get(underscoreClean) ||
              _BY_NAME.get(clean) ||
              _BY_NAME.get(spaceClean);

  if (!match) {
    // Partial search fallback
    for (const [k, v] of _BY_NAME.entries()) {
      if (k.includes(clean) || clean.includes(k)) {
        match = v;
        break;
      }
    }
  }

  if (!match) return null;

  // Mirror X coordinates for Left side visual highlighting if requested
  if (options && options.side === 'left') {
    return {
      ...match,
      originAnchor: [-match.originAnchor[0], match.originAnchor[1], match.originAnchor[2]],
      insertionAnchor: [-match.insertionAnchor[0], match.insertionAnchor[1], match.insertionAnchor[2]],
      side: 'left'
    };
  }

  return { ...match, side: 'right' };
}

/**
 * Retrieve all muscles attached to a specific host bone (origin OR insertion).
 *
 * @param {string} boneName - e.g. 'Clavicle', 'Humerus', 'Scapula', 'Femur', 'Tibia', 'Ribs'
 * @returns {Array<Object>} Array of matching muscle entries.
 */
export function getMusclesByBone(boneName) {
  if (!boneName || typeof boneName !== 'string') return [];
  const query = boneName.trim().toLowerCase();

  const results = [];
  const seen = new Set();

  for (const [bKey, list] of _BY_BONE.entries()) {
    if (bKey === query || bKey.includes(query) || query.includes(bKey)) {
      for (const m of list) {
        if (!seen.has(m.id)) {
          seen.add(m.id);
          results.push(m);
        }
      }
    }
  }

  return results;
}

/**
 * Retrieve all muscles belonging to a specific functional group.
 * @param {string} groupSubstring - e.g. 'Rotator Cuff', 'Elbow Flexors', 'Hamstrings'
 * @returns {Array<Object>}
 */
export function getMusclesByFunctionalGroup(groupSubstring) {
  if (!groupSubstring || typeof groupSubstring !== 'string') return [];
  const q = groupSubstring.toLowerCase();
  return MUSCLE_OI_DATABASE.filter(m => m.functionalGroup.toLowerCase().includes(q));
}

/**
 * Retrieve all muscles innervated by a specific nerve or spinal root level.
 * @param {string} nerveSubstring - e.g. 'Radial', 'Femoral', 'C5', 'L4'
 * @returns {Array<Object>}
 */
export function getMusclesByInnervation(nerveSubstring) {
  if (!nerveSubstring || typeof nerveSubstring !== 'string') return [];
  const q = nerveSubstring.toLowerCase();
  return MUSCLE_OI_DATABASE.filter(m => m.innervation.toLowerCase().includes(q));
}

// Default export
export default MUSCLE_OI_DATABASE;

// Node / CommonJS fallback compatibility
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    MUSCLE_OI_DATABASE,
    getMuscleOI,
    getMusclesByBone,
    getMusclesByFunctionalGroup,
    getMusclesByInnervation
  };
}
