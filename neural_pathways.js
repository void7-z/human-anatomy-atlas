// Macroscopic teaching paths. Local control points and radii are millimetres.
// The X coordinates in bilateral tables are for the left side before reflection.
export function mapNeural({ THREE, addTube, registerMesh, bothSides, materials, ganglionGeo, SPINE, link }) {
  const brainstem = 'Brainstem (Midbrain, Pons & Medulla)';
  const cord = 'Spinal Cord (Medulla Spinalis)';
  const chiasm = 'Optic Chiasm & Optic Nerves (CN II)';
  const cns = { subLayer: 'cns', region: 'Brain / CNS' };
  const spine = Object.fromEntries(Object.entries(SPINE).map(([level, p]) =>
    [level, p.map(v => Math.round(v * 1000))]));
  const series = (letter, n) => Array.from({length:n}, (_, i) => letter + (i + 1));
  const cervical = series('C', 8), thoracic = series('T', 12), lumbar = series('L', 5);
  const sacral = series('S', 5), levels = [...cervical, ...thoracic, ...lumbar, ...sacral, 'Co1'];
  const cordPoints = [...cervical.slice(0, 7), ...thoracic, 'L1']
    .map(key => [0, spine[key][1], spine[key][2] - 11]);
  cordPoints.push([0,1085,-37]);

  const metres = p => p.map(v => v / 1000);
  addTube([[0,1592,-8],[0,1576,-14],[0,1558,-22],[0,1543,-32]].map(metres),
    .0085, .0052, materials.cns, { ...cns, name:brainstem,
      description:'Midbrain, pons and medulla form a continuous conduit between diencephalon and cervical cord.' }, 12, 10);
  addTube(cordPoints.map(metres), .005, .0015, materials.cns,
    { ...cns, name:cord, region:'Spinal canal',
      description:'From the medulla at the foramen magnum to the conus near L1–L2. Lower roots descend in the lumbar cistern.' },
    36, 10, t => (.0046 + .0018 * Math.exp(-(((t-.20)/.09)**2)) +
      .0015 * Math.exp(-(((t-.84)/.08)**2))) * (1 - .72 * Math.max(0, (t-.92)/.08)));
  link(cord, brainstem, 'start', -1);

  // Points at centres of nuclei denote relay stations, not continuous axons.
  const callosum = 'Corpus Callosum';
  addTube([[-34,1643,-18],[-13,1636,-16],[0,1633,-16],[13,1636,-16],[34,1643,-18]].map(metres),
    .0035, .0035, materials.cns, { ...cns, name:callosum,
      description:'Representative interhemispheric commissural fibres arch over the lateral ventricles.' }, 12, 8);
  addTube([[-25,1594,49],[-9,1596,29],[0,1596,24],[9,1596,29],[25,1594,49]].map(metres),
    .0021, .0021, materials.cns, { ...cns, name:chiasm,
      description:'Retinal axons enter the optic chiasm. Nasal fibres cross and temporal fibres remain ipsilateral.' }, 12, 8);
  const impar = 'Ganglion Impar';
  const terminal = new THREE.Mesh(ganglionGeo, materials.autonomic);
  terminal.position.set(0,.854,-.064);
  registerMesh(terminal, { name:impar, subLayer:'autonomic', region:'Pelvis',
    description:'Midline sympathetic ganglion joining the two trunks anterior to the sacrococcygeal junction.' });

  bothSides((s, label, side) => {
    const local = name => label + ' ' + name;
    const other = name => (s === 1 ? 'Right ' : 'Left ') + name;
    const point = ([x,y,z]) => metres([s*x,y,z]);
    let subLayer = 'cns', region = 'Brain / CNS';
    // A null parent is used for a separately linked midline or crossing pathway.
    function route(name, parent, pts, description, r = 1, index = 'nearest', aliases = []) {
      const meta = { name:local(name), subLayer, side, region, description };
      if (aliases.length) meta.aliases = aliases.map(local);
      addTube(pts.map(point), r / 1000, r * .00078, materials[subLayer], meta,
        Math.max(6, (pts.length - 1) * 3), r > 1.7 ? 8 : 6);
      if (parent) link(local(name), local(parent), 'start', index);
      return name;
    }
    function ganglion(name, parent, p, description, scale = .75) {
      const mesh = new THREE.Mesh(ganglionGeo, materials[subLayer]);
      mesh.position.set(...point(p));
      mesh.scale.setScalar(scale);
      registerMesh(mesh, { name:local(name), subLayer, side, region, description });
      link(local(name), local(parent), 0);
      return name;
    }
    function stem(name, pts, description, r) {
      route(name, null, pts, description, r);
      link(local(name), brainstem);
      return name;
    }
    const thalamus = stem('Thalamus', [[0,1592,-8],[8,1603,-12],[12,1611,-15]],
      'Diencephalic relay for ascending sensory pathways and motor circuits. The line represents its connection to the midbrain.', 4);
    const hemisphere = route('Thalamocortical Projection', thalamus,
      [[12,1611,-15],[19,1617,-12],[26,1631,-13],[34,1643,-18]],
      'Sensory projection through posterior internal capsule and corona radiata to postcentral cortex.', 2.3);
    link(callosum, local(hemisphere), s === 1 ? 'end' : 'start', -1);
    const cerebellum = stem('Middle Cerebellar Peduncle',
      [[0,1576,-14],[18,1575,-29],[29,1579,-46]], 'Transverse pontine fibres pass into the cerebellar hemisphere.', 3.1);
    for (const [part,y,z,text] of [
      ['Superior',1589,-10,'Predominantly cerebellar output towards midbrain and thalamus.'],
      ['Inferior',1561,-21,'Conveys medullary and spinal inputs to cerebellum.']
    ]) {
      const peduncle = stem(part+' Cerebellar Peduncle', [[0,y,z],[11,y,-31],[29,1579,-46]], text, 2.2);
      link(local(peduncle), local(cerebellum), 'end', -1);
    }
    const motor = stem('Corticospinal Tract (Supradecussational)',
      [[0,1551,-26],[5,1560,-15],[6,1575,-8],[10,1591,-4],[18,1612,-8],[26,1634,-4],[31,1649,-6]],
      'Motor cortex through posterior internal capsule, crus cerebri, pons and medullary pyramid. Most fibres cross in the caudal medulla.', 1.55);
    const spinalTrack = (x,z) => cordPoints.filter((_,i) => i % 2 === 0).map(([_,y,d]) => [x,y,d+z]);
    const lateral = route('Lateral Corticospinal Tract', null, [[0,1551,-26], ...spinalTrack(3,0)],
      'After pyramidal decussation, descends in the lateral funiculus to segmental motor circuits. Side refers to spinal cord.', .9);
    link(local(lateral), other(motor), 'start', 0);
    link(local(lateral), cord, 'functional');
    const lemniscus = route('Medial Lemniscus', thalamus,
      [[12,1611,-15],[6,1588,-9],[4,1572,-14],[3,1562,-18],[-3,1559,-26]],
      'Second-order fibres cross as internal arcuate fibres in the medulla and ascend to the ventral posterolateral thalamus.', 1.1);
    for (const [name,from,x,text] of [
      ['Fasciculus Gracilis',0,1,'Lower trunk and lower limb to the ipsilateral gracile nucleus.'],
      ['Fasciculus Cuneatus',6,2.5,'Upper trunk and upper limb above approximately T6 to the ipsilateral cuneate nucleus.']
    ]) {
      route(name,null, [[3,1559,-26],...spinalTrack(x,-3).slice(0,from || undefined)],
        'Dorsal column carrying discriminative touch, vibration and conscious proprioception. '+text,.8);
      link(local(name),other(lemniscus),'start',-1);
      link(local(name),cord,'functional');
    }
    const pain = route('Spinothalamic Tract',thalamus,
      [[12,1611,-15],[9,1585,-13],[6,1568,-19],...spinalTrack(3,2)],
      'Pain and temperature fibres cross near entry in the spinal anterior white commissure, then ascend contralaterally to the thalamus.', .8);
    link(local(pain),cord,'functional');

    // Olfaction bypasses the initial thalamic relay. Vision reaches the occipital lobe via the LGN.
    const olfactory = route('Olfactory Tract (CN I)',null,[[18,1599,2],[8,1604,18],[8,1605,44]],
      'Bulb fibres traverse the tract to primary olfactory cortex, including piriform cortex.',1.5);
    const hypothalamus = stem('Hypothalamic Projection',[[0,1592,-8],[4,1596,2],[6,1600,6]],
      'Schematic connection between hypothalamic autonomic centres and brainstem.',1.7);
    const limbic = route('Amygdaloid Projection',hypothalamus,[[6,1600,6],[14,1597,1],[18,1599,2]],
      'Limbic circuitry links olfactory input with hypothalamic autonomic responses.',1.2,-1);
    link(local(olfactory),local(limbic),'functional');
    const bulb = ganglion('Olfactory Bulb',olfactory,[8,1605,44],'Relay above the cribriform plate.',.95);
    route('Olfactory Nerve Filaments (CN I)',bulb,[[8,1605,44],[7,1599,45],[6,1590,49]],
      'Olfactory mucosa to the bulb through the cribriform plate.',.85);
    const geniculate = route('Lateral Geniculate Nucleus',thalamus,[[12,1611,-15],[17,1603,-18]],
      'Thalamic relay between optic tract and optic radiation.',2.2);
    const optic = route('Optic Tract (CN II)',null,[[0,1596,24],[12,1595,12],[17,1603,-18]],
      'Carries the contralateral visual field from the chiasm to the lateral geniculate nucleus.',1.8);
    link(chiasm,local(optic),2,0);
    link(local(optic),local(geniculate),'end',-1);
    route('Optic Radiation',geniculate,[[17,1603,-18],[32,1611,-29],[27,1621,-51],[13,1618,-65]],
      'Geniculocalcarine fibres fan posteriorly towards visual cortex.',1.7);

    region = 'Head & Neck';
    const third = stem('Oculomotor Nerve (CN III)',[[0,1590,-8],[12,1588,10],[18,1590,28]],
      'Ventral midbrain through the cavernous sinus wall and superior orbital fissure.',1.3);
    route('Superior Division of CN III',third,[[18,1590,28],[23,1599,37],[25,1603,50]],'Levator palpebrae superioris and superior rectus.');
    const lowerIII = route('Inferior Division of CN III',third,[[18,1590,28],[21,1587,36],[23,1585,50]],
      'Medial and inferior recti, inferior oblique and parasympathetic fibres to ciliary ganglion.');
    stem('Trochlear Nerve (CN IV)',[[0,1586,-12],[6,1586,-22],[14,1588,-9],[17,1594,23],[19,1601,47]],
      'Emerges dorsally after midbrain decussation, wraps around the midbrain and enters the orbit to superior oblique.',.85);
    const fifth = stem('Trigeminal Nerve (CN V)',[[0,1580,-12],[12,1579,-7],[24,1576,14]],
      'Large sensory root and smaller motor root leave the lateral pons. Motor fibres bypass the ganglion to join V3.',2.5);
    const trigeminal = ganglion('Trigeminal Ganglion',fifth,[24,1576,14],'Sensory cell bodies for the three divisions in Meckel’s cave.',1.3);
    const v1 = route('Ophthalmic Division (CN V1)',trigeminal,[[24,1576,14],[19,1589,22],[20,1594,30]],
      'Sensory division through superior orbital fissure to orbit, forehead and dorsum of nose.',1.3);
    const v2 = route('Maxillary Division (CN V2)',trigeminal,[[24,1576,14],[23,1576,24],[27,1573,35]],
      'Sensory division through foramen rotundum to pterygopalatine fossa and midface.',1.45);
    const v3 = route('Mandibular Division (CN V3)',trigeminal,[[24,1576,14],[32,1564,16],[36,1556,21]],
      'Through foramen ovale to infratemporal fossa. Supplies the lower face and muscles of mastication.',1.6);
    const frontal = route('Frontal Nerve',v1,[[20,1594,30],[24,1603,41],[25,1604,54]],'Runs along the orbital roof and divides into supraorbital and supratrochlear branches.');
    route('Supraorbital Nerve',frontal,[[25,1604,54],[25,1617,61],[27,1641,51]],'Forehead and anterior scalp.');
    route('Supratrochlear Nerve',frontal,[[25,1604,54],[15,1611,61],[11,1633,57]],'Medial forehead and upper eyelid.',.7);
    const nasal = route('Nasociliary Nerve',v1,[[20,1594,30],[17,1597,39],[13,1591,50]],'Corneal, ethmoidal and nasal sensation.');
    route('Lacrimal Nerve',v1,[[20,1594,30],[34,1599,41],[39,1599,54]],'Lateral superior orbit and lacrimal gland.');
    route('Infraorbital Nerve',v2,[[27,1573,35],[26,1579,46],[27,1574,57]],'Infraorbital canal to cheek, lower eyelid and upper lip.');
    route('Zygomatic Nerve',v2,[[27,1573,35],[37,1586,43],[43,1586,46]],'Zygomatic and temporal skin.');
    route('Superior Alveolar Branches',v2,[[27,1573,35],[32,1564,37],[23,1558,48]],'Representative maxillary dental branches.');
    const alveolar = route('Inferior Alveolar Nerve',v3,[[36,1556,21],[33,1547,23],[29,1534,36],[22,1532,46]],'Mandibular canal to lower teeth.');
    route('Mental Nerve',alveolar,[[22,1532,46],[21,1534,52],[14,1537,56]],'Mental foramen to lower lip and chin.');
    const lingual = route('Lingual Nerve',v3,[[36,1556,21],[27,1548,29],[16,1540,35],[8,1545,45]],'General sensation from anterior two thirds of tongue. Joined by chorda tympani.');
    const auricular = route('Auriculotemporal Nerve',v3,[[36,1556,21],[44,1559,9],[53,1570,6],[55,1600,9]],'Temporal skin and auricle. Carries otic ganglion fibres to parotid.');
    route('Masseteric Nerve',v3,[[36,1556,21],[43,1566,25],[46,1543,29]],'Crosses the mandibular notch to masseter.');
    route('Buccal Nerve (V3)',v3,[[36,1556,21],[40,1554,36],[36,1553,48]],'Sensory supply to cheek mucosa and skin.');
    stem('Abducens Nerve (CN VI)',[[0,1572,-16],[5,1578,4],[15,1586,23],[33,1592,44]],'Pontomedullary junction through cavernous sinus and superior orbital fissure to lateral rectus.');
    const facial = stem('Facial Nerve (CN VII)',[[0,1572,-16],[29,1571,-7],[37,1568,1],[40,1554,-4],[45,1556,13]],
      'Pontomedullary junction through internal acoustic meatus, facial canal and stylomastoid foramen to parotid plexus.',1.65);
    for (const [branch,end,target] of [
      ['Temporal',[45,1616,39],'upper facial muscles'],['Zygomatic',[39,1591,53],'orbicularis oculi'],
      ['Buccal',[30,1554,56],'buccinator and upper lip muscles'],['Marginal Mandibular',[20,1527,47],'lower lip muscles'],
      ['Cervical',[32,1495,23],'platysma']
    ]) route(branch+' Branch (CN VII)',facial,[[45,1556,13],[49,(1556+end[1])/2,25],end],
      'Parotid plexus motor branch to '+target+'.',.8,-1);
    const eighth = stem('Vestibulocochlear Nerve (CN VIII)',[[0,1571,-16],[15,1571,-13],[31,1572,-6]],
      'Sensory fibres accompany the facial nerve through the internal acoustic meatus to the pontomedullary junction.',1.6);
    route('Vestibular Nerve',eighth,[[31,1572,-6],[37,1575,-8],[42,1579,-7]],'Balance input from labyrinth.');
    route('Cochlear Nerve',eighth,[[31,1572,-6],[35,1571,-3],[40,1569,-3]],'Auditory input from cochlea.');
    const ninth = stem('Glossopharyngeal Nerve (CN IX)',[[0,1565,-19],[14,1562,-9],[25,1547,-2],[19,1540,15],[11,1542,30]],
      'Medulla through jugular foramen to stylopharyngeus, pharynx and posterior third of tongue.',1.2);
    route('Carotid Sinus Nerve',ninth,[[25,1547,-2],[25,1521,4],[25,1493,5]],'Afferents from carotid body and sinus.',.75);
    const vagus = stem('Vagus Nerve (CN X)',[[0,1562,-20],[19,1552,-7],[32,1516,4],[32,1448,4],[24,1380,-4],[14,1310,-22],[8,1240,-26],[6,1196,-20]],
      'Medulla through jugular foramen and carotid sheath. Passes behind lung root into oesophageal plexus and through the hiatus.',1.9);
    route('Superior Laryngeal Nerve',vagus,[[32,1516,4],[25,1501,12],[15,1488,19]],'Internal branch supplies sensation above the glottis. External branch supplies cricothyroid.');
    route('Recurrent Laryngeal Nerve',vagus,s === 1 ?
      [[24,1380,-4],[24,1352,5],[18,1340,4],[12,1355,-4],[9,1416,-4],[12,1474,12]] :
      [[32,1448,4],[41,1413,2],[34,1403,-9],[15,1415,-7],[12,1474,12]],
      'Loops under the '+(s === 1 ? 'aortic arch' : 'right subclavian artery')+' and ascends to intrinsic laryngeal muscles except cricothyroid.');
    const accessory = route('Accessory Nerve (CN XI)',null,[[0,1480,-41],[8,1507,-38],[9,1543,-29],[13,1552,-20],[31,1524,-8],[47,1488,-18],[93,1430,-41]],
      'Upper cervical spinal rootlets ascend through the foramen magnum, exit through the jugular foramen and supply sternocleidomastoid and trapezius.',1.3);
    link(local(accessory),cord);
    stem('Hypoglossal Nerve (CN XII)',[[0,1560,-21],[15,1551,-6],[26,1528,5],[23,1527,25],[9,1538,42]],'Medulla through hypoglossal canal to intrinsic and extrinsic tongue muscles except palatoglossus.',1.3);

    // Segmental roots descend progressively farther before exit below the cervical enlargement.
    // Source heights interpolate cord segments, distinct from the vertebral level of each exit.
    const ventral = lvl => lvl+' Ventral Ramus';
    const exits = {};
    const cervicalPlexus = 'Cervical Plexus (C1-C4)';
    const upper = 'Brachial Plexus (Upper Trunk C5-C6)';
    const middle = 'Brachial Plexus (Middle Trunk C7)';
    const lower = 'Brachial Plexus (Lower Trunk C8-T1)';
    const lumbarPlexus = 'Lumbar Plexus (L1-L4)';
    const sacralPlexus = 'Sacral Plexus (L4-S4)';
    const coccygeal = 'Coccygeal Plexus (S4-Co1)';
    const lumbosacral = 'Lumbosacral Trunk (L4-L5)';
    const cauda = { L2:'L2-L3', L4:'L4-L5', S1:'S1-S5' };
    const sourceY = [1543,1538,1527,1512,1499,1486,1475,1463,
      1450,1438,1422,1405,1386,1365,1340,1316,1290,1263,1237,1212,
      1190,1176,1163,1150,1137,1125,1116,1108,1100,1093,1087];
    region = 'Spinal canal';
    levels.forEach((lvl,i) => {
      const h = sourceY[i];
      const z0 = cordPoints.find(p => p[1] <= h)[2];
      const [_,vy,vz] = spine[lvl === 'C8' ? 'C7' : lvl];
      const y = vy + (i < 7 ? 5 : i < 25 ? -7 : 0);
      const x = i < 8 ? 15 : i < 25 ? 20 : 14 - (i-25);
      const z = vz - 4;
      const join = [x,y,z];
      const stemEnd = [x+4,y-1,z+1];
      const apex = [x+12,y-4,vz+5];
      exits[lvl] = apex;
      // Keep the existing cord-and-roots display group through the mixed nerve.
      subLayer = 'cns';
      const root = lvl+' Spinal Nerve Root';
      // C1 frequently lacks a dorsal root and sensory ganglion.
      for (const dorsal of i === 0 ? [false] : [false,true]) {
        const rootName = lvl+(dorsal ? ' Dorsal Root' : ' Ventral Root');
        const sign = dorsal ? -1 : 1;
        const course = [[0,h,z0], [4,h-(h-y)*.16,z0+2*sign]];
        if (i >= 20) {
          const j = (i-20);
          course.push([9-.55*j,(h+y)/2,(z0+z)/2+2*sign]);
        }
        course.push([x-3,y,z+sign*2], join);
        route(rootName,null,course,dorsal ?
          'Sensory fibres from '+lvl+' dorsal root ganglion enter the posterior cord.' :
          'Efferent fibres leave the anterior cord and run toward the '+lvl+' spinal nerve.',
          .86,'nearest',!dorsal && cauda[lvl] ? ['Cauda Equina Root ('+cauda[lvl]+')'] : []);
        link(local(rootName),cord);
        if (dorsal) ganglion(lvl+' Dorsal Root Ganglion',rootName,[x-3,y,z-2],'Sensory neuron cell bodies proximal to the '+lvl+' spinal nerve.',.55);
      }
      route(root,lvl+' Ventral Root',[join,stemEnd],
        i === 0 ? 'C1 spinal nerve between skull and atlas. Predominantly motor.' :
        'Short mixed '+lvl+' spinal nerve after union of the anterior and posterior roots, before division into rami.',1.45,-1);
      if (i) link(local(root),local(lvl+' Dorsal Root'),'start',-1);
      subLayer = 'pns';
      route(ventral(lvl),root,[stemEnd,apex],'Anterior division of the '+lvl+' spinal nerve.',1.17,-1);
      route(lvl+' Dorsal Ramus',root,[stemEnd,[x+8,y-2,vz-7],[x+14,y-5,vz-21]],
        i === 0 ? 'Suboccipital nerve to deep suboccipital muscles.' : 'Posterior division to intrinsic back muscles and overlying skin.',.84,-1,
        i === 0 ? ['Suboccipital Nerve'] : []);
    });

    // Plexus ribbons are aggregate pathways, with individual rami linked at their own junctions.
    function gather(name,inputs,points,description,r,aliases=[]) {
      route(name,inputs[0],points,description,r,-1,aliases);
      inputs.slice(1).forEach((parent,i) => link(local(name),local(parent),i+1,-1));
      return name;
    }
    region = 'Neck';
    gather(cervicalPlexus,cervical.slice(0,4).map(ventral),cervical.slice(0,4).map(k=>exits[k]),
      'Loops formed by anterior rami of C1–C4 deep to sternocleidomastoid.',1.45);
    route('Greater Occipital Nerve','C2 Dorsal Ramus',[[29,1530,-47],[22,1553,-62],[29,1617,-69]],
      'Medial branch of posterior C2 ramus to posterior scalp.',1.1,-1);
    for (const [name,pts,text] of [
      ['Lesser Occipital Nerve',[[27,1531,-21],[43,1534,-20],[51,1579,-24]],'C2, often C3, to scalp posterior to ear.'],
      ['Great Auricular Nerve',[[27,1518,-22],[44,1534,2],[55,1561,1]],'C2–C3 across sternocleidomastoid to ear and parotid skin.'],
      ['Transverse Cervical Nerve',[[27,1507,-22],[38,1504,6],[10,1507,29]],'C2–C3 to anterior neck skin.'],
      ['Supraclavicular Nerves',[[27,1494,-21],[55,1450,-1],[95,1401,16]],'C3–C4 descend to upper chest and shoulder.'],
      ['Ansa Cervicalis',[[27,1544,-16],[29,1524,6],[21,1489,9],[25,1470,10],[35,1488,-11],[27,1507,-22]],'C1 via CN XII and C2–C3 form an infrahyoid motor loop.']
    ]) route(name,cervicalPlexus,pts,text);
    link(local('Ansa Cervicalis'),local(cervicalPlexus),'end',2);
    const phrenic = route('Phrenic Nerve (C3-C5)',cervicalPlexus,
      [exits.C4,[32,1476,-16],[30,1430,4],[32,1350,12],[38,1280,16],[44,1228,18]],
      'C3–C5, principally C4. Descends on anterior scalene, then anterior to the lung root to the diaphragm.',1.4,-1);
    route('C5 Phrenic Contribution',ventral('C5'),[exits.C5,[32,1476,-16]],'C5 contribution to phrenic nerve.',.75,-1);
    link(local(phrenic),local('C5 Phrenic Contribution'),1,-1);

    region = 'Neck / Shoulder';
    // Convergent rootlets connect to identical knots on each trunk.
    function converge(name,roots,p,text,r,aliases=[]) {
      const parents = roots.map(lvl => route(lvl+' Contribution to '+name,ventral(lvl),[exits[lvl],p[0]],
        lvl+' fibres to '+name+'.',r*.7,-1));
      route(name,parents[0],p,text,r,-1,aliases);
      for (const part of parents.slice(1)) link(local(name),local(part),'start',-1);
      return name;
    }
    converge(upper,['C5','C6'],[[56,1454,-20],[82,1432,-16],[102,1411,-12]],'C5 and C6 unite between the scalene muscles.',2);
    route(middle,ventral('C7'),[exits.C7,[61,1432,-22],[100,1405,-17]],
      'Continuation of the C7 anterior ramus.',1.8,-1,['Brachial Plexus (Middle/Lower Trunk C7-T1)']);
    converge(lower,['C8','T1'],[[55,1420,-29],[77,1408,-23],[99,1399,-21]],'C8 and T1 unite above the first rib.',2);
    const cords = { Lateral:[[132,1382,-7],[160,1364,-10]], Medial:[[128,1374,-17],[151,1358,-14]], Posterior:[[131,1376,-27],[157,1362,-26]] };
    const inputs = { Lateral:[], Medial:[], Posterior:[] };
    for (const [id,trunk,start,anterior] of [
      ['Upper',upper,[102,1411,-12],'Lateral'], ['Middle',middle,[100,1405,-17],'Lateral'], ['Lower',lower,[99,1399,-21],'Medial']
    ]) for (const cordName of [anterior,'Posterior']) {
      const name = (cordName === 'Posterior' ? 'Posterior' : 'Anterior')+' Division of '+id+' Trunk';
      inputs[cordName].push(route(name,trunk,[start,cords[cordName][0]],
        'Passes behind clavicle to '+cordName.toLowerCase()+' cord.',1.3,-1));
    }
    for (const [id,pts] of Object.entries(cords)) {
      const name = id+' Cord of Brachial Plexus';
      route(name,inputs[id][0],pts,id+' to the second part of the axillary artery.',2.1,-1);
      for (const parent of inputs[id].slice(1)) link(local(name),local(parent),'start',-1);
    }
    const lat='Lateral Cord of Brachial Plexus', med='Medial Cord of Brachial Plexus', post='Posterior Cord of Brachial Plexus';
    route('Dorsal Scapular Nerve',ventral('C5'),[exits.C5,[58,1442,-42],[80,1341,-76]],'C5 to rhomboids and levator scapulae.');
    converge('Long Thoracic Nerve',['C5','C6','C7'],[[61,1426,-18],[109,1388,-7],[125,1294,9],[112,1218,20]],'C5–C7 to serratus anterior on lateral chest wall.',1.3);
    route('Suprascapular Nerve',upper,[[82,1432,-16],[112,1402,-39],[129,1381,-57],[133,1346,-65]],'Through suprascapular and spinoglenoid notches to supraspinatus and infraspinatus.');
    route('Nerve to Subclavius',upper,[[82,1432,-16],[80,1401,-1]],'C5–C6 to subclavius.',.8);
    for (const [name,parent,end,text] of [
      ['Lateral Pectoral Nerve',lat,[75,1348,52],'Pectoralis major.'],
      ['Medial Pectoral Nerve',med,[88,1310,45],'Pectoralis minor and major.'],
      ['Upper Subscapular Nerve',post,[119,1369,-44],'Upper subscapularis.'],
      ['Lower Subscapular Nerve',post,[134,1319,-42],'Subscapularis and teres major.'],
      ['Thoracodorsal Nerve',post,[113,1245,-51],'Descends on posterior axillary wall to latissimus dorsi.'],
      ['Medial Brachial Cutaneous Nerve',med,[197,1138,-21],'Medial arm skin.'],
      ['Medial Antebrachial Cutaneous Nerve',med,[222,886,12],'Medial forearm skin.']
    ]) route(name,parent,[[145,1371,-14],end],text,.95);
    region = 'Upper limb';
    route('Axillary Nerve',post,[[157,1362,-26],[158,1360,-44],[188,1352,-45],[214,1342,-28]],'Quadrangular space to deltoid and teres minor around the humeral surgical neck.',1.65,-1);
    const muscle = route('Musculocutaneous Nerve',lat,[[160,1364,-10],[184,1298,-8],[208,1210,-2],[238,1124,2]],'Pierces coracobrachialis and supplies anterior arm muscles.',1.65,-1);
    route('Lateral Antebrachial Cutaneous Nerve',muscle,[[238,1124,2],[259,1002,3],[276,872,17]],'Terminal sensory continuation to lateral forearm.',1,-1);
    const radial = route('Radial Nerve',post,[[157,1362,-26],[192,1292,-44],[218,1212,-44],[236,1118,-20]],
      'Passes in the radial groove then anterior to the lateral epicondyle. Supplies triceps and divides near the elbow.',2,-1);
    const deep = route('Deep Branch of Radial Nerve',radial,[[236,1118,-20],[253,1091,-14],[254,1080,-29],[245,1066,-39]],'Traverses supinator.',1.35,-1);
    route('Posterior Interosseous Nerve',deep,[[245,1066,-39],[253,989,-32],[261,865,0]],'Motor supply to deep and superficial extensors in posterior forearm.',1.2,-1);
    const superficial = route('Superficial Branch of Radial Nerve',radial,[[236,1118,-20],[267,1005,-7],[283,920,-7],[279,814,9]],'Deep to brachioradialis to dorsolateral hand.',1.25,-1);
    const medianRoot = route('Lateral Root of Median Nerve',lat,[[160,1364,-10],[167,1330,-11]],'Lateral cord contribution.',1.25,-1);
    const medialRoot = route('Medial Root of Median Nerve',med,[[151,1358,-14],[167,1330,-11]],'Medial cord contribution.',1.25,-1);
    const median = route('Median Nerve',medianRoot,[[167,1330,-11],[190,1280,-16],[208,1190,-12],[234,1096,-2],[246,990,4],[264,848,25],[268,812,33]],
      'Along brachial artery into cubital fossa, through pronator teres and carpal tunnel to palm.',2,-1);
    link(local(median),local(medialRoot),'start',-1);
    route('Anterior Interosseous Nerve',median,[[234,1096,-2],[241,1024,-14],[257,899,5]],'Deep flexors and pronator quadratus.',1.1);
    route('Recurrent Thenar Nerve',median,[[265,833,30],[279,827,36],[287,800,42]],'Thenar motor branch near distal carpal tunnel.');
    route('Palmar Cutaneous Branch of Median Nerve',median,[[256,914,17],[262,850,37],[273,819,41]],'Superficial to flexor retinaculum to lateral palm.',.7);
    const ulnar = route('Ulnar Nerve',med,[[151,1358,-14],[182,1278,-24],[198,1178,-28],[182,1120,-38],[182,1092,-37],[206,1050,-14],[228,985,-8],[244,845,30],[246,823,32]],
      'Behind medial epicondyle and between flexor carpi ulnaris heads, then through Guyon canal.',1.85,-1);
    route('Dorsal Cutaneous Branch of Ulnar Nerve',ulnar,[[236,910,11],[239,848,8],[253,781,10]],'Dorsomedial hand and digits.',.9);
    route('Deep Branch of Ulnar Nerve',ulnar,[[246,823,32],[258,805,26],[281,801,29]],'Deep palmar arch to most intrinsic hand muscles.',1.1,-1);
    const palmar = route('Superficial Branch of Ulnar Nerve',ulnar,[[246,823,32],[246,795,34]],'Sensory branches to medial one and a half digits.',1.1,-1);
    for (const [digit,x,y] of [['Thumb',306,765],['Index',286,718],['Middle',269,708],['Ring',252,716],['Little',238,730]]) {
      const end = [x,y,39];
      if (digit !== 'Little') route('Median Palmar Digital Branch to '+digit,median,[[268,812,33],[x+2,779,38],end],
        'Representative median digital fibres to the '+(digit === 'Ring' ? 'radial half of the ring finger.' : digit.toLowerCase()+'.'),.72,-1);
      if (digit === 'Ring' || digit === 'Little') route('Ulnar Palmar Digital Branch to '+digit,palmar,
        [[246,795,34],[x-4,772,33],[x-4,y,37]],'Ulnar digital fibres to '+(digit === 'Ring' ? 'ulnar half of ring finger.' : 'little finger.'),.72,-1);
      else route('Radial Dorsal Digital Branch to '+digit,superficial,
        [[279,814,9],[x,783,9],[x,y+25,16]],'Sensory branch to proximal dorsal '+digit.toLowerCase()+'.',.68,-1);
    }


    region = 'Thorax / Abdominal wall';
    thoracic.forEach((lvl,i) => {
      const [x,y,z] = exits[lvl];
      const width = [82,99,110,119,125,129,130,129,126,119,109,94][i];
      const end = i < 6 ? [18,y-53,47+7*i] : [22,y-80,88-4*(i-6)];
      const branch = route(lvl + (i === 11 ? ' Subcostal Nerve' : ' Intercostal Nerve'),ventral(lvl),
        [[x,y,z],[54,y-7,z-15],[width*.81,y-19,z-9],[width,y-35,4],end],
        i === 11 ? 'T12 runs below rib 12 into the abdominal wall.' : i<6 ?
          'Anterior ramus in the intercostal space between internal and innermost intercostals.' :
          'Continues beyond the costal margin as a thoracoabdominal nerve to the abdominal wall.',1,-1);
      if (lvl === 'T2') route('Intercostobrachial Nerve',branch,[[width,y-35,4],[141,1350,1],[175,1260,-2]],
        'Lateral cutaneous branch of T2 supplying axilla and upper medial arm.',.9,3);
    });

    region = 'Lumbar plexus';
    gather(lumbarPlexus, lumbar.slice(0,4).map(ventral), lumbar.slice(0,4).map(k=>exits[k]),
      'L1–L4 anterior rami form interconnected loops within psoas major. A contribution from T12 varies.',2.1);
    const lp = (name, level, path, text, r=1.3) =>
      route(name,lumbarPlexus,[exits['L'+level], ...path],text,r,level-1);
    lp('Iliohypogastric Nerve',1,[[64,1082,-29],[99,1032,-6],[83,998,46],[23,931,56]],
      'T12–L1 across quadratus lumborum to abdominal muscles and lateral gluteal and suprapubic skin.');
    lp('Ilioinguinal Nerve',1,[[59,1065,-30],[91,1012,-2],[87,948,36],[43,901,51]],
      'L1 through the inguinal canal to upper medial thigh and external genital skin.');
    const gf=lp('Genitofemoral Nerve',2,[[39,1032,-7],[51,958,14]],'L1–L2 emerges through anterior psoas and descends on its surface.');
    route('Genital Branch of Genitofemoral Nerve',gf,[[51,958,14],[49,921,39],[23,877,44]],'Through the inguinal canal to external genital territory.',.8,-1);
    route('Femoral Branch of Genitofemoral Nerve',gf,[[51,958,14],[62,899,26],[73,842,41]],'Crosses beneath the inguinal ligament to skin over the femoral triangle.',.8,-1);
    lp('Lateral Femoral Cutaneous Nerve',3,[[79,1002,0],[112,935,21],[121,822,31],[129,642,14]],
      'L2–L3 across iliacus near the anterior superior iliac spine to anterolateral thigh skin.');
    const obt=lp('Obturator Nerve',4,[[37,938,-13],[42,856,2],[44,820,8]],
      'Anterior divisions of L2–L4 descend medial to psoas through the obturator canal.',1.7);
    for (const [part,z,text] of [['Anterior',12,'adductor longus, gracilis and usually adductor brevis'],['Posterior',-18,'obturator externus and adductor portion of adductor magnus']])
      route(part+' Division of Obturator Nerve',obt,[[44,820,8],[47,751,z],[56,651,z]],part+' to adductor brevis, supplying '+text+'.',1.2,-1);
    const fem=lp('Femoral Nerve',4,[[60,959,-5],[83,883,37],[89,835,31]],
      'Posterior divisions of L2–L4 emerge lateral to psoas and cross beneath the inguinal ligament lateral to the femoral artery.',2.6);
    region='Thigh';
    route('Anterior Cutaneous Branches of Femoral Nerve',fem,[[89,835,31],[87,755,53],[78,605,44]],'Medial and intermediate cutaneous branches of the anterior division.',1,-1);
    for (const [target,x] of [['Vastus Medialis',64],['Vastus Lateralis',129],['Vastus Intermedius',98],['Rectus Femoris',103],['Sartorius',74]])
      route('Nerve to '+target,fem,[[89,835,31],[x,751,26],[x,634,28]],'Femoral motor branch to '+target.toLowerCase()+'.',1,-1);
    route('Saphenous Nerve',fem,[[89,835,31],[68,716,16],[56,593,7],[45,444,0],[44,287,-13],[46,91,-7],[46,41,35]],
      'Sensory branch through adductor canal to medial knee, leg and foot anterior to medial malleolus.',1.4,-1);

    region='Pelvis';
    gather(lumbosacral,['L4','L5'].map(ventral),[exits.L4,exits.L5,[35,956,-30]],'Descending L4 contribution joins L5 over the sacral ala.',2);
    gather(sacralPlexus,[lumbosacral,...sacral.slice(0,4).map(ventral)],[[35,956,-30],...sacral.slice(0,4).map(k=>exits[k])],
      'Lumbosacral trunk and S1–S4 ventral rami form a plexus anterior to piriformis.',2.6,['Sacral Plexus (L4-S3)']);
    gather(coccygeal,['S4','S5','Co1'].map(ventral),[exits.S4,exits.S5,exits.Co1],
      'S4–S5 and coccygeal ramus form a small plexus on coccygeus.',1.1);
    route('Anococcygeal Nerves',coccygeal,[exits.Co1,[16,832,-66],[13,826,-58]],'Skin between coccyx and anus.',.7,-1);
    const sp=(name,i,path,text,r=1.4) => route(name,sacralPlexus,[exits['S'+i],...path],text,r,i);
    sp('Superior Gluteal Nerve',1,[[65,948,-48],[98,961,-63],[121,918,-46]],'L4–S1 above piriformis to gluteus medius and minimus and tensor fasciae latae.');
    sp('Inferior Gluteal Nerve',2,[[55,891,-55],[91,866,-87]],'L5–S2 below piriformis to gluteus maximus.');
    sp('Nerve to Piriformis',1,[[45,921,-42],[62,899,-56]],'S1–S2 motor supply to piriformis.',.9);
    sp('Nerve to Obturator Internus',2,[[54,877,-57],[46,854,-29],[54,862,-17]],'L5–S2 to superior gemellus and obturator internus.',.9);
    sp('Nerve to Quadratus Femoris',1,[[51,897,-47],[71,845,-37]],'L4–S1 to inferior gemellus and quadratus femoris.',.9);
    sp('Posterior Femoral Cutaneous Nerve',2,[[51,893,-61],[78,792,-86],[87,602,-74],[83,439,-72]],'S1–S3 below piriformis to posterior thigh skin.');
    const pud=sp('Pudendal Nerve',3,[[48,879,-55],[41,857,-43],[37,849,-21],[33,833,3]],
      'S2–S4 via greater sciatic foramen around ischial spine and through lesser sciatic foramen to pudendal canal.');
    route('Inferior Rectal Nerve',pud,[[37,849,-21],[11,828,-22]],'Anal skin and external anal sphincter.',.85,3);
    route('Perineal Nerve',pud,[[33,833,3],[21,821,17]],'Perineal muscles and posterior external genital skin.',.9,-1);
    route('Dorsal Nerve of External Genitalia',pud,[[33,833,3],[18,846,33],[9,841,42]],'Dorsal nerve of the penis or clitoris.',.9,-1);
    region='Posterior thigh';
    const sci=sp('Sciatic Nerve',2,[[59,881,-55],[86,816,-67],[92,708,-64],[93,574,-58],[87,493,-64]],
      'L4–S3 through the greater sciatic foramen below piriformis, then posterior thigh to the upper popliteal fossa.',4.2);
    for (const [target,x,y] of [['Semitendinosus',71,717],['Semimembranosus',66,668],['Long Head of Biceps Femoris',114,708],['Hamstring Part of Adductor Magnus',62,743],['Short Head of Biceps Femoris',122,586]])
      route('Sciatic Branch to '+target,sci,[[92,y+56,-64],[x,y,-59]],(target.startsWith('Short')?'Common fibular':'Tibial')+' division to '+target.toLowerCase()+'.',1);
    region='Leg / Foot';
    const tib=route('Tibial Nerve',sci,[[87,493,-64],[85,429,-74],[86,352,-66],[81,220,-59],[52,100,-62],[48,60,-39],[64,28,1]],
      'L4–S3 through popliteal fossa and deep posterior compartment, behind medial malleolus through tarsal tunnel to sole.',2.3,-1);
    const fib=route('Common Fibular (Peroneal) Nerve',sci,[[87,493,-64],[113,442,-60],[124,417,-45],[124,389,-30]],
      'L4–S2 along biceps femoris and around the fibular neck.',2,-1);
    route('Deep Fibular Nerve',fib,[[124,389,-30],[109,366,-6],[94,252,-8],[87,110,-9],[78,63,14],[66,28,99]],
      'Anterior compartment to ankle dorsiflexors and toe extensors, then first dorsal web space.',1.4,-1);
    const sf=route('Superficial Fibular Nerve',fib,[[124,389,-30],[128,305,-29],[121,162,-20],[112,91,0],[101,53,25]],
      'Lateral compartment to fibularis longus and brevis. Pierces deep fascia to the dorsum of the foot.',1.25,-1);
    for (const [name,x] of [['Medial',59],['Intermediate',99]]) route(name+' Dorsal Cutaneous Nerve',sf,
      [[101,53,25],[x,36,68],[x,22,117]],'Digital branches on the dorsum of the foot.',.75,-1);
    const msc=route('Medial Sural Cutaneous Nerve',tib,[[85,429,-74],[90,348,-90],[101,247,-77]],'Between the heads of gastrocnemius to posterior calf.',1.1,1);
    const lsc=route('Lateral Sural Cutaneous Nerve',fib,[[113,442,-60],[123,397,-60],[126,322,-61]],'Upper lateral calf skin.',1,1);
    const comm=route('Fibular Communicating Branch',lsc,[[126,322,-61],[101,247,-77]],'Variable communication with medial sural cutaneous nerve.',.75,-1);
    const sural=route('Sural Nerve',msc,[[101,247,-77],[109,129,-66],[112,62,-61],[121,27,2],[121,16,91]],'Common formation by union of medial sural cutaneous and fibular communicating branches. Behind lateral malleolus to lateral foot.',1.15,-1);
    link(local(sural),local(comm),'start',-1);
    route('Medial Calcaneal Branches',tib,[[48,60,-39],[62,18,-54]],'Cutaneous supply to heel.',.8,5);
    const mp=route('Medial Plantar Nerve',tib,[[64,28,1],[66,18,42],[70,11,77]],'Medial sole and medial three and a half toes.',1.35,-1);
    const lpN=route('Lateral Plantar Nerve',tib,[[64,28,1],[90,15,36],[107,10,67]],'Lateral sole and lateral one and a half toes. Supplies most intrinsic foot muscles.',1.22,-1);
    route('Deep Branch of Lateral Plantar Nerve',lpN,[[107,10,67],[92,14,66],[72,14,63]],'Interossei, adductor hallucis and lateral lumbricals.',.83,-1);
    for (let i=0;i<5;i++) route('Plantar Digital Branch '+(i+1),i<3?mp:lpN,
      [i<3?[70,11,77]:[107,10,67],[51+15*i,9,100],[51+15*i,9,137-6*i]],'Representative digital supply to plantar toe '+(i+1)+'.',.65,-1);

    // Sympathetic trunk and rami. The beaded trunk is continuous, with
    // segmental inputs rather than a direct link from cervical cord.
    subLayer='autonomic';
    region='Paravertebral';
    const chain='Sympathetic Chain (Trunk)';
    const stations = [
      ['Superior Cervical',[24,1522,-8]],['Middle Cervical',[22,1470,-13]],
      ['Stellate (C7-T1)',[21,1438,-31]],
      ...[...thoracic.slice(1),...lumbar,...sacral.slice(0,4)].map(lvl=>{
        const [_,y,z] = spine[lvl];
        const x = lvl.startsWith('T')?22:lvl.startsWith('L')?18:13;
        return [lvl,[x,y,z+14]];
      })
    ];
    const line = stations.map(([,p])=>p);
    const stationName = k => k+' Sympathetic Ganglion';
    route(chain,null,[...line,[0,854,-64]],'Paravertebral sympathetic chain from superior cervical ganglion to ganglion impar. Ganglion number and fusion vary.',1.2);
    link(impar,local(chain),0,-1);
    for (const [name,p] of stations) ganglion(stationName(name),chain,p,
      'Sympathetic relay at '+name+' level. Cervical and sacral fibres travel along the trunk from thoracolumbar outflow.');
    const gangIndex = i => i<4 ? 0 : i<6 ? 1 : i<=8 ? 2 : Math.min(2+i-8,line.length-1);
    levels.forEach((lvl,i)=>{
      const j=gangIndex(i);
      const [x,y,z]=exits[lvl];
      const [gx,gy,gz]=line[j];
      if(i>=8 && i<=21) {
        const white=route(lvl+' White Ramus Communicans',ventral(lvl),
          [[x,y,z],[x+1,y+3,z+6],line[j]],'Myelinated preganglionic sympathetic fibres reach the trunk from '+lvl+'.',.66,-1);
        link(local(chain),local(white),j,-1);
      }
      const gray=route(lvl+' Gray Ramus Communicans',stationName(stations[j][0]),
        [line[j],[gx+4,(gy+y)/2-3,gz-4],[x-3,y,z]],'Postganglionic fibres rejoin spinal nerve branches for cutaneous vessels, sweat glands and arrector pili.',.59);
      link(local(gray),local(ventral(lvl)),'end');
    });
    route('Internal Carotid Plexus',stationName('Superior Cervical'),[line[0],[24,1558,4],[14,1589,16],[26,1594,47]],'Postganglionic fibres follow the internal carotid artery to orbital targets.');
    region='Thorax / Abdomen';
    const cardi=route('Cardiac Sympathetic Nerve',stationName('Middle Cervical'),
      [line[1],[29,1414,-1],[19,1364,5],[10,1325,13]],'Representative cervical sympathetic contribution to cardiac plexus.');
    const cardiac=route('Cardiac Plexus',cardi,[[10,1325,13],[15,1302,23]],'Sympathetic and vagal fibres at the base of the heart.',1.4,-1);
    const vagal=route('Vagal Cardiac Branch',vagus,[[32,1448,4],[25,1392,12],[10,1325,13]],'Vagal cardiac input to cardiac plexus.');
    link(local(cardiac),local(vagal),'start',-1);
    const lung=route('Pulmonary Plexus',vagus,[[14,1310,-22],[37,1316,-15],[49,1301,-3]],'Vagal and sympathetic contributions along the bronchial tree.',1.2);
    const pulm=route('Pulmonary Sympathetic Branch',stationName('T3'),[[22,1399,-48],[31,1361,-34],[37,1316,-15]],'Representative upper thoracic sympathetic input to pulmonary plexus.');
    link(local(lung),local(pulm),1,-1);
    for (const [name,roots,target,end,organ] of [
      ['Greater Splanchnic Nerve (T5-T9)',[5,6,7,8,9],'Celiac Ganglion',[12,1166,0],'foregut'],
      ['Lesser Splanchnic Nerve (T10-T11)',[10,11],'Aorticorenal Ganglion',[19,1139,-4],'renal'],
      ['Least Splanchnic Nerve (T12)',[12],'Renal Plexus',[35,1119,-11],'renal']
    ]) {
      const source=roots.map(i=>line[i+1]);
      const path=route(name,stationName('T'+roots[0]),[...source,end],
        'Thoracic preganglionic fibres pass through the diaphragm toward the '+target.toLowerCase()+'.',1.05);
      roots.slice(1).forEach((num,i)=>link(local(path),local(stationName('T'+num)),i+1,0));
      ganglion(target,name,end,'Autonomic distribution to '+organ+' territory.',1.05);
    }
    if (s===1) route('Splenic Plexus','Celiac Ganglion',[[12,1166,0],[36,1178,10],[79,1193,-13]],'Fibres along the splenic artery reach the splenic hilum.');
    else route('Hepatic Plexus','Celiac Ganglion',[[12,1166,0],[6,1179,17],[40,1203,20]],'Periarterial fibres accompany hepatic branches to liver.');
    route('Renal Branch','Aorticorenal Ganglion',[[19,1139,-4],[35,1119,-11],[55,s===1?1108:1085,-35]],'Autonomic fibres accompany the renal artery.');
    link(local('Renal Branch'),local('Renal Plexus'),1,0);
    const vagalTrunk=route((s===1?'Anterior':'Posterior')+' Vagal Trunk',vagus,
      [[6,1196,-20],[7,1189,s===1?11:-9],[31*s,1174,21]],
      'Oesophageal plexus contribution, predominantly from the '+label.toLowerCase()+' vagus. Gastric branches supply the stomach.',1.25,-1);
    if (s===-1) {
      const celiac=route('Celiac Branch of Vagus',vagalTrunk,[[7,1189,-9],[12,1166,0],[0,1147,10]],'Posterior vagal fibres traverse the celiac plexus to reach the midgut.');
      const input=route('Superior Mesenteric Sympathetic Branch','Lesser Splanchnic Nerve (T10-T11)',
        [[19,1139,-4],[12,1142,1],[6,1145,6]],'Preganglionic sympathetic input from the lesser splanchnic nerve.',.95,-1);
      const sm=ganglion('Superior Mesenteric Ganglion',input,[6,1145,6],'Sympathetic relay near the superior mesenteric artery origin.');
      const plexus=route('Superior Mesenteric Plexus',sm,[[6,1145,6],[0,1147,10],[-10,1110,26],[21,1043,44]],'Autonomic fibres accompany superior mesenteric branches to the midgut.');
      link(local(plexus),local(celiac),1,-1);
    }
    const lumbarS=route('Lumbar Splanchnic Nerves',stationName('L2'),[[18,1075,-10],[13,1057,-4],[8,1033,2]],'Lumbar sympathetic trunk to abdominal aortic and hypogastric plexuses.',1.2);
    const infMes=ganglion('Inferior Mesenteric Ganglion',lumbarS,[8,1033,2],'Sympathetic relay for hindgut supply.');
    route('Inferior Mesenteric Plexus',infMes,[[8,1033,2],[22,1010,17],[29,946,22]],'Periarterial sympathetic distribution to hindgut.');
    region='Pelvis';
    const supHyp=route('Superior Hypogastric Plexus',lumbarS,[[8,1033,2],[7,997,-3],[9,959,-18]],'Autonomic plexus anterior to aortic bifurcation and sacral promontory.',1.3,-1);
    const hyp=route('Hypogastric Nerve',supHyp,[[9,959,-18],[27,919,-18],[28,869,-21]],'Descends to inferior hypogastric plexus lateral to rectum.',1.25,-1);
    const pelvic=route('Inferior Hypogastric Plexus',hyp,[[28,869,-21],[21,863,-7],[15,855,10]],'Mixed pelvic autonomic plexus receiving hypogastric and splanchnic fibres.',1.6,-1);
    const sac=route('Sacral Splanchnic Nerves',stationName('S2'),[[13,928,-35],[25,897,-25],[28,869,-21]],'Sympathetic fibres from sacral trunk to pelvic plexus.');
    link(local(pelvic),local(sac),'start',-1);
    for(const lvl of ['S2','S3','S4']) {
      const spl=route(lvl+' Pelvic Splanchnic Nerve',ventral(lvl),[exits[lvl],[31,875,-29],[28,869,-21]],
        'Sacral parasympathetic fibres supply pelvic viscera and distal colon.',.94,-1);
      link(local(pelvic),local(spl),'start',-1);
    }
    route('Vesical Plexus',pelvic,[[15,855,10],[14,876,21],[12,891,34]],'Autonomic supply to bladder.',1,-1);
    route('Rectal Plexus',pelvic,[[21,863,-7],[11,874,-20],[8,889,-23]],'Autonomic branches to rectum.',1,1);

    region='Head & Neck';
    const ciliary=ganglion('Ciliary Ganglion',lowerIII,[22,1586,36],'CN III parasympathetic relay in posterior orbit.');
    route('Short Ciliary Nerves',ciliary,[[22,1586,36],[25,1593,51]],'Postganglionic fibres to ciliary muscle and sphincter pupillae.',.65);
    route('Long Ciliary Nerves',nasal,[[17,1597,39],[24,1595,50]],'Sensory and sympathetic fibres to globe.',.65);
    const tym=route('Chorda Tympani',facial,[[37,1568,1],[31,1563,15],[27,1548,29]],'Facial nerve branch through middle ear to join lingual nerve. Taste and parasympathetic fibres.',.8);
    link(local(tym),local(lingual),'end',1);
    const sub=ganglion('Submandibular Ganglion',lingual,[16,1540,35],'Relay of chorda tympani parasympathetic fibres for submandibular and sublingual glands.');
    link(local(sub),local(tym),'functional');
    route('Submandibular Secretomotor Branch',sub,[[16,1540,35],[23,1521,27]],'Postganglionic fibres to submandibular gland.',.67);
    const pet=route('Greater Petrosal Nerve',facial,[[37,1568,1],[21,1576,11],[24,1576,22]],'Facial parasympathetic fibres continue via nerve of pterygoid canal.',.83);
    const ppg=ganglion('Pterygopalatine Ganglion',pet,[24,1576,22],'Parasympathetic relay for lacrimal, palatal and nasal glands.');
    route('Lacrimal Secretomotor Path',ppg,[[24,1576,22],[37,1586,43],[39,1599,54]],'Postganglionic fibres join the zygomatic and lacrimal nerves.',.65);
    const lesser=route('Tympanic and Lesser Petrosal Path',ninth,[[25,1547,-2],[35,1568,1],[28,1568,14]],'Glossopharyngeal preganglionic fibres via tympanic plexus to otic ganglion.',.84);
    const otic=ganglion('Otic Ganglion',lesser,[28,1568,14],'CN IX parasympathetic relay below foramen ovale.');
    const parotid=route('Parotid Secretomotor Path',otic,[[28,1568,14],[44,1559,9],[47,1548,9]],'Postganglionic fibres join auriculotemporal nerve to reach parotid.',.7);
    link(local(parotid),local(auricular),1,1);
  });
}
