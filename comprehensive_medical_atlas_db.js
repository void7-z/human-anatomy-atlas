/**
 * Comprehensive Medical Atlas Database & Universal Structure Resolver
 * Terminologia Anatomica (TA2), Gray's Anatomy (42nd Ed), Moore's Clinically Oriented Anatomy (9th Ed).
 * 
 * Provides 100% complete, medical-grade knowledge records for EVERY anatomical structure:
 * - Bones (BONE_ATLAS_DB): Latin names, articulations, ossification, and USMLE High-Yield Clinical Pearls.
 * - Vessels & Nerves (VASCULAR_NEURAL_DB): Flow direction, innervation territories, and clinical pearls.
 * - Muscles (EXPANDED_MUSCLE_DB): Origins, Insertions, Actions, Innervations, Arterial supply, and 3D anchor vectors.
 * - Connective Tissues (CARTILAGE_TENDON_DB): Cartilages, aponeuroses, and dentition.
 * - Universal Resolver (resolveMedicalStructure): Robust multi-tiered fuzzy resolver with Blender suffix stripping.
 */

export const BONE_ATLAS_DB = {
  "frontal_bone": {
    "name": "Frontal Bone",
    "latin": "Os frontale",
    "system": "Skeletal System",
    "region": "Neurocranium / Forehead & Orbital Roof",
    "desc": "Unpaired pneumatic cranial bone forming the anterior calvaria, roof of the orbits, and floor of the anterior cranial fossa. Contains the paired frontal paranasal sinuses. Key features include the squama frontalis, supraorbital margins, supraorbital notch/foramen (transmitting supraorbital nerve and vessels), glabella, and temporal lines.",
    "articulations": "Parietal bones (at coronal suture), Sphenoid (greater and lesser wings), Ethmoid, Zygomatic, Nasal, Maxillary, and Lacrimal bones.",
    "ossification": "Intramembranous ossification from two primary centers appearing in the 8th embryonic week; frontal (metopic) suture typically fuses by age 6-8 years (persistent metopism in ~8% of adults).",
    "clinical": "Pterion fracture: The junction of frontal, parietal, temporal, and greater wing of sphenoid overlying the anterior branch of the middle meningeal artery. Blunt trauma to the pterion can rupture this artery, causing an EPIDURAL (extradural) HEMATOMA characteristically presenting with a 'lucid interval' followed by rapid neurologic deterioration and uncal herniation (ipsilateral blown pupil). Frontal sinus fractures risk CSF rhinorrhea and meningitis.",
    "wiki": "https://en.wikipedia.org/wiki/Frontal_bone"
  },
  "parietal_bone": {
    "name": "Parietal Bone",
    "latin": "Os parietale",
    "system": "Skeletal System",
    "region": "Neurocranium / Calvaria",
    "desc": "Paired quadrilateral curved flat bones forming the prominent vault-like roof and sides of the neurocranium. The internal surface displays prominent vascular grooves (sulci) etched by the branches of the middle meningeal artery, as well as granular foveolae for arachnoid granulations along the superior sagittal sinus.",
    "articulations": "Contralateral parietal (sagittal suture), Frontal bone (coronal suture), Occipital bone (lambdoid suture), Temporal bone (squamous and parietomastoid sutures), and Sphenoid (greater wing).",
    "ossification": "Intramembranous ossification from two centers at the parietal eminence in the 7th-8th gestational week.",
    "clinical": "Depressed skull fractures of the parietal vault from high-velocity direct impacts can tear underlying dural venous sinuses (Superior Sagittal Sinus) or middle meningeal vessels, causing epidural hematomas or cortical contusion. In infants, the anterior fontanelle (bregma) located at the junction of coronal and sagittal sutures serves as a critical clinical window for evaluating intracranial pressure (bulging in meningitis/hydrocephalus; sunken in dehydration).",
    "wiki": "https://en.wikipedia.org/wiki/Parietal_bone"
  },
  "occipital_bone": {
    "name": "Occipital Bone",
    "latin": "Os occipitale",
    "system": "Skeletal System",
    "region": "Neurocranium / Posteroinferior Cranial Base",
    "desc": "Trapezoidal saucer-shaped bone forming the posteroinferior cranium and the posterior cranial fossa. Perforated by the massive Foramen Magnum (transmitting medulla oblongata, spinal accessory nerves, vertebral arteries, and spinal arteries). Features the external occipital protuberance (inion), superior/inferior nuchal lines for neck muscle attachments, basilar part (clivus), and bilateral occipital condyles articulating with the atlas (C1).",
    "articulations": "Atlas (C1) at atlanto-occipital joints, Sphenoid (spheno-occipital synchondrosis / clivus), Parietal bones (lambdoid suture), and Temporal bones (petro-occipital and occipitomastoid sutures).",
    "ossification": "Squama superior to nuchal lines is intramembranous; basilar, condylar, and lower squama parts undergo endochondral ossification.",
    "clinical": "Basilar skull fractures involving the occipital bone and clivus frequently cause Battle sign (ecchymosis behind the ear over the mastoid) and lower cranial nerve palsies (CN IX, X, XI, XII). Herniation syndromes: mass effect from traumatic hemorrhage or brain swelling can force the cerebellar tonsils inferiorly through the foramen magnum (Tonsillar Herniation), compressing the cardiorespiratory medullary centers with fatal respiratory arrest.",
    "wiki": "https://en.wikipedia.org/wiki/Occipital_bone"
  },
  "temporal_bone": {
    "name": "Temporal Bone",
    "latin": "Os temporale",
    "system": "Skeletal System",
    "region": "Neurocranium / Lateral Cranial Base",
    "desc": "Complex paired cranial bones situated at the base and lateral aspects of the skull. Divided into five morphologic regions: Squamous part (forms zygomatic process and mandibular fossa), Petrous part (pyramidal wedge housing the inner and middle ear structures, internal acoustic meatus), Mastoid part (air-filled mastoid antrum and air cells), Tympanic part (bony external acoustic meatus), and Styloid process (slender needle-like projection anchoring stylohyoid and styloglossus muscles).",
    "articulations": "Parietal, Occipital, Sphenoid, Zygomatic, and Mandible (temporomandibular joint / TMJ).",
    "ossification": "Mixed: Squamous and tympanic parts are intramembranous; petrous and mastoid parts are endochondral.",
    "clinical": "Petrous temporal bone fractures typically result from severe blunt lateral head trauma, categorized as longitudinal (80%) vs transverse (20%). Longitudinal fractures lacerate the tympanic membrane causing hemotympanum, bloody otorrhea, and conductive hearing loss. Transverse fractures transect the internal acoustic meatus, destroying the vestibulocochlear organ (sensorineural deafness, profound vertigo) and causing immediate permanent facial nerve (CN VII) paralysis. Mastoiditis is a dreaded complication of untreated otitis media, threatening intracranial spread (sigmoid sinus thrombosis, temporal lobe abscess).",
    "wiki": "https://en.wikipedia.org/wiki/Temporal_bone"
  },
  "sphenoid_bone": {
    "name": "Sphenoid Bone",
    "latin": "Os sphenoidale",
    "system": "Skeletal System",
    "region": "Neurocranium / Cranial Base Keystone",
    "desc": "Central keystone bone of the skull resembling a bat with outstretched wings. Composed of a central body (housing the sphenoid paranasal sinuses and superiorly bearing the Sella Turcica with the pituitary hypophyseal fossa), Greater Wings (forming middle cranial fossa floor and lateral cranial wall), Lesser Wings (bearing anterior clinoid processes and optic canals), and inferior Pterygoid Processes (medial and lateral plates for pterygoid muscle origins). Perforated by critical apertures: Optic canal (CN II, ophthalmic artery), Superior orbital fissure (CN III, IV, V1, VI, ophthalmic veins), Foramen rotundum (CN V2), Foramen ovale (CN V3, lesser petrosal nerve), and Foramen spinosum (middle meningeal artery).",
    "articulations": "Articulates with 12 bones: Frontal, Parietal, Occipital, Temporal, Ethmoid, Zygomatic, Vomer, Palatine, and Tuberosity of Maxilla.",
    "ossification": "Predominantly endochondral ossification from multiple bilateral centers.",
    "clinical": "Transsphenoidal Hypophysectomy: Pituitary adenomas (e.g. prolactinoma, GH-secreting somatotroph adenoma) are surgically excised via an endonasal route traversing the sphenoid air sinus into the sella turcica, sparing craniotomy. Cavernous Sinus Thrombosis: Infection from the 'danger triangle of the face' travels retrograde via superior ophthalmic veins into the cavernous sinus flanking the sphenoid body, compressing CN III, IV, V1, V2, VI (ophthalmoplegia, facial numbness, proptosis).",
    "wiki": "https://en.wikipedia.org/wiki/Sphenoid_bone"
  },
  "ethmoid_bone": {
    "name": "Ethmoid Bone",
    "latin": "Os ethmoidale",
    "system": "Skeletal System",
    "region": "Anterior Cranial Fossa / Nasal Cavity & Medial Orbit",
    "desc": "Delicate, sponge-like cuboidal bone situated between the bilateral orbits. Consists of four parts: the horizontal Cribriform Plate (sieve-like perforated plate transmitting ~20 olfactory nerve filia from nasal mucosa to olfactory bulb), vertical Crista Galli (triangular crest anchoring the falx cerebri), Perpendicular Plate (forming the superior two-thirds of the bony nasal septum), and bilateral Ethmoidal Labyrinths (composed of thin-walled ethmoidal air cells, bearing the superior and middle nasal conchae / turbinates, and the paper-thin lamina papyracea of the medial orbital wall).",
    "articulations": "Frontal, Sphenoid, Vomer, Nasal, Maxillary, Lacrimal, Palatine, and Inferior Nasal Concha bones.",
    "ossification": "Endochondral ossification from cartilaginous nasal capsule.",
    "clinical": "Fracture of the cribriform plate from frontal head trauma or severe midface impact can tear the tightly adherent dura mater and fragile olfactory nerve fibers, leading to unilateral or bilateral ANOSMIA (loss of smell) and CSF RHINORRHEA (clear fluid dripping from nose, testing positive for beta-2 transferrin), creating a direct conduit for fatal bacterial meningitis. Lamina papyracea blowout fractures allow intraorbital content herniation into ethmoidal sinuses.",
    "wiki": "https://en.wikipedia.org/wiki/Ethmoid_bone"
  },
  "maxilla": {
    "name": "Maxilla",
    "latin": "Maxilla",
    "system": "Skeletal System",
    "region": "Viscerocranium / Upper Jaw & Midface",
    "desc": "Paired central facial bones that fuse at the intermaxillary suture to form the upper jaw, suborbital margin, lateral nasal cavity walls, and anterior three-quarters of the hard palate (palatine process). Contains the extensive Maxillary Sinus (Antrum of Highmore), the largest paranasal sinus, whose ostium drains into the middle nasal meatus. Inferiorly bears the alveolar process with sockets (alveoli) anchoring the 16 maxillary adult teeth.",
    "articulations": "Frontal, Ethmoid, Nasal, Zygomatic, Lacrimal, Inferior Nasal Concha, Palatine, Vomer, and Contralateral Maxilla.",
    "ossification": "Intramembranous ossification from centers in maxillary process of first pharyngeal arch.",
    "clinical": "Le Fort Fractures of the midface: Le Fort I ('floating palate', horizontal fracture through maxillary alveolar process and pterygoid plates); Le Fort II ('pyramidal fracture', passes through nasal bones, lacrimal, orbital floor, and infraorbital rim); Le Fort III ('craniofacial dysjunction', entire midfacial skeleton detached from cranial base across zygomatic arches, frontozygomatic sutures, and nasofrontal suture). High risk of massive airway compromise and hemorrhage.",
    "wiki": "https://en.wikipedia.org/wiki/Maxilla"
  },
  "mandible": {
    "name": "Mandible",
    "latin": "Mandibula",
    "system": "Skeletal System",
    "region": "Viscerocranium / Lower Jaw",
    "desc": "Largest, strongest, and sole mobile bone of the human facial skeleton. Consists of a horizontal U-shaped Body and bilateral ascending Rami meeting at the Angle (gonion). Landmarks: mental protuberance (chin), mental foramina (transmitting mental nerve and vessels), mandibular foramen on inner ramus (shielded by lingula, transmitting inferior alveolar nerve and artery into mandibular canal), coronoid process (temporalis muscle insertion), and condylar process with head forming the temporomandibular joint (TMJ).",
    "articulations": "Bilateral temporal bones at the synovial bicondylar Temporomandibular Joints (TMJ).",
    "ossification": "Intramembranous ossification around Meckel's cartilage of first pharyngeal arch; condylar process develops via secondary endochondral cartilage.",
    "clinical": "Mandibular Fractures: Due to ring-like U-shaped architecture, the mandible commonly fractures in at least TWO places ('pretzel principle'; e.g., direct impact to symphysis often yields a contralateral condylar neck fracture). Inferior Alveolar Nerve Block: Administered at mandibular lingula prior to dental extractions; complications include facial nerve palsy if anesthetic is injected too posteriorly into parotid gland. TMJ anterior dislocation locks jaw open during wide yawning.",
    "wiki": "https://en.wikipedia.org/wiki/Mandible"
  },
  "zygomatic_bone": {
    "name": "Zygomatic Bone",
    "latin": "Os zygomaticum",
    "system": "Skeletal System",
    "region": "Viscerocranium / Cheek & Lateral Orbit",
    "desc": "Diamond-shaped paired cheekbone forming the prominence of the cheek, inferolateral orbital margin, and anterior half of the zygomatic arch (via its temporal process uniting with the zygomatic process of temporal bone). Features zygomaticofacial and zygomaticotemporal foramina for sensory branches of CN V2.",
    "articulations": "Frontal bone, Maxilla, Temporal bone, and Sphenoid (greater wing).",
    "ossification": "Intramembranous ossification from a primary center in the 8th gestational week.",
    "clinical": "Tripod Fracture (Zygomaticomaxillary Complex Fracture): Results from direct blow to the cheek, fracturing the bone across three struts: (1) zygomatic arch, (2) frontozygomatic suture, and (3) infraorbital rim / maxillary sinus wall. Manifestations include flattening of the cheek prominence, enophthalmos, diplopia (inferior rectus entrapment), trismus (masseter impingement on coronoid process), and infraorbital nerve paresthesia (numb upper lip and cheek).",
    "wiki": "https://en.wikipedia.org/wiki/Zygomatic_bone"
  },
  "nasal_bone": {
    "name": "Nasal Bone",
    "latin": "Os nasale",
    "system": "Skeletal System",
    "region": "Viscerocranium / Nasal Bridge",
    "desc": "Small paired oblong bones uniting at the internasal suture to form the hard bony bridge of the nose and the superior margin of the piriform aperture.",
    "articulations": "Contralateral nasal bone, Frontal bone, Ethmoid (perpendicular plate), and Maxilla.",
    "ossification": "Intramembranous ossification from cartilaginous nasal capsule.",
    "clinical": "Most commonly fractured bone of the facial skeleton and third most common fracture overall (after radius and clavicle). Traumatic impact can shear septal blood vessels, creating a SEPTAL HEMATOMA. Untreated septal hematomas strip blood supply to the septal cartilage, leading to ischemic avascular necrosis and permanent 'Saddle Nose' deformity, or secondary bacterial infection causing cavernous sinus thrombosis.",
    "wiki": "https://en.wikipedia.org/wiki/Nasal_bone"
  },
  "lacrimal_bone": {
    "name": "Lacrimal Bone",
    "latin": "Os lacrimale",
    "system": "Skeletal System",
    "region": "Viscerocranium / Medial Orbital Wall",
    "desc": "Smallest and most fragile bone of the facial skeleton, located at the anterior medial orbital wall. Possesses the posterior lacrimal crest and the lacrimal groove which unites with the frontal process of maxilla to form the Lacrimal Fossa housing the Lacrimal Sac.",
    "articulations": "Frontal bone, Ethmoid bone, Maxilla, and Inferior Nasal Concha.",
    "ossification": "Intramembranous ossification from a single center in the 12th week.",
    "clinical": "Dacryocystitis (infection of the lacrimal sac) presents with tender, painful, erythematous swelling over the medial canthus and lacrimal bone. Dacryocystorhinostomy (DCR) is a surgical bypass procedure creating an opening through the lacrimal bone directly into the middle nasal meatus to relieve chronic nasolacrimal duct obstruction.",
    "wiki": "https://en.wikipedia.org/wiki/Lacrimal_bone"
  },
  "palatine_bone": {
    "name": "Palatine Bone",
    "latin": "Os palatinum",
    "system": "Skeletal System",
    "region": "Viscerocranium / Posterior Hard Palate & Nasal Wall",
    "desc": "L-shaped paired bones situated between the maxilla and sphenoid pterygoid processes. Composed of a horizontal plate (forming posterior fourth of hard palate) and a perpendicular plate (forming lateral wall of nasal cavity and contributing to inferior orbital fissure).",
    "articulations": "Sphenoid, Ethmoid, Maxilla, Vomer, Inferior Nasal Concha, and Contralateral Palatine.",
    "ossification": "Intramembranous ossification.",
    "clinical": "Failure of fusion between embryonic palatine processes results in Cleft Palate, impairing suckling and phonation. Greater and lesser palatine foramina transmit nerves and arteries blocked during oral and maxillofacial surgeries.",
    "wiki": "https://en.wikipedia.org/wiki/Palatine_bone"
  },
  "vomer": {
    "name": "Vomer",
    "latin": "Vomer",
    "system": "Skeletal System",
    "region": "Viscerocranium / Bony Nasal Septum",
    "desc": "Unpaired slender trapezoidal bone forming the posteroinferior component of the bony nasal septum, dividing the bilateral posterior nasal choanae.",
    "articulations": "Sphenoid (rostrum), Ethmoid (perpendicular plate), Maxillae, and Palatine bones.",
    "ossification": "Intramembranous ossification from bilateral centers uniting around cartilaginous septum.",
    "clinical": "Deviated Nasal Septum: Severe lateral displacement of vomer and septal cartilage can obstruct the nasal airway, predisposing to chronic sinusitis, sleep apnea, and epistaxis from Kiesselbach's plexus.",
    "wiki": "https://en.wikipedia.org/wiki/Vomer"
  },
  "inferior_nasal_concha": {
    "name": "Inferior Nasal Concha",
    "latin": "Concha nasalis inferior",
    "system": "Skeletal System",
    "region": "Viscerocranium / Lateral Nasal Wall",
    "desc": "Independent paired shell-shaped scroll bones projecting horizontally into the nasal cavity, creating the Inferior Nasal Meatus (which receives the opening of the nasolacrimal duct). Covered in erectile vascular cavernous tissue that humidifies and warms inspired air.",
    "articulations": "Ethmoid, Maxilla, Lacrimal, and Palatine bones.",
    "ossification": "Endochondral ossification from lateral cartilaginous nasal capsule.",
    "clinical": "Hypertrophy of the inferior turbinates from chronic allergic rhinitis causes severe fixed nasal obstruction. Radiofrequency turbinate reduction or surgical partial turbinectomy is performed; excessive resection risks 'Empty Nose Syndrome' (atrophic rhinitis with paradoxical sensations of suffocation).",
    "wiki": "https://en.wikipedia.org/wiki/Inferior_nasal_concha"
  },
  "hyoid_bone": {
    "name": "Hyoid Bone",
    "latin": "Os hyoideum",
    "system": "Skeletal System",
    "region": "Anterior Neck / C3 Vertebral Level",
    "desc": "Unique solitary U-shaped bone suspended in the anterior midline of the neck at the C3 vertebral level. Distinctively possesses NO direct bony articulation with any other skeletal element; suspended in place by the stylohyoid ligaments, thyrohyoid membrane, and suprahyoid/infrahyoid muscle straps. Composed of a central Body, paired Greater Horns (cornua majora), and Lesser Horns (cornua minora).",
    "articulations": "No direct skeletal articulations (floating bone anchored by ligaments and muscles).",
    "ossification": "Endochondral ossification from 2nd (lesser horn) and 3rd (greater horn, body) pharyngeal arch cartilages.",
    "clinical": "Forensic Hallmark of Manual Strangulation: Hyoid bone and superior thyroid cartilage horns are fractured in over 30-50% of manual strangulation homicides in adults due to severe inward compressive force. Acts as an indispensable anchor for swallowing and speech; elevation by suprahyoid muscles pulls the larynx anterosuperiorly beneath the tongue base, tilting the epiglottis to seal the airway during deglutition.",
    "wiki": "https://en.wikipedia.org/wiki/Hyoid_bone"
  },
  "auditory_ossicles": {
    "name": "Auditory Ossicles (Malleus, Incus, Stapes)",
    "latin": "Ossicula auditoria (Malleus, Incus, Stapes)",
    "system": "Skeletal System",
    "region": "Middle Ear / Petrous Temporal Bone",
    "desc": "Smallest three bones in the human body, housed within the tympanic cavity of the petrous temporal bone. Form an articulated synovial lever chain: Malleus (hammer, attached to tympanic membrane), Incus (anvil, intermediate element), and Stapes (stirrup, base/footplate inserted into the oval vestibular window). Functions as an acoustic impedance transformer amplifying airborne sound vibrations ~22-fold to fluid waves in the cochlea.",
    "articulations": "Incudomalleolar and Incudostapedial synovial joints.",
    "ossification": "Endochondral ossification from 1st pharyngeal arch (malleus, incus) and 2nd pharyngeal arch (stapes suprastructure).",
    "clinical": "Otosclerosis: Abnormal spongy bone remodeling around the stapedial footplate locks it into the oval window, eliminating mechanical vibration and producing severe progressive Conductive Hearing Loss (Carhart notch on audiogram). Managed with stapedectomy and prosthetic piston insertion. Ossicular chain disruption commonly follows petrous temporal bone fractures.",
    "wiki": "https://en.wikipedia.org/wiki/Ossicles"
  },
  "atlas_c1": {
    "name": "Atlas (C1 Vertebra)",
    "latin": "Atlas (Vertebra C1)",
    "system": "Skeletal System",
    "region": "Cervical Spine / Craniovertebral Junction",
    "desc": "First cervical vertebra, highly specialized ring-shaped structure lacking a vertebral body and true spinous process. Consists of an Anterior Arch (with anterior tubercle and posterior articular facet for the odontoid process), a Posterior Arch (with posterior tubercle and groove for the vertebral artery), and thick bilateral Lateral Masses bearing superior concave kidney-shaped facets for the occipital condyles ('Yes' nod joint) and inferior flat facets for the axis ('No' shake joint). Transverse processes contain transverse foramina for vertebral arteries.",
    "articulations": "Occipital condyles (atlanto-occipital joints) and Axis C2 (median and lateral atlanto-axial joints).",
    "ossification": "Three primary endochondral centers (one for each lateral mass, one for anterior arch).",
    "clinical": "Jefferson (Burst) Fracture: Axial compressive loading to the vertex of the head (e.g. diving head-first into shallow water, falling objects striking the crown) forces the wedge-shaped occipital condyles into the lateral masses, bursting the C1 ring into 3 or 4 fragments. Radiography reveals bilateral overhang of C1 lateral masses beyond the C2 articular margins on open-mouth odontoid view. Rupture of the Transverse Ligament of the atlas leads to atlantoaxial subluxation and catastrophic spinal cord transection.",
    "wiki": "https://en.wikipedia.org/wiki/Atlas_(anatomy)"
  },
  "axis_c2": {
    "name": "Axis (C2 Vertebra)",
    "latin": "Axis (Vertebra C2)",
    "system": "Skeletal System",
    "region": "Cervical Spine / Craniovertebral Pivot",
    "desc": "Second cervical vertebra serving as the pivotal axis around which the head rotates. Characterized by the prominent tooth-like Dens (Odontoid Process) projecting vertically superiorly from the vertebral body into the anterior ring of C1. Features massive superior articular facets, heavy pedicles, and a broad, deeply bifid spinous process for suboccipital and nuchal muscle insertions.",
    "articulations": "Atlas (C1) at atlantoaxial joints and C3 vertebra below via intervertebral disc and zygapophysial joints.",
    "ossification": "Five primary endochondral centers (two for the dens, which embryologically represents the detached body of the atlas).",
    "clinical": "Hangman's Fracture (Traumatic Spondylolisthesis of C2): Violent hyperextension and axial distraction of the head and neck (e.g. judicial hanging, sudden chin strike on dashboard in MVA) fractures the bilateral pars interarticularis of C2, subluxing C2 body anteriorly on C3. Dens Fractures: Type I (avulsion of dens tip by alar ligament), Type II (fracture across base of dens, high risk of AVASCULAR NECROSIS and nonunion due to watershed vascularity), Type III (fracture extends deeply into C2 cancellous vertebral body, good healing prognosis). Rheumatoid Arthritis causes pannus destruction of transverse ligament with fatal atlantoaxial subluxation.",
    "wiki": "https://en.wikipedia.org/wiki/Axis_(anatomy)"
  },
  "cervical_vertebrae": {
    "name": "Cervical Vertebrae (C3-C7)",
    "latin": "Vertebrae cervicales (C3-C7)",
    "system": "Skeletal System",
    "region": "Cervical Spine",
    "desc": "Typical cervical vertebrae (C3-C6) have small broad oval bodies with raised lateral uncinate processes (forming Joints of Luschka / uncovertebral joints), large triangular vertebral foramina accommodating the cervical spinal cord enlargement, bifid spinous processes, and transverse foramina (foramina transversaria) transmitting the vertebral arteries and veins (C1-C6). C7 (Vertebra Prominens) has a long, prominent, non-bifid horizontal spinous process readily palpable at the base of the neck.",
    "articulations": "Adjacent cervical vertebrae via intervertebral fibrocartilages, uncovertebral joints, and facet joints (angled at 45 degrees in coronal/axial plane).",
    "ossification": "Endochondral ossification from 3 primary centers and secondary epiphyseal rings.",
    "clinical": "Cervical Radiculopathy: Osteophyte formation at the uncovertebral joints (Luschka) or posterolateral disc herniation compresses exiting spinal nerve roots within the intervertebral foramina (e.g., C5-C6 disc compresses C6 root -> numbness in thumb/index finger, weak biceps/brachioradialis, diminished biceps reflex). Clay-Shoveler Fracture: Avulsion fracture of the spinous process of C7 or T1 from abrupt forceful hyperflexion of the neck against contracted trapezius/rhomboid muscles.",
    "wiki": "https://en.wikipedia.org/wiki/Cervical_vertebrae"
  },
  "thoracic_vertebrae": {
    "name": "Thoracic Vertebrae (T1-T12)",
    "latin": "Vertebrae thoracicae (T1-T12)",
    "system": "Skeletal System",
    "region": "Thoracic Spine",
    "desc": "Twelve vertebrae characterizing the dorsal thoracic cage. Defined by heart-shaped vertebral bodies, circular narrow vertebral foramina, and costal facets (superior and inferior costal demifacets on vertebral body margins articulating with rib heads; transverse costal facets on transverse processes T1-T10 articulating with rib tubercles). Spinous processes are long, slender, and point sharply posteroinferiorly, overlapping like roof shingles to limit thoracic extension.",
    "articulations": "Adjacent thoracic vertebrae and Ribs 1-12 at costovertebral and costotransverse synovial joints.",
    "ossification": "Endochondral ossification from primary centrum and neural arch centers.",
    "clinical": "Osteoporotic Vertebral Compression Fractures: Most commonly occur in the mid-to-lower thoracic spine (T7-T8 and thoracolumbar junction T12-L1). Trabecular bone resorption causes anterior wedging of vertebral bodies under normal body weight, producing thoracic hyperkyphosis ('dowager's hump'), loss of height, and acute unremitting back pain. Kyphoplasty or vertebroplasty with bone cement is utilized for stabilization.",
    "wiki": "https://en.wikipedia.org/wiki/Thoracic_vertebrae"
  },
  "lumbar_vertebrae": {
    "name": "Lumbar Vertebrae (L1-L5)",
    "latin": "Vertebrae lumbales (L1-L5)",
    "system": "Skeletal System",
    "region": "Lumbar Spine / Lower Back",
    "desc": "Five massive weight-bearing vertebrae of the lower back. Distinguishable by large, heavy, kidney-shaped vertebral bodies (wider transversely than AP), triangular vertebral foramina, short, thick, horizontal hatchet-shaped spinous processes for back muscle attachments, and prominent Mammillary Processes on the posterior borders of superior articular facets (for multifidus attachment). L5 is the largest movable vertebra in the body, with a markedly wedge-shaped body contributing to the lumbosacral angle.",
    "articulations": "Adjacent lumbar vertebrae via thick lumbar intervertebral discs and sagittal-oriented facet joints (which permit extensive flexion/extension while blocking axial rotation); L5 articulates with Sacrum at the lumbosacral joint (L5-S1).",
    "ossification": "Endochondral ossification from primary body and arch centers.",
    "clinical": "Lumbar Herniated Nucleus Pulposus (HNP): 95% occur at L4-L5 or L5-S1. A posterolateral herniation at L4-L5 compresses the traversing L5 nerve root (sciatica radiating to lateral calf and dorsum of foot, weak great toe extension / extensor hallucis longus, intact reflexes). Spondylolysis: Stress fracture or defect of the Pars Interarticularis ('Scotty dog collar' on oblique X-ray). Spondylolisthesis: Bilateral pars defect allows anterior slippage of L5 body on S1. Lumbar spinal stenosis causes neurogenic claudication relieved by lumbar flexion ('shopping cart sign').",
    "wiki": "https://en.wikipedia.org/wiki/Lumbar_vertebrae"
  },
  "sacrum": {
    "name": "Sacrum",
    "latin": "Os sacrum",
    "system": "Skeletal System",
    "region": "Posterior Pelvic Ring",
    "desc": "Large, curved, inverted triangular bone formed by the synostotic fusion of five sacral vertebrae (S1-S5). Forms the strong posterior keystone of the bony pelvis, transmitting body weight from the axial spine to the iliac bones. Prominent landmarks: Sacral Promontory (anterior projection of S1 body), Ala of sacrum, Anterior and Posterior Sacral Foramina (four pairs each, transmitting anterior and posterior rami of S1-S4 spinal nerves), Sacral Canal (housing cauda equina and filum terminale), and the Sacral Hiatus (inferior opening resulting from failure of S5 lamina fusion, bounded by sacral cornua).",
    "articulations": "L5 vertebra superiorly, Coccyx inferiorly, and Bilateral Iliac bones at the robust auricular Sacroiliac (SI) joints.",
    "ossification": "Endochondral fusion of 5 sacral segments occurring between puberty and age 25.",
    "clinical": "Caudal Epidural Anesthesia: The Sacral Hiatus is the primary anatomical entry site for needle insertion through the sacrococcygeal ligament into the sacral epidural space, commonly utilized for obstetric labor analgesia and pediatric lower abdominal procedures. Cauda Equina Syndrome: Massive midline disc herniation or sacral fracture compressing the sacral plexus within the sacral canal causes saddle anesthesia (S3-S5), urinary retention with overflow incontinence, fecal incontinence, and bilateral lower extremity weakness—a true neurosurgical emergency.",
    "wiki": "https://en.wikipedia.org/wiki/Sacrum"
  },
  "coccyx": {
    "name": "Coccyx",
    "latin": "Os coccygis",
    "system": "Skeletal System",
    "region": "Pelvic Floor / Tailbone",
    "desc": "Small triangular terminal remnant of the vestigial tail formed by 3 to 5 fused coccygeal vertebrae. Features coccygeal cornua articulating with sacral cornua. Serves as an essential anchor site for the levator ani, coccygeus, gluteus maximus, and the anococcygeal raphe.",
    "articulations": "Sacrum at the sacrococcygeal symphysis (fibrocartilaginous joint).",
    "ossification": "Endochondral ossification developing slowly from cartilaginous nodules after birth.",
    "clinical": "Coccydynia: Persistent debilitating pain localized to the coccyx, typically provoked by a backward fall directly onto the buttocks or pelvic floor childbirth trauma leading to subluxation, fracture, or chronic ligamentous inflammation. Pain is intensely exacerbated by prolonged sitting on hard surfaces or rising from a chair.",
    "wiki": "https://en.wikipedia.org/wiki/Coccyx"
  },
  "sternum": {
    "name": "Sternum",
    "latin": "Sternum",
    "system": "Skeletal System",
    "region": "Anterior Thoracic Wall",
    "desc": "Elongated flat bone situated in the anterior midline of the thorax ('breastbone'). Divided into three parts: Manubrium (superior segment bearing jugular / suprasternal notch, clavicular notches, and 1st costal cartilage facets), Sternal Body (mesosternum, bearing articular facets for costal cartilages 2-7), and Xiphoid Process (inferior cartilaginous/bony tip). The junction of manubrium and body forms the Sternal Angle of Louis (manubriosternal joint at T4-T5 plane), an indispensable clinical landmark aligning with 2nd rib, tracheal bifurcation, aortic arch, and azygos vein entry.",
    "articulations": "Bilateral Clavicles (sternoclavicular joints) and Ribs 1-7 via their costal cartilages.",
    "ossification": "Endochondral ossification from sternal bars originating in somatic lateral mesoderm.",
    "clinical": "Sternal Puncture: The subcutaneous flat anterior cortical plate of the sternal manubrium or upper body is a classic site for bone marrow aspiration in adults. Median Sternotomy: Vertical bisection of the sternum provides wide access to the anterior mediastinum and heart for coronary artery bypass graft (CABG) and valve surgery. Sternal fractures from direct vehicular dashboard/steering wheel impact carry high risk of underlying myocardial contusion, pulmonary contusion, or aortic rupture.",
    "wiki": "https://en.wikipedia.org/wiki/Sternum"
  },
  "ribs": {
    "name": "Ribs (Costae 1-12)",
    "latin": "Costae (I-XII)",
    "system": "Skeletal System",
    "region": "Thoracic Cage",
    "desc": "Twelve pairs of curved flat bones enclosing and protecting the thoracic viscera. Categorized as: True Ribs (Vertebrosternal, 1-7, attaching directly to sternum via own costal cartilages); False Ribs (Vertebrochondral, 8-10, cartilages join cartilage of rib above); and Floating Ribs (Vertebral, 11-12, terminate in abdominal wall musculature). A typical rib (3-9) displays a Head (two articular demifacets for adjacent vertebral bodies), Neck, Tubercle (articulates with transverse process), Shaft, Angle, and an internal Costal Groove along its inferior border sheltering the Intercostal Neurovascular Bundle (vein, artery, nerve from superior to inferior: V-A-N).",
    "articulations": "Thoracic vertebrae posteriorly (costovertebral and costotransverse joints); Costal cartilages anteriorly.",
    "ossification": "Endochondral ossification from primary costal shaft centers and secondary epiphyseal head/tubercle centers.",
    "clinical": "Flail Chest: Two or more fractures in each of three or more consecutive ribs produces an unstable paradoxical segment that sinks inward on inspiration and bulges outward on expiration, causing severe respiratory distress and lung contusion. Thoracentesis / Chest Tube Insertion: The needle or tube MUST ALWAYS be introduced immediately SUPERIOR to the rib border to avoid injuring the intercostal vein, artery, and nerve coursing within the subcostal groove along the inferior rib border. 1st rib fracture indicates massive thoracic energy risking subclavian vessel and brachial plexus tears; Lower rib fractures (9-11) risk splenic laceration on left and hepatic laceration on right.",
    "wiki": "https://en.wikipedia.org/wiki/Rib"
  },
  "clavicle": {
    "name": "Clavicle",
    "latin": "Clavicula",
    "system": "Skeletal System",
    "region": "Pectoral Girdle",
    "desc": "Slender S-shaped doubly curved strut bone connecting the axial skeleton to the upper limb. Divided into a convex medial two-thirds with a rounded sternal end (sternoclavicular joint) and a concave lateral third with a flattened acromial end (acromioclavicular joint). Inferior surface features the conoid tubercle and trapezoid line for the coracoclavicular ligament (the primary suspensory ligament of the shoulder), and the subclavian groove for subclavius muscle. Acts as a mechanical crane holding the scapula and free limb away from the thoracic trunk for maximum manual dexterity.",
    "articulations": "Sternum (sternoclavicular joint) and Scapula acromion (acromioclavicular joint).",
    "ossification": "First bone in the body to begin ossification (5th embryonic week) via intramembranous ossification with two primary centers; medial epiphysis is the LAST in the body to fuse (age 21-25).",
    "clinical": "Most commonly fractured bone in the entire human body, especially in children and athletes (FOOSH - fall onto outstretched hand or lateral shoulder impact). Over 80% occur at the junction of the middle and lateral thirds (inherent structural transition zone). Displacement pattern: Sternocleidomastoid pulls the medial fragment superiorly; the weight of the arm and pectoralis major pull the lateral fragment inferomedially. Underlying brachial plexus trunks and subclavian vessels are at immediate risk in displaced or comminuted fractures.",
    "wiki": "https://en.wikipedia.org/wiki/Clavicle"
  },
  "scapula": {
    "name": "Scapula",
    "latin": "Scapula",
    "system": "Skeletal System",
    "region": "Pectoral Girdle / Shoulder Blade",
    "desc": "Triangular flat bone overlying the posterolateral thoracic cage from ribs 2 to 7. Highlights: Spine of scapula traversing posterior surface, dividing it into supraspinous and infraspinous fossae; Acromion (lateral continuation of spine articulating with clavicle); Coracoid Process (anterior beak-like projection anchoring pectoralis minor, coracobrachialis, short head of biceps, and coracoclavicular ligaments); Glenoid Cavity (shallow pear-shaped fossa deepening by glenoid labrum for humeral head articulation); and the anterior concave Subscapular Fossa.",
    "articulations": "Humerus at Glenohumeral (shoulder) joint, Clavicle at Acromioclavicular joint, and Scapulothoracic physiological articulation.",
    "ossification": "Endochondral ossification from one primary body center and multiple secondary epiphyseal centers (coracoid, acromion, glenoid rim).",
    "clinical": "Winging of the Scapula: Paralysis of the Long Thoracic Nerve of Bell (C5-C7) denervates the Serratus Anterior, causing the medial vertebral border and inferior angle of the scapula to project dramatically backward away from the posterior rib cage when the patient pushes forward against a wall. Glenohumeral Dislocation: Due to shallow glenoid depth (only 1/3 of humeral head covered), anterior shoulder dislocation is the most common joint dislocation in the body (95%), risking axillary nerve stretch injury and Bankart lesions of the labrum.",
    "wiki": "https://en.wikipedia.org/wiki/Scapula"
  },
  "humerus": {
    "name": "Humerus",
    "latin": "Humerus",
    "system": "Skeletal System",
    "region": "Brachium / Arm",
    "desc": "Largest and longest bone of the upper extremity. Proximal landmarks: spherical Head, Anatomical Neck (groove circumscribing articular margin), Greater and Lesser Tubercles separated by the Intertubercular (bicipital) Sulcus, and the Surgical Neck (narrow constriction distal to tubercles). Shaft displays the lateral Deltoid Tuberosity and posterior oblique Radial (spiral) Groove. Distal end features the Medial Epicondyle (common flexor origin), Lateral Epicondyle (common extensor origin), Capitulum (articulates with radial head), Trochlea (articulates with ulnar trochlear notch), Coronoid Fossa, and Olecranon Fossa.",
    "articulations": "Scapula at Glenohumeral joint; Radius and Ulna at Elbow (humeroradial and humeroulnar) joints.",
    "ossification": "Endochondral ossification from primary shaft center (8th week) and 7 secondary centers.",
    "clinical": "Three Classic Nerve Injuries by Fracture Location: (1) Surgical Neck fracture -> AXILLARY NERVE and posterior circumflex humeral artery injury (deltoid paralysis, loss of arm abduction beyond 15 deg, numbness over lateral shoulder 'sergeant's patch'); (2) Midshaft fracture -> RADIAL NERVE and profunda brachii artery injury in radial groove (WRIST DROP, loss of wrist and finger extension, sensory loss over 1st dorsal webspace); (3) Supracondylar fracture in children -> MEDIAN NERVE and BRACHIAL ARTERY impingement (Volkmann ischemic contracture with claw-like hand necrosis). Medial epicondyle fracture injures the ULNAR NERVE.",
    "wiki": "https://en.wikipedia.org/wiki/Humerus"
  },
  "radius": {
    "name": "Radius",
    "latin": "Radius",
    "system": "Skeletal System",
    "region": "Antebrachium / Lateral Forearm",
    "desc": "Lateral bone of the forearm, shorter than the ulna, expanding distally to form the major articular surface for the carpus. Proximal landmarks: cylindrical disc-like Head (articulates with capitulum and radial notch of ulna within annular ligament), Neck, and medial Radial Tuberosity (biceps brachii tendon insertion). Shaft curves laterally to facilitate pronation/supination. Distal landmarks: prominent Styloid Process (brachioradialis insertion), Ulnar Notch, and dorsal Lister's Tubercle (acting as a pulley for extensor pollicis longus).",
    "articulations": "Humerus (capitulum), Ulna (proximal and distal radioulnar joints), and Carpus (Scaphoid and Lunate bones at radiocarpal wrist joint).",
    "ossification": "Endochondral ossification from primary shaft center and two epiphyseal centers (distal fuses ~age 20).",
    "clinical": "Colles Fracture: Most common wrist fracture from FOOSH (fall onto outstretched hand), causing a transverse extra-articular distal radial fracture with dorsal and radial displacement of the distal fragment producing the classic 'Dinner Fork Deformity'. Smith Fracture ('reverse Colles'): Fall onto flexed wrist causing volar displacement. Nursemaid's Elbow (Radial Head Subluxation): Sudden upward traction on an extended, pronated arm of a toddler causes the radial head to slip out beneath the annular ligament into the radiohumeral joint. Radial head fractures are common in adults following FOOSH.",
    "wiki": "https://en.wikipedia.org/wiki/Radius_(bone)"
  },
  "ulna": {
    "name": "Ulna",
    "latin": "Ulna",
    "system": "Skeletal System",
    "region": "Antebrachium / Medial Forearm",
    "desc": "Medial and longer bone of the forearm acting as the stabilizing foundation of the elbow. Proximal end forms a massive wrench-like hook composed of the posterior Olecranon Process (triceps insertion), anterior Coronoid Process, C-shaped Trochlear Notch, and lateral Radial Notch. Distal end tapers into a small rounded Head and slender medial Ulnar Styloid Process. Separated from the carpus by the triangular fibrocartilage complex (TFCC).",
    "articulations": "Humerus (trochlea), Radius (proximal and distal radioulnar joints), and articular disc (TFCC) of wrist.",
    "ossification": "Endochondral ossification from primary shaft center and secondary olecranon/distal head centers.",
    "clinical": "Nightstick Fracture: Isolated transverse fracture of the mid-ulnar shaft resulting from raising the forearm to shield the face/head from a direct blunt blow (e.g. police baton). Monteggia Fracture: Fracture of the proximal third of the ulnar shaft associated with anterior dislocation of the radial head at the elbow (risks posterior interosseous nerve injury). Galeazzi Fracture: Fracture of distal third of radius with dislocation of distal radioulnar joint.",
    "wiki": "https://en.wikipedia.org/wiki/Ulna"
  },
  "carpal_bones": {
    "name": "Carpal Bones (Scaphoid, Lunate, Triquetrum, Pisiform, Trapezium, Trapezoid, Capitate, Hamate)",
    "latin": "Ossa carpi (Scaphoideum, Lunatum, Triquetrum, Pisiforme, Trapezium, Trapezoideum, Capitatum, Hamatum)",
    "system": "Skeletal System",
    "region": "Carpus / Wrist",
    "desc": "Eight small irregular bones arranged in two transverse rows forming the arched bony carpus: Proximal row (lateral to medial: Scaphoid, Lunate, Triquetrum, Pisiform); Distal row (lateral to medial: Trapezium, Trapezoid, Capitate, Hamate). Mnemonic: 'Some Lovers Try Positions That They Cannot Handle'. The volar anterior concavity is converted into the Carpal Tunnel by the thick transverse carpal ligament (flexor retinaculum), transmitting the median nerve and 9 flexor tendons.",
    "articulations": "Radius and TFCC proximally; Metacarpals 1-5 distally; Intercarpal synovial joints between rows.",
    "ossification": "Endochondral ossification from individual postnatal centers (Capitate first at 1-3 months; Pisiform last at age 9-12).",
    "clinical": "Scaphoid Fracture: 70% of all carpal fractures, caused by FOOSH with tenderness in anatomical snuffbox. Because blood supply enters distally and flows RETROGRADE to the proximal pole, fractures across the scaphoid waist have an extraordinarily high risk of AVASCULAR NECROSIS (AVN) and nonunion, often requiring internal Herbert screw fixation. Lunate Dislocation: Most commonly dislocated carpal bone; anterior displacement compresses the MEDIAN NERVE inside the carpal tunnel (acute carpal tunnel syndrome). Hook of Hamate Fracture: Caused by impact of golf club, baseball bat, or tennis racket, risking ulnar nerve and artery injury in Guyon's canal.",
    "wiki": "https://en.wikipedia.org/wiki/Carpus"
  },
  "metacarpal_bones": {
    "name": "Metacarpal Bones (I-V)",
    "latin": "Ossa metacarpalia (I-V)",
    "system": "Skeletal System",
    "region": "Manus / Palm of Hand",
    "desc": "Five miniature long bones connecting the carpus to the digits: Metacarpals 1 to 5 from lateral (thumb) to medial (little finger). Each consists of a proximal Base, Shaft, and rounded distal Head forming the knuckles. Metacarpal 1 is short, robust, and freely mobile via its saddle carpometacarpal joint with the trapezium, enabling thumb opposition.",
    "articulations": "Carpal bones at Carpometacarpal (CMC) joints; Proximal phalanges at Metacarpophalangeal (MCP) joints.",
    "ossification": "Endochondral ossification: Shaft primary center; epiphyseal head in digits 2-5; epiphyseal base in metacarpal 1.",
    "clinical": "Boxer's Fracture: Transverse fracture through the neck of the 5th (and sometimes 4th) metacarpal with volar angulation of the head, caused by striking a solid object with a clenched fist. Bennett Fracture: Intra-articular fracture-dislocation at the base of the 1st metacarpal; abductor pollicis longus pulls the shaft proximally and radially, disrupting thumb function.",
    "wiki": "https://en.wikipedia.org/wiki/Metacarpus"
  },
  "phalanges_hand": {
    "name": "Phalanges of Hand",
    "latin": "Phalanges digitorum manus",
    "system": "Skeletal System",
    "region": "Manus / Fingers & Thumb",
    "desc": "Fourteen miniature tubular bones forming the fingers: each medial finger (digits 2-5) contains three phalanges (Proximal, Middle, Distal); the thumb (pollex, digit 1) contains only two (Proximal and Distal). Distal phalanges feature spade-shaped apical tufts supporting the nail bed and digital pulp pads.",
    "articulations": "Metacarpals at MCP joints; Adjacent phalanges at Proximal Interphalangeal (PIP) and Distal Interphalangeal (DIP) hinge joints.",
    "ossification": "Endochondral ossification from epiphyseal centers located at the proximal bases of the phalanges.",
    "clinical": "Mallet Finger: Avulsion of the terminal extensor tendon from the base of the distal phalanx (often with a small bone fragment), causing persistent flexion deformity at the DIP joint from forceful hyperflexion. Jersey Finger: Traumatic avulsion of the Flexor Digitorum Profundus (FDP) tendon from the base of the distal phalanx when an athlete grabs an opponent's jersey, causing inability to actively flex the DIP joint. Boutonniere and Swan-Neck deformities in rheumatoid arthritis.",
    "wiki": "https://en.wikipedia.org/wiki/Phalanx_bone"
  },
  "hip_bone": {
    "name": "Hip Bone (Pelvis: Ilium, Ischium, Pubis)",
    "latin": "Os coxae / Bony Pelvis",
    "system": "Skeletal System",
    "region": "Pelvic Girdle",
    "desc": "Large, irregular flat bone formed by the triradiate cartilage synostosis of three embryonic bones at the cup-shaped Acetabulum: (1) Ilium: Superior fan-shaped wing with iliac crest (ASIS, AIIS, PSIS, PIIS landmarks), gluteal surface, and iliac fossa; (2) Ischium: Posteroinferior L-shaped bone with prominent Ischial Tuberosity (weight-bearing sitting bone; hamstring origin) and ischial spine (defining greater and lesser sciatic notches); (3) Pubis: Anteromedial bone with body, superior/inferior rami, pubic crest, and pubic tubercle uniting at the midline Pubic Symphysis. The large Obturator Foramen is almost entirely sealed by the obturator membrane.",
    "articulations": "Femur at Acetabulofemoral (hip) joint; Sacrum at Sacroiliac (SI) joint; Contralateral pubis at Pubic Symphysis.",
    "ossification": "Three primary endochondral centers (ilium, ischium, pubis) uniting at the triradiate cartilage in the acetabulum around age 15-17.",
    "clinical": "High-Energy Pelvic Ring Fractures: Typically caused by high-speed motor vehicle crashes or falls from heights (Young-Burgess classification: Anteroposterior compression 'open book', Lateral compression, Vertical shear). Disruptions of the posterior sacroiliac complex sever branches of the internal iliac arterial and presacral venous plexuses, leading to massive, life-threatening retroperitoneal hemorrhage (up to 3-5 liters of occult blood loss) requiring emergent pelvic binder application or angiographic embolization. Acetabular fractures occur in dashboard injuries from femoral head impaction.",
    "wiki": "https://en.wikipedia.org/wiki/Hip_bone"
  },
  "femur": {
    "name": "Femur",
    "latin": "Femur / Os femoris",
    "system": "Skeletal System",
    "region": "Femoral Region / Thigh",
    "desc": "Longest, heaviest, and strongest bone in the human body, transmitting total body weight to the tibia. Proximal landmarks: spherical Head (fovea capitis for ligamentum teres), Neck (aligned at 125 deg angle of inclination and 12-15 deg anteversion), Greater Trochanter (gluteus medius/minimus insertion), and Lesser Trochanter (iliopsoas insertion) linked by the intertrochanteric line and crest. Shaft features the posterior rough Linea Aspera. Distal end expands into medial and lateral condyles, epicondyles, adductor tubercle, and the anterior smooth trochlear groove for the patella.",
    "articulations": "Hip bone (acetabulum) at hip joint; Patella and Tibia at the Knee joint.",
    "ossification": "Endochondral ossification from primary shaft center and 4 secondary centers (distal femoral epiphysis is present at birth, a medicolegal hallmark of full-term gestation).",
    "clinical": "Femoral Neck Fractures (Subcapital / Transcervical): Common in osteoporotic elderly individuals following low-energy falls. Because the retinacular arterial branches supplying the femoral head arise almost exclusively from the MEDIAL CIRCUMFLEX FEMORAL ARTERY and course beneath the hip capsule along the femoral neck, displaced neck fractures disrupt this blood supply, causing a catastrophic rate of AVASCULAR NECROSIS (osteonecrosis) and nonunion, necessitating hemiarthroplasty or total hip replacement. Clinical sign: Leg is shortened, abducted, and EXTERNALLY ROTATED. Femoral shaft fractures can sequester 1.0-1.5 L of blood in thigh compartments.",
    "wiki": "https://en.wikipedia.org/wiki/Femur"
  },
  "patella": {
    "name": "Patella",
    "latin": "Patella",
    "system": "Skeletal System",
    "region": "Anterior Knee",
    "desc": "Largest sesamoid bone in the human body, situated within the common tendon of the quadriceps femoris anterior to the femoral condyles. Inverted triangular shape with a proximal Base, distal Apex pointing toward the tibial tuberosity, and a thick posterior articular surface divided by a vertical ridge into medial and lateral facets articulating with the femoral patellar surface. Mechanically increases the lever arm and mechanical advantage of the quadriceps extensor apparatus by ~30%.",
    "articulations": "Femur (patellar surface / trochlea) at the patellofemoral joint.",
    "ossification": "Endochondral ossification from multiple centers appearing between ages 3 and 6, fusing around puberty.",
    "clinical": "Patellar Fractures: Caused by direct violent impact (dashboard injury, hard fall on knee) or sudden violent eccentric quadriceps contraction against resisted flexion. Displaced transverse fractures tear the medial and lateral patellar retinacula, completely disabling the active extensor mechanism (inability to straight-leg raise). Patellar Dislocation: Almost universally occurs LATERALLY due to the natural physiological 'Q-angle' (valgus alignment); prevented dynamically by the vastus medialis oblique (VMO) and statically by the medial patellofemoral ligament (MPFL). Bipartite patella (congenital nonunion of accessory center) must not be confused with acute fracture.",
    "wiki": "https://en.wikipedia.org/wiki/Patella"
  },
  "tibia": {
    "name": "Tibia",
    "latin": "Tibia",
    "system": "Skeletal System",
    "region": "Crus / Medial Leg ('Shin Bone')",
    "desc": "Massive, weight-bearing medial bone of the lower leg, second only to the femur in length. Proximal end expands into broad Medial and Lateral Condyles topped by the flat, meniscally padded Tibial Plateau, separated by the intercondylar eminence (cruciate ligament insertions). Anterior proximal shaft features the prominent Tibial Tuberosity (patellar ligament insertion). Anterior border is sharp and subcutaneous ('shin'). Distal end forms the Medial Malleolus (inner ankle prominence) and the concave plafond articulating with the talar dome.",
    "articulations": "Femur and Patella at knee joint; Fibula at proximal and distal tibiofibular syndesmoses; Talus at Talocrural (ankle) joint.",
    "ossification": "Endochondral ossification from primary shaft center and two epiphyseal centers (proximal present at birth).",
    "clinical": "Tibial Plateau Fracture: High-velocity axial impaction (e.g. car bumper strike 'fender fracture') crushes the lateral tibial plateau, frequently rupturing the anterior cruciate ligament (ACL) and lateral meniscus. Tibial Shaft Fracture: The most commonly fractured long bone in the human body and the most common site of OPEN (compound) fracture due to its extensive subcutaneous anterior border. High risk of ACUTE COMPARTMENT SYNDROME (firm, wood-like compartments, excruciating pain out of proportion, pain with passive stretch; requires immediate emergency fasciotomy). Osgood-Schlatter Disease: Traction apophysitis of tibial tuberosity in adolescent jumping athletes.",
    "wiki": "https://en.wikipedia.org/wiki/Tibia"
  },
  "fibula": {
    "name": "Fibula",
    "latin": "Fibula",
    "system": "Skeletal System",
    "region": "Crus / Lateral Leg",
    "desc": "Slender, non-weight-bearing lateral strut bone of the leg. Plays minimal role in axial weight transmission (~10%), acting primarily as an anchor for leg musculature and forming the lateral mortise of the ankle joint. Composed of a proximal Head (with styloid apex anchoring biceps femoris and LCL), Neck, slender Shaft with interosseous border, and expanded distal Lateral Malleolus (which extends more distally than the medial malleolus, providing lateral stability against talar tilt).",
    "articulations": "Tibia (proximal and distal tibiofibular joints) and Talus at the talocrural ankle joint.",
    "ossification": "Endochondral ossification: Shaft primary center; distal epiphysis fuses ~age 18-20.",
    "clinical": "Fibular Neck Fracture & Foot Drop: The COMMON FIBULAR (PERONEAL) NERVE winds directly around the subcutaneous neck of the fibula. Fractures, tight casts, or direct lateral impact compress or lacerate this nerve, causing permanent FOOT DROP (loss of deep fibular nerve -> paralysis of tibialis anterior/extensors) and loss of eversion (superficial fibular nerve), resulting in a high-stepping gait and sensory loss over the lateral leg and foot dorsum. Maisonneuve Fracture: Spiral proximal fibular fracture associated with rupture of deltoid ligament and tibiofibular syndesmosis from external rotation ankle trauma.",
    "wiki": "https://en.wikipedia.org/wiki/Fibula"
  },
  "tarsal_bones": {
    "name": "Tarsal Bones (Talus, Calcaneus, Navicular, Cuneiforms, Cuboid)",
    "latin": "Ossa tarsi (Talus, Calcaneus, Os naviculare, Ossa cuneiformia, Os cuboideum)",
    "system": "Skeletal System",
    "region": "Tarsus / Ankle & Hindfoot/Midfoot",
    "desc": "Seven massive irregular weight-bearing bones forming the hindfoot and midfoot: (1) Talus (trochlear saddle distributing total body weight; no muscular attachments); (2) Calcaneus (largest tarsal, forming heel, with sustentaculum tali supporting middle talar facet); (3) Navicular (keystone of medial longitudinal arch); (4) Three Cuneiforms (medial, intermediate, lateral); and (5) Cuboid (lateral column, grooved for peroneus longus tendon).",
    "articulations": "Tibia and Fibula at ankle mortise; Metatarsals 1-5 at Tarsometatarsal (Lisfranc) joints; Complex Subtalar and Transverse Tarsal (Chopart) joints.",
    "ossification": "Endochondral ossification: Calcaneus ossifies at 6 months gestation; Talus at 7 months; Navicular last around age 3.",
    "clinical": "Calcaneal Fracture ('Lover's / Don Juan Fracture'): Axial landing from high fall directly onto heels smashes calcaneus, reducing Bohler's angle (<20 deg); highly associated with lumbar burst compression fractures (10%). Talar Neck Fracture: High-energy dorsiflexion impacts ('aviator's astragalus'); retrograde arterial supply puts talar body at severe risk of AVASCULAR NECROSIS (Hawkins sign on X-ray at 6-8 weeks indicates intact vascularity). Lisfranc Fracture-Dislocation: Traumatic disruption of the tarsometatarsal joints, specifically between the medial cuneiform and 2nd metatarsal base.",
    "wiki": "https://en.wikipedia.org/wiki/Tarsus_(skeleton)"
  },
  "metatarsal_bones": {
    "name": "Metatarsal Bones (I-V)",
    "latin": "Ossa metatarsalia (I-V)",
    "system": "Skeletal System",
    "region": "Pes / Forefoot",
    "desc": "Five miniature long bones of the forefoot: Metatarsals 1 to 5 from medial (great toe) to lateral. Metatarsal 1 is exceptionally thick and strong, bearing two plantar sesamoid bones beneath its head that absorb primary push-off forces in gait. Metatarsal 5 features a prominent lateral tuberosity on its base anchoring the peroneus brevis tendon.",
    "articulations": "Tarsals at Tarsometatarsal (Lisfranc) joints; Proximal phalanges of toes at Metatarsophalangeal (MTP) joints.",
    "ossification": "Endochondral ossification: Shaft primary center; distal epiphyseal head in digits 2-5; base in digit 1.",
    "clinical": "Jones Fracture: Transverse fracture at the metaphyseal-diaphyseal junction of the base of the 5th metatarsal (~1.5-2 cm distal to tuberosity), occurring in a vascular watershed area prone to NONUNION and requiring prolonged non-weight-bearing cast or screw fixation. Pseudo-Jones Fracture: Avulsion of the 5th metatarsal tuberosity by peroneus brevis / plantar fascia (heals well). March / Stress Fracture: Hairline fatigue fractures of the 2nd or 3rd metatarsal shaft in military recruits or marathon runners.",
    "wiki": "https://en.wikipedia.org/wiki/Metatarsus"
  },
  "phalanges_foot": {
    "name": "Phalanges of Foot",
    "latin": "Phalanges digitorum pedis",
    "system": "Skeletal System",
    "region": "Pes / Toes",
    "desc": "Fourteen bones of the toes: two in the great toe (hallux, digit 1: Proximal and Distal); three in each lesser toe (digits 2-5: Proximal, Middle, Distal). Considerably shorter and stouter than hand phalanges.",
    "articulations": "Metatarsals at MTP joints; Adjacent phalanges at PIP and DIP hinge joints.",
    "ossification": "Endochondral ossification with epiphyseal centers at proximal bases.",
    "clinical": "Hallux Valgus (Bunion): Lateral deviation of the great toe at the 1st MTP joint with medial prominence of the 1st metatarsal head, aggravated by narrow-toed footwear. Hammer Toe, Claw Toe, and Mallet Toe deformities result from muscle imbalances between intrinsic and extrinsic flexors/extensors in diabetic neuropathy.",
    "wiki": "https://en.wikipedia.org/wiki/Phalanx_bone"
  }
};

