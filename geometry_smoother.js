/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * ✨ GEOMETRY SMOOTHER & ORGANIC TUBE ENGINE
 * ───────────────────────────────────────────────────────────────────────────────
 * Shared, UV-safe geometry repair and organic surface modeling utilities:
 *   1. `computeWeldedSmoothNormals()` — Eliminates flat/faceted shading on
 *      split-vertex triangle soup and UV seams WITHOUT modifying UVs, indices,
 *      or vertex colors. Supports crease-angle preservation for osteology.
 *   2. `taubinSmoothGeometry()` — Volume-preserving Taubin (λ / μ) fairing over
 *      a spatially welded adjacency graph (zero seam tearing, zero shrinkage).
 *   3. `buildOrganicTube()` — Centripetal Catmull-Rom + Bishop parallel-transport
 *      frames (eliminates Frenet-frame twist pinches!), variable radius profile,
 *      radial modulation (e.g. haustra/taeniae), welded UV seam normals, and
 *      optional hemispherical rounded end-caps (zero open hollow pipe cuts!).
 *   4. `buildJunctionSphereGeo()` — Cached low-overhead unit sphere helper for
 *      seamless bifurcation / confluence fillets.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

function makePosKey(x, y, z, scale) {
  return `${Math.round(x * scale)},${Math.round(y * scale)},${Math.round(z * scale)}`;
}

/**
 * Recomputes smooth area-weighted vertex normals welded strictly by 3D position.
 * Preserves UVs, vertex colors, indices, and buffer attributes intact.
 *
 * @param {THREE.BufferGeometry} geometry
 * @param {object} [opts]
 * @param {number} [opts.precision=1e4]   Quantization factor (~0.1mm at 1e4).
 * @param {number} [opts.creaseDeg=180]   180 = fully smooth; e.g. 68 preserves sharp bone edges.
 */
