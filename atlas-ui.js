import { Box3, Vector3 } from 'three';

const byId = id => document.getElementById(id);
const isCompact = () => matchMedia('(max-width: 768px)').matches;
const storageKey = 'anatomy-atlas.saved.v1';

let timer;
export function notify(message) {
  const notice = byId('notice');
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => notice.hidden = true, 3500);
}

function setupPanels() {
  const collapse = state => {
    document.body.classList.toggle('collapsed', state);
    byId('sidebar').inert = state;
  };
  const viewport = matchMedia('(max-width: 768px)');
  viewport.addEventListener('change', () => collapse(viewport.matches));
  collapse(viewport.matches);
  byId('collapse').onclick = () => {
    collapse(true);
    byId('expand').focus();
  };
  byId('expand').onclick = () => {
    collapse(false);
    byId('collapse').focus();
  };
  const guide = byId('guide');
  byId('help-btn').onclick = () => guide.showModal();
  byId('close-guide').onclick = () => guide.close();
  byId('reload-view').onclick = () => window.location.reload();

  for (const id of ['regions','saved']) {
    const trigger = byId(id + '-btn');
    const panel = byId(id);
    const open = show => {
      panel.hidden = !show;
      trigger.setAttribute('aria-expanded', String(show));
    };
    trigger.addEventListener('click', () => open(panel.hidden));
    document.addEventListener('click', e => {
      if (!trigger.contains(e.target) && !panel.contains(e.target)) open(false);
    });
    if (id === 'regions') panel.onclick = () => open(false);
    else byId('close-saved').onclick = () => { open(false); trigger.focus(); };
  }
  document.addEventListener('click', e => {
    if (isCompact() && (!e.target.closest('#expand,#sidebar') || e.target.closest('.sys-tab'))) collapse(true);
  });

  // Keep independently mounted tool buttons in sync with their pressed state.
  const observer = new MutationObserver(records => {
    for (const {target} of records) target.setAttribute('aria-pressed', target.classList.contains('active'));
  });
  document.querySelectorAll('.sys-tab,.sys-toggle-btn,.angle-btn,.tool-btn:not(#unhide-all-btn)').forEach(button => {
    button.setAttribute('aria-pressed', button.classList.contains('active'));
    observer.observe(button, {attributes:true, attributeFilter:['class']});
  });
  byId('labels-btn').onclick = e => {
    const toggle = e.currentTarget;
    toggle.setAttribute('aria-checked', toggle.getAttribute('aria-checked') !== 'true');
  };
  return collapse;
}

function setupStudyList(items, openItem) {
  const list = byId('saved-list');
  const save = byId('save-selection');
  const trigger = byId('saved-btn');
  let current = null;
  let records = new Map();
  try {
    records = new Map(JSON.parse(localStorage.getItem(storageKey) || '[]'));
  } catch { /* Storage may be disabled. Keep this session usable. */ }

  // GLB node names distinguish paired meshes. UUIDs are regenerated on every load.
  const key = item => JSON.stringify([item.type, item.name, item.atlasKey || item.mesh.name]);
  function legacyKey(item) {
    for (const name of item.aliases || []) {
      const id = JSON.stringify([item.type, name, name]);
      if (records.has(id)) return id;
    }
  }
  function sync() {
    trigger.classList.toggle('has-items', records.size > 0);
    const active = current && (records.has(key(current)) || legacyKey(current));
    save.setAttribute('aria-pressed', !!active);
    save.querySelector('span').textContent = active ? 'Saved' : 'Save';
    save.title = active ? 'Remove from saved structures' : 'Save structure';
    save.setAttribute('aria-label', save.title);
  }
  function update() {
    try { localStorage.setItem(storageKey, JSON.stringify([...records])); }
    catch { notify('Storage unavailable. Saved changes will only last for this session.'); }
    sync();
    render();
  }
  function render() {
    list.replaceChildren();
    if (!records.size) {
      list.innerHTML = '<p class="empty">No saved structures yet.<br>Select a structure and choose Save.</p>';
    }
    for (const [id,name] of records) {
      const row = document.createElement('div');
      row.className = 'saved-item';
      const link = document.createElement('button');
      link.textContent = name;
      link.onclick = () => {
        const target = items.find(item => key(item) === id || legacyKey(item) === id);
        if (!target) return notify('Structure unavailable. Wait for loading to finish or reload the atlas.');
        trigger.click();
        openItem(target);
      };
      const remove = document.createElement('button');
      remove.append(save.querySelector('svg').cloneNode(true));
      remove.setAttribute('aria-label', 'Remove ' + name);
      remove.onclick = e => {
        e.stopPropagation();
        records.delete(id);
        update();
        (list.querySelector('button') || byId('close-saved')).focus();
      };
      row.append(link, remove);
      list.append(row);
    }
  }
  save.onclick = () => {
    if (!current) return;
    const id = legacyKey(current) || key(current);
    if (!records.delete(id)) records.set(id, current.name);
    update();
  };
  sync();
  render();
  return mesh => {
    current = items.find(item => item.mesh === mesh);
    if (!current && mesh?.userData.atlasKey) {
      current = items.find(item => item.atlasKey === mesh.userData.atlasKey && item.mesh.getObjectById(mesh.id))
        || items.find(item => item.atlasKey === mesh.userData.atlasKey);
    }
    if (!current && mesh) {
      current = items.find(item => item.type === mesh.userData.type && item.name === mesh.userData.name);
    }
    save.hidden = !current;
    sync();
  };
}