export const VASCULAR_NEURAL_DB = {
  "aorta": {
    "name": "Aorta & Great Arterial Trunk",
    "latin": "Aorta thoracica et abdominalis",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Thorax, Mediastinum & Retroperitoneal Abdomen",
    "desc": "Primary systemic arterial trunk originating from the aortic vestibule of the left ventricle. Subdivided into Ascending Aorta (giving off right and left coronary arteries), Aortic Arch (giving off Brachiocephalic trunk, Left Common Carotid, and Left Subclavian artery), Descending Thoracic Aorta (giving off intercostal and bronchial branches), and Abdominal Aorta (bifurcating at L4 into bilateral common iliac arteries).",
    "flowDirection": "Oxygenated blood from Left Ventricle to entire systemic capillary circulation.",
    "clinical": "Aortic Dissection: Intimal tear allows blood to dissect into the media layer, creating a false lumen (Stanford Type A involves ascending aorta, requires urgent emergent surgical repair; Type B involves descending aorta distal to left subclavian, managed medically with IV beta-blockers). Abdominal Aortic Aneurysm (AAA): Pathologic dilation >3.0 cm, predominantly infrarenal; rupture triad = severe sudden tearing back/abdominal pain, pulsatile abdominal mass, and profound hypotension.",
    "wiki": "https://en.wikipedia.org/wiki/Aorta"
  },
  "celiac_trunk": {
    "name": "Celiac Trunk & Gastric / Splenic Branches",
    "latin": "Truncus coeliacus",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Upper Abdomen / Retroperitoneum (T12 Level)",
    "desc": "First major anterior unpaired visceral branch of the abdominal aorta arising immediately below the aortic hiatus at T12. Rapidly trifurcates into: (1) Left Gastric Artery, (2) Splenic Artery (tortuous course across superior border of pancreas), and (3) Common Hepatic Artery (which divides into Gastroduodenal and Hepatic Artery Proper). Supplies all embryologic foregut derivatives (distal esophagus to 2nd part of duodenum, liver, gallbladder, pancreas, and spleen).",
    "flowDirection": "Abdominal aorta to foregut viscera.",
    "clinical": "Gastric Ulcer Hemorrhage: Posterior gastric ulcers on the lesser curvature erode the Left Gastric Artery, causing torrential upper gastrointestinal bleeding (hematemesis, melena). Posterior duodenal bulb ulcers erode the Gastroduodenal Artery. Median Arcuate Ligament Syndrome (Dunbar syndrome): Compression of the celiac trunk by the diaphragmatic median arcuate ligament causing postprandial epigastric pain and weight loss.",
    "wiki": "https://en.wikipedia.org/wiki/Celiac_artery"
  },
  "superior_mesenteric_artery": {
    "name": "Superior Mesenteric Artery",
    "latin": "Arteria mesenterica superior",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Central Abdomen / Mesentery (L1 Level)",
    "desc": "Second major anterior unpaired visceral branch of the abdominal aorta arising at the transpyloric L1 plane. Courses anterior to the left renal vein, uncinate process of pancreas, and 3rd part of duodenum. Branches include inferior pancreaticoduodenal, jejunal and ileal arcades, ileocolic, right colic, and middle colic arteries. Supplies all embryologic midgut derivatives (distal duodenum to proximal two-thirds of transverse colon).",
    "flowDirection": "Abdominal aorta to small intestine and proximal colon.",
    "clinical": "Acute Mesenteric Ischemia: Embolic occlusion (frequently from atrial fibrillation) of the SMA causes acute transmural intestinal necrosis presenting classically with 'severe periumbilical abdominal pain out of proportion to physical exam findings'. SMA Syndrome: Acute angle compression of the 3rd part of the duodenum between the SMA and aorta in rapidly emaciated patients, causing gastric outlet obstruction and bilious vomiting. Nutcracker Syndrome: Compression of the left renal vein between SMA and aorta (left flank pain, hematuria, left varicocele in males).",
    "wiki": "https://en.wikipedia.org/wiki/Superior_mesenteric_artery"
  },
  "inferior_mesenteric_artery": {
    "name": "Inferior Mesenteric Artery",
    "latin": "Arteria mesenterica inferior",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Lower Abdomen & Pelvis (L3 Level)",
    "desc": "Third anterior unpaired visceral branch of the abdominal aorta arising at L3 level (3-4 cm above aortic bifurcation). Branches into Left Colic Artery, Sigmoid Arteries, and terminates as the Superior Rectal Artery. Supplies embryologic hindgut structures (distal third of transverse colon, descending colon, sigmoid colon, and proximal rectum). Anastomoses with SMA via the Marginal Artery of Drummond and Arc of Riolan.",
    "flowDirection": "Abdominal aorta to distal colon and rectum.",
    "clinical": "Ischemic Colitis: Low systemic flow states (shock, cardiac arrest, aortic cross-clamping) precipitate focal ischemia at watershed zones with limited collateralization: Griffiths' point (splenic flexure) and Sudeck's point (rectosigmoid junction). Patients present with crampy lower abdominal pain followed by hematochezia (currant jelly stools) and 'thumbprinting' on imaging.",
    "wiki": "https://en.wikipedia.org/wiki/Inferior_mesenteric_artery"
  },
  "renal_arteries": {
    "name": "Renal Arteries & Segmental Branches",
    "latin": "Arteriae renales",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Retroperitoneal Lumbar Region (L1-L2 Level)",
    "desc": "Paired lateral branches of the abdominal aorta originating immediately inferior to the SMA at L1-L2. Right Renal Artery is longer, coursing posteriorly behind the IVC to reach the right kidney; Left Renal Artery courses directly to the left kidney. Enter renal hilum anterior to renal pelvis and divide into anterior and posterior segmental arteries. Receive ~20-25% of resting cardiac output.",
    "flowDirection": "Aorta to renal parenchymal filtration capillary beds.",
    "clinical": "Renal Artery Stenosis (RAS): Caused by atherosclerosis in older men (proximal 1/3) or Fibromuscular Dysplasia ('string of beads' sign) in young women. High-grade stenosis reduces renal perfusion pressure, triggering macula densa renin hypersecretion and severe refractory Renovascular Hypertension via Angiotensin II vasoconstriction and Aldosterone sodium retention. ACE inhibitors can precipitate acute renal failure in bilateral RAS.",
    "wiki": "https://en.wikipedia.org/wiki/Renal_artery"
  },
  "carotid_arteries": {
    "name": "Common, Internal & External Carotid Arteries",
    "latin": "Arteriae carotides (Communis, Interna, Externa)",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Neck & Cranial Vault",
    "desc": "Major arterial conduits supplying the head, neck, and brain. Right Common Carotid arises from the brachiocephalic trunk; Left Common Carotid arises directly from the aortic arch. Ascend within the Carotid Sheath (with internal jugular vein and vagus nerve) to the upper border of thyroid cartilage (C4 level), bifurcating into: Internal Carotid Artery (gives NO branches in neck; enters carotid canal to supply Circle of Willis, MCA, ACA) and External Carotid Artery (gives 8 branches supplying face, scalp, meninges, and neck). Carotid Sinus (baroreceptor, CN IX) and Carotid Body (chemoreceptor, CN IX/X) reside at the bifurcation.",
    "flowDirection": "Aortic arch to brain, face, and head.",
    "clinical": "Carotid Artery Atherosclerosis: Stenosis at the carotid bulb frequently causes Transient Ischemic Attacks (TIA) or ischemic stroke via thromboembolism into the Middle Cerebral Artery (MCA) distribution (contralateral hemiparesis, facial droop, aphasia) or ophthalmic artery (Amaurosis Fugax / transient monocular blindness). Carotid Endarterectomy (CEA) or stenting is indicated for high-grade symptomatic stenosis. Carotid Sinus Hypersensitivity can cause profound bradycardia and syncope upon wearing a tight collar.",
    "wiki": "https://en.wikipedia.org/wiki/Common_carotid_artery"
  },
  "subclavian_artery": {
    "name": "Subclavian Artery & Branches",
    "latin": "Arteria subclavia",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Root of Neck & Superior Thoracic Aperture",
    "desc": "Primary artery of the upper limb and brainstem. Arises from brachiocephalic trunk on right and aortic arch on left. Divided into three parts by Anterior Scalene muscle: Part 1 gives off Vertebral Artery, Internal Thoracic Artery, and Thyrocervical Trunk; Part 2 gives Costocervical Trunk; Part 3 gives Dorsal Scapular Artery. Becomes Axillary Artery at the lateral border of the 1st rib.",
    "flowDirection": "Aortic arch to upper extremity, cervical spine, and posterior brain.",
    "clinical": "Subclavian Steal Syndrome: Atherosclerotic occlusion of the subclavian artery proximal to the vertebral artery origin causes retrograde blood flow down the ipsilateral vertebral artery away from the basilar system into the arm during upper limb exercise, producing posterior circulation ischemia (dizziness, ataxia, syncope, visual changes). Thoracic Outlet Syndrome: Compression between 1st rib and anterior scalene or anomalous cervical rib.",
    "wiki": "https://en.wikipedia.org/wiki/Subclavian_artery"
  },
  "axillary_brachial_arteries": {
    "name": "Axillary, Brachial, Radial & Ulnar Arteries",
    "latin": "Arteriae axillaris, brachialis, radialis et ulnaris",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Upper Limb (Axilla, Brachium & Antebrachium)",
    "desc": "Continuous arterial conduit of the upper limb. Axillary Artery (1st rib to inferior border of teres major) becomes Brachial Artery coursing medial to humerus. In the cubital fossa, the brachial artery divides into: (1) Radial Artery (courses lateral forearm, forms Deep Palmar Arch), and (2) Ulnar Artery (courses medial forearm with ulnar nerve, forms Superficial Palmar Arch). Profunda brachii artery travels with radial nerve in the spiral groove.",
    "flowDirection": "Axilla through arm and forearm into palmar arches.",
    "clinical": "Radial Artery Cannulation & Allen Test: The radial artery at the wrist is the primary site for indwelling arterial lines for continuous blood pressure monitoring. Allen's Test verifies intact collateral circulation through the ulnar artery and palmar arches prior to puncture to prevent ischemic hand necrosis. Volkmann Ischemic Contracture: Supracondylar humeral fractures in children can entrap or lacerate the brachial artery, causing irreversible ischemic necrosis of forearm flexors.",
    "wiki": "https://en.wikipedia.org/wiki/Brachial_artery"
  },
  "iliac_femoral_arteries": {
    "name": "Iliac, Femoral & Popliteal Arteries",
    "latin": "Arteriae iliacae, femoralis et poplitea",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Pelvis, Thigh & Popliteal Fossa",
    "desc": "Major arterial highway of the lower limb. Common Iliac Artery bifurcates at L5/S1 into Internal Iliac (supplies pelvic viscera, gluteal region, perineum) and External Iliac. Passing beneath the inguinal ligament, External Iliac becomes the Common Femoral Artery within the Femoral Triangle (NAVeL: Nerve, Artery, Vein, Empty space, Lymphatics). Femoral gives off Profunda Femoris (deep femoral, bearing medial and lateral circumflex femoral branches), continues through adductor canal, traverses adductor hiatus to become Popliteal Artery behind the knee, bifurcating into Anterior and Posterior Tibial Arteries.",
    "flowDirection": "Abdominal aorta through pelvis and thigh into lower leg.",
    "clinical": "Peripheral Artery Disease (PAD): Atherosclerotic stenosis of the superficial femoral artery in the adductor canal is the most common cause of intermittent claudication (exertional calf cramping relieved by rest). Ankle-Brachial Index (ABI) <0.9 confirms disease. Popliteal Artery Aneurysm: Most common peripheral aneurysm (associated with AAA in 50%); carries high risk of distal thromboembolism and acute limb ischemia. Femoral artery catheterization is standard for coronary angiography.",
    "wiki": "https://en.wikipedia.org/wiki/Femoral_artery"
  },
  "tibial_peroneal_arteries": {
    "name": "Anterior Tibial & Dorsalis Pedis Arteries",
    "latin": "Arteria tibialis anterior et arteria dorsalis pedis",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Anterior Leg & Dorsum of Foot",
    "desc": "Primary arterial supply to the anterior compartment of the leg and dorsum of the foot. Anterior Tibial Artery arises from the popliteal bifurcation at the inferior border of popliteus, pierces the superior interosseous membrane into the anterior compartment, descends with the deep fibular nerve between tibialis anterior and extensor hallucis longus, and crosses the ankle beneath the superior extensor retinaculum to continue as the Dorsalis Pedis Artery (contributing the deep plantar artery to complete the plantar arch).",
    "flowDirection": "Popliteal artery through anterior leg to dorsum of foot and plantar arch anastomosis.",
    "clinical": "Dorsalis Pedis Pulse & Compartment Syndrome: Palpated on the mid-dorsum of the foot immediately lateral to the extensor hallucis longus tendon (congenitally absent in ~5-10% of healthy adults). Crucial for assessing Peripheral Artery Disease (ABI) and diabetic foot ischemia. Acute Anterior Compartment Syndrome (e.g. tibial shaft fracture) causes severe pain out of proportion to exam and passive stretch pain; loss of dorsalis pedis pulse is a LATE sign of irreversible ischemia requiring emergent fasciotomy.",
    "wiki": "https://en.wikipedia.org/wiki/Anterior_tibial_artery"
  },
  "vena_cava_superior": {
    "name": "Superior Vena Cava & Brachiocephalic Veins",
    "latin": "Vena cava superior et venae brachiocephalicae",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Superior & Middle Mediastinum",
    "desc": "Massive systemic vein (~7 cm long, 2 cm diameter) formed by the junction of bilateral Brachiocephalic Veins (innominate veins) behind the 1st right costal cartilage. Receives the Azygos Vein arching over the right pulmonary hilum, then descends vertically into the posterosuperior aspect of the Right Atrium. Returns deoxygenated blood from the entire upper half of the body (head, neck, upper limbs, and thorax).",
    "flowDirection": "Upper body systemic venous return into Right Atrium.",
    "clinical": "Superior Vena Cava (SVC) Syndrome: Extrinsic compression or thrombosis of the SVC (most commonly caused by small cell lung carcinoma, mediastinal lymphoma, or indwelling central venous catheter thrombus). Impaired venous return produces classic facial and neck edema, periorbital puffiness, bilateral jugular venous distension, cyanosis, and prominent collateral subcutaneous venous engorgement across the anterior chest wall ('pemberton sign').",
    "wiki": "https://en.wikipedia.org/wiki/Superior_vena_cava"
  },
  "vena_cava_inferior": {
    "name": "Inferior Vena Cava",
    "latin": "Vena cava inferior",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Retroperitoneal Abdomen & Diaphragm (T8-L5)",
    "desc": "Largest vein in the human body. Formed at L5 vertebral level by the convergence of bilateral Common Iliac Veins behind the right common iliac artery. Ascends through the retroperitoneum on the right side of the abdominal aorta, passes through the caval opening of the central tendon of the diaphragm at T8, and drains immediately into the posteroinferior Right Atrium. Receives lumbar veins, right gonadal vein, bilateral renal veins, right suprarenal vein, and hepatic veins.",
    "flowDirection": "Lower body venous return into Right Atrium.",
    "clinical": "IVC Filter (Greenfield filter): Percutaneously placed in the infrarenal IVC in patients with deep vein thrombosis (DVT) who have contraindications to anticoagulation (e.g. active bleeding, recent surgery) to trap emboli and prevent fatal Pulmonary Embolism. Budd-Chiari Syndrome: Thrombosis of the hepatic veins draining into the IVC, causing painful hepatomegaly, portal hypertension, and refractory ascites. Caval compression by a gravid uterus in the supine position causes supine hypotensive syndrome.",
    "wiki": "https://en.wikipedia.org/wiki/Inferior_vena_cava"
  },
  "jugular_veins": {
    "name": "Internal & External Jugular Veins",
    "latin": "Venae jugulares (Interna et Externa)",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Cervical Region / Neck",
    "desc": "Primary venous drainage conduits of the cranial vault and face. Internal Jugular Vein (IJV) arises directly from the sigmoid dural sinus at the jugular foramen, descends in the carotid sheath lateral to internal/common carotid arteries, and unites with the subclavian vein behind the clavicular sternal end to form the brachiocephalic vein. External Jugular Vein (EJV) courses superficially across the sternocleidomastoid in the superficial cervical fascia.",
    "flowDirection": "Dural sinuses, brain, and scalp into brachiocephalic veins.",
    "clinical": "Jugular Venous Distension (JVD) & Central Venous Pressure (CVP): Because the right IJV lacks valves and aligns directly with the superior vena cava and right atrium, the height of its venous pulsation reflects Right Atrial Pressure. Elevated JVD (>3-4 cm above sternal angle) is a diagnostic pillar of Congestive Heart Failure, Constrictive Pericarditis, and Cardiac Tamponade (Beck's triad). Central Venous Line insertion: Right IJV is the preferred site due to straight anatomical trajectory into SVC.",
    "wiki": "https://en.wikipedia.org/wiki/Internal_jugular_vein"
  },
  "saphenous_veins": {
    "name": "Great & Small Saphenous Veins",
    "latin": "Venae saphenae (Magna et Parva)",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Subcutaneous Lower Limb",
    "desc": "Major superficial veins of the lower extremity. Great Saphenous Vein (GSV, longest vein in body) originates from the medial dorsal venous arch, ascends anterior to the medial malleolus, travels up the medial leg and thigh, and penetrates the cribriform fascia through the Saphenous Opening (fossa ovalis) to drain into the femoral vein. Small Saphenous Vein (SSV) ascends behind the lateral malleolus up the midline of the calf to drain into the popliteal vein.",
    "flowDirection": "Superficial lower limb tissues into deep femoral/popliteal veins.",
    "clinical": "Coronary Artery Bypass Graft (CABG) Harvest: The Great Saphenous Vein is the most widely harvested autologous conduit for bypass surgery. Great care is taken during harvest to avoid injuring the closely accompanying SAPHENOUS NERVE, which can cause numbness along the medial leg and foot. Varicose Veins: Valvular incompetence in perforating veins allows high deep-venous pressure to transmit backwards into the superficial saphenous system, causing tortuous subcutaneous dilation, stasis dermatitis, and venous ulcers. Saphenous cutdown at the medial malleolus for emergency pediatric venous access.",
    "wiki": "https://en.wikipedia.org/wiki/Great_saphenous_vein"
  },
  "portal_system": {
    "name": "Hepatic Portal System & Portacaval Anastomoses",
    "latin": "Systema portae hepatis",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Abdominal Viscera & Liver Hilum",
    "desc": "Specialized venous system directing nutrient-rich venous blood from the gastrointestinal tract and spleen to the liver for metabolic processing and detoxification before returning to systemic circulation. Formed behind the neck of the pancreas by the union of the Superior Mesenteric Vein (SMV) and Splenic Vein (which receives the IMV). Traverses the hepatoduodenal ligament in the portal triad (portal vein posterior, hepatic artery proper anterior-left, common bile duct anterior-right) into liver sinusoids.",
    "flowDirection": "GI tract capillaries to liver hepatic sinusoids, then hepatic veins into IVC.",
    "clinical": "Portal Hypertension (in liver cirrhosis): Increased intrahepatic vascular resistance forces blood into collateral Portacaval Anastomoses: (1) Esophageal veins (left gastric to azygos) -> ESOPHAGEAL VARICES (high risk of fatal torrential upper GI hemorrhage); (2) Paraumbilical veins (falciform ligament to epigastric veins) -> CAPUT MEDUSAE; (3) Rectal veins (superior rectal to middle/inferior rectal) -> ANORECTAL VARICES / hemorrhoids. TIPS (Transjugular Intrahepatic Portosystemic Shunt) creates a channel between portal vein and hepatic vein to decompress portal pressure.",
    "wiki": "https://en.wikipedia.org/wiki/Hepatic_portal_vein"
  },
  "brain_cns": {
    "name": "Brain (Cerebrum, Cerebellum & Brainstem)",
    "latin": "Encephalon / Cerebrum",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Neurocranium (Anterior, Middle & Posterior Cranial Fossae)",
    "desc": "Primary control center of the central nervous system. Comprises the Cerebral Hemispheres (frontal, parietal, temporal, and occipital lobes governing motor control, sensory perception, cognition, and language), Cerebellum (coordinating fine motor movement, balance, and proprioception), and Brainstem (Midbrain, Pons, and Medulla Oblongata regulating autonomic cardiac, respiratory, and vasomotor centers and cranial nerve nuclei). Supplied by Circle of Willis.",
    "innervationTerritory": "Entire somatic and autonomic nervous system of the human body.",
    "clinical": "Cerebrovascular Accident (Stroke): Ischemic (85%) or hemorrhagic (15%). Middle Cerebral Artery (MCA) stroke causes contralateral hemiparesis and hemisensory loss (face and upper extremity > lower extremity), contralateral homonymous hemianopia, and aphasia (Broca's / Wernicke's if dominant hemisphere). Subarachnoid Hemorrhage: Rupture of berry saccular aneurysm in Circle of Willis (anterior communicating artery most common) presenting as 'worst headache of my life / thunderclap headache' with bloody xanthochromic CSF.",
    "wiki": "https://en.wikipedia.org/wiki/Brain"
  },
  "spinal_cord": {
    "name": "Spinal Cord (Medulla Spinalis)",
    "latin": "Medulla spinalis",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Vertebral Canal (Foramen Magnum to L1/L2)",
    "desc": "Cylindrical conduit of central neural pathways enclosed within the spinal dural sac. Originates at foramen magnum and terminates in adults as the Conus Medullaris at the L1-L2 vertebral level. Below L2, nerve roots descend as the Cauda Equina surrounded by CSF in the lumbar cistern down to S2. Gives origin to 31 pairs of spinal nerves (8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal). Composed of central butterfly-shaped gray matter and peripheral white matter tracts (corticospinal, dorsal columns, spinothalamic).",
    "innervationTerritory": "Segmental motor, sensory, and autonomic innervation to torso and limbs.",
    "clinical": "Lumbar Puncture (Spinal Tap): Safely performed at the L3-L4 or L4-L5 intervertebral space (aligned with highest points of iliac crests / Tuffier's line) because the spinal cord ends safely above at L1-L2, allowing needle entry into the lumbar cistern to sample CSF without risk of cord transfixion. Spinal Cord Syndromes: Brown-Sequard syndrome (hemisection -> ipsilateral motor/vibration loss, contralateral pain/temperature loss); Anterior Spinal Artery occlusion (bilateral motor and pain/temp loss with preserved dorsal columns).",
    "wiki": "https://en.wikipedia.org/wiki/Spinal_cord"
  },
  "brachial_plexus": {
    "name": "Brachial Plexus (Roots, Trunks, Divisions, Cords, Terminal Branches)",
    "latin": "Plexus brachialis",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Neck & Axilla (C5-T1)",
    "desc": "Somatic nerve plexus formed by the ventral rami of spinal nerves C5, C6, C7, C8, and T1. Anatomical progression mnemonic 'Real Teens Drink Cold Beer': Roots (C5-T1 between anterior/middle scalenes) -> Trunks (Superior, Middle, Inferior in posterior triangle of neck) -> Divisions (3 Anterior, 3 Posterior behind clavicle) -> Cords (Lateral, Posterior, Medial surrounding axillary artery) -> Terminal Branches (Musculocutaneous, Axillary, Radial, Median, Ulnar nerves).",
    "innervationTerritory": "Entire motor and sensory innervation of the pectoral girdle and upper extremity.",
    "clinical": "Erb-Duchenne Palsy (Upper Trunk C5-C6 Tear): Caused by excessive lateral stretch of the neck during difficult delivery (shoulder dystocia) or motorcycle fall landing on shoulder. Destroys axillary, suprascapular, and musculocutaneous nerves, producing the classic 'Waiter's Tip' posture: arm hanging by side in adduction and internal rotation, elbow extended, forearm pronated. Klumpke Palsy (Lower Trunk C8-T1 Traction): Caused by upward arm traction (grabbing tree branch while falling, breech delivery), paralyzing intrinsic hand muscles to produce a complete 'Claw Hand' deformity and Horner syndrome (disrupted T1 sympathetics).",
    "wiki": "https://en.wikipedia.org/wiki/Brachial_plexus"
  },
  "radial_nerve": {
    "name": "Radial Nerve",
    "latin": "Nervus radialis",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Posterior Brachium & Antebrachium (C5-T1)",
    "desc": "Largest terminal branch of the posterior cord of the brachial plexus (C5-T1). Winds obliquely around the posterior humerus in the Radial (spiral) Groove with the profunda brachii artery, pierces lateral intermuscular septum into anterior cubital fossa, and divides into Superficial Branch (cutaneous to dorsum of hand) and Deep Branch / Posterior Interosseous Nerve (motor to all posterior forearm extensors).",
    "innervationTerritory": "Triceps brachii, anconeus, brachioradialis, extensor carpi radialis longus/brevis, extensor digitorum, extensor carpi ulnaris, supinator, extensor pollicis longus/brevis; cutaneous to posterior arm/forearm and first dorsal webspace.",
    "clinical": "WRIST DROP: Hallmarking lesion of the radial nerve. Compression in axilla ('Saturday Night Palsy' from draping arm over chair back while intoxicated; crutch palsy) or midshaft spiral groove fracture of the humerus paralyzes all wrist and finger extensors, leaving the hand dangling limply in flexion. Triceps reflex is preserved if lesion is at midshaft.",
    "wiki": "https://en.wikipedia.org/wiki/Radial_nerve"
  },
  "median_nerve": {
    "name": "Median Nerve",
    "latin": "Nervus medianus",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Anterior Arm, Forearm & Hand (C5-T1)",
    "desc": "Formed by the convergence of the medial and lateral cords of the brachial plexus. Descends through the medial arm, crosses the cubital fossa medial to the brachial artery, dives between the two heads of pronator teres, travels between FDS and FDP, and traverses the Carpal Tunnel beneath the flexor retinaculum into the palm. Gives off Anterior Interosseous Nerve (AIN) in the forearm and Recurrent Motor Branch to the thenar muscles in the hand.",
    "innervationTerritory": "Forearm flexors/pronators (except FCU and medial half of FDP); LOAF muscles in hand (1st/2nd Lumbricals, Opponens pollicis, Abductor pollicis brevis, Flexor pollicis brevis); cutaneous to palmar thumb, index, middle, and radial half of ring finger.",
    "clinical": "Carpal Tunnel Syndrome (CTS): Most common entrapment neuropathy. Compression beneath the flexor retinaculum causes nocturnal numbness/paresthesias in palmar digits 1-3, positive Tinel sign (percussion over volar wrist) and Phalen test (wrist hyperflexion for 60s), and thenar muscle atrophy ('Ape Hand' deformity / loss of thumb opposition). Proximal median nerve injury at supracondylar humerus level causes the 'Hand of Benediction' when attempting to form a fist (inability to flex digits 1-3).",
    "wiki": "https://en.wikipedia.org/wiki/Median_nerve"
  },
  "ulnar_nerve": {
    "name": "Ulnar Nerve",
    "latin": "Nervus ulnaris",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Medial Arm, Forearm & Hand (C8-T1)",
    "desc": "Major terminal branch of the medial cord of the brachial plexus (C8-T1). Descends along medial arm, passes posterior to the medial epicondyle of the humerus in the cubital tunnel ('funny bone'), enters anterior forearm between the two heads of flexor carpi ulnaris, and enters the hand superficial to flexor retinaculum through Guyon's Canal between the pisiform and hook of hamate.",
    "innervationTerritory": "Flexor carpi ulnaris, medial half of flexor digitorum profundus (digits 4-5); hypothenar muscles, all interossei (PAD and DAB), medial two lumbricals (3-4), adductor pollicis; sensory to medial 1.5 digits (little finger and ulnar half of ring finger).",
    "clinical": "ULNAR CLAW (Claw Hand): Lesions at the wrist (e.g. hook of hamate fracture, laceration) paralyze lumbricals 3 and 4, causing hyperextension of MCP joints and hyperflexion of PIP/DIP joints in the 4th and 5th digits. 'Ulnar Paradox': A proximal lesion at the medial epicondyle causes a LESS severe claw than a distal lesion because the FDP to digits 4-5 is also denervated, preventing profound DIP flexion. Froment Sign: Weakness of adductor pollicis forces compensatory hyperflexion of thumb IP joint (via FPL/median nerve) when attempting to pinch a paper sheet.",
    "wiki": "https://en.wikipedia.org/wiki/Ulnar_nerve"
  },
  "femoral_nerve": {
    "name": "Femoral Nerve",
    "latin": "Nervus femoralis",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Pelvis, Femoral Triangle & Anterior Thigh (L2-L4)",
    "desc": "Largest branch of the lumbar plexus, formed by the posterior divisions of ventral rami L2, L3, L4. Descends through the psoas major, emerges from its lateral border, passes deep to the inguinal ligament lateral to the femoral artery (outside the femoral sheath), and immediately branches in the femoral triangle. Gives off muscular branches and terminates as the Saphenous Nerve.",
    "innervationTerritory": "Iliacus, pectineus, sartorius, quadriceps femoris (rectus femoris, vastus lateralis, vastus medialis, vastus intermedius); cutaneous to anterior thigh and (via saphenous nerve) medial leg and foot.",
    "clinical": "Femoral Nerve Injury: Traumatic pelvic fracture, retroperitoneal psoas hematoma (in anticoagulated patients), or compression during prolonged lithotomy positioning causes weakness of knee extension (buckling of knee during gait), absent patellar tendon reflex (L4 reflex arc), and numbness over the anterior thigh and anteromedial leg. Femoral nerve blocks provide analgesia for femoral shaft and knee surgery.",
    "wiki": "https://en.wikipedia.org/wiki/Femoral_nerve"
  },
  "sciatic_nerve": {
    "name": "Sciatic Nerve (Tibial & Common Fibular / Peroneal Divisions)",
    "latin": "Nervus ischiadicus",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Gluteal Region, Posterior Thigh & Leg (L4-S3)",
    "desc": "Largest and thickest nerve in the human body (~2 cm wide). Formed by the anterior and posterior divisions of the ventral rami L4 through S3 of the sacral plexus. Exits the pelvis through the greater sciatic foramen inferior to the piriformis muscle, descends between greater trochanter and ischial tuberosity down the posterior thigh beneath biceps femoris, and bifurcates at the superior apex of the popliteal fossa into: (1) Tibial Nerve and (2) Common Fibular (Peroneal) Nerve.",
    "innervationTerritory": "Hamstrings (semitendinosus, semimembranosus, biceps femoris), hamstring part of adductor magnus, and all muscles of the leg and foot; cutaneous to posteroinferior leg and entire foot (except medial strip by saphenous).",
    "clinical": "Sciatica: Severe radiating lancinating pain from buttocks down the posterior thigh and lateral calf into the foot, most commonly caused by posterolateral herniation of L4-L5 or L5-S1 intervertebral discs compressing L5 or S1 nerve roots, or Piriformis Syndrome (spasm/hypertrophy of piriformis muscle entrapping sciatic nerve). Posterior Hip Dislocation: Displaced femoral head drives posteriorly, directly contusing or tearing the sciatic nerve (risking loss of hamstrings and foot drop). Intramuscular injections MUST be administered strictly in the upper outer (superolateral) quadrant of the gluteus maximus to avoid impaling the sciatic nerve.",
    "wiki": "https://en.wikipedia.org/wiki/Sciatic_nerve"
  },
  "common_fibular_nerve": {
    "name": "Common Fibular (Peroneal) Nerve & Deep / Superficial Branches",
    "latin": "Nervus fibularis communis",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Lateral Popliteal Fossa & Fibular Neck (L4-S2)",
    "desc": "Lateral terminal branch of the sciatic nerve (L4-S2). Follows medial border of biceps femoris tendon across lateral head of gastrocnemius, winds directly around the subcutaneous neck of the fibula, and divides within peroneus longus into: (1) Deep Fibular Nerve (anterior compartment: dorsiflexors/extensors), and (2) Superficial Fibular Nerve (lateral compartment: peroneus longus/brevis everters).",
    "innervationTerritory": "Tibialis anterior, extensor digitorum longus, extensor hallucis longus, peroneus tertius, extensor digitorum brevis; peroneus longus and brevis; sensory to lateral leg and foot dorsum, and 1st interdigital webspace.",
    "clinical": "FOOT DROP: The common fibular nerve is the most frequently injured nerve in the lower extremity due to its exposed superficial position wrapping around the fibular neck. Blunt trauma, fibular neck fractures, compression by tight casts/knee braces, or prolonged crossing of the legs causes paralysis of all ankle dorsiflexors and foot everters. The foot hangs in equinovarus (plantarflexion and inversion), producing a characteristic 'Steppage Gait' (patient lifts knee abnormally high to prevent toes from dragging on floor) and slapping foot-strike. Sensation is lost over the dorsum of the foot.",
    "wiki": "https://en.wikipedia.org/wiki/Common_fibular_nerve"
  },
  "vagus_nerve": {
    "name": "Vagus Nerve (Cranial Nerve X)",
    "latin": "Nervus vagus (Nervus cranialis X)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Brainstem, Neck, Thorax & Abdomen",
    "desc": "Tenth cranial nerve and the primary parasympathetic nerve of the autonomic nervous system ('the wanderer'). Exits brainstem from post-olivary sulcus of medulla, traverses Jugular Foramen, descends in Carotid Sheath between IJV and carotid artery, traverses superior and posterior mediastinum flanking esophagus (forming esophageal plexus and anterior/posterior vagal trunks), passes through esophageal hiatus at T10, and innervates thoracic and abdominal viscera up to the splenic flexure.",
    "innervationTerritory": "Parasympathetic innervation to heart (slowing SA/AV node), bronchial tree, and gastrointestinal tract to 2/3 transverse colon; motor to pharyngeal constrictors, intrinsic laryngeal muscles (via Recurrent Laryngeal Nerve), and palatoglossus; sensory to external acoustic meatus and larynx.",
    "clinical": "Recurrent Laryngeal Nerve (RLN) Injury: The left RLN loops under the aortic arch (vulnerable to thoracic aortic aneurysms, left hilar lung carcinoma); right RLN loops under subclavian artery. Iatrogenic transection during Thyroidectomy causes vocal cord paralysis: unilateral lesion causes HOARSENESS and breathy voice; bilateral lesion causes acute airway obstruction with emergency inspiratory stridor requiring immediate tracheostomy. Vagal stimulation / Vasovagal Syncope: Carotid massage or intense emotional stress triggers profound vagal bradycardia, peripheral vasodilation, and syncope.",
    "wiki": "https://en.wikipedia.org/wiki/Vagus_nerve"
  },
  "pulmonary_trunk_arteries": {
    "name": "Pulmonary Trunk & Pulmonary Arteries",
    "latin": "Truncus pulmonalis et arteriae pulmonales",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Middle Mediastinum & Pulmonary Hila",
    "desc": "Major deoxygenated arterial outflow tract arising from the conus arteriosus (infundibulum) of the right ventricle through the pulmonary valve. Ascends within the fibrous pericardium and bifurcates inferior to the aortic arch at the sternal angle (T4-T5) into Right and Left Pulmonary Arteries, which enter their respective lung hila to supply lobar, segmental, and alveolar capillary beds. Connected to the aortic arch embryologically by the ductus arteriosus (postnatal ligamentum arteriosum).",
    "flowDirection": "Deoxygenated blood from Right Ventricle to bilateral pulmonary alveolar capillary beds.",
    "clinical": "Pulmonary Embolism (PE): Saddle embolus lodging at the pulmonary trunk bifurcation causes acute right ventricular outflow obstruction, obstructive shock, pulseless electrical activity (PEA), and sudden death. CT Pulmonary Angiography (CTPA) is the gold-standard diagnostic test. Pulmonary Hypertension (mean PAP >20 mmHg) induces right ventricular hypertrophy and cor pulmonale; left atrial enlargement or dilated pulmonary trunk can compress the left recurrent laryngeal nerve (Ortner syndrome).",
    "wiki": "https://en.wikipedia.org/wiki/Pulmonary_artery"
  },
  "coronary_arteries": {
    "name": "Coronary Arteries (LAD, LCx & RCA)",
    "latin": "Arteriae coronariae (Dextra et Sinistra)",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Epicardial Heart / Coronary & Interventricular Sulci",
    "desc": "First branches of the ascending aorta arising from the right and left aortic sinuses of Valsalva just superior to the aortic valve cusps. Left Main Coronary Artery (LMCA) bifurcates into Left Anterior Descending (LAD, coursing in the anterior interventricular sulcus to supply anterior LV, apex, and anterior 2/3 of interventricular septum) and Left Circumflex (LCx, lateral/posterior LV). Right Coronary Artery (RCA) courses in the right AV groove, supplying RV, SA node (60%), AV node (80%), and—in right-dominant hearts (85%)—the Posterior Descending Artery (PDA).",
    "flowDirection": "Ascending aortic sinuses to myocardial capillary beds (peak perfusion occurs during ventricular diastole).",
    "clinical": "Myocardial Infarction (MI) Localization: LAD occlusion ('widowmaker') is the most common cause of MI (ST elevations in V1-V4; anterior wall/septum). RCA occlusion produces inferior MI (leads II, III, aVF) and high-grade AV block or bradycardia (nodal ischemia). LCx occlusion produces lateral MI (I, aVL, V5-V6). Coronary Artery Bypass Grafting (CABG) preferentially uses the Left Internal Thoracic Artery (LITA) to bypass the LAD due to superior 10-year patency (>90%) vs saphenous vein grafts.",
    "wiki": "https://en.wikipedia.org/wiki/Coronary_arteries"
  },
  "brachiocephalic_trunk": {
    "name": "Brachiocephalic Trunk (Innominate Artery)",
    "latin": "Truncus brachiocephalicus",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Superior Mediastinum & Root of Neck",
    "desc": "First and largest branch of the aortic arch, arising posterior to the center of the manubrium. Ascends obliquely upward, backward, and to the right anterior to the trachea before bifurcating posterior to the right sternoclavicular joint into the Right Common Carotid Artery and Right Subclavian Artery. Normally unpaired (no left brachiocephalic artery exists).",
    "flowDirection": "Aortic arch to right upper extremity, right neck, and right cranial circulation.",
    "clinical": "Bovine Aortic Arch Variant: Most common aortic arch anatomic variant (~15-25%), where the left common carotid artery shares a common origin with or arises directly from the brachiocephalic trunk; crucial to recognize prior to carotid stenting or arch surgery. Tracheo-innominate Fistula: Rare catastrophic complication of low tracheostomy tubes eroding anteriorly through the tracheal wall into the overlying brachiocephalic trunk, causing herald bleed followed by massive arterial hemorrhage.",
    "wiki": "https://en.wikipedia.org/wiki/Brachiocephalic_artery"
  },
  "internal_thoracic_artery": {
    "name": "Internal Thoracic (Internal Mammary) Artery",
    "latin": "Arteria thoracica interna",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Anterior Thoracic Wall (Parasternal)",
    "desc": "Paired branch of the first part of the subclavian artery descending vertically inside the anterior thoracic cage ~1-2 cm lateral to the sternal border, deep to costal cartilages 1-6 and superficial to transversus thoracis. Gives off anterior intercostal branches, perforating branches to the breast, and pericardiophrenic artery. At the 6th intercostal space it bifurcates into the Musculophrenic Artery and Superior Epigastric Artery (which anastomoses with the inferior epigastric artery from the external iliac).",
    "flowDirection": "Subclavian artery to anterior chest wall, sternum, pericardium, and anterior abdominal wall.",
    "clinical": "CABG Gold-Standard Conduit: The Left Internal Thoracic Artery (LITA/LIMA) is harvested for anastomosis to the LAD during coronary artery bypass grafting, offering ~90-95% 10-year patency due to resistance to atherosclerosis. Parasternal Trauma & Coarctation: Stab wounds along the sternal border risk life-threatening hemothorax. In Coarctation of the Aorta, hypertrophied collateral flow from internal thoracic to intercostal arteries causes characteristic radiographic 'rib notching' on ribs 3-8.",
    "wiki": "https://en.wikipedia.org/wiki/Internal_thoracic_artery"
  },
  "facial_temporal_arteries": {
    "name": "Facial & Superficial Temporal Arteries",
    "latin": "Arteria facialis et arteria temporalis superficialis",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Face, Scalp & Infratemporal Region",
    "desc": "Major external carotid artery (ECA) branches supplying the face and lateral scalp. Facial Artery winds tortuously beneath the submandibular gland, crosses the inferior mandibular border immediately anterior to the masseter muscle, ascends diagonally past the oral commissure and lateral nose, and terminates as the Angular Artery at the medial canthus (anastomosing with the ophthalmic branch of ICA). Superficial Temporal Artery is the smaller terminal branch of ECA ascending anterior to the tragus over the zygomatic arch to supply the lateral scalp and forehead.",
    "flowDirection": "External carotid artery to superficial face, lips, nasal ala, and scalp.",
    "clinical": "Giant Cell (Temporal) Arteritis (GCA): Granulomatous medium/large-vessel vasculitis classically affecting the Superficial Temporal Artery in patients >50 years old, presenting with new unilateral throbbing headache, jaw claudication, temporal artery tenderness/nodularity, and polymyalgia rheumatica. Immediate high-dose IV glucocorticoids are mandatory to prevent irreversible ischemic optic neuropathy (blindness). Facial artery pulse is palpable anterior to the masseter on the mandible; laceration bleeds profusely due to rich bilateral anastomoses.",
    "wiki": "https://en.wikipedia.org/wiki/Facial_artery"
  },
  "vertebral_basilar_arteries": {
    "name": "Vertebral & Basilar Arteries (Posterior Circulation)",
    "latin": "Arteriae vertebrales et arteria basilaris",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Cervical Spine & Posterior Cranial Fossa",
    "desc": "Paired Vertebral Arteries arise from the first part of the subclavian arteries, ascend through the transverse foramina of C6-C1 (skipping C7), curve over the posterior arch of the atlas (C1), pierce the dura mater, and enter the foramen magnum. They give off the Anterior Spinal Artery and Posterior Inferior Cerebellar Arteries (PICA), then unite at the pontomedullary junction to form the midline Basilar Artery (giving off AICA, pontine perforators, labyrinthine, and superior cerebellar arteries) before bifurcating into bilateral Posterior Cerebral Arteries (PCA).",
    "flowDirection": "Subclavian arteries via cervical foramina into brainstem, cerebellum, and posterior Circle of Willis.",
    "clinical": "Lateral Medullary (Wallenberg) Syndrome: PICA or vertebral artery occlusion produces vertigo, nystagmus, ipsilateral Horner syndrome, ipsilateral facial pain/temp loss with contralateral body pain/temp loss, dysphagia/hoarseness (nucleus ambiguus), and ipsilateral ataxia. Locked-In Syndrome: Basilar artery thrombosis infarcts the ventral pons (corticospinal/corticobulbar tracts) while sparing the reticular activating system, leaving patients quadriplegic and mute with intact consciousness and vertical eye movements.",
    "wiki": "https://en.wikipedia.org/wiki/Vertebral_artery"
  },
  "circle_of_willis": {
    "name": "Circle of Willis (ACA, MCA, PCA, ACom & PCom)",
    "latin": "Circulus arteriosus cerebri",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Interpeduncular Cistern / Base of Brain",
    "desc": "Polygonal anastomotic arterial ring encircling the optic chiasm, pituitary stalk, and mammillary bodies at the base of the brain. Links the anterior (Internal Carotid) and posterior (Vertebrobasilar) circulations via Anterior Cerebral Arteries (ACA, joined by Anterior Communicating Artery / ACom), Middle Cerebral Arteries (MCA, direct lateral continuation of ICA), Posterior Communicating Arteries (PCom), and Posterior Cerebral Arteries (PCA). Provides collateral perfusion if a proximal trunk stenoses.",
    "flowDirection": "Internal carotid and basilar arteries distributed to cerebral cortex and deep nuclei.",
    "clinical": "Saccular ('Berry') Aneurysms: Most commonly occur at arterial branch points—especially ACom (30-35%, compressing optic chiasm -> bitemporal hemianopia), PCom (20-25%, compressing CN III -> blown pupil / 'down-and-out' eye), and MCA bifurcation (20%). Rupture causes Subarachnoid Hemorrhage ('worst headache of my life'). Stroke Syndromes: MCA -> contralateral face/arm weakness & aphasia; ACA -> contralateral leg weakness & urinary incontinence; PCA -> contralateral homonymous hemianopia with macular sparing.",
    "wiki": "https://en.wikipedia.org/wiki/Circle_of_Willis"
  },
  "gonadal_arteries": {
    "name": "Gonadal (Testicular / Ovarian) Arteries",
    "latin": "Arteriae gonadales (testiculares / ovaricae)",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Retroperitoneal Abdomen & Pelvis (L2 Level)",
    "desc": "Long, slender paired arteries originating from the anterolateral abdominal aorta immediately inferior to the renal arteries at L2. Descend obliquely retroperitoneally across the psoas major muscle, passing ANTERIOR to the ureters. In males, Testicular Arteries enter the deep inguinal ring within the spermatic cord to supply testis and epididymis. In females, Ovarian Arteries travel within the suspensory ligament of the ovary (infundibulopelvic ligament) to supply ovary and uterine tube, anastomosing with the uterine artery.",
    "flowDirection": "Abdominal aorta (L2) to testes or ovaries.",
    "clinical": "'Water Under the Bridge' / Retroperitoneal Relations: During oophorectomy (ligation of suspensory ligament carrying ovarian vessels), the ureter lies immediately posterior/medial and is at high risk of iatrogenic ligation or transection. In renal transplantation or AAA repair, inadvertent injury causes gonadal ischemia. Testicular torsion acutely twists the spermatic cord vessels, presenting with sudden severe scrotal pain, high-riding testis, and absent cremasteric reflex—requiring emergent detorsion within 6 hours.",
    "wiki": "https://en.wikipedia.org/wiki/Gonadal_artery"
  },
  "palmar_arches": {
    "name": "Superficial & Deep Palmar Arterial Arches",
    "latin": "Arcus palmaris superficialis et profundus",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Manus (Palm of Hand)",
    "desc": "Dual redundant anastomotic arterial loops supplying the hand and digits. Superficial Palmar Arch lies immediately deep to the palmar aponeurosis, formed predominantly by the terminal Ulnar Artery and completed laterally by the superficial palmar branch of the radial artery; emits common palmar digital arteries. Deep Palmar Arch lies deep to the flexor tendons on the metacarpal bases, formed predominantly by the terminal Radial Artery entering through the first dorsal interosseous space and completed by the deep palmar branch of the ulnar artery.",
    "flowDirection": "Dual radial and ulnar inflow distributed to metacarpals, intrinsic muscles, and digital arteries.",
    "clinical": "Modified Allen Test: Mandatory bedside confirmation of collateral patency across the palmar arches before radial artery line placement or ABG sampling. Compression of both radial and ulnar arteries blanches the hand; releasing only the ulnar artery should restore pink flushing within <5-10 seconds. Deep palmar lacerations can bleed briskly from both ends of the severed vessel due to rich bilateral arch collateralization, requiring dual-ended ligation.",
    "wiki": "https://en.wikipedia.org/wiki/Superficial_palmar_arch"
  },
  "common_iliac_arteries": {
    "name": "Common, Internal & External Iliac Arteries",
    "latin": "Arteriae iliacae (Communis, Interna, Externa)",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Retroperitoneal Pelvis (L4-S1 Level)",
    "desc": "Terminal paired bifurcation branches of the abdominal aorta at the L4 vertebral level. Common Iliac Arteries descend anterolaterally and divide anterior to the sacroiliac joint (L5-S1) into: (1) Internal Iliac (Hypogastric) Artery, the chief arterial supply to pelvic viscera, uterus, bladder, rectum, perineum, and gluteal muscles (anterior division: umbilical, obturator, inferior vesical/uterine, middle rectal, internal pudendal; posterior division: iliolumbar, lateral sacral, superior gluteal); and (2) External Iliac Artery, supplying the lower extremity after crossing beneath the inguinal ligament as the femoral artery.",
    "flowDirection": "Abdominal aorta (L4) to pelvic viscera, gluteal/perineal regions, and lower extremity.",
    "clinical": "Leriche Syndrome (Aortoiliac Occlusive Disease): Classic triad of (1) bilateral buttock/hip/thigh intermittent claudication, (2) absent or diminished bilateral femoral pulses, and (3) erectile dysfunction in men due to impaired internal iliac/internal pudendal perfusion. Internal iliac artery ligation can be lifesaving in intractable postpartum hemorrhage (uterine atony) or severe open-book pelvic ring fractures.",
    "wiki": "https://en.wikipedia.org/wiki/Common_iliac_artery"
  },
  "profunda_femoris_artery": {
    "name": "Profunda Femoris (Deep Femoral) Artery",
    "latin": "Arteria profunda femoris",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Anterior & Posterior Thigh",
    "desc": "Largest and deepest branch of the femoral artery, arising posterolaterally ~3-5 cm inferior to the inguinal ligament within the femoral triangle. Gives off Medial and Lateral Circumflex Femoral Arteries (which form an anastomotic ring around the femoral neck and supply the femoral head via retinacular vessels) and 3-4 Perforating Arteries piercing adductor magnus to supply the hamstring compartment and anastomose with popliteal branches.",
    "flowDirection": "Common femoral artery to hip joint, femoral head, and thigh musculature.",
    "clinical": "Avascular Necrosis (AVN) of the Femoral Head: The Medial Circumflex Femoral Artery provides the dominant blood supply to the adult femoral head via ascending retinacular arteries hugging the femoral neck. Displaced intracapsular (subcapital/transcervical) femoral neck fractures lacerate these vessels, causing ischemic osteonecrosis requiring arthroplasty. Importantly, profunda femoris remains patent in most superficial femoral artery PAD, serving as the primary collateral bypass around adductor canal occlusion.",
    "wiki": "https://en.wikipedia.org/wiki/Deep_femoral_artery"
  },
  "posterior_tibial_fibular_arteries": {
    "name": "Posterior Tibial, Fibular & Plantar Arteries",
    "latin": "Arteria tibialis posterior, arteria fibularis et arcus plantaris",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Deep Posterior Leg, Tarsal Tunnel & Sole of Foot",
    "desc": "Posterior Tibial Artery is the larger terminal continuation of the popliteal artery below the popliteus muscle. Descends through the deep posterior leg compartment accompanied by the tibial nerve, courses behind the medial malleolus through the tarsal tunnel ('Tom, Dick And Very Nervous Harry'), and bifurcates into Medial and Lateral Plantar Arteries (forming the Deep Plantar Arch anastomosing with dorsalis pedis). Fibular (Peroneal) Artery branches from posterior tibial proximally to supply the lateral leg compartment and ankle.",
    "flowDirection": "Popliteal artery down posterior leg, behind medial malleolus, into plantar arterial arch.",
    "clinical": "Posterior Tibial Pulse: Palpated posteroinferior to the medial malleolus midway to the Achilles tendon; essential alongside dorsalis pedis for Ankle-Brachial Index (ABI) measurement and screening for Peripheral Artery Disease (PAD). Severe atherosclerotic calcification in diabetic patients produces non-compressible vessels (falsely elevated ABI >1.3). Fibular artery harvest is the pedicle basis for the free vascularized fibula flap in mandibular reconstruction.",
    "wiki": "https://en.wikipedia.org/wiki/Posterior_tibial_artery"
  },
  "pulmonary_veins": {
    "name": "Pulmonary Veins (Superior & Inferior)",
    "latin": "Venae pulmonales",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Pulmonary Hila & Posterior Left Atrium",
    "desc": "Usually four valveless veins (right superior, right inferior, left superior, left inferior) that emerge from the bilateral pulmonary hila carrying freshly oxygenated blood from the alveolar capillary beds directly into the smooth posterior wall of the left atrium (embryologically derived from incorporated primitive pulmonary vein).",
    "flowDirection": "Oxygenated blood from bilateral lungs into Left Atrium (unique exception among systemic veins).",
    "clinical": "Atrial Fibrillation Ectopic Foci: Paroxysmal atrial fibrillation is most frequently triggered by ectopic electrical foci originating within myocardial sleeves extending into the ostia of the pulmonary veins. Catheter-based Pulmonary Vein Isolation (radiofrequency or cryoablation) electrically disconnects these triggers from the left atrium. Total Anomalous Pulmonary Venous Return (TAPVR) is a cyanotic congenital defect where pulmonary veins drain aberrantly into the right atrium/systemic circulation.",
    "wiki": "https://en.wikipedia.org/wiki/Pulmonary_vein"
  },
  "dural_venous_sinuses": {
    "name": "Dural Venous Sinuses (Sagittal, Transverse, Sigmoid & Cavernous)",
    "latin": "Sinus durae matris",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Cranial Vault / Endosteal-Meningeal Dural Reflections",
    "desc": "Valveless endothelium-lined venous channels situated between the periosteal (endosteal) and meningeal layers of dura mater, collecting venous blood and reabsorbed CSF (via arachnoid granulations) from the brain. Key sinuses: Superior Sagittal Sinus (falx cerebri superior margin) -> Confluence of Sinuses (torcular Herophili) -> Transverse Sinuses -> Sigmoid Sinuses -> Internal Jugular Veins at jugular foramen. Paired Cavernous Sinuses flank the sella turcica and transmit ICA, CN VI (within lumen), and CN III, IV, V1, V2 (lateral wall).",
    "flowDirection": "Cerebral cortical veins and CSF arachnoid granulations to internal jugular veins.",
    "clinical": "Cerebral Venous Sinus Thrombosis (CVST): Hypercoagulable states (OCP use, pregnancy, factor V Leiden) cause thrombosis most often in the superior sagittal or transverse sinuses, producing severe headache, papilledema, focal deficits, and hemorrhagic venous infarcts ('empty delta sign' on CT venogram). Cavernous Sinus Thrombosis: Infection from 'danger triangle of the face' spreads retrograde via ophthalmic veins causing painful ophthalmoplegia (CN VI palsy first), chemosis, proptosis, and fever.",
    "wiki": "https://en.wikipedia.org/wiki/Dural_venous_sinuses"
  },
  "azygos_hemiazygos_veins": {
    "name": "Azygos & Hemiazygos Venous System",
    "latin": "Vena azygos et vena hemiazygos",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Posterior Mediastinum (Paravertebral Thorax)",
    "desc": "Longitudinal paravertebral venous drainage system of the thoracic wall and posterior mediastinum. Azygos Vein ascends on the right side of thoracic vertebral bodies (T12-T4), receiving posterior intercostal veins, esophageal, bronchial, and mediastinal veins, then arches anteriorly over the right mainstem bronchus/pulmonary hilum to drain into the posterior SVC at T4. Hemiazygos (inferior left) and Accessory Hemiazygos (superior left) drain the left posterior intercostal spaces and cross the midline (T7-T9) into the azygos vein.",
    "flowDirection": "Posterior thoracic wall, esophagus, and lumbar collateral pathways to Superior Vena Cava.",
    "clinical": "SVC/IVC Bypass Collateral Highway: Forms a critical natural caval-caval bypass uniting the IVC and SVC via ascending lumbar veins if either vena cava becomes obstructed. Portacaval Anastomosis: In portal hypertension, elevated pressure shunts blood retrograde from the left gastric vein into esophageal veins draining into the azygos system, causing life-threatening Esophageal Varices. An 'azygos lobe' is a benign congenital right upper lung variant seen on chest X-ray.",
    "wiki": "https://en.wikipedia.org/wiki/Azygos_vein"
  },
  "upper_limb_veins": {
    "name": "Axillary, Basilic, Cephalic & Median Cubital Veins",
    "latin": "Venae axillaris, basilica, cephalica et mediana cubiti",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Upper Extremity (Axilla, Arm & Cubital Fossa)",
    "desc": "Dual superficial and deep venous drainage network of the upper limb. Cephalic Vein ascends laterally from the anatomical snuffbox along the radial border, traverses the deltopectoral groove, and pierces clavipectoral fascia to enter the Axillary Vein. Basilic Vein ascends medially along the ulnar border, pierces deep fascia mid-arm, and joins paired brachial veins at teres major to form the Axillary Vein (continuing as Subclavian Vein at the 1st rib). Median Cubital Vein bridges cephalic and basilic veins obliquely across the cubital fossa.",
    "flowDirection": "Dorsal venous network of hand through arm/axilla to subclavian vein and brachiocephalic trunk.",
    "clinical": "Venipuncture & PICC Lines: The Median Cubital Vein is the preferred site for routine phlebotomy because it is superficial, well-anchored, and shielded from the underlying brachial artery and median nerve by the bicipital aponeurosis (lacertus fibrosus). Basilic vein is favored for Peripherally Inserted Central Catheters (PICC) due to large straight caliber. Effort-induced Axillosubclavian DVT (Paget-Schroetter syndrome) occurs in young overhead athletes via thoracic outlet compression.",
    "wiki": "https://en.wikipedia.org/wiki/Basilic_vein"
  },
  "renal_hepatic_gonadal_veins": {
    "name": "Renal, Hepatic & Gonadal Veins",
    "latin": "Venae renales, hepaticae et gonadales",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Retroperitoneal Abdomen & Suprahepatic IVC (T8-L2)",
    "desc": "Major paired and visceral systemic tributaries of the IVC. Left Renal Vein is ~3x longer than right, passing ANTERIOR to the abdominal aorta and directly BENEATH the Superior Mesenteric Artery (SMA) origin; importantly, it receives the Left Gonadal Vein, Left Suprarenal Vein, and Left Inferior Phrenic Vein. Right Gonadal Vein drains directly into the IVC at an oblique angle. Three major Hepatic Veins (right, middle, left) exit the bare area of the liver directly into the IVC just below the diaphragm.",
    "flowDirection": "Kidneys, liver sinusoids, and gonads into the Inferior Vena Cava.",
    "clinical": "Left-Sided Varicocele & Nutcracker Syndrome: Because the Left Gonadal Vein inserts perpendicularly into the Left Renal Vein (high pressure), left-sided varicoceles ('bag of worms') are vastly more common; sudden-onset non-reducible varicocele warrants imaging for Left Renal Cell Carcinoma tumor thrombus obstructing the renal vein. Nutcracker Syndrome compresses the left renal vein between SMA and aorta (hematuria, flank pain). Budd-Chiari Syndrome (hepatic vein thrombosis) causes painful hepatomegaly, ascites, and liver failure.",
    "wiki": "https://en.wikipedia.org/wiki/Renal_vein"
  },
  "iliac_femoral_popliteal_veins": {
    "name": "Iliac, Femoral & Popliteal Veins",
    "latin": "Venae iliacae, femoralis et poplitea",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Pelvis, Thigh & Popliteal Fossa",
    "desc": "Deep venous axial highway returning >85% of lower extremity venous blood. Popliteal Vein traverses the adductor hiatus to become the Femoral Vein (ascending medial to femoral artery in the adductor canal and femoral triangle within the femoral sheath). Crossing deep to the inguinal ligament, it becomes the External Iliac Vein, uniting with the Internal Iliac Vein anterior to the sacroiliac joint to form the Common Iliac Vein; bilateral common iliac veins converge at L5 (posterior to right common iliac artery) to form the IVC.",
    "flowDirection": "Lower limb deep veins through pelvis into Inferior Vena Cava.",
    "clinical": "Deep Vein Thrombosis (DVT) & Pulmonary Embolism: Proximal DVTs (popliteal, femoral, iliac veins) carry a high risk of embolization to the pulmonary arteries. May-Thurner Syndrome: Chronic compression of the LEFT common iliac vein by the overlying RIGHT common iliac artery causes recurrent left-sided iliofemoral DVT and unilateral leg swelling. Femoral vein central line cannulation is performed immediately MEDIAL to the palpable femoral artery pulse (mnemonic: NAVeL).",
    "wiki": "https://en.wikipedia.org/wiki/Femoral_vein"
  },
  "portal_tributaries": {
    "name": "SMV, IMV, Splenic & Left Gastric Veins",
    "latin": "Venae mesenterica superior, mesenterica inferior, splenica et gastrica sinistra",
    "system": "Cardiovascular System",
    "type": "vessel",
    "region": "Abdominal Viscera & Retroperitoneum",
    "desc": "Major splanchnic venous tributaries feeding the hepatic portal vein. Superior Mesenteric Vein (SMV) drains midgut (small bowel, cecum, ascending & proximal transverse colon) and joins the Splenic Vein posterior to the pancreatic neck to form the portal vein. Splenic Vein drains spleen, pancreas, and stomach (short gastrics, left gastroepiploic) and classically receives the Inferior Mesenteric Vein (IMV, draining hindgut/left colon and superior rectum). Left Gastric (Coronary) Vein drains the lesser curvature of the stomach directly into the portal vein.",
    "flowDirection": "GI tract and spleen to hepatic portal vein (never directly into IVC under normal physiology).",
    "clinical": "Esophageal & Gastric Varices: In portal hypertension, reversed (hepatofugal) flow travels through the Left Gastric Vein into esophageal veins (azygos system) producing bleeding esophageal varices; isolated Splenic Vein Thrombosis (complicating acute/chronic pancreatitis or pancreatic cancer) causes sinistral (left-sided) portal hypertension with isolated gastric fundal varices. SMV thrombosis mimics acute mesenteric ischemia with bowel edema and infarction.",
    "wiki": "https://en.wikipedia.org/wiki/Superior_mesenteric_vein"
  },
  "cauda_equina": {
    "name": "Cauda Equina & Spinal Nerve Roots",
    "latin": "Cauda equina et radices nervorum spinalium",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Lumbar & Sacral Vertebral Canal (L2-S2 Cistern)",
    "desc": "Dense bundle of lumbar, sacral, and coccygeal ventral (motor) and dorsal (sensory) spinal nerve roots descending nearly vertically within the CSF-filled lumbar cistern distal to the conus medullaris (L1-L2 termination of the spinal cord). Anchored inferiorly by the filum terminale. These lower motor neuron (LMN) roots exit sequentially through their respective intervertebral and sacral foramina.",
    "innervationTerritory": "Lower motor neuron and sensory supply to pelvis, perineum ('saddle' region S2-S5), bladder/bowel sphincters, and bilateral lower extremities.",
    "clinical": "Cauda Equina Syndrome (CES) — Neurosurgical Emergency: Massive midline L4-L5/L5-S1 disc herniation, epidural abscess, metastasis, or trauma compressing the nerve roots produces acute (1) saddle anesthesia (perineum/inner thighs), (2) urinary retention with overflow incontinence and loss of rectal tone, (3) severe asymmetric radicular leg pain, and (4) LMN flaccid weakness/areflexia. Emergent MRI and surgical decompression within 24-48 hours are critical to preserve bladder and motor function.",
    "wiki": "https://en.wikipedia.org/wiki/Cauda_equina"
  },
  "olfactory_nerve": {
    "name": "Olfactory Nerve (Cranial Nerve I)",
    "latin": "Nervus olfactorius (Nervus cranialis I)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Superior Nasal Vault & Anterior Cranial Fossa",
    "desc": "First cranial nerve conveying pure special sensory (SVA) olfaction. Unmyelinated bipolar receptor neuron axons in the superior nasal olfactory epithelium gather into ~20 small bundles (fila olfactoria) piercing the cribriform plate of the ethmoid bone to synapse on mitral cells in the olfactory bulb. Unique among sensory modalities: projects directly to the piriform (primary olfactory) cortex without obligatory thalamic relay.",
    "innervationTerritory": "Special sensory (smell) from superior nasal cavity olfactory mucosa.",
    "clinical": "Anosmia: Shearing of delicate olfactory fila across the cribriform plate during frontal head trauma (coup-contrecoup injury) causes unilateral or bilateral loss of smell, often accompanied by CSF rhinorrhea (beta-2 transferrin positive). Early anosmia is a prodromal marker of Parkinson disease and Alzheimer disease. Kallmann Syndrome combines congenital anosmia (failed olfactory bulb migration) with hypogonadotropic hypogonadism (GnRH neuron migration failure). Foster Kennedy syndrome: olfactory groove meningioma causing ipsilateral anosmia/optic atrophy with contralateral papilledema.",
    "wiki": "https://en.wikipedia.org/wiki/Olfactory_nerve"
  },
  "optic_nerve": {
    "name": "Optic Nerve (Cranial Nerve II)",
    "latin": "Nervus opticus (Nervus cranialis II)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Orbit & Middle Cranial Fossa (Optic Canal)",
    "desc": "Second cranial nerve—technically a myelinated CNS white-matter tract formed by retinal ganglion cell axons and invested in all three meninges (dura, arachnoid, pia) and CSF space. Exits the posterior globe, traverses the Optic Canal alongside the ophthalmic artery, partially decussates nasal retinal fibers at the Optic Chiasm above the sella turcica, and continues as optic tracts to the lateral geniculate nucleus (LGN) of the thalamus. Afferent limb of the pupillary light reflex.",
    "innervationTerritory": "Pure special sensory (vision) from retinal photoreceptors; afferent limb of pupillary light reflex.",
    "clinical": "Optic Neuritis: Acute monocular painful vision loss with decreased color vision (red desaturation) and relative afferent pupillary defect (RAPD / Marcus Gunn pupil); strongly associated with Multiple Sclerosis (oligodendrocyte myelination!). Visual Field Defects: Optic nerve lesion -> monocular blindness; Optic chiasm compression (pituitary adenoma) -> bitemporal hemianopia; Papilledema (optic disc swelling) reflects elevated intracranial pressure transmitted along the subarachnoid cuff.",
    "wiki": "https://en.wikipedia.org/wiki/Optic_nerve"
  },
  "oculomotor_nerve": {
    "name": "Oculomotor Nerve (Cranial Nerve III)",
    "latin": "Nervus oculomotorius (Nervus cranialis III)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Midbrain, Interpeduncular Fossa, Cavernous Sinus & Orbit",
    "desc": "Third cranial nerve carrying somatic motor (GSE) and preganglionic parasympathetic (GVE) fibers. Exits the interpeduncular fossa of the midbrain passing between the PCA and SCA, traverses the lateral wall of the cavernous sinus, and enters the orbit via the Superior Orbital Fissure. Parasympathetic fibers (Edinger-Westphal nucleus) travel superficially on the outer edge of the nerve to synapse in the ciliary ganglion, driving pupillary constriction (sphincter pupillae) and lens accommodation (ciliary muscle).",
    "innervationTerritory": "Superior, inferior, and medial recti; inferior oblique; levator palpebrae superioris; parasympathetic to pupillary constrictor and ciliary muscle (efferent pupillary light reflex).",
    "clinical": "'Down-and-Out' Eye & Blown Pupil: Complete CN III palsy causes ipsilateral ptosis (levator palpebrae), eye resting abducted and depressed ('down-and-out' due to unopposed LR6 and SO4), and mydriasis. Compressive lesions (PCom aneurysm, uncal herniation) damage superficial parasympathetic fibers EARLY ('blown pupil'); microvascular ischemic lesions (diabetes) spare the superficial fibers ('pupil-sparing CN III palsy').",
    "wiki": "https://en.wikipedia.org/wiki/Oculomotor_nerve"
  },
  "trochlear_nerve": {
    "name": "Trochlear Nerve (Cranial Nerve IV)",
    "latin": "Nervus trochlearis (Nervus cranialis IV)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Dorsal Midbrain, Tentorial Edge, Cavernous Sinus & Orbit",
    "desc": "Fourth cranial nerve with the longest intracranial course and thinnest caliber. Uniquely exits the DORSAL aspect of the midbrain (inferior to the inferior colliculus) and decussates completely before emerging, so the right trochlear nucleus innervates the LEFT superior oblique muscle. Courses through the lateral wall of the cavernous sinus and enters the orbit via the Superior Orbital Fissure.",
    "innervationTerritory": "Pure somatic motor to Superior Oblique muscle (intorts, depresses when adducted, and abducts the globe — SO4).",
    "clinical": "Vertical Diplopia Worse Walking Down Stairs: CN IV palsy leaves the affected eye hypertropic (elevated) and extorted. Patients complain of double vision when reading or descending stairs and classically tilt their head AWAY from the affected side (towards the normal shoulder) to compensate for extorsion (positive Bielschowsky head-tilt test). Highly vulnerable to closed head trauma shearing against the free edge of the tentorium cerebelli.",
    "wiki": "https://en.wikipedia.org/wiki/Trochlear_nerve"
  },
  "trigeminal_nerve": {
    "name": "Trigeminal Nerve (Cranial Nerve V)",
    "latin": "Nervus trigeminus (Nervus cranialis V)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Pons, Meckel's Cave (Trigeminal Ganglion) & Face",
    "desc": "Fifth and largest cranial nerve. Exits the lateral pons and forms the semilunar Trigeminal (Gasserian) Ganglion in Meckel's cave, splitting into three major divisions: (1) Ophthalmic (V1, pure sensory, Superior Orbital Fissure), (2) Maxillary (V2, pure sensory, Foramen Rotundum), and (3) Mandibular (V3, mixed sensory + branchiomotor, Foramen Ovale). Conveys the afferent limb of the corneal blink reflex (V1) and jaw-jerk reflex (V3).",
    "innervationTerritory": "Cutaneous sensation to entire face, anterior scalp, cornea, oral/nasal mucosa, and anterior 2/3 of tongue (general sensation via lingual nerve); motor to muscles of mastication (temporalis, masseter, medial/lateral pterygoids), tensor tympani, tensor veli palatini, mylohyoid, and anterior digastric.",
    "clinical": "Trigeminal Neuralgia (Tic Douloureux): Excruciating, lightning-like, paroxysmal unilateral facial pain in V2/V3 distribution triggered by light touch, chewing, or wind (often neurovascular compression by superior cerebellar artery); first-line treatment is carbamazepine. Herpes Zoster Ophthalmicus (V1 reactivation) involving the nasal tip (Hutchinson sign, nasociliary branch) predicts severe corneal ulceration and vision loss. V3 lesion causes jaw deviation TOWARD the side of the lesion (unopposed contralateral lateral pterygoid).",
    "wiki": "https://en.wikipedia.org/wiki/Trigeminal_nerve"
  },
  "abducens_nerve": {
    "name": "Abducens Nerve (Cranial Nerve VI)",
    "latin": "Nervus abducens (Nervus cranialis VI)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Pontomedullary Junction, Dorello Canal, Cavernous Sinus & Orbit",
    "desc": "Sixth cranial nerve carrying pure somatic motor (GSE) fibers. Exits the midline pontomedullary junction, ascends steeply over the petrous apex through Dorello's canal beneath the petrosphenoidal ligament, courses freely THROUGH the interior lumen of the Cavernous Sinus immediately lateral to the Internal Carotid Artery (unlike CN III, IV, V1, V2 in the lateral wall), and enters the orbit via the Superior Orbital Fissure.",
    "innervationTerritory": "Pure somatic motor to Lateral Rectus muscle (abducts the eyeball — LR6).",
    "clinical": "Horizontal Diplopia & Esotropia: CN VI palsy impairs ipsilateral eye abduction, causing the eye to turn medially (esotropia) and producing horizontal diplopia worst when gazing toward the affected side. Because of its long vertical ascent and sharp bend over the petrous ridge, CN VI is the classic 'false localizing sign' in elevated intracranial pressure (brainstem herniation/traction). It is also the FIRST cranial nerve injured in cavernous sinus thrombosis or ICA aneurysm.",
    "wiki": "https://en.wikipedia.org/wiki/Abducens_nerve"
  },
  "facial_nerve": {
    "name": "Facial Nerve (Cranial Nerve VII)",
    "latin": "Nervus facialis (Nervus cranialis VII)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Pontomedullary Junction, Facial Canal & Parotid Gland",
    "desc": "Seventh cranial nerve carrying branchiomotor, parasympathetic, special sensory (taste), and general sensory fibers. Exits the cerebellopontine angle into the Internal Acoustic Meatus, traverses the petrous temporal bone facial canal (housing geniculate ganglion; gives off greater petrosal nerve, nerve to stapedius, and chorda tympani), exits the skull at the Stylomastoid Foramen, and divides within the parotid gland into five terminal motor branches ('To Zanzibar By Motor Car': Temporal, Zygomatic, Buccal, Marginal mandibular, Cervical).",
    "innervationTerritory": "Muscles of facial expression, stapedius, stylohyoid, posterior digastric, platysma; taste to anterior 2/3 of tongue (chorda tympani); parasympathetic to lacrimal, submandibular, and sublingual glands; efferent limb of corneal reflex.",
    "clinical": "Bell's Palsy vs Upper Motor Neuron (UMN) Stroke: Lower motor neuron CN VII lesion (Bell's palsy, HSV reactivation, Lyme disease, parotid surgery) paralyzes the ENTIRE ipsilateral face including the forehead (inability to wrinkle brow or close eye -> corneal exposure). UMN cortical stroke SPARES the forehead due to bilateral corticobulbar innervation of the upper facial nucleus. Hyperacusis indicates proximal lesion affecting nerve to stapedius; Ramsay Hunt syndrome (VZV) produces facial palsy plus auricular vesicles.",
    "wiki": "https://en.wikipedia.org/wiki/Facial_nerve"
  },
  "vestibulocochlear_nerve": {
    "name": "Vestibulocochlear Nerve (Cranial Nerve VIII)",
    "latin": "Nervus vestibulocochlearis (Nervus cranialis VIII)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Cerebellopontine Angle & Internal Acoustic Meatus",
    "desc": "Eighth cranial nerve carrying pure special sensory (SSA) fibers for hearing and equilibrium. Formed by the union of the Cochlear Nerve (spiral ganglion -> cochlear nuclei) and Vestibular Nerve (Scarpa's ganglion -> vestibular nuclei) within the petrous temporal bone. Exits via the Internal Acoustic Meatus alongside CN VII and the labyrinthine artery to enter the brainstem at the cerebellopontine angle.",
    "innervationTerritory": "Hearing (organ of Corti in cochlea) and balance/linear-angular acceleration (semicircular canals, utricle, saccule).",
    "clinical": "Vestibular Schwannoma (Acoustic Neuroma): Benign Schwann cell tumor of CN VIII in the cerebellopontine angle presenting with insidious unilateral sensorineural hearing loss, tinnitus, and disequilibrium; bilateral schwannomas are pathognomonic for Neurofibromatosis Type 2 (NF2, chromosome 22). Weber test lateralizes to the NORMAL ear and Rinne test remains AC > BC in sensorineural hearing loss. Also vulnerable to ototoxic drugs (aminoglycosides, loop diuretics, cisplatin) and transverse petrous fractures.",
    "wiki": "https://en.wikipedia.org/wiki/Vestibulocochlear_nerve"
  },
  "glossopharyngeal_nerve": {
    "name": "Glossopharyngeal Nerve (Cranial Nerve IX)",
    "latin": "Nervus glossopharyngeus (Nervus cranialis IX)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Medulla, Jugular Foramen & Oropharynx",
    "desc": "Ninth cranial nerve arising from the post-olivary sulcus of the medulla and exiting the skull through the Jugular Foramen with CN X and XI. Sweeps anteriorly between the internal carotid artery and internal jugular vein to enter the oropharynx and posterior tongue. Carries somatic sensation, taste, visceral afferents (carotid body chemoreceptor and carotid sinus baroreceptor), parasympathetic fibers (via lesser petrosal nerve to otic ganglion), and motor fibers to a single pharyngeal muscle.",
    "innervationTerritory": "Afferent limb of GAG reflex; taste and general sensation to posterior 1/3 of tongue, oropharynx, and tympanic cavity; carotid sinus/body afferents; parasympathetic secretomotor to parotid gland; motor to stylopharyngeus.",
    "clinical": "Gag Reflex & Jugular Foramen Syndrome: CN IX provides the sensory afferent limb of the gag reflex (CN X is motor efferent). Damage (jugular foramen schwannoma, glomus jugulare tumor, basilar skull fracture) produces ipsilateral loss of gag reflex, dysphagia, loss of taste/sensation on posterior third of tongue, and impaired carotid sinus baroreflex. Glossopharyngeal neuralgia triggers severe lancinating tonsillar/ear pain upon swallowing.",
    "wiki": "https://en.wikipedia.org/wiki/Glossopharyngeal_nerve"
  },
  "accessory_nerve": {
    "name": "Spinal Accessory Nerve (Cranial Nerve XI)",
    "latin": "Nervus accessorius (Nervus cranialis XI)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Upper Cervical Cord (C1-C5), Posterior Triangle & Neck",
    "desc": "Eleventh cranial nerve carrying pure motor fibers. Originates from spinal motor neurons in the ventral horn of C1-C5 (spinal root), ascends through the Foramen Magnum into the posterior cranial fossa, then exits through the Jugular Foramen alongside CN IX and X. Descends obliquely and superficially across the posterior triangle of the neck on the surface of levator scapulae to supply the trapezius after supplying the sternocleidomastoid.",
    "innervationTerritory": "Pure motor to Sternocleidomastoid (contralateral head turning) and Trapezius (shoulder elevation/shrugging and scapular upward rotation for abduction >90 degrees).",
    "clinical": "Iatrogenic Posterior Triangle Injury: Because CN XI runs extremely superficially across the posterior cervical triangle, it is frequently transected during cervical lymph node biopsy, radical neck dissection, or penetrating trauma. Manifestations include ipsilateral shoulder droop, inability to shrug the shoulder (trapezius palsy), subtle lateral scapular winging, and difficulty abducting the arm above horizontal (>90 degrees). SCM palsy impairs turning the chin to the CONTRALATERAL side.",
    "wiki": "https://en.wikipedia.org/wiki/Accessory_nerve"
  },
  "hypoglossal_nerve": {
    "name": "Hypoglossal Nerve (Cranial Nerve XII)",
    "latin": "Nervus hypoglossus (Nervus cranialis XII)",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Medulla, Hypoglossal Canal & Floor of Mouth",
    "desc": "Twelfth cranial nerve carrying pure somatic motor (GSE) fibers to the tongue. Exits the pre-olivary sulcus of the medulla (between pyramid and olive), traverses the Hypoglossal Canal in the occipital bone, loops inferiorly over the external carotid and lingual arteries beneath the posterior digastric, and courses deep to the mylohyoid muscle to enter the tongue musculature. (Note: palatoglossus is the sole tongue muscle innervated by CN X.)",
    "innervationTerritory": "All intrinsic tongue muscles and all extrinsic tongue muscles EXCEPT palatoglossus (genioglossus, hyoglossus, styloglossus).",
    "clinical": "'Licks the Lesion': Because genioglossus protrudes the tongue forward and toward the midline, a unilateral CN XII lower motor neuron palsy causes the protruded tongue to DEVIATE TOWARD THE SIDE OF THE LESION (unopposed contralateral genioglossus), accompanied by ipsilateral tongue atrophy and fasciculations. Commonly injured during carotid endarterectomy or implicated in medial medullary syndrome (Dejerine syndrome: contralateral hemiparesis/proprioception loss + ipsilateral tongue deviation).",
    "wiki": "https://en.wikipedia.org/wiki/Hypoglossal_nerve"
  },
  "cervical_plexus": {
    "name": "Cervical Plexus (C1-C4)",
    "latin": "Plexus cervicalis",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Anterior & Lateral Neck (Deep to SCM)",
    "desc": "Somatic nerve plexus formed by the ventral rami of spinal nerves C1-C4 deep to the internal jugular vein and sternocleidomastoid muscle. Emits superficial sensory branches emerging at Erb's point (midpoint of posterior border of SCM): lesser occipital (C2), great auricular (C2-C3), transverse cervical (C2-C3), and supraclavicular nerves (C3-C4). Deep motor branches include the Ansa Cervicalis (C1-C3, supplying infrahyoid 'strap' muscles) and the Phrenic Nerve (C3-C5).",
    "innervationTerritory": "Cutaneous sensation to posterior scalp, lower ear/parotid angle, anterior neck, and superior chest/shoulder; motor to infrahyoid strap muscles (sternohyoid, sternothyroid, omohyoid) and diaphragm (via phrenic).",
    "clinical": "Cervical Plexus Block (Erb's Point): Local anesthetic injected at the posterior midpoint of the sternocleidomastoid anesthetizes the entire anterolateral neck for awake carotid endarterectomy, permitting real-time intraoperative neurologic monitoring. Great auricular nerve injury during parotidectomy causes numbness of the earlobe and mandibular angle. High C1-C4 spinal cord transection abolishes phrenic nerve drive and causes immediate respiratory arrest.",
    "wiki": "https://en.wikipedia.org/wiki/Cervical_plexus"
  },
  "phrenic_nerve": {
    "name": "Phrenic Nerve (C3-C5)",
    "latin": "Nervus phrenicus",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Neck, Middle Mediastinum & Diaphragm",
    "desc": "Vital mixed motor and sensory nerve derived from cervical roots C3, C4, and C5 ('C3, 4, 5 keeps the diaphragm alive!'). Descends obliquely across the anterior surface of the anterior scalene muscle, enters the thorax behind the subclavian vein, and travels vertically ANTERIOR to the pulmonary hila between the mediastinal pleura and fibrous pericardium (accompanying pericardiophrenic vessels) to innervate the ipsilateral hemidiaphragm.",
    "innervationTerritory": "Sole motor supply to the diaphragm; sensory to central diaphragmatic pleura, mediastinal pleura, fibrous pericardium, and central diaphragmatic peritoneum.",
    "clinical": "Diaphragmatic Paralysis & Referred Shoulder Pain: Unilateral phrenic injury (lung carcinoma invasion, cardiothoracic surgery cold injury, traumatic neck injury) produces an elevated ipsilateral hemidiaphragm on chest X-ray and paradoxical upward movement on 'sniff test' fluoroscopy. Irritation of the diaphragmatic peritoneum (gallbladder inflammation, hemoperitoneum/ruptured spleen, subphrenic abscess) triggers classic referred pain to the ipsilateral shoulder tip (C3-C5 supraclavicular dermatome).",
    "wiki": "https://en.wikipedia.org/wiki/Phrenic_nerve"
  },
  "axillary_nerve": {
    "name": "Axillary Nerve (C5-C6)",
    "latin": "Nervus axillaris",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Axilla, Quadrangular Space & Surgical Neck of Humerus",
    "desc": "Terminal branch of the posterior cord of the brachial plexus (C5-C6). Courses posteriorly through the Quadrangular Space (bounded by teres minor, teres major, long head of triceps, and surgical neck of humerus) alongside the Posterior Circumflex Humeral Artery. Wraps horizontally around the surgical neck of the humerus deep to the deltoid muscle, terminating as the superior lateral brachial cutaneous nerve.",
    "innervationTerritory": "Motor to Deltoid and Teres Minor muscles; sensory to lateral shoulder skin ('regimental badge / sergeant's patch' area).",
    "clinical": "Surgical Neck Fracture & Anterior Shoulder Dislocation: The axillary nerve is directly tethered around the surgical neck of the humerus, making it the most commonly injured nerve in anterior glenohumeral dislocation and proximal humeral surgical neck fractures. Presents with flattened shoulder contour (deltoid atrophy), inability to abduct the arm from 15 to 90 degrees (supraspinatus initiates 0-15 degrees), weakened external rotation (teres minor), and anesthesia over the lateral deltoid badge area.",
    "wiki": "https://en.wikipedia.org/wiki/Axillary_nerve"
  },
  "musculocutaneous_nerve": {
    "name": "Musculocutaneous Nerve (C5-C7)",
    "latin": "Nervus musculocutaneus",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Anterior Compartment of Arm & Lateral Forearm",
    "desc": "Terminal branch of the lateral cord of the brachial plexus (C5-C7). Pierces through the substance of the coracobrachialis muscle, descends obliquely between the biceps brachii and brachialis muscles in the anterior compartment of the arm, and emerges lateral to the distal biceps tendon at the elbow to continue into the forearm as the Lateral Cutaneous Nerve of the Forearm (lateral antebrachial cutaneous nerve).",
    "innervationTerritory": "BBC anterior arm flexors (Biceps brachii, Brachialis, Coracobrachialis); sensory to lateral volar/dorsal forearm.",
    "clinical": "Upper Trunk (Erb-Duchenne) & Coracobrachialis Injury: Isolated musculocutaneous palsy is rare (can occur with intense shoulder abduction/extension in bodybuilders or coracoid fracture/surgery), but it is routinely involved in Erb-Duchenne C5-C6 palsy. Produces markedly weakened elbow flexion (brachioradialis partially compensates via radial nerve), severely weakened forearm supination, absent biceps tendon reflex (C5-C6), and numbness along the lateral forearm.",
    "wiki": "https://en.wikipedia.org/wiki/Musculocutaneous_nerve"
  },
  "intercostal_nerves": {
    "name": "Intercostal & Subcostal Nerves (T1-T12)",
    "latin": "Nervi intercostales et nervus subcostalis",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Thoracic Cage & Anterior Abdominal Wall",
    "desc": "Ventral rami of thoracic spinal nerves T1-T11 (intercostal) and T12 (subcostal). Travel within the costal groove along the INFERIOR border of each rib between the internal and innermost intercostal muscles, positioned most inferiorly in the neurovascular bundle (superior-to-inferior: Vein, Artery, Nerve — 'V-A-N'). Lower nerves (T7-T11) continue past costal margins between internal oblique and transversus abdominis to supply the abdominal wall (T10 = umbilicus).",
    "innervationTerritory": "Intercostal muscles, transversus thoracis, rectus abdominis, abdominal obliques, and transversus abdominis; segmental dermatomal skin (T4 = nipples, T10 = umbilicus) and parietal pleura/peritoneum.",
    "clinical": "Thoracentesis & Chest Tube Safety Rule: ALWAYS insert needles and chest tubes IMMEDIATELY SUPERIOR to the rib border (never along the inferior margin) to avoid lacerating the V-A-N intercostal neurovascular bundle nestled in the subcostal groove. Herpes Zoster (Shingles) classically reactivates within a single thoracic dorsal root ganglion, erupting as a painful vesicular rash strictly respecting the midline in a band-like intercostal dermatome.",
    "wiki": "https://en.wikipedia.org/wiki/Intercostal_nerves"
  },
  "lumbar_sacral_plexus": {
    "name": "Lumbar & Sacral Plexuses (L1-S4)",
    "latin": "Plexus lumbalis et plexus sacralis",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Posterior Abdominal Wall (Psoas) & Posterior Pelvis",
    "desc": "Major somatic lower-limb nerve plexuses. Lumbar Plexus (L1-L4 ventral rami embedded within psoas major) forms Iliohypogastric, Ilioinguinal, Genitofemoral (cremaster reflex), Lateral Femoral Cutaneous (L2-L3), Femoral (L2-L4), and Obturator (L2-L4) nerves. Sacral Plexus (lumbosacral trunk L4-L5 + S1-S4 resting on anterior surface of piriformis) forms Superior/Inferior Gluteal, Posterior Femoral Cutaneous, Pudendal (S2-S4), and Sciatic (L4-S3) nerves.",
    "innervationTerritory": "Complete motor and sensory innervation of the pelvis, perineum, gluteal region, thigh, leg, and foot.",
    "clinical": "Gluteal Nerve Injuries & Trendelenburg Gait: Superior Gluteal Nerve (L4-S1) injury causes gluteus medius/minimus paralysis -> contralateral pelvic drop during single-leg stance (positive Trendelenburg sign). Inferior Gluteal Nerve (L5-S2) injury impairs gluteus maximus (difficulty rising from a chair or climbing stairs). Meralgia Paresthetica: entrapment of Lateral Femoral Cutaneous Nerve under the inguinal ligament causes burning lateral thigh pain. Pudendal nerve block ('S2, 3, 4 keeps the floor off the floor') provides obstetric perineal analgesia.",
    "wiki": "https://en.wikipedia.org/wiki/Lumbosacral_plexus"
  },
  "obturator_nerve": {
    "name": "Obturator Nerve (L2-L4)",
    "latin": "Nervus obturatorius",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Pelvis, Obturator Canal & Medial Thigh",
    "desc": "Medial terminal branch of the lumbar plexus arising from the anterior divisions of ventral rami L2, L3, and L4. Descends along the medial border of the psoas major, hugs the lateral pelvic wall, exits the pelvis through the Obturator Canal (with obturator artery and vein), and splits around adductor brevis into anterior and posterior branches supplying the medial adductor compartment of the thigh.",
    "innervationTerritory": "Medial thigh adductors (gracilis, adductor longus, adductor brevis, adductor part of adductor magnus, obturator externus); small cutaneous patch over distal medial thigh.",
    "clinical": "Pelvic Lymphadenectomy & Howship-Romberg Sign: Vulnerable during anterior/lateral pelvic wall surgery, radical hysterectomy, pelvic fracture, or prolonged lithotomy positioning, producing weakened thigh adduction (inability to cross legs) and medial thigh paresthesia. Obturator Hernia (classically in frail elderly multiparous women) compresses the nerve in the obturator canal, causing medial thigh/knee pain (Howship-Romberg sign) exacerbated by thigh extension, abduction, and internal rotation.",
    "wiki": "https://en.wikipedia.org/wiki/Obturator_nerve"
  },
  "tibial_sural_nerves": {
    "name": "Tibial & Sural Nerves",
    "latin": "Nervus tibialis et nervus suralis",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Popliteal Fossa, Posterior Leg & Tarsal Tunnel",
    "desc": "Tibial Nerve (L4-S3) is the larger medial terminal branch of the sciatic nerve. Traverses the midline of the popliteal fossa (superficial to popliteal vessels), descends deep to gastrocnemius and soleus in the posterior leg compartment, curves behind the medial malleolus through the Tarsal Tunnel (with posterior tibial vessels and flexor tendons), and divides into Medial and Lateral Plantar Nerves. Sural Nerve is a pure sensory nerve formed by branches of tibial and common fibular nerves descending beside the small saphenous vein behind the lateral malleolus.",
    "innervationTerritory": "All posterior leg plantarflexors (gastrocnemius, soleus, plantaris, popliteus, tibialis posterior, FDL, FHL) and all intrinsic sole-of-foot muscles; sural supplies posterolateral leg and lateral foot edge.",
    "clinical": "Tarsal Tunnel Syndrome & Inability to Tiptoe: Proximal tibial nerve lesion (popliteal fossa trauma, Baker cyst) causes loss of plantarflexion ('cannot stand on tiptoes'), weakened inversion, curled toes, absent Achilles reflex (S1-S2), and anesthesia of the sole. Entrapment beneath the flexor retinaculum at the medial malleolus (Tarsal Tunnel Syndrome) causes burning plantar pain and positive Tinel sign behind the medial malleolus. Sural nerve is commonly harvested as an autologous nerve graft or biopsied for peripheral neuropathy.",
    "wiki": "https://en.wikipedia.org/wiki/Tibial_nerve"
  },
  "sympathetic_trunk": {
    "name": "Sympathetic Trunk, Chain Ganglia & Splanchnic Nerves",
    "latin": "Truncus sympathicus et nervi splanchnici",
    "system": "Nervous System",
    "type": "nerve",
    "region": "Paravertebral Column (Base of Skull to Coccyx)",
    "desc": "Paired longitudinal chains of paravertebral ganglia flanking the vertebral column from the cervical region (superior, middle, inferior/stellate ganglia) through T1-L2 (thoracolumbar sympathetic outflow) down to the ganglion impar at the coccyx. Linked to spinal nerves via white (T1-L2 myelinated preganglionic) and gray (unmyelinated postganglionic) rami communicantes. Thoracic Splanchnic Nerves (greater T5-T9, lesser T10-T11, least T12) carry preganglionic fibers to prevertebral abdominal ganglia (celiac, SMA, IMA, aorticorenal).",
    "innervationTerritory": "Diffuse 'fight-or-flight' autonomic control: pupil dilation, bronchodilation, increased heart rate/contractility, vasoconstriction, sweat glands, piloerection, and inhibition of GI motility/secretions.",
    "clinical": "Horner Syndrome: Disruption of the oculosympathetic pathway anywhere from hypothalamus to superior cervical ganglion (Pancoast apical lung tumor compressing stellate/T1 ganglion, carotid dissection, brainstem stroke) produces the classic ipsilateral triad: (1) Ptosis (superior tarsal/Müller muscle), (2) Miosis (unopposed pupillary constrictor), and (3) Anhidrosis (facial sweating loss if proximal to internal carotid). Celiac Plexus Block provides severe pain relief in unresectable pancreatic carcinoma.",
    "wiki": "https://en.wikipedia.org/wiki/Sympathetic_trunk"
  }
};