export function computeWeldedSmoothNormals(geometry, opts = {}) {
  const posAttr = geometry?.attributes?.position;
  if (!posAttr || posAttr.count < 3) return geometry;

  const precision = opts.precision ?? 1e4;
  const creaseDeg = opts.creaseDeg ?? 180;
  const useCrease = creaseDeg < 179.5;
  const cosCrease = useCrease ? Math.cos((creaseDeg * Math.PI) / 180) : -1;

  const pos = posAttr.array;
  const vCount = posAttr.count;
  const index = geometry.index ? geometry.index.array : null;
  const triCount = index ? (index.length / 3) | 0 : (vCount / 3) | 0;
  if (triCount < 1) return geometry;

  // Map each vertex index -> spatial group id (unique 3D position)
  const keyToGroup = new Map();
  const vertGroup = new Int32Array(vCount);
  let groupCount = 0;

  for (let i = 0; i < vCount; i++) {
    const i3 = i * 3;
    const key = makePosKey(pos[i3], pos[i3 + 1], pos[i3 + 2], precision);
    let gid = keyToGroup.get(key);
    if (gid === undefined) {
      gid = groupCount++;
      keyToGroup.set(key, gid);
    }
    vertGroup[i] = gid;
  }

  // Fast path: full smooth welding (no crease angle check needed)
  if (!useCrease) {
    const acc = new Float32Array(groupCount * 3);
    for (let t = 0; t < triCount; t++) {
      const t3 = t * 3;
      const a = index ? index[t3] : t3;
      const b = index ? index[t3 + 1] : t3 + 1;
      const c = index ? index[t3 + 2] : t3 + 2;

      const a3 = a * 3, b3 = b * 3, c3 = c * 3;
      const abx = pos[b3] - pos[a3];
      const aby = pos[b3 + 1] - pos[a3 + 1];
      const abz = pos[b3 + 2] - pos[a3 + 2];
      const acx = pos[c3] - pos[a3];
      const acy = pos[c3 + 1] - pos[a3 + 1];
      const acz = pos[c3 + 2] - pos[a3 + 2];

      // Cross product magnitude = 2 * triangle area (area-weighted!)
      const nx = aby * acz - abz * acy;
      const ny = abz * acx - abx * acz;
      const nz = abx * acy - aby * acx;
      if (nx * nx + ny * ny + nz * nz < 1e-24) continue;

      const ga = vertGroup[a] * 3;
      const gb = vertGroup[b] * 3;
      const gc = vertGroup[c] * 3;
      acc[ga] += nx; acc[ga + 1] += ny; acc[ga + 2] += nz;
      acc[gb] += nx; acc[gb + 1] += ny; acc[gb + 2] += nz;
      acc[gc] += nx; acc[gc + 1] += ny; acc[gc + 2] += nz;
    }

    // Normalize per-group once
    for (let g = 0; g < groupCount; g++) {
      const g3 = g * 3;
      const nx = acc[g3], ny = acc[g3 + 1], nz = acc[g3 + 2];
      const len = Math.hypot(nx, ny, nz);
      if (len > 1e-12) {
        acc[g3] = nx / len;
        acc[g3 + 1] = ny / len;
        acc[g3 + 2] = nz / len;
      } else {
        acc[g3] = 0; acc[g3 + 1] = 1; acc[g3 + 2] = 0;
      }
    }

    let nrmAttr = geometry.attributes.normal;
    if (!nrmAttr || nrmAttr.count !== vCount || nrmAttr.isInterleavedBufferAttribute) {
      const arr = new Float32Array(vCount * 3);
      for (let i = 0; i < vCount; i++) {
        const g3 = vertGroup[i] * 3;
        const i3 = i * 3;
        arr[i3] = acc[g3];
        arr[i3 + 1] = acc[g3 + 1];
        arr[i3 + 2] = acc[g3 + 2];
      }
      geometry.setAttribute('normal', new posAttr.constructor(arr, 3));
    } else {
      const nrm = nrmAttr.array;
      for (let i = 0; i < vCount; i++) {
        const g3 = vertGroup[i] * 3;
        const i3 = i * 3;
        nrm[i3] = acc[g3];
        nrm[i3 + 1] = acc[g3 + 1];
        nrm[i3 + 2] = acc[g3 + 2];
      }
      nrmAttr.needsUpdate = true;
    }
    return geometry;
  }

  // Crease-angle-aware smooth welding (ideal for bones/articular surfaces)
  // Collect face normals per triangle & incident triangles per spatial group
  const faceN = new Float32Array(triCount * 3);
  const faceUnitN = new Float32Array(triCount * 3);
  const groupTris = Array.from({ length: groupCount }, () => []);

  for (let t = 0; t < triCount; t++) {
    const t3 = t * 3;
    const a = index ? index[t3] : t3;
    const b = index ? index[t3 + 1] : t3 + 1;
    const c = index ? index[t3 + 2] : t3 + 2;

    const a3 = a * 3, b3 = b * 3, c3 = c * 3;
    const abx = pos[b3] - pos[a3], aby = pos[b3 + 1] - pos[a3 + 1], abz = pos[b3 + 2] - pos[a3 + 2];
    const acx = pos[c3] - pos[a3], acy = pos[c3 + 1] - pos[a3 + 1], acz = pos[c3 + 2] - pos[a3 + 2];
    const nx = aby * acz - abz * acy;
    const ny = abz * acx - abx * acz;
    const nz = abx * acy - aby * acx;
    const len = Math.hypot(nx, ny, nz);
    if (len < 1e-12) continue;

    faceN[t3] = nx; faceN[t3 + 1] = ny; faceN[t3 + 2] = nz;
    faceUnitN[t3] = nx / len; faceUnitN[t3 + 1] = ny / len; faceUnitN[t3 + 2] = nz / len;

    groupTris[vertGroup[a]].push(t);
    groupTris[vertGroup[b]].push(t);
    groupTris[vertGroup[c]].push(t);
  }

  const out = new Float32Array(vCount * 3);
  for (let t = 0; t < triCount; t++) {
    const t3 = t * 3;
    const ux = faceUnitN[t3], uy = faceUnitN[t3 + 1], uz = faceUnitN[t3 + 2];
    const verts = index ? [index[t3], index[t3 + 1], index[t3 + 2]] : [t3, t3 + 1, t3 + 2];
    for (let k = 0; k < 3; k++) {
      const vi = verts[k];
      const tris = groupTris[vertGroup[vi]];
      let sx = 0, sy = 0, sz = 0;
      for (let m = 0; m < tris.length; m++) {
        const o3 = tris[m] * 3;
        const dot = ux * faceUnitN[o3] + uy * faceUnitN[o3 + 1] + uz * faceUnitN[o3 + 2];
        if (dot >= cosCrease) {
          sx += faceN[o3];
          sy += faceN[o3 + 1];
          sz += faceN[o3 + 2];
        }
      }
      const sl = Math.hypot(sx, sy, sz);
      const v3 = vi * 3;
      if (sl > 1e-12) {
        out[v3] = sx / sl; out[v3 + 1] = sy / sl; out[v3 + 2] = sz / sl;
      } else {
        out[v3] = ux; out[v3 + 1] = uy; out[v3 + 2] = uz;
      }
    }
  }

  const nrmAttr = geometry.attributes.normal;
  if (!nrmAttr || nrmAttr.count !== vCount || nrmAttr.isInterleavedBufferAttribute) {
    geometry.setAttribute('normal', new posAttr.constructor(out, 3));
  } else {
    nrmAttr.array.set(out);
    nrmAttr.needsUpdate = true;
  }
  return geometry;
}