function setupSearch(items, openItem) {
  const input = byId('search-input');
  const results = byId('search-results');
  let matches = [], index = -1;
  if (!navigator.platform.includes('Mac')) input.nextElementSibling.textContent = 'Ctrl K';
  function close() {
    results.classList.remove('visible');
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    index = -1;
  }
  function choose(i) {
    const item = matches[i];
    if (!item) return;
    close();
    input.value = '';
    input.blur();
    openItem(item);
  }
  function focusOption(i) {
    if (!matches.length) return;
    results.children[index]?.setAttribute('aria-selected', 'false');
    index = (i + matches.length) % matches.length;
    const option = results.children[index];
    option.setAttribute('aria-selected','true');
    input.setAttribute('aria-activedescendant',option.id);
    option.scrollIntoView({block:'nearest'});
  }
  function search() {
    const query = input.value.trim().toLowerCase();
    if (!query) return close();
    const score = item => {
      const position = item.name.toLowerCase().indexOf(query);
      if (position !== -1) return position;
      return item.aliases?.some(name => name.toLowerCase().includes(query)) ? 1 : -1;
    };
    matches = items.filter(item => score(item) >= 0).sort((a,b) => score(a)-score(b) || a.name.length-b.name.length).slice(0,15);
    results.replaceChildren();
    index = -1;
    input.removeAttribute('aria-activedescendant');
    matches.forEach((item,i) => {
      const row = document.createElement('div');
      row.className = 'search-item';
      row.setAttribute('role','option');
      row.id = 'match-' + i;
      row.innerHTML = '<div><div></div><div class="search-item-sub"></div></div><span aria-hidden="true">↵</span>';
      row.firstChild.firstChild.textContent = item.name;
      row.firstChild.lastChild.textContent = item.system;
      row.onclick = () => choose(i);
      results.append(row);
    });
    if (!matches.length) results.innerHTML = '<p class="empty" role="status">No structures found. Try a shorter name.</p>';
    results.classList.add('visible');
    input.setAttribute('aria-expanded','true');
    focusOption(0);
  }
  input.addEventListener('input', search);
  input.addEventListener('focus', search);
  input.addEventListener('keydown', e => {
    if (e.key === 'Tab') close();
    if (!results.classList.contains('visible')) return;
    if (['Enter','ArrowUp','ArrowDown'].includes(e.key)) {
      e.preventDefault();
      if (e.key === 'Enter') choose(index);
      else focusOption(index + (e.key === 'ArrowUp' ? -1 : 1));
    }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('#search-container')) close();
  });
  return { close, refresh: () => { if (document.activeElement === input) search(); } };
}