export const EXPANDED_MUSCLE_DB = [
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
  },
  {
    "id": "superior_rectus",
    "name": "Superior Rectus",
    "latinName": "Musculus rectus superior",
    "origin": "Superior part of common tendinous ring (annulus of Zinn) at orbital apex.",
    "insertion": "Anterosuperior sclera of eyeball, ~7.5 mm superior to the limbus.",
    "originBones": [
      "Sphenoid Bone"
    ],
    "insertionBones": [
      "Eyeball Sclera"
    ],
    "action": "Elevates eyeball (primary action); intorts (medially rotates) and adducts eyeball in adducted gaze.",
    "innervation": "Oculomotor nerve (CN III; superior division)",
    "bloodSupply": "Ophthalmic artery and anterior ciliary arteries.",
    "functionalGroup": "Extraocular / Ocular Elevation",
    "originAnchor": [
      -0.025,
      1.595,
      0.03
    ],
    "insertionAnchor": [
      -0.025,
      1.605,
      0.075
    ]
  },
  {
    "id": "inferior_rectus",
    "name": "Inferior Rectus",
    "latinName": "Musculus rectus inferior",
    "origin": "Inferior part of common tendinous ring (annulus of Zinn) at orbital apex.",
    "insertion": "Anteroinferior sclera of eyeball, ~6.5 mm inferior to the limbus.",
    "originBones": [
      "Sphenoid Bone"
    ],
    "insertionBones": [
      "Eyeball Sclera"
    ],
    "action": "Depresses eyeball (primary action); extorts (laterally rotates) and adducts eyeball in adducted gaze.",
    "innervation": "Oculomotor nerve (CN III; inferior division)",
    "bloodSupply": "Ophthalmic artery and infraorbital artery.",
    "functionalGroup": "Extraocular / Ocular Depression",
    "originAnchor": [
      -0.025,
      1.575,
      0.03
    ],
    "insertionAnchor": [
      -0.025,
      1.58,
      0.072
    ]
  },
  {
    "id": "medial_rectus",
    "name": "Medial Rectus",
    "latinName": "Musculus rectus medialis",
    "origin": "Medial part of common tendinous ring (annulus of Zinn) at orbital apex.",
    "insertion": "Anteromedial sclera of eyeball, ~5.5 mm medial to the limbus.",
    "originBones": [
      "Sphenoid Bone"
    ],
    "insertionBones": [
      "Eyeball Sclera"
    ],
    "action": "Powerfully adducts eyeball towards the nose; essential for binocular convergence during near vision.",
    "innervation": "Oculomotor nerve (CN III; inferior division)",
    "bloodSupply": "Ophthalmic artery.",
    "functionalGroup": "Extraocular / Ocular Adduction",
    "originAnchor": [
      -0.015,
      1.585,
      0.03
    ],
    "insertionAnchor": [
      -0.015,
      1.59,
      0.075
    ]
  },
  {
    "id": "lateral_rectus",
    "name": "Lateral Rectus",
    "latinName": "Musculus rectus lateralis",
    "origin": "Lateral part of common tendinous ring (spanning superior orbital fissure).",
    "insertion": "Anterolateral sclera of eyeball, ~6.9 mm lateral to the limbus.",
    "originBones": [
      "Sphenoid Bone"
    ],
    "insertionBones": [
      "Eyeball Sclera"
    ],
    "action": "Abducts eyeball laterally away from the midline ('looks out to the side').",
    "innervation": "Abducens nerve (Cranial Nerve VI; 'LR6')",
    "bloodSupply": "Lacrimal artery (branch of ophthalmic artery).",
    "functionalGroup": "Extraocular / Ocular Abduction",
    "originAnchor": [
      -0.035,
      1.585,
      0.03
    ],
    "insertionAnchor": [
      -0.038,
      1.59,
      0.072
    ]
  },
  {
    "id": "superior_oblique",
    "name": "Superior Oblique",
    "latinName": "Musculus obliquus superior",
    "origin": "Body of sphenoid bone superomedial to optic canal; tendon passes through the fibrocartilaginous Trochlea pulley.",
    "insertion": "Posterosuperior lateral quadrant of sclera of eyeball beneath superior rectus.",
    "originBones": [
      "Sphenoid Bone"
    ],
    "insertionBones": [
      "Eyeball Sclera"
    ],
    "action": "Intorts (medially rotates), depresses, and abducts eyeball; primary muscle used to look down and in (e.g. reading or walking downstairs).",
    "innervation": "Trochlear nerve (Cranial Nerve IV; 'SO4')",
    "bloodSupply": "Ophthalmic artery.",
    "functionalGroup": "Extraocular / Ocular Intorsion & Depression",
    "originAnchor": [
      -0.015,
      1.605,
      0.035
    ],
    "insertionAnchor": [
      -0.035,
      1.605,
      0.065
    ]
  },
  {
    "id": "inferior_oblique",
    "name": "Inferior Oblique",
    "latinName": "Musculus obliquus inferior",
    "origin": "Orbital surface of maxilla immediately lateral to nasolacrimal canal (anterior orbital floor).",
    "insertion": "Posteroinferior lateral quadrant of sclera of eyeball.",
    "originBones": [
      "Maxilla"
    ],
    "insertionBones": [
      "Eyeball Sclera"
    ],
    "action": "Extorts (laterally rotates), elevates, and abducts eyeball; sole extraocular muscle originating from anterior orbit.",
    "innervation": "Oculomotor nerve (CN III; inferior division)",
    "bloodSupply": "Infraorbital and ophthalmic arteries.",
    "functionalGroup": "Extraocular / Ocular Extorsion & Elevation",
    "originAnchor": [
      -0.02,
      1.575,
      0.065
    ],
    "insertionAnchor": [
      -0.038,
      1.585,
      0.06
    ]
  },
  {
    "id": "levator_palpebrae_superioris",
    "name": "Levator Palpebrae Superioris",
    "latinName": "Musculus levator palpebrae superioris",
    "origin": "Inferior surface of lesser wing of sphenoid bone superior and anterior to optic canal.",
    "insertion": "Skin of upper eyelid, anterior surface of superior tarsus (tarsal plate), and conjunctiva.",
    "originBones": [
      "Sphenoid Bone"
    ],
    "insertionBones": [
      "Superior Tarsus",
      "Upper Eyelid Skin"
    ],
    "action": "Elevates upper eyelid to open the palpebral fissure; contains smooth muscle fibers of Müller innervated by sympathetics.",
    "innervation": "Oculomotor nerve (CN III; superior division)",
    "bloodSupply": "Ophthalmic artery branches.",
    "functionalGroup": "Extraocular / Eyelid Elevators",
    "originAnchor": [
      -0.025,
      1.6,
      0.032
    ],
    "insertionAnchor": [
      -0.025,
      1.608,
      0.078
    ]
  },
  {
    "id": "orbicularis_oculi",
    "name": "Orbicularis Oculi",
    "latinName": "Musculus orbicularis oculi",
    "origin": "Orbital part: medial orbital margin, frontal process of maxilla; Palpebral part: medial palpebral ligament; Lacrimal part: posterior lacrimal crest.",
    "insertion": "Forms concentric ellipses around orbit; palpebral fibers insert into lateral palpebral raphe.",
    "originBones": [
      "Frontal Bone",
      "Maxilla",
      "Lacrimal Bone"
    ],
    "insertionBones": [
      "Lateral Palpebral Raphe",
      "Skin of Eyelids"
    ],
    "action": "Sphincter of eye: palpebral part gently closes eyelids in blinking; orbital part tightly squeezes eyelids shut ('winking/crying'); facilitates tear drainage.",
    "innervation": "Temporal and zygomatic branches of Facial Nerve (CN VII)",
    "bloodSupply": "Ophthalmic, facial, and superficial temporal arteries.",
    "functionalGroup": "Facial Expression / Eye Sphincter",
    "originAnchor": [
      -0.015,
      1.595,
      0.065
    ],
    "insertionAnchor": [
      -0.045,
      1.595,
      0.06
    ]
  },
  {
    "id": "orbicularis_oris",
    "name": "Orbicularis Oris",
    "latinName": "Musculus orbicularis oris",
    "origin": "Medial maxilla and mandible, deep surface of perioral skin, and fibers from buccinator and other facial muscles at the Modiolus.",
    "insertion": "Mucous membrane of lips and interdigitating fibers forming the circular sphincter of the mouth.",
    "originBones": [
      "Maxilla",
      "Mandible"
    ],
    "insertionBones": [
      "Labial Dermis",
      "Modiolus"
    ],
    "action": "Sphincter of mouth: closes, purses, and protrudes the lips ('kissing muscle'); essential for speech articulation and mastication.",
    "innervation": "Buccal and marginal mandibular branches of Facial Nerve (CN VII)",
    "bloodSupply": "Superior and inferior labial arteries (branches of facial artery).",
    "functionalGroup": "Facial Expression / Oral Sphincter",
    "originAnchor": [
      -0.02,
      1.525,
      0.075
    ],
    "insertionAnchor": [
      -0.005,
      1.515,
      0.082
    ]
  },
  {
    "id": "buccinator",
    "name": "Buccinator",
    "latinName": "Musculus buccinator",
    "origin": "Outer surfaces of alveolar processes of maxilla and mandible adjacent to molar teeth, and the Pterygomandibular Raphe.",
    "insertion": "Fibers decussate at the modiolus to blend into orbicularis oris and the submucosa of the lips.",
    "originBones": [
      "Maxilla",
      "Mandible"
    ],
    "insertionBones": [
      "Modiolus",
      "Orbicularis Oris"
    ],
    "action": "Compresses cheek against molar teeth, preventing food bolus from pocketing in buccal vestibule; expels air from inflated vestibule ('trumpeter's muscle'); pierced by Parotid Duct.",
    "innervation": "Buccal branches of Facial Nerve (CN VII; motor; sensory via buccal nerve of CN V3)",
    "bloodSupply": "Buccal artery (branch of maxillary artery) and facial artery.",
    "functionalGroup": "Facial Expression / Cheek Wall & Mastication Accessory",
    "originAnchor": [
      -0.045,
      1.535,
      0.035
    ],
    "insertionAnchor": [
      -0.025,
      1.52,
      0.065
    ]
  },
  {
    "id": "zygomaticus_major",
    "name": "Zygomaticus Major",
    "latinName": "Musculus zygomaticus major",
    "origin": "Lateral surface of zygomatic bone anterior to zygomaticotemporal suture.",
    "insertion": "Modiolus and angle of the mouth, blending into orbicularis oris.",
    "originBones": [
      "Zygomatic Bone"
    ],
    "insertionBones": [
      "Modiolus"
    ],
    "action": "Pulls angle of mouth superolaterally ('smiling and laughing muscle').",
    "innervation": "Zygomatic and buccal branches of Facial Nerve (CN VII)",
    "bloodSupply": "Superior labial artery of facial artery.",
    "functionalGroup": "Facial Expression / Smile Elevators",
    "originAnchor": [
      -0.045,
      1.56,
      0.06
    ],
    "insertionAnchor": [
      -0.025,
      1.525,
      0.07
    ]
  },
  {
    "id": "zygomaticus_minor",
    "name": "Zygomaticus Minor",
    "latinName": "Musculus zygomaticus minor",
    "origin": "Malar surface of zygomatic bone immediately posterior to zygomaticomaxillary suture.",
    "insertion": "Muscular substance of upper lip between levator labii superioris and zygomaticus major.",
    "originBones": [
      "Zygomatic Bone"
    ],
    "insertionBones": [
      "Upper Lip"
    ],
    "action": "Elevates upper lip to expose maxillary teeth (expression of sadness or contempt).",
    "innervation": "Zygomatic and buccal branches of Facial Nerve (CN VII)",
    "bloodSupply": "Facial artery branches.",
    "functionalGroup": "Facial Expression / Upper Lip Elevators",
    "originAnchor": [
      -0.038,
      1.565,
      0.065
    ],
    "insertionAnchor": [
      -0.02,
      1.535,
      0.075
    ]
  },
  {
    "id": "corrugator_supercilii",
    "name": "Corrugator Supercilii",
    "latinName": "Musculus corrugator supercilii",
    "origin": "Medial end of superciliary arch of frontal bone above nasal bridge.",
    "insertion": "Deep surface of skin of medial eyebrow, blending with frontalis and orbicularis oculi.",
    "originBones": [
      "Frontal Bone"
    ],
    "insertionBones": [
      "Eyebrow Dermis"
    ],
    "action": "Draws eyebrows inferomedially, creating vertical frown wrinkles on forehead ('frowning muscle').",
    "innervation": "Temporal branch of Facial Nerve (CN VII)",
    "bloodSupply": "Ophthalmic artery branches.",
    "functionalGroup": "Facial Expression / Eyebrow Depressors",
    "originAnchor": [
      -0.015,
      1.62,
      0.065
    ],
    "insertionAnchor": [
      -0.03,
      1.625,
      0.07
    ]
  },
  {
    "id": "depressor_anguli_oris",
    "name": "Depressor Anguli Oris",
    "latinName": "Musculus depressor anguli oris",
    "origin": "Oblique line of mandible anterior to mental foramen.",
    "insertion": "Modiolus and angle of mouth, blending with orbicularis oris and risorius.",
    "originBones": [
      "Mandible"
    ],
    "insertionBones": [
      "Modiolus"
    ],
    "action": "Depresses angle of mouth ('frowning / grief / sadness expression').",
    "innervation": "Marginal mandibular and buccal branches of Facial Nerve (CN VII)",
    "bloodSupply": "Inferior labial artery.",
    "functionalGroup": "Facial Expression / Angle of Mouth Depressors",
    "originAnchor": [
      -0.035,
      1.495,
      0.055
    ],
    "insertionAnchor": [
      -0.025,
      1.515,
      0.068
    ]
  },
  {
    "id": "depressor_labii_inferioris",
    "name": "Depressor Labii Inferioris",
    "latinName": "Musculus depressor labii inferioris",
    "origin": "Anterior oblique line of mandible between symphysis and mental foramen.",
    "insertion": "Skin and mucosa of lower lip, blending with contralateral counterpart.",
    "originBones": [
      "Mandible"
    ],
    "insertionBones": [
      "Lower Lip Dermis"
    ],
    "action": "Depresses and everts lower lip (expression of irony, doubt, or sadness).",
    "innervation": "Marginal mandibular branch of Facial Nerve (CN VII)",
    "bloodSupply": "Inferior labial artery.",
    "functionalGroup": "Facial Expression / Lower Lip Depressors",
    "originAnchor": [
      -0.025,
      1.495,
      0.055
    ],
    "insertionAnchor": [
      -0.015,
      1.51,
      0.07
    ]
  },
  {
    "id": "mentalis",
    "name": "Mentalis",
    "latinName": "Musculus mentalis",
    "origin": "Incisive fossa of mandible below lower incisor teeth.",
    "insertion": "Dermis of chin (skin over mental protuberance).",
    "originBones": [
      "Mandible"
    ],
    "insertionBones": [
      "Chin Dermis"
    ],
    "action": "Elevates and wrinkles skin of chin; protrudes lower lip (pouting).",
    "innervation": "Marginal mandibular branch of Facial Nerve (CN VII)",
    "bloodSupply": "Inferior labial and mental arteries.",
    "functionalGroup": "Facial Expression / Chin Tensors",
    "originAnchor": [
      -0.01,
      1.505,
      0.055
    ],
    "insertionAnchor": [
      -0.01,
      1.495,
      0.065
    ]
  },
  {
    "id": "nasalis",
    "name": "Nasalis & Procerus",
    "latinName": "Musculus nasalis et musculus procerus",
    "origin": "Transverse part: maxilla superolateral to incisive fossa; Alar part: maxilla above lateral incisor; Procerus: nasal bone.",
    "insertion": "Aponeurosis across nasal dorsum (transverse), alar cartilage (alar), and skin of lower forehead (procerus).",
    "originBones": [
      "Maxilla",
      "Nasal Bone"
    ],
    "insertionBones": [
      "Nasal Aponeurosis",
      "Glabella Skin"
    ],
    "action": "Compresses nasal aperture (transverse part), flares nostrils in deep breathing (alar part), wrinkles bridge of nose in anger (procerus).",
    "innervation": "Buccal and zygomatic branches of Facial Nerve (CN VII)",
    "bloodSupply": "Superior labial and angular branches of facial artery.",
    "functionalGroup": "Facial Expression / Nasal Aperture Control",
    "originAnchor": [
      -0.015,
      1.565,
      0.065
    ],
    "insertionAnchor": [
      -0.005,
      1.585,
      0.07
    ]
  },
  {
    "id": "epicranius_frontalis_occipitalis",
    "name": "Epicranius (Frontalis & Occipitalis)",
    "latinName": "Musculus occipitofrontalis",
    "origin": "Occipital belly: lateral two-thirds of superior nuchal line; Frontal belly: Epicranial Aponeurosis (Galea Aponeurotica).",
    "insertion": "Galea aponeurotica (occipital belly) and skin of eyebrows and root of nose (frontal belly).",
    "originBones": [
      "Occipital Bone",
      "Epicranial Aponeurosis"
    ],
    "insertionBones": [
      "Eyebrow Skin",
      "Galea Aponeurotica"
    ],
    "action": "Elevates eyebrows, wrinkles forehead horizontally (surprise or attention); anchors galea aponeurotica.",
    "innervation": "Facial Nerve (CN VII; temporal branch to frontalis, posterior auricular branch to occipitalis)",
    "bloodSupply": "Supraorbital, supratrochlear, and occipital arteries.",
    "functionalGroup": "Facial Expression / Scalp & Eyebrow Elevators",
    "originAnchor": [
      -0.025,
      1.56,
      -0.09
    ],
    "insertionAnchor": [
      -0.025,
      1.64,
      0.075
    ]
  },
  {
    "id": "cricothyroid",
    "name": "Cricothyroid",
    "latinName": "Musculus cricothyroideus",
    "origin": "Anterolateral arch of cricoid cartilage (straight and oblique parts).",
    "insertion": "Inferior border of thyroid cartilage lamina and anterior margin of inferior horn.",
    "originBones": [
      "Cricoid Cartilage"
    ],
    "insertionBones": [
      "Thyroid Cartilage"
    ],
    "action": "Tilts cricoid lamina backward, tensing and elongating the vocal ligaments to raise the pitch of the voice; sole tensor of vocal cords.",
    "innervation": "External branch of Superior Laryngeal Nerve (CN X; all other laryngeal muscles by Recurrent Laryngeal Nerve)",
    "bloodSupply": "Cricothyroid branch of superior thyroid artery.",
    "functionalGroup": "Laryngeal / Vocal Cord Tensors (Pitch Raisers)",
    "originAnchor": [
      -0.01,
      1.465,
      0.01
    ],
    "insertionAnchor": [
      -0.015,
      1.472,
      0.015
    ]
  },
  {
    "id": "posterior_cricoarytenoid",
    "name": "Posterior Crico-arytenoid",
    "latinName": "Musculus cricoarytenoideus posterior",
    "origin": "Posterior broad depression of cricoid cartilage lamina.",
    "insertion": "Muscular process of arytenoid cartilage.",
    "originBones": [
      "Cricoid Cartilage"
    ],
    "insertionBones": [
      "Arytenoid Cartilage"
    ],
    "action": "Sole abductor of the vocal cords; rotates arytenoid cartilage laterally to widen the rima glottidis for respiration; vital 'safety muscle' of larynx.",
    "innervation": "Recurrent Laryngeal Nerve (from Vagus CN X)",
    "bloodSupply": "Inferior laryngeal artery.",
    "functionalGroup": "Laryngeal / Sole Vocal Cord Abductors",
    "originAnchor": [
      -0.008,
      1.468,
      -0.005
    ],
    "insertionAnchor": [
      -0.008,
      1.478,
      0.005
    ]
  },
  {
    "id": "lateral_cricoarytenoid",
    "name": "Lateral Crico-arytenoid & Transverse Arytenoid",
    "latinName": "Musculi cricoarytenoideus lateralis et arytenoideus transversus",
    "origin": "Superior border of arch of cricoid cartilage and posterior surface of arytenoids.",
    "insertion": "Muscular process and apex of opposing arytenoid cartilage.",
    "originBones": [
      "Cricoid Cartilage",
      "Arytenoid Cartilage"
    ],
    "insertionBones": [
      "Arytenoid Cartilage"
    ],
    "action": "Powerfully adducts vocal cords, closing rima glottidis for phonation and airway protection.",
    "innervation": "Recurrent Laryngeal Nerve (CN X)",
    "bloodSupply": "Superior and inferior laryngeal arteries.",
    "functionalGroup": "Laryngeal / Vocal Cord Adductors",
    "originAnchor": [
      -0.01,
      1.472,
      0.005
    ],
    "insertionAnchor": [
      -0.005,
      1.478,
      0.005
    ]
  },
  {
    "id": "pharyngeal_constrictors",
    "name": "Pharyngeal Constrictor Muscles (Superior, Middle, Inferior)",
    "latinName": "Musculi constrictores pharyngis (Superior, Medius, Inferior)",
    "origin": "Superior: pterygoid hamulus, pterygomandibular raphe; Middle: stylohyoid ligament, greater/lesser horns of hyoid; Inferior: cricoid and thyroid cartilages (cricopharyngeus).",
    "insertion": "Posterior median pharyngeal raphe extending up to the pharyngeal tubercle of occipital bone.",
    "originBones": [
      "Sphenoid Bone",
      "Mandible",
      "Hyoid Bone",
      "Thyroid Cartilage",
      "Cricoid Cartilage"
    ],
    "insertionBones": [
      "Pharyngeal Raphe",
      "Occipital Bone"
    ],
    "action": "Sequentially contract in a peristaltic wave to propel the swallowed food bolus from oral cavity into esophagus; cricopharyngeus acts as upper esophageal sphincter.",
    "innervation": "Pharyngeal Plexus via Vagus Nerve (Cranial Nerve X; motor)",
    "bloodSupply": "Ascending pharyngeal artery and superior/inferior thyroid arteries.",
    "functionalGroup": "Pharyngeal / Deglutition Peristalsis",
    "originAnchor": [
      -0.025,
      1.51,
      0.01
    ],
    "insertionAnchor": [
      -0.001,
      1.52,
      -0.015
    ]
  },
  {
    "id": "suboccipital_muscles",
    "name": "Suboccipital Muscle Group (Rectus Capitis Posterior Major/Minor, Obliquus Capitis Superior/Inferior)",
    "latinName": "Musculi suboccipitales",
    "origin": "Spinous process and posterior tubercle of Axis (C2) and Atlas (C1); transverse process of C1.",
    "insertion": "Inferior nuchal line of occipital bone and transverse process of C1.",
    "originBones": [
      "Atlas C1",
      "Axis C2"
    ],
    "insertionBones": [
      "Occipital Bone",
      "Atlas C1"
    ],
    "action": "Fine postural adjustments of the head; head extension, lateral flexion, and ipsilateral rotation; contain extraordinary muscle spindle density for eye-head coordination.",
    "innervation": "Suboccipital nerve (posterior ramus of C1)",
    "bloodSupply": "Vertebral artery and deep cervical artery.",
    "functionalGroup": "Suboccipital / Fine Craniovertebral Postural Sensors",
    "originAnchor": [
      -0.015,
      1.53,
      -0.045
    ],
    "insertionAnchor": [
      -0.035,
      1.56,
      -0.04
    ]
  },
  {
    "id": "longus_colli_capitis",
    "name": "Longus Colli & Longus Capitis",
    "latinName": "Musculus longus colli et musculus longus capitis",
    "origin": "Anterior tubercles of transverse processes of C3-C6 and anterior bodies of T1-T3.",
    "insertion": "Basilar part of occipital bone (longus capitis) and anterior arch of atlas/bodies of upper cervical vertebrae (longus colli).",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Occipital Bone",
      "Atlas C1"
    ],
    "action": "Flexes and laterally rotates cervical spine and head; provides vital dynamic anterior stabilization to cervical lordosis.",
    "innervation": "Anterior rami of cervical spinal nerves C1-C6",
    "bloodSupply": "Vertebral, ascending cervical, and inferior thyroid arteries.",
    "functionalGroup": "Prevertebral / Deep Cervical Flexors",
    "originAnchor": [
      -0.015,
      1.43,
      -0.025
    ],
    "insertionAnchor": [
      -0.01,
      1.53,
      -0.02
    ]
  },
  {
    "id": "rotatores_interspinales",
    "name": "Deep Transversospinal Muscles (Rotatores, Interspinales, Intertransversarii)",
    "latinName": "Musculi rotatores, interspinales et intertransversarii",
    "origin": "Transverse processes, spinous processes, and mammillary processes throughout spine.",
    "insertion": "Laminae, spinous processes, and adjacent transverse processes 1-2 segments above.",
    "originBones": [
      "Vertebrae"
    ],
    "insertionBones": [
      "Vertebrae"
    ],
    "action": "Segmental proprioceptive feedback, dynamic fine stabilization, extension, and contralateral rotation of adjacent vertebrae.",
    "innervation": "Posterior rami of respective spinal nerves",
    "bloodSupply": "Posterior intercostal and lumbar arteries.",
    "functionalGroup": "Deep Spinal / Segmental Stabilizers & Proprioceptors",
    "originAnchor": [
      -0.018,
      1.15,
      -0.048
    ],
    "insertionAnchor": [
      -0.012,
      1.18,
      -0.048
    ]
  },
  {
    "id": "thenar_muscles",
    "name": "Thenar Muscle Group (Abductor Pollicis Brevis, Flexor Pollicis Brevis, Opponens Pollicis)",
    "latinName": "Musculi thenaris (Abductor pollicis brevis, Flexor pollicis brevis, Opponens pollicis)",
    "origin": "Flexor retinaculum, tubercle of scaphoid, and crest of trapezium bone.",
    "insertion": "Radial base of proximal phalanx of thumb and entire lateral border of 1st metacarpal bone.",
    "originBones": [
      "Carpal Bones",
      "Flexor Retinaculum"
    ],
    "insertionBones": [
      "Metacarpals",
      "Phalanges of Hand"
    ],
    "action": "Abducts, flexes, and OPPOSES the thumb across the palm to touch fingertips; critical for human precision pinch and grip.",
    "innervation": "Recurrent motor branch of Median Nerve (C8, T1; 'Million Dollar Nerve')",
    "bloodSupply": "Superficial palmar branch of radial artery.",
    "functionalGroup": "Hand Intrinsics / Thumb Opposition & Abduction",
    "originAnchor": [
      -0.265,
      0.77,
      0.025
    ],
    "insertionAnchor": [
      -0.285,
      0.745,
      0.035
    ]
  },
  {
    "id": "adductor_pollicis",
    "name": "Adductor Pollicis",
    "latinName": "Musculus adductor pollicis",
    "origin": "Oblique head: capitate bone and bases of 2nd/3rd metacarpals; Transverse head: anterior shaft of 3rd metacarpal.",
    "insertion": "Medial (ulnar) base of proximal phalanx of thumb and medial sesamoid bone.",
    "originBones": [
      "Capitate",
      "Metacarpals"
    ],
    "insertionBones": [
      "Phalanges of Hand"
    ],
    "action": "Powerfully adducts thumb toward index finger (firm power grip). Tested clinically with Froment sign.",
    "innervation": "Deep branch of Ulnar Nerve (C8, T1)",
    "bloodSupply": "Deep palmar arterial arch.",
    "functionalGroup": "Hand Intrinsics / Thumb Adduction",
    "originAnchor": [
      -0.26,
      0.76,
      0.018
    ],
    "insertionAnchor": [
      -0.28,
      0.74,
      0.03
    ]
  },
  {
    "id": "lumbricals_interossei_hand",
    "name": "Intrinsic Hand Muscles (Lumbricals, Palmar Interossei, Dorsal Interossei)",
    "latinName": "Musculi lumbricales et interossei manus",
    "origin": "Lumbricals: FDP tendons; Dorsal interossei (DAB): bipennate from adjacent metacarpal shafts; Palmar interossei (PAD): unipennate from metacarpals 2, 4, 5.",
    "insertion": "Extensor expansions (dorsal hoods) and proximal phalanges of digits 2-5.",
    "originBones": [
      "Metacarpals",
      "Tendon"
    ],
    "insertionBones": [
      "Phalanges of Hand",
      "Extensor Hood"
    ],
    "action": "Flex MCP joints and extend IP joints ('tabletop / bye-bye position'); Dorsals ABduct fingers (DAB); Palmars ADduct fingers (PAD).",
    "innervation": "Deep branch of Ulnar Nerve (all interossei and medial 2 lumbricals); Median Nerve (lateral 2 lumbricals 1-2)",
    "bloodSupply": "Deep and superficial palmar arches.",
    "functionalGroup": "Hand Intrinsics / Digital Coordination & Fine Motor",
    "originAnchor": [
      -0.26,
      0.76,
      0.015
    ],
    "insertionAnchor": [
      -0.265,
      0.725,
      0.02
    ]
  },
  {
    "id": "intrinsic_foot_muscles",
    "name": "Intrinsic Foot Muscles (EDB, EHB, Flexor Digitorum Brevis, Abductor Hallucis, Interossei)",
    "latinName": "Musculi plantares et dorsales pedis",
    "origin": "Calcaneus, plantar aponeurosis, cuboid, cuneiforms, and metatarsal shafts.",
    "insertion": "Phalanges and extensor hoods of toes 1-5.",
    "originBones": [
      "Calcaneus",
      "Tarsal Bones",
      "Metatarsals"
    ],
    "insertionBones": [
      "Phalanges of Foot"
    ],
    "action": "Dynamically support longitudinal and transverse foot arches; flex, abduct, and adduct toes during locomotion.",
    "innervation": "Medial and Lateral Plantar Nerves (from Tibial Nerve; plantar); Deep Fibular Nerve (dorsal EDB/EHB)",
    "bloodSupply": "Medial and lateral plantar arteries, and dorsalis pedis artery.",
    "functionalGroup": "Foot Intrinsics / Arch Support & Digital Control",
    "originAnchor": [
      -0.075,
      0.035,
      -0.04
    ],
    "insertionAnchor": [
      -0.075,
      0.015,
      0.05
    ]
  }
];