/**
 * Volume-preserving Taubin (λ / μ) fairing over a spatially welded vertex graph.
 * Removes jagged low-poly edges and blocky silhouettes without tearing UV seams or
 * shrinking organ/muscle volume.
 *
 * @param {THREE.BufferGeometry} geometry
 * @param {object} [opts]
 * @param {number} [opts.iterations=2]
 * @param {number} [opts.lambda=0.45]
 * @param {number} [opts.mu=-0.48]
 * @param {number} [opts.precision=1e4]
 * @param {number} [opts.creaseDeg=180]
 */
export function taubinSmoothGeometry(geometry, opts = {}) {
  const posAttr = geometry?.attributes?.position;
  if (!posAttr || posAttr.count < 4) return geometry;

  const iterations = opts.iterations ?? 2;
  const lambda = opts.lambda ?? 0.45;
  const mu = opts.mu ?? -0.48;
  const precision = opts.precision ?? 1e4;
  const creaseDeg = opts.creaseDeg ?? 180;

  const pos = posAttr.array;
  const vCount = posAttr.count;
  const index = geometry.index ? geometry.index.array : null;
  const triCount = index ? (index.length / 3) | 0 : (vCount / 3) | 0;
  if (triCount < 2 || iterations <= 0) return computeWeldedSmoothNormals(geometry, { precision, creaseDeg });

  // Build welded spatial nodes
  const keyToGroup = new Map();
  const vertGroup = new Int32Array(vCount);
  const gPosList = [];
  let groupCount = 0;

  for (let i = 0; i < vCount; i++) {
    const i3 = i * 3;
    const x = pos[i3], y = pos[i3 + 1], z = pos[i3 + 2];
    const key = makePosKey(x, y, z, precision);
    let gid = keyToGroup.get(key);
    if (gid === undefined) {
      gid = groupCount++;
      keyToGroup.set(key, gid);
      gPosList.push(x, y, z);
    }
    vertGroup[i] = gid;
  }

  // Skip degenerate or huge meshes (protects mobile frame time on 245k-tri kidney.glb)
  if (groupCount < 4 || groupCount > 60000) {
    return computeWeldedSmoothNormals(geometry, { precision, creaseDeg });
  }

  const gPos = new Float32Array(gPosList);
  const tmp = new Float32Array(groupCount * 3);

  // Build unique neighbor lists (using Sets per node) and detect boundary edges
  const adj = Array.from({ length: groupCount }, () => new Set());
  const edgeCount = new Map();
  const addEdge = (u, v) => {
    if (u === v) return;
    adj[u].add(v);
    adj[v].add(u);
    const a = u < v ? u : v;
    const b = u < v ? v : u;
    const ek = a * groupCount + b;
    edgeCount.set(ek, (edgeCount.get(ek) || 0) + 1);
  };

  for (let t = 0; t < triCount; t++) {
    const t3 = t * 3;
    const ga = vertGroup[index ? index[t3] : t3];
    const gb = vertGroup[index ? index[t3 + 1] : t3 + 1];
    const gc = vertGroup[index ? index[t3 + 2] : t3 + 2];
    addEdge(ga, gb);
    addEdge(gb, gc);
    addEdge(gc, ga);
  }

  // Pin boundary vertices so open muscle sheets/membranes don't shrink away from tendons
  const isBoundary = new Uint8Array(groupCount);
  edgeCount.forEach((cnt, ek) => {
    if (cnt === 1) {
      const a = Math.floor(ek / groupCount);
      const b = ek - a * groupCount;
      isBoundary[a] = 1;
      isBoundary[b] = 1;
    }
  });

  // Flatten adjacency into CSR arrays for fast iterations
  const offsets = new Int32Array(groupCount + 1);
  let totalDeg = 0;
  for (let g = 0; g < groupCount; g++) {
    offsets[g] = totalDeg;
    totalDeg += adj[g].size;
  }
  offsets[groupCount] = totalDeg;
  const neighbors = new Int32Array(totalDeg);
  for (let g = 0; g < groupCount; g++) {
    let k = offsets[g];
    adj[g].forEach(n => { neighbors[k++] = n; });
  }

  const stepPass = (weight) => {
    for (let g = 0; g < groupCount; g++) {
      const g3 = g * 3;
      if (isBoundary[g]) {
        tmp[g3] = gPos[g3];
        tmp[g3 + 1] = gPos[g3 + 1];
        tmp[g3 + 2] = gPos[g3 + 2];
        continue;
      }
      const start = offsets[g];
      const end = offsets[g + 1];
      const deg = end - start;
      if (deg === 0) {
        tmp[g3] = gPos[g3];
        tmp[g3 + 1] = gPos[g3 + 1];
        tmp[g3 + 2] = gPos[g3 + 2];
        continue;
      }
      let ax = 0, ay = 0, az = 0;
      for (let k = start; k < end; k++) {
        const n3 = neighbors[k] * 3;
        ax += gPos[n3];
        ay += gPos[n3 + 1];
        az += gPos[n3 + 2];
      }
      const inv = 1 / deg;
      tmp[g3] = gPos[g3] + weight * (ax * inv - gPos[g3]);
      tmp[g3 + 1] = gPos[g3 + 1] + weight * (ay * inv - gPos[g3 + 1]);
      tmp[g3 + 2] = gPos[g3 + 2] + weight * (az * inv - gPos[g3 + 2]);
    }
    gPos.set(tmp);
  };

  for (let it = 0; it < iterations; it++) {
    stepPass(lambda);
    stepPass(mu);
  }

  // Write smoothed welded positions back to every split vertex sharing that group
  for (let i = 0; i < vCount; i++) {
    const g3 = vertGroup[i] * 3;
    const i3 = i * 3;
    pos[i3] = gPos[g3];
    pos[i3 + 1] = gPos[g3 + 1];
    pos[i3 + 2] = gPos[g3 + 2];
  }
  posAttr.needsUpdate = true;
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return computeWeldedSmoothNormals(geometry, { precision, creaseDeg });
}

