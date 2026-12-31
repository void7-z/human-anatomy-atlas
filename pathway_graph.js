// Build a graph before tessellation. A crossing in 3D is never sufficient
// evidence for a junction, and a functional relay is not a continuous tube.
export function collectPathways(THREE) {
  const records = new Map();
  const pending = [];
  const link = (child, parent, childEnd = 'start', parentIndex = 'nearest') => {
    pending.push({child, parent, childEnd, parentIndex});
  };

  function add(meta, points, render) {
    if (!meta.name || records.has(meta.name)) throw Error('Duplicate or missing pathway: ' + meta.name);
    const vertices = points.map(p => p.isVector3 ? p.clone() : new THREE.Vector3(...p));
    records.set(meta.name, {meta, vertices, render, insertions: []});
  }

  function build() {
    // All authored indices refer to the original curves, before the insertion
    // of new branch points. Attach to the declared parent only.
    const get = name => {
      const record = records.get(name);
      if (!record) throw Error('Unresolved pathway: ' + name);
      return record;
    };
    function vertex(record, index) {
      const at = index === 'start' ? 0 : index === 'end' ? -1 : index;
      if (!Number.isInteger(at)) throw Error('Invalid knot ' + index + ' on ' + record.meta.name);
      const point = record.vertices.at(at);
      if (!point) throw Error('Missing knot ' + index + ' on ' + record.meta.name);
      return point;
    }
    const connections = pending.map(({child,parent,childEnd,parentIndex}) => {
      const source = get(child), target = get(parent);
      if (child === parent) throw Error('Self link: ' + child);
      if (childEnd === 'functional') return {child,parent,functional:true};
      const from = vertex(source,childEnd);
      const to = parentIndex === 'nearest' ? (target.vertices.length === 1 ? target.vertices[0] : null) : vertex(target,parentIndex);
      return {child,parent,from,to,target};
    });

    // Use authored knots where supplied, otherwise project to a parent segment.
    // Repeat to propagate a moved junction along a chain of dependent edges.
    const physical = connections.filter(c => !c.functional);
    const line = new THREE.Line3(), sample = new THREE.Vector3();
    function nearest(edge) {
      const pts = edge.target.vertices;
      let distance = Infinity;
      for (let i=1; i<pts.length; i++) {
        line.set(pts[i-1],pts[i]);
        if (!line.distanceSq()) continue;
        const t = line.closestPointToPointParameter(edge.from, true);
        line.at(t, sample);
        const d = sample.distanceToSquared(edge.from);
        if (d < distance) {
          distance = d;
          edge.offset = i-1+t;
          edge.projection.copy(sample);
        }
      }
      if (!Number.isFinite(distance)) throw Error('Collapsed parent: ' + edge.parent);
      return edge.projection;
    }
    for (const c of physical) if (!c.to) c.projection = new THREE.Vector3();
    for (let pass=0; pass<=physical.length; pass++) {
      let moved = null;
      for (const c of physical) {
        const target = c.to || nearest(c);
        if (c.from.distanceToSquared(target) > 1e-18) {
          c.from.copy(target);
          moved = c;
        }
      }
      if (!moved) break;
      if (pass === physical.length) throw Error('Incompatible pathway constraints: ' + moved.child + ' to ' + moved.parent);
    }
    for (const c of physical) {
      if (!c.to) {
        c.to = c.from.clone();
        c.target.insertions.push({point:c.to, offset:c.offset});
      }
    }
    // Share the same center for every branch in a junction, including
    // projections that rounded onto a pre-existing knot.
    const centers = new Map();
    function center(point) {
      const parent = centers.get(point);
      if (!parent) return point;
      const canonical = center(parent);
      centers.set(point, canonical);
      return canonical;
    }
    function merge(a, b) {
      const root = center(a), target = center(b);
      if (root !== target) centers.set(root, target);
    }
    for (const edge of physical) merge(edge.from, edge.to);
    const courses = [], indices = new Map();
    for (const {meta, vertices, insertions, render} of records.values()) {
      const knots = vertices.map((point,offset) => ({point,offset})).concat(insertions);
      knots.sort((a,b) => a.offset-b.offset);
      const points = [];
      for (const {point} of knots) {
        if (!points.length || point.distanceToSquared(points.at(-1)) > 1e-18) points.push(point);
        else merge(point, points.at(-1));
        indices.set(point,points.length-1);
      }
      if (vertices.length > 1 && points.length < 2) throw Error('Collapsed course: ' + meta.name);
      courses.push({meta,points,render});
    }
    const nodes = courses.map(({meta,points,render}) => {
      const node = {side:'center', aliases:[], ...meta, points:points.map(p => center(p).toArray())};
      render(node);
      return node;
    });
    const links = connections.map(({child,parent,from,to,functional=false}) => ({
      child,parent,functional,childIndex:indices.get(from),parentIndex:indices.get(to)
    }));
    return {nodes,links};
  }
  return {add,link,build};
}

// Parent is proximal in the model, not necessarily the direction of flow.
// Traverse toward the roots and stop at already visited collateral routes.
export function indexPathways({nodes, links}) {
  const index = new Map();
  for (const node of nodes) {
    const entry = {node, parents:[], children:[]};
    for (const name of [node.name, ...node.aliases]) {
      if (index.has(name)) throw Error('Ambiguous structure: ' + name);
      index.set(name, entry);
    }
  }
  for (const edge of links) {
    index.get(edge.child).parents.push(edge);
    index.get(edge.parent).children.push(edge);
  }
  function trace(name) {
    const seen = new Set();
    function visit(id) {
      const current = index.get(id);
      if (!current || seen.has(current.node.name)) return;
      seen.add(current.node.name);
      for (const {parent,functional} of current.parents) if (!functional) visit(parent);
    }
    visit(name);
    return seen;
  }
  return {index, trace};
}