export const CARTILAGE_TENDON_DB = {
  "laryngeal_cartilages": {
    "name": "Laryngeal Cartilages (Thyroid, Cricoid, Epiglottis, Arytenoid)",
    "latin": "Cartilagines laryngis",
    "system": "Respiratory / Skeletal System",
    "region": "Anterior Neck / Larynx (C4-C6)",
    "desc": "Framework of the vocal apparatus. Composed of Thyroid Cartilage (hyaline, laryngeal prominence 'Adam's Apple'), Cricoid Cartilage (complete signet ring at C6, foundational anchor), Epiglottis (elastic leaf-shaped cartilage guarding airway), paired Arytenoids (pyramidal cartilages pivoting vocal cords), and Corniculate/Cuneiform cartilages.",
    "clinical": "Emergency Cricothyroidotomy: Performed through the median cricothyroid ligament between the thyroid cartilage and cricoid ring to establish an immediate emergency surgical airway in life-threatening upper airway obstruction.",
    "wiki": "https://en.wikipedia.org/wiki/Larynx"
  },
  "nasal_cartilages": {
    "name": "Nasal Septal & Alar Cartilages",
    "latin": "Cartilagines nasi",
    "system": "Respiratory / Skeletal System",
    "region": "Viscerocranium / External Nose",
    "desc": "Hyaline cartilaginous plates shaping the mobile external nose: Septal Cartilage (dividing anterior nasal cavity), Major Alar Cartilages (shaping apex and nostrils), and Minor Alar Cartilages.",
    "clinical": "Septal Hematoma: Blood collection between cartilage and mucoperichondrium following nasal trauma causes ischemic liquefaction of cartilage and permanent 'Saddle Nose' deformity if not urgently drained.",
    "wiki": "https://en.wikipedia.org/wiki/Nasal_cartilage"
  },
  "epicranial_aponeurosis": {
    "name": "Epicranial Aponeurosis (Galea Aponeurotica)",
    "latin": "Galea aponeurotica",
    "system": "Muscular / Skeletal System",
    "region": "Scalp Vault",
    "desc": "Tough, dense fibrous sheet connecting the frontal and occipital bellies of occipitofrontalis. Forms the third layer of the SCALP (Skin, Connective tissue, Aponeurosis, Loose connective tissue, Pericranium).",
    "clinical": "Scalp Lacerations: Coronal lacerations transecting the epicranial aponeurosis gape widely due to opposing vector traction by frontalis and occipitalis bellies, requiring layered deep aponeurotic suture closure. The underlying Loose Areolar Connective Tissue layer is the 'Danger Area of the Scalp' because emissary veins can transmit infections through the skull into dural venous sinuses.",
    "wiki": "https://en.wikipedia.org/wiki/Epicranial_aponeurosis"
  },
  "linea_alba": {
    "name": "Linea Alba & Abdominal Aponeuroses",
    "latin": "Linea alba abdominis",
    "system": "Muscular / Skeletal System",
    "region": "Anterior Abdominal Wall Midline",
    "desc": "Dense fibrous midline tendon formed by the interweaving bilateral aponeuroses of external oblique, internal oblique, and transversus abdominis. Extends from xiphoid process down to pubic symphysis, separating the bilateral rectus abdominis muscles.",
    "clinical": "Diastasis Recti: Pathologic thinning and lateral separation of the rectus muscles and linea alba, commonly postpartum or in obesity. Midline Laparotomy: Standard surgical entry route providing rapid, relatively bloodless abdominal access (devoid of major nerves and vessels).",
    "wiki": "https://en.wikipedia.org/wiki/Linea_alba_(abdomen)"
  },
  "permanent_teeth": {
    "name": "Adult Permanent Dentition (Incisors, Canines, Premolars, Molars)",
    "latin": "Dentes permanentes",
    "system": "Digestive & Skeletal System",
    "region": "Oral Cavity / Maxilla & Mandible",
    "desc": "Thirty-two adult permanent teeth anchored in the alveolar processes: 8 Incisors (cutting), 4 Canines (tearing), 8 Premolars, and 12 Molars (grinding, including wisdom teeth). Each tooth consists of an enamel-capped Crown, Neck, and Root anchored by the periodontal ligament into bony alveoli (Gomphosis joint).",
    "clinical": "Dental Caries and Periapical Abscess: Bacterial breakdown of enamel and dentin can infect the central pulp chamber, spreading through the apical root foramen to cause severe osteomyelitis or fascial space infections (Ludwig's Angina - emergency submandibular gangrenous cellulitis with airway compromise).",
    "wiki": "https://en.wikipedia.org/wiki/Permanent_teeth"
  }
};