/**
 * Generates an organic tapered tube using:
 *   - Centripetal Catmull-Rom curve (prevents cusps & self-intersecting loops)
 *   - Bishop parallel-transport frames (zero Frenet twist pinches / dark seams!)
 *   - Optional variable radius function `radiusFn(t)`
 *   - Optional angular/longitudinal radial modulation `modulateFn(t, theta)`
 *     (e.g. colonic haustra + taeniae coli)
 *   - Optional rounded hemispherical end-caps (zero hollow pipe cuts!)
 *   - Exact longitudinal `uv.x` (0→1) for pulse & neural impulse shaders
 */
export function buildOrganicTube(THREE, points, opts = {}) {
  const {
    rStart = 0.005,
    rEnd = rStart,
    tubularSegs = null,
    pinKnots = false,
    radialSegs = 12,
    radiusFn = null,
    modulateFn = null,
    capStart = true,
    capEnd = true,
    capRings = 4,
    closed = false,
    curveType = 'centripetal',
    tension = 0.5,
    recomputeNormals = false
  } = opts;

  const vecs = points.map(p => (p.isVector3 ? p.clone() : new THREE.Vector3(p[0], p[1], p[2])));
  const curve = new THREE.CatmullRomCurve3(vecs, closed, curveType, tension);
  const arcLen = Math.max(curve.getLength(), 1e-5);

  // Adaptive segment density based on arc length if caller didn't specify
  const requested = tubularSegs ?? Math.max(14, Math.min(64, Math.round(arcLen * 180 + vecs.length * 4)));
  // Every pathway branch must meet an actual ring. Subdivide each span
  // proportionally to its length, retaining arc-based taper and animation UVs.
  const samples = [0];
  if (pinKnots && !closed) {
    for (let i=1; i<vecs.length; i++) {
      const length = vecs[i].distanceTo(vecs[i-1]);
      const count = Math.max(1, Math.round(requested * length / arcLen));
      for (let k=1; k<=count; k++) samples.push((i-1+k/count)/(vecs.length-1));
    }
  }
  const pinned = samples.length > 1;
  const tSegs = pinned ? samples.length-1 : requested;
  const rSegs = Math.max(8, radialSegs);

  // Sample tangents and build twist-free Bishop (parallel-transport) frames
  const tangents = new Array(tSegs + 1);
  const normals = new Array(tSegs + 1);
  const binormals = new Array(tSegs + 1);
  const centers = new Array(tSegs + 1);
  const radii = new Float32Array(tSegs + 1);

  const fractions = [0];
  for (let i = 0; i <= tSegs; i++) {
    const t = i / tSegs;
    centers[i] = pinned ? curve.getPoint(samples[i]) : curve.getPointAt(t);
    tangents[i] = (pinned ? curve.getTangent(samples[i]) : curve.getTangentAt(t)).normalize();
    if (i) fractions[i] = fractions[i-1] + centers[i].distanceTo(centers[i-1]);
  }
  for (let i = 0; i <= tSegs; i++) {
    const t = pinned ? fractions[i]/fractions[tSegs] : i/tSegs;
    radii[i] = Math.max(0.00015, radiusFn ? radiusFn(t) : rStart + (rEnd - rStart) * t);
  }

  // Initial normal orthogonal to tangents[0]
  const t0 = tangents[0];
  const ref = Math.abs(t0.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const n0 = new THREE.Vector3().crossVectors(t0, ref).normalize();
  const b0 = new THREE.Vector3().crossVectors(t0, n0).normalize();
  normals[0] = n0;
  binormals[0] = b0;

  const q = new THREE.Quaternion();
  for (let i = 1; i <= tSegs; i++) {
    const prevT = tangents[i - 1];
    const currT = tangents[i];
    const prevN = normals[i - 1].clone();
    const dot = Math.max(-1, Math.min(1, prevT.dot(currT)));
    if (dot < 0.999999) {
      if (dot < -0.999999) {
        // Rare 180-degree reversal: flip orthogonally
        prevN.negate();
      } else {
        q.setFromUnitVectors(prevT, currT);
        prevN.applyQuaternion(q);
      }
    }
    // Re-orthonormalize to prevent numerical drift
    prevN.addScaledVector(currT, -prevN.dot(currT)).normalize();
    normals[i] = prevN;
    binormals[i] = new THREE.Vector3().crossVectors(currT, prevN).normalize();
  }

  // Build ring definitions: [start cap rings...] + [body rings...] + [end cap rings...]
  const ringEntries = [];
  const startCap = capStart && !closed && radii[0] > 0.0002;
  const endCap = capEnd && !closed && radii[tSegs] > 0.0002;

  if (startCap) {
    for (let k = capRings; k >= 1; k--) {
      const phi = (k / capRings) * (Math.PI / 2); // π/2 -> 0
      ringEntries.push({
        center: centers[0].clone().addScaledVector(tangents[0], -Math.sin(phi) * radii[0]),
        N: normals[0],
        B: binormals[0],
        T: tangents[0],
        r: Math.cos(phi) * radii[0],
        u: 0,
        capSign: -Math.sin(phi),
        capCos: Math.cos(phi)
      });
    }
  }

  for (let i = 0; i <= tSegs; i++) {
    ringEntries.push({
      center: centers[i],
      N: normals[i],
      B: binormals[i],
      T: tangents[i],
      r: radii[i],
      u: pinned ? fractions[i]/fractions[tSegs] : i/tSegs,
      capSign: 0,
      capCos: 1,
      isBody: true
    });
  }

  if (endCap) {
    for (let k = 1; k <= capRings; k++) {
      const phi = (k / capRings) * (Math.PI / 2); // 0 -> π/2
      ringEntries.push({
        center: centers[tSegs].clone().addScaledVector(tangents[tSegs], Math.sin(phi) * radii[tSegs]),
        N: normals[tSegs],
        B: binormals[tSegs],
        T: tangents[tSegs],
        r: Math.cos(phi) * radii[tSegs],
        u: 1,
        capSign: Math.sin(phi),
        capCos: Math.cos(phi)
      });
    }
  }

  const ringCount = ringEntries.length;
  const stride = rSegs + 1;
  const vertCount = ringCount * stride;

  const positions = new Float32Array(vertCount * 3);
  const normArr = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices = [];

  let vp = 0;
  let uvp = 0;
  for (let i = 0; i < ringCount; i++) {
    const entry = ringEntries[i];
    const { center, N, B, T, r, u, capSign, capCos, isBody } = entry;
    for (let j = 0; j <= rSegs; j++) {
      const vFrac = j / rSegs;
      const theta = vFrac * Math.PI * 2;
      const sin = Math.sin(theta);
      const cos = -Math.cos(theta);

      const dirX = cos * N.x + sin * B.x;
      const dirY = cos * N.y + sin * B.y;
      const dirZ = cos * N.z + sin * B.z;

      const mod = modulateFn && isBody ? modulateFn(u, theta) : 1.0;
      const effR = r * mod;

      positions[vp] = center.x + effR * dirX;
      positions[vp + 1] = center.y + effR * dirY;
      positions[vp + 2] = center.z + effR * dirZ;

      const nx = capCos * dirX + capSign * T.x;
      const ny = capCos * dirY + capSign * T.y;
      const nz = capCos * dirZ + capSign * T.z;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      normArr[vp] = nx / nLen;
      normArr[vp + 1] = ny / nLen;
      normArr[vp + 2] = nz / nLen;
      vp += 3;

      uvs[uvp] = u;
      uvs[uvp + 1] = vFrac;
      uvp += 2;
    }
  }

  for (let i = 0; i < ringCount - 1; i++) {
    for (let j = 0; j < rSegs; j++) {
      const a = stride * i + j;
      const b = stride * (i + 1) + j;
      const c = stride * (i + 1) + (j + 1);
      const d = stride * i + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);

  if (recomputeNormals || modulateFn || radiusFn) {
    computeWeldedSmoothNormals(geo, { precision: 1e5, creaseDeg: 180 });
  }
  geo.computeBoundingSphere();
  geo.computeBoundingBox();
  return geo;
}