// Each entry identifies a real mesh, the preferred side of the model, and the label offset.
const landmarkSets = {
  front: [
    ['Deltoid',-1,-34], ['Pectoralis Major',1,-25], ['Rectus Abdominis',-1,27],
    ['Brachioradialis',1,32], ['Quadriceps Femoris',1,38], ['Tibialis Anterior',-1,28]
  ],
  back: [
    ['Trapezius',-1,-26], ['Deltoid',1,-20], ['Latissimus Dorsi',-1,25],
    ['Gluteus Maximus',1,24], ['Gastrocnemius',-1,30]
  ],
  bone: [
    ['Mandible',-1,-20], ['Clavicle',1,-26], ['Humerus',-1,28],
    ['Radius',1,30], ['Femur',-1,28], ['Fibula',1,24]
  ],
  organ: [
    ['lungs',-1,-48,'Lungs'], ['heart',1,-30,'Heart'], ['liver',-1,18,'Liver'],
    ['stomach',1,40,'Stomach'], ['kidney',-1,40,'Kidney']
  ],
  vessel: [
    ['Right Common Carotid Artery',-1,-20,'Common carotid'], ['Aortic Arch',1,-30],
    ['Descending Thoracic Aorta',-1,16,'Thoracic aorta'], ['Left Radial Artery',1,25,'Radial artery'],
    ['Right Femoral Artery',-1,30,'Femoral artery']
  ],
  nerve: [
    ['Spinal Cord (Medulla Spinalis)',-1,-36,'Spinal cord'], ['Left Median Nerve',1,-14,'Median nerve'],
    ['Right Sciatic Nerve',-1,32,'Sciatic nerve'], ['Left Tibial Nerve',1,28,'Tibial nerve']
  ]
};

function setupLandmarks(items, camera, controls, select) {
  const host = byId('landmarks');
  const svg = host.querySelector('svg');
  const cube = byId('cube');
  let anchors = [], lastSet, active, dirty = true;
  const invalidate = () => { dirty = true; };
  controls.addEventListener('change', invalidate);
  new ResizeObserver(invalidate).observe(host);
  byId('labels-btn').addEventListener('click', invalidate);

  function rebuild(set) {
    lastSet = set;
    anchors = [];
    host.replaceChildren(svg);
    svg.replaceChildren();
    for (const [name,side,dy,title] of landmarkSets[set]) {
      const matches = items.filter(item => item.name === name || item.atlasKey === name);
      const candidates = matches.map(({mesh}) => {
        const position = new Box3().setFromObject(mesh).getCenter(new Vector3());
        return {mesh, position, score: position.x * side};
      });
      const best = candidates.sort((a,b) => b.score-a.score)[0];
      if (!best) continue;
      const {mesh,position} = best;
      const point = mesh.worldToLocal(position);
      const group = document.createElementNS(svg.namespaceURI,'g');
      group.innerHTML = '<path/><circle class="ring" r="6"/><circle r="3.5"/>';
      const button = document.createElement('button');
      button.textContent = title || name.replace(/ (\w)/g, s => s.toLowerCase());
      button.onclick = () => select(mesh);
      svg.append(group);
      host.append(button);
      anchors.push({mesh,point,button,group,side,dy});
    }
  }
  function draw(set, enabled) {
    if (!dirty && set === lastSet && enabled === active) return;
    active = enabled;
    dirty = false;
    const angle = controls.getAzimuthalAngle();
    const tilt = Math.PI/2 - controls.getPolarAngle();
    cube.style.transform = 'rotateX(' + (-tilt - .22) + 'rad) rotateY(' + (-angle - .22) + 'rad)';
    if (set !== lastSet) rebuild(set);
    host.hidden = !enabled || byId('labels-btn').getAttribute('aria-checked') !== 'true';
    if (host.hidden) return;
    const {width:w, height:h, left, top} = host.getBoundingClientRect();
    const compact = w < 590;
    const taken = [];
    for (const {mesh,point,button,group,side,dy} of anchors) {
      const p = mesh.localToWorld(point.clone()).project(camera);
      const x = (1+p.x)*innerWidth/2 - left, y = (1-p.y)*innerHeight/2 - top;
      const dir = Math.abs(x-w/2) < w*.02 ? side : Math.sign(x-w/2);
      const labelY = y + dy * Math.min(1,h/700);
      const span = Math.min(w * .24, h * .29);
      if (w < 430) {
        const hide = !mesh.visible || Math.abs(p.z)>1 || y<18 || y>h-18 || x<12 || x>w-12 ||
          taken.some(t => Math.hypot(x-t.x,y-t.y)<38);
        group.style.display = 'none';
        button.className = 'pin';
        button.style.visibility = hide ? 'hidden' : '';
        button.style.left = x+'px';
        button.style.top = y+'px';
        button.title = button.textContent;
        if (!hide) taken.push({x,y});
        continue;
      }
      button.classList.remove('pin');
      button.removeAttribute('title');
      const end = dir === 1 ? Math.min(w-button.offsetWidth,w/2+span) : Math.max(button.offsetWidth,w/2-span);
      const hide = !mesh.visible || Math.abs(p.z)>1 || y<5 || y>h-5 || labelY<18 || labelY>h-18 ||
        (end-x)*dir < (compact ? 10 : 35) || taken.some(t => t.dir === dir && Math.abs(t.y-labelY)<42);
      group.style.display = hide ? 'none' : '';
      button.style.visibility = hide ? 'hidden' : '';
      if (hide) continue;
      taken.push({dir,y:labelY});
      button.classList.toggle('left',dir < 0);
      button.style.left = end+'px';
      button.style.top = labelY+'px';
      group.setAttribute('transform','translate('+x+' '+y+')');
      const elbow = dir * Math.min(Math.abs(dy),Math.abs(end-x)*.55);
      group.firstChild.setAttribute('d','M0 0 L'+elbow+' '+(labelY-y)+' H'+(end-x));
    }
  }
  return { draw, invalidate, reload: () => { lastSet = null; } };
}