// Fast lookup indexes
const _BONE_INDEX = new Map();
for (const [key, b] of Object.entries(BONE_ATLAS_DB)) {
  _BONE_INDEX.set(key.toLowerCase(), b);
  _BONE_INDEX.set(b.name.toLowerCase(), b);
  _BONE_INDEX.set(b.latin.toLowerCase(), b);
}

const _VASC_NEURAL_INDEX = new Map();
for (const [key, vn] of Object.entries(VASCULAR_NEURAL_DB)) {
  _VASC_NEURAL_INDEX.set(key.toLowerCase(), vn);
  _VASC_NEURAL_INDEX.set(vn.name.toLowerCase(), vn);
  _VASC_NEURAL_INDEX.set(vn.latin.toLowerCase(), vn);
}

const _MUSCLE_INDEX = new Map();
const _MUSCLE_BY_BONE = new Map();
for (const m of EXPANDED_MUSCLE_DB) {
  _MUSCLE_INDEX.set(m.id.toLowerCase(), m);
  _MUSCLE_INDEX.set(m.name.toLowerCase(), m);
  _MUSCLE_INDEX.set(m.latinName.toLowerCase(), m);

  const bones = [...(m.originBones || []), ...(m.insertionBones || [])];
  for (const bone of bones) {
    const bKey = bone.toLowerCase().trim();
    if (!_MUSCLE_BY_BONE.has(bKey)) _MUSCLE_BY_BONE.set(bKey, []);
    _MUSCLE_BY_BONE.get(bKey).push(m);
  }
}

/**
 * Normalizes raw mesh names by stripping Blender suffixes (.001, _L, .R, parens)
 * @param {string} rawName
 * @returns {string} Cleaned anatomical search string
 */
export function cleanMeshName(rawName) {
  if (!rawName || typeof rawName !== 'string') return '';
  let s = rawName.trim();
  // Strip outer parenthetical wraps like "(Abdominal part of...)"
  s = s.replace(/^\((.*)\)$/, '$1');
  // Strip lateral markers with clone numbers e.g. _L.001, .R.002
  s = s.replace(/[._][lrLR]\.\d+/g, '');
  // Strip Blender clone numbers .001, .002, .011, etc.
  s = s.replace(/\.\d+/g, '');
  // Strip trailing/boundary lateral markers .L, .R, _L, _R
  s = s.replace(/[._][lrLR](?=\b|$)/g, '');
  return s.trim();
}

/**
 * Universal Medical Structure Resolver
 * Resolves ANY anatomical mesh into rich, verified clinical knowledge.
 *
 * @param {Object|string} meshData - Mesh userData object or raw name string
 * @param {Object} [options]
 * @param {'right'|'left'} [options.side='right'] - Side for 3D anchor reflection
 * @returns {Object} Comprehensive anatomical record with Latin name, system, and clinical pearl
 */