export function setupStudio({items,camera,controls,select,open,escape}) {
  const collapse = setupPanels();
  const selectItem = item => {
    if (isCompact()) collapse(true);
    open(item);
  };
  const selected = setupStudyList(items, selectItem);
  const search = setupSearch(items, selectItem);
  const landmarks = setupLandmarks(items, camera, controls, select);
  window.addEventListener('keydown', e => {
    if (byId('guide').open) return;
    const input = byId('search-input');
    if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && document.activeElement !== input)) {
      e.preventDefault();
      document.body.classList.remove('clean-mode');
      input.focus();
      input.select();
    }
    if (e.key !== 'Escape') return;
    if (document.activeElement === input || byId('search-results').classList.contains('visible')) {
      search.close();
      input.blur();
    } else if (!byId('saved').hidden) byId('close-saved').click();
    else if (!byId('regions').hidden) byId('regions-btn').click();
    else if (document.body.classList.contains('clean-mode')) document.body.classList.remove('clean-mode');
    else if (isCompact() && !document.body.classList.contains('collapsed')) collapse(true);
    else escape();
  });
  return {selected, search, landmarks, collapse};
}

// Show the modeled structure's own name and course even when the clinical
// resolver only recognizes the larger anatomical family it belongs to.
export function showPathway(entry, clinical, open) {
  const {node, parents, children} = entry;
  const panel = byId('insp-body-content');
  const isNerve = ['cns','pns','autonomic'].includes(node.subLayer);
  const related = clinical?.type === (isNerve ? 'nerve' : 'vessel');
  byId('insp-name').textContent = node.name;
  byId('insp-latin').textContent = related && clinical.name === node.name ? clinical.latin : '';
  byId('insp-sys-badge').textContent = isNerve ? 'Nervous system' : 'Cardiovascular system';
  byId('insp-reg-badge').textContent = node.region;
  panel.replaceChildren();

  function section(title, text) {
    const box = document.createElement('section');
    const heading = document.createElement('div');
    heading.className = 'insp-section-title';
    heading.textContent = title;
    box.append(heading);
    if (text) {
      const p = document.createElement('p');
      p.textContent = text;
      box.append(p);
    }
    panel.append(box);
    return box;
  }
  section('Course', node.description);
  const edges = [...parents, ...children];
  const connectionList = (title, links) => {
    if (!links.length) return;
    const box = section(title);
    const names = new Set(links.map(e => e.parent === node.name ? e.child : e.parent));
    for (const name of names) {
      const button = document.createElement('button');
      button.className = 'pathway-link';
      button.textContent = name;
      button.onclick = () => open(name);
      box.append(button);
    }
  };
  connectionList('Proximal connections', parents.filter(e => !e.functional));
  connectionList('Branches and tributaries', children.filter(e => !e.functional));
  connectionList('Functional links · no direct junction', edges.filter(e => e.functional));

  // Avoid borrowing a different vessel or nerve's diagnosis via fuzzy matching.
  const simplify = name => name.toLowerCase().replace(/^(left|right) /,'').split(/ [(]| & | \/ /)[0];
  if (related && simplify(node.name) === simplify(clinical.name)) {
    if (clinical.clinical) section('Clinical context', clinical.clinical);
    if (clinical.wiki) {
      const ref = document.createElement('a');
      ref.href = clinical.wiki;
      ref.target = '_blank';
      ref.rel = 'noopener';
      ref.className = 'insp-wiki-link';
      ref.textContent = 'Read reference ↗';
      panel.append(ref);
    }
  }
  byId('medical-inspector').classList.add('visible');
}