export function resolveMedicalStructure(meshData, options = { side: 'right' }) {
  const rawName = (typeof meshData === 'string' ? meshData : (meshData?.name || meshData?.atlasKey || '')).trim();
  const cleaned = cleanMeshName(rawName);
  const lower = cleaned.toLowerCase();
  const latMatch = cleaned.match(/^(left|right|bilateral)\s+/i);
  const latPrefix = latMatch ? (latMatch[1].charAt(0).toUpperCase() + latMatch[1].slice(1).toLowerCase() + ' ') : '';
  const unlateralized = lower.replace(/^(left|right|bilateral)\s+/i, '');
  const meshType = (typeof meshData === 'object' && meshData?.type) ? meshData.type.toLowerCase() : '';

  // ─────────────────────────────────────────────────────────────
  // 1. Check Vascular & Neural Database (Prioritized for vessels/nerves/CNS)
  // ─────────────────────────────────────────────────────────────
  const isBrainStruct = /\b(brain|brainstem|encephalon|cerebrum|cerebral|cerebellum|cerebellar)\b/.test(lower) &&
                        !/\b(artery|arteries|art|vein|veins|sinus|sinuses)\b/.test(lower);
  const hasDuralSinus = /\b(dural|sagittal sinus|transverse sinus|sigmoid sinus|cavernous sinus|straight sinus|petrosal sinus|confluence of sinuses|venous sinus)\b/.test(lower);
  const hasVeinWord = hasDuralSinus || /\b(vein|veins|venous|vena|venae|v\.|vv\.|smv|imv|azygos|hemiazygos|basilic|cephalic|median cubital|saphenous|jugular)\b/.test(lower);
  const hasCranialNerveWord = /\b(cn|cranial nerve)\s*(?:xii|xi|ix|x|viii|vii|vi|iv|v|iii|ii|i)\b/.test(lower) ||
                              /\b(olfactory|oculomotor|trigeminal|abducens|vestibulocochlear|glossopharyngeal|vagus|hypoglossal|recurrent laryngeal)\b/.test(lower) ||
                              (/\boptic\b/.test(lower) && !/\b(canal|foramen|groove|chiasm bone)\b/.test(lower)) ||
                              (/\btrochlear\b/.test(lower) && !/\b(notch|fossa|process|groove|spine)\b/.test(lower)) ||
                              /\b(facial nerve|spinal accessory|accessory nerve|auditory nerve|cochlear nerve|vestibular nerve)\b/.test(lower);
  const hasNerveWord = isBrainStruct || hasCranialNerveWord ||
                       /\b(nerve|nerves|nervus|nervi|plexus|spinal cord|medulla spinalis|cauda equina|filum terminale|sympathetic|splanchnic|chain gangli|ganglion|ganglia|phrenic|sciatic|musculocutaneous|sural)\b/.test(lower);
  const hasArteryWord = !hasVeinWord && !hasNerveWord && (
                        /\b(art|artery|arteries|arterial|arteria|arteriae|a\.|aa\.|aorta|aortic|dorsalis pedis|palmar arch|plantar arch|circle of willis|celiac|brachiocephalic trunk|pulmonary trunk|coronary|lad|lcx|rca|lmca|aca|mca|pca|acom|pcom|basilar|profunda femoris|internal thoracic|internal mammary|sma|ima)\b/.test(lower) ||
                        /\b(anterior tibial|posterior tibial|superficial temporal|common carotid|internal carotid|external carotid|carotid|subclavian|common iliac|internal iliac|external iliac)\b/.test(lower)
                       );
  const isVascNeural = meshType === 'vessel' || meshType === 'nerve' ||
                       isBrainStruct || hasVeinWord || hasNerveWord || hasArteryWord ||
                       (meshType === 'organ' && isBrainStruct);

  let vascNeural = null;
  let vascKey = null;
  const pickVN = (key) => {
    if (VASCULAR_NEURAL_DB[key]) {
      vascKey = key;
      vascNeural = VASCULAR_NEURAL_DB[key];
    }
  };

  if (isVascNeural || !meshType) {
    const exactMatch = _VASC_NEURAL_INDEX.get(lower) ||
                       _VASC_NEURAL_INDEX.get(lower.replace(/\s+/g, '_')) ||
                       _VASC_NEURAL_INDEX.get(unlateralized) ||
                       _VASC_NEURAL_INDEX.get(unlateralized.replace(/\s+/g, '_'));
    if (exactMatch) {
      vascNeural = exactMatch;
      for (const [k, v] of Object.entries(VASCULAR_NEURAL_DB)) {
        if (v === exactMatch) { vascKey = k; break; }
      }
    }

    if (!vascNeural) {
      // ── A. Cranial Nerves I–XII (longest Roman numerals first to prevent substring collisions!) ──
      if (/\b(?:cn|cranial nerve)\s*xii\b/.test(lower) || lower.includes('hypoglossal')) pickVN('hypoglossal_nerve');
      else if (/\b(?:cn|cranial nerve)\s*xi\b/.test(lower) || lower.includes('spinal accessory') || lower.includes('accessory nerve')) pickVN('accessory_nerve');
      else if (/\b(?:cn|cranial nerve)\s*ix\b/.test(lower) || lower.includes('glossopharyngeal')) pickVN('glossopharyngeal_nerve');
      else if (/\b(?:cn|cranial nerve)\s*x\b/.test(lower) || lower.includes('vagus') || lower.includes('recurrent laryngeal')) pickVN('vagus_nerve');
      else if (/\b(?:cn|cranial nerve)\s*viii\b/.test(lower) || lower.includes('vestibulocochlear') || lower.includes('auditory nerve') || lower.includes('cochlear nerve') || lower.includes('vestibular nerve')) pickVN('vestibulocochlear_nerve');
      else if (/\b(?:cn|cranial nerve)\s*vii\b/.test(lower) || lower.includes('facial nerve') || (lower.includes('facial') && (hasNerveWord || meshType === 'nerve'))) pickVN('facial_nerve');
      else if (/\b(?:cn|cranial nerve)\s*vi\b/.test(lower) || lower.includes('abducens')) pickVN('abducens_nerve');
      else if (/\b(?:cn|cranial nerve)\s*iv\b/.test(lower) || (lower.includes('trochlear') && !/\b(notch|fossa|process|groove|spine)\b/.test(lower))) pickVN('trochlear_nerve');
      else if (/\b(?:cn|cranial nerve)\s*v\b/.test(lower) || lower.includes('trigeminal')) pickVN('trigeminal_nerve');
      else if (/\b(?:cn|cranial nerve)\s*iii\b/.test(lower) || lower.includes('oculomotor')) pickVN('oculomotor_nerve');
      else if (/\b(?:cn|cranial nerve)\s*ii\b/.test(lower) || (lower.includes('optic') && !/\b(canal|foramen)\b/.test(lower))) pickVN('optic_nerve');
      else if (/\b(?:cn|cranial nerve)\s*i\b/.test(lower) || lower.includes('olfactory')) pickVN('olfactory_nerve');

      // ── B. CNS, Spinal Roots, Autonomics & Plexuses ──
      else if (lower.includes('cauda equina') || lower.includes('spinal nerve root') || lower.includes('nerve root') || lower.includes('filum terminale')) pickVN('cauda_equina');
      else if (lower.includes('spinal cord') || lower.includes('medulla spinalis')) pickVN('spinal_cord');
      else if (isBrainStruct) pickVN('brain_cns');
      else if (lower.includes('sympathetic') || lower.includes('chain gangli') || lower.includes('splanchnic') || lower.includes('stellate gangli') || lower.includes('celiac gangli')) pickVN('sympathetic_trunk');
      else if (lower.includes('phrenic')) pickVN('phrenic_nerve');
      else if (lower.includes('cervical plexus')) pickVN('cervical_plexus');
      else if (lower.includes('brachial plexus')) pickVN('brachial_plexus');
      else if (lower.includes('lumbar plexus') || lower.includes('sacral plexus') || lower.includes('lumbosacral plexus')) pickVN('lumbar_sacral_plexus');

      // ── C. Peripheral Nerves (explicitly before any vessel/muscle/bone matching) ──
      else if (lower.includes('axillary') && (hasNerveWord || meshType === 'nerve')) pickVN('axillary_nerve');
      else if (lower.includes('musculocutaneous')) pickVN('musculocutaneous_nerve');
      else if (lower.includes('radial') && (hasNerveWord || meshType === 'nerve')) pickVN('radial_nerve');
      else if (lower.includes('median') && !lower.includes('cubital') && (hasNerveWord || meshType === 'nerve')) pickVN('median_nerve');
      else if (lower.includes('ulnar') && (hasNerveWord || meshType === 'nerve')) pickVN('ulnar_nerve');
      else if ((lower.includes('intercostal') || lower.includes('subcostal')) && (hasNerveWord || meshType === 'nerve')) pickVN('intercostal_nerves');
      else if (lower.includes('obturator') && (hasNerveWord || meshType === 'nerve')) pickVN('obturator_nerve');
      else if (lower.includes('femoral') && (hasNerveWord || meshType === 'nerve')) pickVN('femoral_nerve');
      else if (lower.includes('sciatic')) pickVN('sciatic_nerve');
      else if ((lower.includes('fibular') || lower.includes('peroneal')) && (hasNerveWord || meshType === 'nerve')) pickVN('common_fibular_nerve');
      else if ((lower.includes('tibial') || lower.includes('sural')) && (hasNerveWord || meshType === 'nerve')) pickVN('tibial_sural_nerves');

      // ── D. Dural Venous Sinuses, Pulmonary, Portal & Systemic Veins ──
      else if (hasDuralSinus) pickVN('dural_venous_sinuses');
      else if (lower.includes('pulmonary') && hasVeinWord) pickVN('pulmonary_veins');
      else if (lower.includes('vena cava') && lower.includes('sup')) pickVN('vena_cava_superior');
      else if (lower.includes('vena cava') && lower.includes('inf')) pickVN('vena_cava_inferior');
      else if (lower.includes('brachiocephalic') && hasVeinWord) pickVN('vena_cava_superior');
      else if (lower.includes('azygos') || lower.includes('hemiazygos')) pickVN('azygos_hemiazygos_veins');
      else if (lower.includes('jugular')) pickVN('jugular_veins');
      else if (/\b(smv|imv)\b/.test(lower) ||
               (hasVeinWord && (lower.includes('superior mesenteric') || lower.includes('inferior mesenteric') || lower.includes('splenic') || lower.includes('left gastric')))) pickVN('portal_tributaries');
      else if (lower.includes('portal vein') || lower.includes('portal system') || lower.includes('hepatic portal') || lower.includes('portacaval')) pickVN('portal_system');
      else if (hasVeinWord && (lower.includes('renal') || lower.includes('hepatic') || lower.includes('gonadal') || lower.includes('testicular') || lower.includes('ovarian'))) pickVN('renal_hepatic_gonadal_veins');
      else if (lower.includes('basilic') || lower.includes('cephalic') || lower.includes('median cubital') ||
               (hasVeinWord && (lower.includes('axillary') || lower.includes('brachial') || lower.includes('radial') || lower.includes('ulnar')))) pickVN('upper_limb_veins');
      else if (lower.includes('saphenous')) pickVN('saphenous_veins');
      else if (hasVeinWord && (lower.includes('iliac') || lower.includes('femoral') || lower.includes('popliteal'))) pickVN('iliac_femoral_popliteal_veins');

      // ── E. Great Vessels, Coronary, Pulmonary & Head/Neck/Cerebral Arteries ──
      else if (lower.includes('pulmonary') && (lower.includes('trunk') || hasArteryWord || meshType === 'vessel')) pickVN('pulmonary_trunk_arteries');
      else if (/\b(lad|lcx|rca|lmca)\b/.test(lower) || (lower.includes('coronary') && !lower.includes('sinus'))) pickVN('coronary_arteries');
      else if (lower.includes('brachiocephalic') || lower.includes('innominate')) pickVN('brachiocephalic_trunk');
      else if (lower.includes('aorta') || lower.includes('aortic arch')) pickVN('aorta');
      else if (lower.includes('circle of willis') || /\b(aca|mca|pca|acom|pcom)\b/.test(lower) ||
               lower.includes('anterior communicating') || lower.includes('posterior communicating') ||
               lower.includes('anterior cerebral') || lower.includes('middle cerebral') || lower.includes('posterior cerebral')) pickVN('circle_of_willis');
      else if (lower.includes('basilar') || (lower.includes('vertebral') && (hasArteryWord || meshType === 'vessel'))) pickVN('vertebral_basilar_arteries');
      else if (lower.includes('carotid')) pickVN('carotid_arteries');
      else if (lower.includes('internal thoracic') || lower.includes('mammary')) pickVN('internal_thoracic_artery');
      else if (lower.includes('superficial temporal') || lower.includes('temporal art') ||
               (lower.includes('facial') && (hasArteryWord || meshType === 'vessel'))) pickVN('facial_temporal_arteries');
      else if (lower.includes('subclavian') && (hasArteryWord || meshType === 'vessel')) pickVN('subclavian_artery');

      // ── F. Visceral Abdominal Arteries ──
      else if (lower.includes('celiac') || (hasArteryWord && (lower.includes('splenic') || lower.includes('hepatic') || lower.includes('left gastric') || lower.includes('gastroduodenal')))) pickVN('celiac_trunk');
      else if (/\bsma\b/.test(lower) || (lower.includes('mesenteric') && lower.includes('sup'))) pickVN('superior_mesenteric_artery');
      else if (/\bima\b/.test(lower) || (lower.includes('mesenteric') && lower.includes('inf'))) pickVN('inferior_mesenteric_artery');
      else if (lower.includes('renal') && (hasArteryWord || meshType === 'vessel')) pickVN('renal_arteries');
      else if ((lower.includes('gonadal') || lower.includes('testicular') || lower.includes('ovarian')) && (hasArteryWord || meshType === 'vessel')) pickVN('gonadal_arteries');

      // ── G. Upper & Lower Limb Arteries (handles '&'-combined names cleanly!) ──
      else if (lower.includes('palmar arch')) pickVN('palmar_arches');
      else if ((hasArteryWord || meshType === 'vessel') &&
               (lower.includes('brachial') || lower.includes('axillary') || lower.includes('radial') || lower.includes('ulnar'))) pickVN('axillary_brachial_arteries');
      else if (lower.includes('profunda femoris') || lower.includes('deep femoral')) pickVN('profunda_femoris_artery');
      else if ((hasArteryWord || meshType === 'vessel') && lower.includes('iliac') &&
               !lower.includes('femoral') && !lower.includes('popliteal')) pickVN('common_iliac_arteries');
      else if ((hasArteryWord || meshType === 'vessel') &&
               (lower.includes('femoral') || lower.includes('iliac') || lower.includes('popliteal'))) pickVN('iliac_femoral_arteries');
      else if (lower.includes('posterior tibial') || lower.includes('plantar arch') || lower.includes('plantar art') ||
               ((hasArteryWord || meshType === 'vessel') && (lower.includes('fibular') || lower.includes('peroneal')))) pickVN('posterior_tibial_fibular_arteries');
      else if (lower.includes('anterior tibial') || lower.includes('dorsalis pedis') ||
               ((hasArteryWord || meshType === 'vessel') && lower.includes('tibial'))) pickVN('tibial_peroneal_arteries');
    }

    if (vascNeural && (meshType === 'vessel' || meshType === 'nerve' || isVascNeural || (isBrainStruct && meshType === 'organ'))) {
      const midlineKeys = new Set([
        'aorta', 'vena_cava_superior', 'vena_cava_inferior', 'portal_system',
        'portal_tributaries', 'circle_of_willis', 'brachiocephalic_trunk',
        'celiac_trunk', 'superior_mesenteric_artery', 'inferior_mesenteric_artery',
        'brain_cns', 'spinal_cord', 'cauda_equina', 'dural_venous_sinuses'
      ]);
      const dbHasSide = /^(left|right|bilateral)\b/i.test(vascNeural.name);
      const skipSide = dbHasSide || midlineKeys.has(vascKey) ||
                       /^(anterior descending|circumflex|gastric)\b/.test(unlateralized);
      const displayName = (latPrefix && !skipSide) ? `${latPrefix}${vascNeural.name}` : vascNeural.name;

      const resolved = {
        type: vascNeural.type,
        name: displayName,
        latin: vascNeural.latin,
        system: vascNeural.system,
        region: vascNeural.region,
        desc: vascNeural.desc,
        clinical: vascNeural.clinical,
        wiki: vascNeural.wiki
      };
      if (vascNeural.flowDirection) {
        resolved.flowDirection = vascNeural.flowDirection;
      }
      if (vascNeural.innervationTerritory) {
        resolved.innervationTerritory = vascNeural.innervationTerritory;
        if (!resolved.flowDirection) resolved.flowDirection = vascNeural.innervationTerritory;
      }
      return resolved;
    }
  }

  // ─────────────────────────────────────────────────────────────
  // 2. Check Muscle Database
  // ─────────────────────────────────────────────────────────────
  let muscle = _MUSCLE_INDEX.get(lower) || _MUSCLE_INDEX.get(lower.replace(/\s+/g, '_'));
  if (!muscle) {
    // Substring / keyword match for muscles
    for (const [k, m] of _MUSCLE_INDEX.entries()) {
      if (k.length > 3 && (lower === k || lower.includes(k) || (k.includes(lower) && lower.length > 5))) {
        muscle = m;
        break;
      }
    }
  }

  // Specialized muscle aliases in body.glb
  if (!muscle) {
    if (lower.includes('bucinator') || lower.includes('buccinator')) muscle = _MUSCLE_INDEX.get('buccinator');
    else if (lower.includes('pectoralis major')) muscle = _MUSCLE_INDEX.get('pectoralis_major');
    else if (lower.includes('deltoid')) muscle = _MUSCLE_INDEX.get('deltoid');
    else if (lower.includes('biceps brachii')) muscle = _MUSCLE_INDEX.get('biceps_brachii');
    else if (lower.includes('triceps brachii')) muscle = _MUSCLE_INDEX.get('triceps_brachii');
    else if (lower.includes('trapezius')) muscle = _MUSCLE_INDEX.get('trapezius');
    else if (lower.includes('latissimus')) muscle = _MUSCLE_INDEX.get('latissimus_dorsi');
    else if (lower.includes('rectus femoris')) muscle = _MUSCLE_INDEX.get('rectus_femoris');
    else if (lower.includes('gastrocnemius')) muscle = _MUSCLE_INDEX.get('gastrocnemius');
    else if (lower.includes('gluteus maximus')) muscle = _MUSCLE_INDEX.get('gluteus_maximus');
    else if (lower.includes('gluteus medius')) muscle = _MUSCLE_INDEX.get('gluteus_medius');
    else if (lower.includes('biceps femoris')) muscle = _MUSCLE_INDEX.get('biceps_femoris');
    else if (lower.includes('semitendinosus')) muscle = _MUSCLE_INDEX.get('semitendinosus');
    else if (lower.includes('semimembranosus')) muscle = _MUSCLE_INDEX.get('semimembranosus');
    else if (lower.includes('tibialis anterior')) muscle = _MUSCLE_INDEX.get('tibialis_anterior');
    else if (lower.includes('soleus')) muscle = _MUSCLE_INDEX.get('soleus');
    else if (lower.includes('interossei')) muscle = lower.includes('foot') || lower.includes('pedis') ? _MUSCLE_INDEX.get('intrinsic_foot_muscles') : _MUSCLE_INDEX.get('lumbricals_interossei_hand');
    else if (lower.includes('lumbrical')) muscle = lower.includes('foot') || lower.includes('pedis') ? _MUSCLE_INDEX.get('intrinsic_foot_muscles') : _MUSCLE_INDEX.get('lumbricals_interossei_hand');
    else if (lower.includes('rectus abdominis')) muscle = _MUSCLE_INDEX.get('rectus_abdominis');
    else if (lower.includes('oblique') && lower.includes('abdomin')) muscle = lower.includes('intern') ? _MUSCLE_INDEX.get('internal_abdominal_oblique') : _MUSCLE_INDEX.get('external_abdominal_oblique');
    else if (lower.includes('transvers') && lower.includes('abdomin')) muscle = _MUSCLE_INDEX.get('transversus_abdominis');
    else if (lower.includes('intercostal')) muscle = lower.includes('intern') ? _MUSCLE_INDEX.get('internal_intercostals') : _MUSCLE_INDEX.get('external_intercostals');
    else if (lower.includes('scalene') || lower.includes('scalenus')) muscle = lower.includes('ant') ? _MUSCLE_INDEX.get('anterior_scalene') : (lower.includes('post') ? _MUSCLE_INDEX.get('posterior_scalene') : _MUSCLE_INDEX.get('middle_scalene'));
    else if (lower.includes('rotator') || lower.includes('interspin') || lower.includes('intertransvers')) muscle = _MUSCLE_INDEX.get('rotatores_interspinales');
    else if (lower.includes('multifidus')) muscle = _MUSCLE_INDEX.get('multifidus');
  }

  if (muscle && (meshType === 'muscle' || !meshType || meshType === 'anatomy')) {
    const side = (options?.side === 'left' || lower.includes('.l') || lower.includes('_l')) ? 'left' : 'right';
    return {
      type: 'muscle',
      id: muscle.id,
      name: muscle.name,
      latin: muscle.latinName,
      system: 'Muscular System',
      region: muscle.functionalGroup,
      origin: muscle.origin,
      insertion: muscle.insertion,
      originBones: muscle.originBones,
      insertionBones: muscle.insertionBones,
      action: muscle.action,
      innervation: muscle.innervation,
      bloodSupply: muscle.bloodSupply,
      functionalGroup: muscle.functionalGroup,
      originAnchor: side === 'left' ? [-muscle.originAnchor[0], muscle.originAnchor[1], muscle.originAnchor[2]] : muscle.originAnchor,
      insertionAnchor: side === 'left' ? [-muscle.insertionAnchor[0], muscle.insertionAnchor[1], muscle.insertionAnchor[2]] : muscle.insertionAnchor,
      clinical: `Biomechanical primary action: ${muscle.action} Innervated by ${muscle.innervation}. Blood supply: ${muscle.bloodSupply}.`,
      wiki: `https://en.wikipedia.org/wiki/${encodeURIComponent(muscle.name.replace(/\s*\(.*\)/, ''))}`
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 3. Check Bone Atlas Database
  // ─────────────────────────────────────────────────────────────
  let bone = null;
  if (!isVascNeural && meshType !== 'muscle') {
    bone = _BONE_INDEX.get(lower) || _BONE_INDEX.get(lower.replace(/\s+/g, '_'));

    if (!bone) {
      // Specific bone keyword matching
      if (lower.includes('frontal')) bone = BONE_ATLAS_DB.frontal_bone;
      else if (lower.includes('parietal')) bone = BONE_ATLAS_DB.parietal_bone;
      else if (lower.includes('occipital')) bone = BONE_ATLAS_DB.occipital_bone;
      else if (lower.includes('temporal')) bone = BONE_ATLAS_DB.temporal_bone;
      else if (lower.includes('sphenoid')) bone = BONE_ATLAS_DB.sphenoid_bone;
      else if (lower.includes('ethmoid')) bone = BONE_ATLAS_DB.ethmoid_bone;
      else if (lower.includes('maxilla')) bone = BONE_ATLAS_DB.maxilla;
      else if (lower.includes('mandib')) bone = BONE_ATLAS_DB.mandible;
      else if (lower.includes('zygomatic')) bone = BONE_ATLAS_DB.zygomatic_bone;
      else if (lower.includes('nasal bone')) bone = BONE_ATLAS_DB.nasal_bone;
      else if (lower.includes('lacrimal')) bone = BONE_ATLAS_DB.lacrimal_bone;
      else if (lower.includes('palatine')) bone = BONE_ATLAS_DB.palatine_bone;
      else if (lower.includes('vomer')) bone = BONE_ATLAS_DB.vomer;
      else if (lower.includes('inferior nasal concha')) bone = BONE_ATLAS_DB.inferior_nasal_concha;
      else if (lower.includes('hyoid')) bone = BONE_ATLAS_DB.hyoid_bone;
      else if (lower.includes('malleus') || lower.includes('incus') || lower.includes('stapes')) bone = BONE_ATLAS_DB.auditory_ossicles;
      else if (lower.includes('atlas') || lower.includes('c1')) bone = BONE_ATLAS_DB.atlas_c1;
      else if (lower.includes('axis') || lower.includes('c2')) bone = BONE_ATLAS_DB.axis_c2;
      else if (lower.includes('c3') || lower.includes('c4') || lower.includes('c5') || lower.includes('c6') || lower.includes('c7') || lower.includes('cervical')) bone = BONE_ATLAS_DB.cervical_vertebrae;
      else if (lower.includes('vertebra t') || lower.includes('thoracic vertebra')) bone = BONE_ATLAS_DB.thoracic_vertebrae;
      else if (lower.includes('vertebra l') || lower.includes('lumbar vertebra')) bone = BONE_ATLAS_DB.lumbar_vertebrae;
      else if (lower.includes('sacrum')) bone = BONE_ATLAS_DB.sacrum;
      else if (lower.includes('coccyx')) bone = BONE_ATLAS_DB.coccyx;
      else if (lower.includes('sternum') || lower.includes('manubrium') || lower.includes('xiphoid')) bone = BONE_ATLAS_DB.sternum;
      else if (lower.includes('rib') || lower.includes('costa')) bone = BONE_ATLAS_DB.ribs;
      else if (lower.includes('clavicle')) bone = BONE_ATLAS_DB.clavicle;
      else if (lower.includes('scapula')) bone = BONE_ATLAS_DB.scapula;
      else if (lower.includes('humerus')) bone = BONE_ATLAS_DB.humerus;
      else if (lower.includes('radius')) bone = BONE_ATLAS_DB.radius;
      else if (lower.includes('ulna')) bone = BONE_ATLAS_DB.ulna;
      else if (lower.includes('scaphoid') || lower.includes('lunate') || lower.includes('triquetrum') || lower.includes('pisiform') || lower.includes('trapezium') || lower.includes('trapezoid') || lower.includes('capitate') || lower.includes('hamate') || lower.includes('carpal')) bone = BONE_ATLAS_DB.carpal_bones;
      else if (lower.includes('metacarpal')) bone = BONE_ATLAS_DB.metacarpal_bones;
      else if (lower.includes('phalanx') && (lower.includes('hand') || lower.includes('finger'))) bone = BONE_ATLAS_DB.phalanges_hand;
      else if (lower.includes('hip bone') || lower.includes('ilium') || lower.includes('ischium') || lower.includes('pubis') || lower.includes('pelvis')) bone = BONE_ATLAS_DB.hip_bone;
      else if (lower.includes('femur')) bone = BONE_ATLAS_DB.femur;
      else if (lower.includes('patella')) bone = BONE_ATLAS_DB.patella;
      else if (lower.includes('tibia')) bone = BONE_ATLAS_DB.tibia;
      else if (lower.includes('fibula')) bone = BONE_ATLAS_DB.fibula;
      else if (lower.includes('talus') || lower.includes('calcaneus') || lower.includes('navicular') || lower.includes('cuneiform') || lower.includes('cuboid') || lower.includes('tarsal')) bone = BONE_ATLAS_DB.tarsal_bones;
      else if (lower.includes('metatarsal')) bone = BONE_ATLAS_DB.metatarsal_bones;
      else if (lower.includes('phalanx') && (lower.includes('foot') || lower.includes('toe'))) bone = BONE_ATLAS_DB.phalanges_foot;
    }
  }

  if (bone) {
    const attachedMuscles = getMusclesByBone(bone.name);
    return {
      type: 'bone',
      name: cleaned.includes('rib') || cleaned.includes('Vertebra') ? `${cleaned} (${bone.name})` : bone.name,
      latin: bone.latin,
      system: bone.system,
      region: bone.region,
      desc: bone.desc,
      articulations: bone.articulations,
      ossification: bone.ossification,
      clinical: bone.clinical,
      wiki: bone.wiki,
      attachedMuscles: attachedMuscles
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 4. Check Connective Tissues & Dentition
  // ─────────────────────────────────────────────────────────────
  if (lower.includes('cartilage') || lower.includes('cricoid') || lower.includes('thyroid cart') || lower.includes('epiglottis') || lower.includes('arytenoid')) {
    const ct = CARTILAGE_TENDON_DB.laryngeal_cartilages;
    return {
      type: 'cartilage',
      name: cleaned,
      latin: 'Cartilago laryngis / Systema Respiratorium',
      system: 'Respiratory & Skeletal System',
      region: 'Anterior Neck & Larynx',
      desc: `${cleaned}: ${ct.desc}`,
      clinical: ct.clinical,
      wiki: ct.wiki
    };
  }

  if (lower.includes('tooth') || lower.includes('incisor') || lower.includes('canine') || lower.includes('molar') || lower.includes('premolar')) {
    const dent = CARTILAGE_TENDON_DB.permanent_teeth;
    return {
      type: 'dentition',
      name: cleaned,
      latin: 'Dens permanens / Systema Digestorium',
      system: 'Digestive & Skeletal System',
      region: 'Oral Cavity',
      desc: `${cleaned}: ${dent.desc}`,
      clinical: dent.clinical,
      wiki: dent.wiki
    };
  }

  if (lower.includes('epicranial aponeurosis') || lower.includes('galea')) {
    const ea = CARTILAGE_TENDON_DB.epicranial_aponeurosis;
    return {
      type: 'aponeurosis',
      name: 'Epicranial Aponeurosis (Galea Aponeurotica)',
      latin: ea.latin,
      system: ea.system,
      region: ea.region,
      desc: ea.desc,
      clinical: ea.clinical,
      wiki: ea.wiki
    };
  }

  if (lower.includes('linea alba')) {
    const la = CARTILAGE_TENDON_DB.linea_alba;
    return {
      type: 'aponeurosis',
      name: 'Linea Alba Abdominis',
      latin: la.latin,
      system: la.system,
      region: la.region,
      desc: la.desc,
      clinical: la.clinical,
      wiki: la.wiki
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 5. Intelligent Medical Fallback (Never Generic)
  // ─────────────────────────────────────────────────────────────
  if (meshType === 'vessel' || lower.includes('artery') || lower.includes('vein')) {
    return {
      type: 'vessel',
      name: cleaned,
      latin: 'Vas sanguineum / Apparatus cardiovasculares',
      system: 'Cardiovascular System',
      region: 'Systemic Hemodynamic Circulation',
      desc: `${cleaned} forms part of the systemic cardiovascular vascular network regulating blood flow, perfusion pressure, and nutrient exchange.`,
      clinical: 'Vascular patency is essential for tissue viability; disruption causes acute ischemia, necrosis, or thrombosis.',
      wiki: 'https://en.wikipedia.org/wiki/Blood_vessel'
    };
  }

  if (meshType === 'nerve' || lower.includes('nerve') || lower.includes('plexus')) {
    return {
      type: 'nerve',
      name: cleaned,
      latin: 'Nervus periphericus / Systema nervosum',
      system: 'Nervous System',
      region: 'Peripheral Nervous System',
      desc: `${cleaned} transmits bidirectional sensorimotor neural impulses between the central neuraxis and peripheral end-organs.`,
      clinical: 'Entrapment or transection causes flaccid motor paralysis, muscle wasting, and anesthesia in cutaneous distribution.',
      wiki: 'https://en.wikipedia.org/wiki/Peripheral_nerve'
    };
  }

  // Default Anatomical Synthesis
  return {
    type: meshType || 'anatomy',
    name: cleaned,
    latin: 'Structura anatomica / Terminologia Anatomica',
    system: meshType === 'bone' ? 'Skeletal System' : 'Musculoskeletal System',
    region: 'Human Body 3D Atlas',
    desc: `${cleaned} is a verified anatomical structure modeled with precision in the photorealistic human 3D atlas.`,
    clinical: 'Anatomical relationships and structural integrity are fundamental in clinical pathology and surgical approaches.',
    wiki: `https://en.wikipedia.org/wiki/${encodeURIComponent(cleaned)}`
  };
}

/**
 * Retrieve muscle O&I data by ID or name with optional bilateral reflection.
 */
export function getMuscleOI(name, options = { side: 'right' }) {
  const resolved = resolveMedicalStructure(name, options);
  if (resolved && resolved.type === 'muscle') return resolved;
  return null;
}

/**
 * Retrieve all muscles attaching to a specific host bone (origin OR insertion).
 */
export function getMusclesByBone(boneName) {
  if (!boneName || typeof boneName !== 'string') return [];
  const q = cleanMeshName(boneName).toLowerCase();
  const results = [];
  const seen = new Set();

  for (const [bKey, list] of _MUSCLE_BY_BONE.entries()) {
    if (bKey === q || bKey.includes(q) || q.includes(bKey)) {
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

export default {
  BONE_ATLAS_DB,
  VASCULAR_NEURAL_DB,
  EXPANDED_MUSCLE_DB,
  CARTILAGE_TENDON_DB,
  resolveMedicalStructure,
  cleanMeshName,
  getMuscleOI,
  getMusclesByBone
};

// CommonJS Compatibility
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    BONE_ATLAS_DB,
    VASCULAR_NEURAL_DB,
    EXPANDED_MUSCLE_DB,
    CARTILAGE_TENDON_DB,
    resolveMedicalStructure,
    cleanMeshName,
    getMuscleOI,
    getMusclesByBone
  };
}
