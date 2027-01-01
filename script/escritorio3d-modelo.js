// Escena calcada de la imagen original: cada vértice se ubica con la cámara deducida de ella. Toda la geometría se genera aquí, sin texturas.
// Ejes: X derecha, Y arriba, Z hacia la cámara. El piso está en Y = 0.
window.buildScene = function (THREE) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // ---------- Materiales ----------
  const M = {};
  const mat = (name, hex, rough = 1) => {
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(hex).convertSRGBToLinear(), roughness: rough, metalness: 0 });
    m.name = name;
    return (M[name] = m);
  };
  mat('pared', '#e3d9d9'); mat('piso', '#ead5c6'); mat('blanco', '#f0e8e8'); mat('mesa', '#e2d7d6'); mat('mesa_2', '#d6cbc9'); mat('mesa_3', '#e0d5d3');
  mat('fijo_pared', '#e1d6d1'); mat('fijo_luz', '#e3d9d9'); mat('fijo_sombra_repisa', '#7c7f97'); mat('fijo_pata', '#80747b'); mat('fijo_pata_luz', '#e0d4cf');
  mat('fijo_piso_0', '#403d45'); mat('fijo_piso_1', '#444048'); mat('fijo_piso_2', '#47434b'); mat('fijo_piso_3', '#4b464e'); mat('fijo_piso_4', '#4e4951'); mat('fijo_piso_5', '#524d54'); mat('fijo_piso_6', '#555056'); mat('fijo_piso_7', '#595359'); mat('fijo_piso_8', '#5c565c'); mat('fijo_piso_9', '#60595f'); mat('fijo_piso_10', '#635c62'); mat('fijo_piso_11', '#675f65'); mat('fijo_piso_12', '#6a6268'); mat('fijo_piso_13', '#6e656b'); mat('fijo_piso_14', '#71686e'); mat('fijo_piso_15', '#756c71'); mat('fijo_piso_16', '#786f73'); mat('fijo_piso_17', '#7c7276'); mat('fijo_piso_18', '#7f7579'); mat('fijo_piso_19', '#83787c'); mat('fijo_sombra_pared', '#767997'); mat('fijo_sombra_0', '#71768e'); mat('fijo_sombra_1', '#6f748c'); mat('fijo_sombra_2', '#6c728b'); mat('fijo_sombra_3', '#6a7089'); mat('fijo_sombra_4', '#676e88'); mat('fijo_sombra_5', '#656d86'); mat('fijo_sombra_6', '#626b85'); mat('fijo_sombra_7', '#606983'); mat('fijo_sombra_8', '#5d6782'); mat('fijo_sombra_9', '#5b6580');
  mat('fijo_piso', '#ebd6c8'); mat('fijo_piso_sombra', '#867b7f');
  mat('marco_1', '#e2d1c8'); mat('marco_2', '#dcc0a9'); mat('marco_3', '#dabda7'); mat('azul_marino', '#364062');
  mat('papel_1', '#e0d6d4'); mat('papel_2', '#e8d8ca'); mat('logo', '#534846'); mat('logo_2', '#4a4745');
  mat('hongo_borde', '#4d4340'); mat('rojo', '#c93a36'); mat('crema', '#ecd3b4'); mat('ventana', '#e1d7d7'); mat('ventana_2', '#b5acb4'); mat('repisa', '#dfd0c8');
  mat('cielo_0', '#80c0e0');
  mat('cielo_1', '#81c1e0');
  mat('cielo_2', '#83c1e0');
  mat('cielo_3', '#84c2e1');
  mat('cielo_4', '#86c3e1');
  mat('cielo_5', '#87c3e1');
  mat('cielo_6', '#89c4e1');
  mat('cielo_7', '#8ac5e1');
  mat('cielo_8', '#8cc6e1');
  mat('cielo_9', '#8dc6e2');
  mat('cielo_10', '#8fc7e2');
  mat('cielo_11', '#90c8e2');
  mat('cielo_12', '#92c8e2');
  mat('cielo_13', '#93c9e2');
  mat('cielo_14', '#95cae2');
  mat('cielo_15', '#96cae3');
  mat('cielo_16', '#98cbe3');
  mat('cielo_17', '#99cce3');
  mat('cielo_18', '#9bcde3');
  mat('cielo_19', '#9ccde3');
  mat('cielo_20', '#9ecee3');
  mat('cielo_21', '#9fcfe4');
  mat('cielo_22', '#a1cfe4');
  mat('cielo_23', '#a2d0e4');
  mat('nube', '#e8dedf'); mat('nube_2', '#a5a8bd'); mat('sol', '#eec73b'); mat('sol_2', '#8d7a33'); mat('colina', '#92b885'); mat('colina_2', '#76a673');
  mat('hoja', '#89b040'); mat('hoja_2', '#6f9336'); mat('tallo', '#84a840'); mat('maceta', '#d6cbca'); mat('tierra', '#4a3a33');
  mat('cuero', '#98573d'); mat('cuero_2', '#6a3b28'); mat('cuero_frente', '#2d1811'); mat('negro', '#25252b'); mat('apoyo', '#2c2c33');
  mat('piel', '#ebba96'); mat('piel_atras', '#ebba96'); mat('piel_brazo', '#e2ae8a'); mat('pelo', '#7f5038'); mat('pelo_atras', '#7f5038'); mat('barba', '#75472f'); mat('ceja', '#744730'); mat('labio', '#8e4e40');
  mat('camiseta', '#465076'); mat('pantalon', '#3b3b41'); mat('zapato', '#3e3737'); mat('zapato_2', '#514848'); mat('suela', '#d9d3d6'); mat('cordon', '#dcd7da');
  mat('armazon', '#2b2829'); mat('lente', '#afa3a3'); mat('lente_2', '#b8aeb0'); mat('lente_3', '#bea9a4');
  mat('laptop', '#ddcfcc'); mat('pantalla', '#25324f'); mat('taza', '#dacfce'); mat('cafe', '#50362a');
  mat('cactus', '#7a9b3f'); mat('cactus_2', '#8fb04b'); mat('espina', '#b7a357'); mat('chispa', '#f5c846');
  mat('gato_blanco', '#ded4d2'); mat('gato_blanco_luz', '#ddd3d1'); mat('hocico', '#cbc1c3'); mat('naranja', '#dba868'); mat('ojera_2', '#dba765'); mat('rosa', '#df918a'); mat('rosa_2', '#b8726c'); mat('rosa_3', '#80505a'); mat('nariz', '#dc8d84');
  mat('tab_claro', '#c28f5d'); mat('tab_claro_luz', '#c08d5c'); mat('tab_medio', '#85593f'); mat('tab_oscuro', '#503a30'); mat('tab_raya', '#80573f'); mat('ojera', '#dcb07c');
  mat('ojo', '#37302f'); mat('bigote', '#f7f2f2');

  // ---------- Utilidades de geometría ----------
  function fromTris(tris) {
    const a = new Float32Array(tris.length * 9);
    let i = 0;
    for (const t of tris) for (const p of t) { a[i++] = p.x; a[i++] = p.y; a[i++] = p.z; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(a, 3));
    g.computeVertexNormals();
    return g;
  }
  function toTris(geo) {
    const p = (geo.index ? geo.toNonIndexed() : geo).attributes.position, out = [];
    for (let i = 0; i < p.count; i += 3) {
      const t = [0, 1, 2].map(k => V(p.getX(i + k), p.getY(i + k), p.getZ(i + k)));
      const area = V().subVectors(t[1], t[0]).cross(V().subVectors(t[2], t[0])).length();
      if (area > 1e-8) out.push(t);
    }
    return out;
  }
  const flat = geo => fromTris(toTris(geo)); // caras planas "horneadas" en las normales
  function outward(tris) {
    let vol = 0;
    for (const [a, b, c] of tris) vol += a.dot(V().crossVectors(b, c));
    return vol < 0 ? tris.map(([a, b, c]) => [a, c, b]) : tris;
  }
  function skin(rings, capA, capB) {
    const tris = [], n = rings[0].length;
    for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, A = rings[r], B = rings[r + 1];
      tris.push([A[i], A[j], B[j]], [A[i], B[j], B[i]]);
    }
    const last = rings[rings.length - 1];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if (capA) tris.push([capA, rings[0][j], rings[0][i]]);
      if (capB) tris.push([capB, last[i], last[j]]);
    }
    return flat(fromTris(outward(tris)));
  }
  const spow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
  // Anillos horizontales: [y, rx, rz, cx, cz]
  function loft(rows, n = 10, e = 1, turn = 0) {
    const rings = rows.map(([y, rx, rz, cx = 0, cz = 0]) => Array.from({ length: n }, (_, i) => {
      const a = turn + i / n * Math.PI * 2;
      return V(cx + rx * spow(Math.sin(a), e), y, cz + rz * spow(Math.cos(a), e));
    }));
    const mid = r => V(r[3] || 0, r[0], r[4] || 0);
    return skin(rings, mid(rows[0]), mid(rows[rows.length - 1]));
  }
  // Tubo que sigue puntos [x, y, z, radio], con puntas redondeadas
  function limb(pts, n = 7, round = 0.4) {
    const P = pts.map(p => V(p[0], p[1], p[2])), L = P.length;
    const tan = P.map((_, i) => V().subVectors(P[Math.min(i + 1, L - 1)], P[Math.max(i - 1, 0)]).normalize());
    let u = Math.abs(tan[0].y) < 0.8 ? V(0, 1, 0) : V(0, 0, 1);
    const rings = P.map((p, i) => {
      u = u.clone().addScaledVector(tan[i], -u.dot(tan[i])).normalize();
      const w = V().crossVectors(tan[i], u), r = pts[i][3];
      return Array.from({ length: n }, (_, k) => {
        const a = k / n * Math.PI * 2;
        return p.clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(w, Math.sin(a) * r);
      });
    });
    return skin(rings,
      P[0].clone().addScaledVector(tan[0], -pts[0][3] * round),
      P[L - 1].clone().addScaledVector(tan[L - 1], pts[L - 1][3] * round));
  }
  function jitter(geo, k) {
    const p = geo.attributes.position, h = (a, b, c) => {
      const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
      return (s - Math.floor(s) - 0.5) * 2 * k;
    };
    const q = v => Math.round(v * 1000) / 1000 + 0;
    for (let i = 0; i < p.count; i++) {
      const x = q(p.getX(i)), y = q(p.getY(i)), z = q(p.getZ(i));
      p.setXYZ(i, x + h(x, y, z), y + h(y, z, x), z + h(z, x, y));
    }
    return flat(geo);
  }
  function blob(sx, sy, sz, detail = 1, k = 0.035) {
    const g = jitter(new THREE.IcosahedronGeometry(1, detail), k);
    g.scale(sx, sy, sz);
    return flat(g);
  }
  function floorClamp(geo, y0 = 0) {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, Math.max(p.getY(i), y0));
    return flat(geo);
  }
  const shapeOf = pts => new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  function extrude(pts, depth, bevel = 0, holes = []) {
    const s = shapeOf(pts);
    holes.forEach(h => s.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(p[0], p[1])))));
    const g = new THREE.ExtrudeGeometry(s, {
      depth: depth - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 1
    });
    g.translate(0, 0, bevel - depth / 2);
    return flat(g);
  }
  const rect = (w, h, c = 0) => c
    ? [[-w / 2 + c, -h / 2], [w / 2 - c, -h / 2], [w / 2, -h / 2 + c], [w / 2, h / 2 - c], [w / 2 - c, h / 2], [-w / 2 + c, h / 2], [-w / 2, h / 2 - c], [-w / 2, -h / 2 + c]]
    : [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  const box = (w, h, d, b = 0.04) => extrude(rect(w, h), d, Math.min(b, w / 3, h / 3, d / 3));

  // Prisma infinito en Z a partir de un polígono 2D, dividido en piezas convexas.
  // Cada plano es { g: función lineal (positiva por dentro), rim: si es borde real }
  function prism(pts, z0 = null, hole = []) {
    const v2 = l => l.map(p => new THREE.Vector2(p[0], p[1]));
    const c = v2(pts), h = v2(hole);
    if (THREE.ShapeUtils.isClockWise(c)) c.reverse();
    if (h.length && !THREE.ShapeUtils.isClockWise(h)) h.reverse();
    const all = c.concat(h), n = c.length, m = h.length;
    const next = i => (i < n ? (i + 1) % n : n + (i - n + 1) % m);
    return THREE.ShapeUtils.triangulateShape(c, m ? [h] : []).map(t => {
      const [A, B, C] = t.map(i => all[i]);
      const sg = Math.sign((B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x));
      const planes = [0, 1, 2].map(k => {
        const i = t[k], j = t[(k + 1) % 3], P = all[i], Q = all[j], len = P.distanceTo(Q);
        return { g: p => sg * ((Q.x - P.x) * (p.y - P.y) - (Q.y - P.y) * (p.x - P.x)) / len, rim: next(i) === j || next(j) === i };
      });
      if (z0 !== null) planes.push({ g: p => p.z - z0, rim: true });
      return planes;
    });
  }
  // Separa polígonos planos en lo que queda dentro y fuera de cada pieza convexa
  function carve(polys, pieces) {
    const inn = [], cuts = [];
    let rest = polys;
    for (const planes of pieces) {
      const left = [];
      for (const poly of rest) {
        let cur = poly;
        const off = [];
        for (const { g } of planes) {
          const v = cur.map(g).map(d => (Math.abs(d) < 1e-6 ? 0 : d));
          if (v.every(d => d <= 0)) { cur = null; break; }
          if (v.every(d => d >= 0)) continue;
          const A = [], B = [];
          cur.forEach((p, i) => {
            const j = (i + 1) % cur.length;
            if (v[i] >= 0) A.push(p);
            if (v[i] <= 0) B.push(p);
            if (v[i] * v[j] < 0) { const x = p.clone().lerp(cur[j], v[i] / (v[i] - v[j])); A.push(x); B.push(x); }
          });
          if (B.length > 2) off.push(B);
          cur = A;
        }
        if (!cur) { left.push(poly); continue; }
        inn.push(cur); left.push(...off);
        cur.forEach((p, i) => {
          const q = cur[(i + 1) % cur.length];
          if (planes.some(({ g, rim }) => rim && Math.abs(g(p)) < 1e-5 && Math.abs(g(q)) < 1e-5)) cuts.push([p, q]);
        });
      }
      rest = left;
    }
    return { inn, rest, cuts };
  }
  const fan = polys => polys.flatMap(p => p.slice(2).map((_, i) => [p[0], p[i + 1], p[i + 2]]));
  const ball = (x, y, z, r) => p => r - Math.hypot(p.x - x, p.y - y, p.z - z);
  const any = (...fs) => p => Math.max(...fs.map(f => f(p)));

  // Corta las caras (prismas exactos con "cut" o el borde f = 0) y reparte los trozos por material.
  // Con "raise" la zona cortada se levanta desde "c" y se cierra el borde.
  function paint(geo, base, layers) {
    const g = new THREE.Group();
    let rest = toTris(geo);
    for (const L of layers) {
      const inn = [], out = [], cuts = [];
      const mid = (a, b) => V().addVectors(a, b).multiplyScalar(0.5);
      // Devuelve 1 (toda dentro), 0 (toda fuera) o las piezas ya separadas
      const clip = (t, depth) => {
        const [a, b, c] = t, v = t.map(L.f);
        const ctr = V().add(a).add(b).add(c).multiplyScalar(1 / 3), fc = L.f(ctr);
        const reach = Math.max(...t.map(p => p.distanceTo(ctr)));
        const same = v.every(s => s > 0) || v.every(s => s <= 0);
        if (same && Math.abs(fc) > reach) return fc > 0 ? 1 : 0;
        if (depth > 0) {
          const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
          const kids = [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]], res = kids.map(k => clip(k, depth - 1));
          if (res.every(r => r === 1)) return 1;
          if (res.every(r => r === 0)) return 0;
          const o = { inn: [], out: [], cuts: [] };
          res.forEach((r, i) => {
            if (r === 1) o.inn.push(kids[i]);
            else if (r === 0) o.out.push(kids[i]);
            else { o.inn.push(...r.inn); o.out.push(...r.out); o.cuts.push(...r.cuts); }
          });
          return o;
        }
        if (same) return v[0] > 0 ? 1 : 0;
        const inn = [], out = [], cuts = [];
        const A = [], B = [], cut = [];
        for (let i = 0; i < 3; i++) {
          const j = (i + 1) % 3;
          (v[i] > 0 ? A : B).push(t[i]);
          if ((v[i] > 0) !== (v[j] > 0)) {
            const x = t[i].clone().lerp(t[j], v[i] / (v[i] - v[j]));
            A.push(x); B.push(x); cut.push(x);
          }
        }
        for (let i = 1; i < A.length - 1; i++) inn.push([A[0], A[i], A[i + 1]]);
        for (let i = 1; i < B.length - 1; i++) out.push([B[0], B[i], B[i + 1]]);
        if (cut.length === 2) cuts.push(cut);
        return { inn, out, cuts };
      };
      if (L.cut) {
        const r = carve(rest, L.cut);
        inn.push(...fan(r.inn)); out.push(...fan(r.rest)); cuts.push(...r.cuts);
      } else rest.forEach(t => {
        const r = clip(t, L.depth === undefined ? 3 : L.depth);
        if (r === 1) inn.push(t);
        else if (r === 0) out.push(t);
        else { inn.push(...r.inn); out.push(...r.out); cuts.push(...r.cuts); }
      });
      let res = inn;
      if (L.raise || L.toward) {
        const c = L.c || V(0, 0, 0), up = p => (L.toward
          ? p.clone().add(CAM.clone().sub(p).setLength(L.toward)) // hacia la cámara: no cambia el contorno visto
          : p.clone().sub(c).multiplyScalar(1 + L.raise).add(c));
        res = inn.map(t => t.map(up));
        for (const [p, q] of cuts) {
          const P = up(p), Q = up(q);
          res.push([p, q, Q], [p, Q, P], [p, Q, q], [p, P, Q]);
        }
      }
      if (res.length) g.add(new THREE.Mesh(flat(fromTris(res)), L.m));
      rest = out;
    }
    if (rest.length) g.add(new THREE.Mesh(flat(fromTris(rest)), base));
    return g;
  }

  // ---------- Organización ----------
  const root = new THREE.Group();
  root.name = 'Escritorio_Original';
  const group = (name, x = 0, y = 0, z = 0, parent = root) => {
    const g = new THREE.Group();
    g.name = name; g.position.set(x, y, z); parent.add(g);
    return g;
  };
  const put = (parent, geo, m, pos = [0, 0, 0], rot = [0, 0, 0]) => {
    const o = geo.isBufferGeometry ? new THREE.Mesh(geo, m) : geo;
    o.position.set(...pos); o.rotation.set(...rot); parent.add(o);
    return o;
  };

  // ---------- Cámara deducida de la imagen (1152 x 922) ----------
  // Los puntos se dan en píxeles de la imagen más una profundidad z.
  const DIST = 25, TILT = Math.atan((461 - 270) / 2500);
  const CAM = V(0, DIST * Math.sin(TILT), DIST * Math.cos(TILT));
  const ray = (px, py) => V(
    (px - 576),
    -2500 * Math.sin(TILT) + (461 - py) * Math.cos(TILT),
    -2500 * Math.cos(TILT) - (461 - py) * Math.sin(TILT));
  const P = (px, py, z) => { const d = ray(px, py); return CAM.clone().addScaledVector(d, (z - CAM.z) / d.z); };
  const U = z => P(577, 461, z).x; // unidades por píxel a esa profundidad
  const zAt = (py, y) => { const d = ray(576, py); return CAM.z + d.z * (y - CAM.y) / d.y; };
  const WALL = -3.3, ZF = 1.2, ZB = -1.24;
  const TOP = P(576, 697, ZF).y, FLOOR = P(576, 862, WALL).y;
  const zDesk = py => zAt(py, TOP), zFloor = py => zAt(py, FLOOR);
  // Conversión desde los recortes ampliados que se usaron para calcar
  const crop = (ox, oy, k) => list => list.map(([x, y, z = 0]) => [ox + x / k, oy + y / k, z]);
  const cFace = crop(490, 140, 3.2), cTab = crop(40, 420, 3.2), cCal = crop(860, 345, 3.2);
  const cWall = crop(0, 45, 1500 / 545), cWin = crop(750, 0, 3), cLow = crop(390, 730, 3.2), cLap = crop(430, 420, 1500 / 470);

  // ---------- Volúmenes calcados ----------
  // Triangulación: respeta el contorno, inserta los puntos interiores y mejora las diagonales
  function triangulate(pts, n) {
    const A = (a, b, c) => (pts[b].x - pts[a].x) * (pts[c].y - pts[a].y) - (pts[b].y - pts[a].y) * (pts[c].x - pts[a].x);
    let faces = THREE.ShapeUtils.triangulateShape(pts.slice(0, n), []).map(([a, b, c]) => (A(a, b, c) > 0 ? [a, b, c] : [a, c, b]));
    for (let i = n; i < pts.length; i++) {
      const k = faces.findIndex(([a, b, c]) => A(a, b, i) > 1e-7 && A(b, c, i) > 1e-7 && A(c, a, i) > 1e-7);
      if (k < 0) { console.warn('punto fuera del contorno o sobre una arista', pts[i].x, -pts[i].y); continue; }
      const [a, b, c] = faces[k];
      faces.splice(k, 1, [a, b, i], [b, c, i], [c, a, i]);
      flips();
    }
    function flips() {
      for (let guard = 0, again = true; again && guard < 300; guard++) {
        again = false;
        const edges = new Map();
        faces.forEach((f, k) => [0, 1, 2].forEach(e => edges.set(f[e] + '_' + f[(e + 1) % 3], [k, f[(e + 2) % 3]])));
        for (const [key, [k, c]] of edges) {
          const [a, b] = key.split('_').map(Number), other = edges.get(b + '_' + a);
          if (!other) continue;
          const [k2, d] = other;
          if (A(a, d, c) <= 1e-7 || A(d, b, c) <= 1e-7) continue;
          const q = i => [pts[i].x - pts[d].x, pts[i].y - pts[d].y];
          const [ax, ay] = q(a), [bx, by] = q(b), [cx, cy] = q(c);
          const det = (ax * ax + ay * ay) * (bx * cy - cx * by) - (bx * bx + by * by) * (ax * cy - cx * ay) + (cx * cx + cy * cy) * (ax * by - bx * ay);
          if (det > 1e-6) { faces[k] = [a, d, c]; faces[k2] = [d, b, c]; again = true; break; }
        }
      }
    }
    return faces;
  }
  // sil: contorno; inner: puntos del relieve; back: anillos [escala, dz] que cierran la pieza por detrás
  function relief(sil, inner, z0, back = [[0.95, -0.2]], cap = true) {
    let s = sil.map(p => [...p]);
    if (!THREE.ShapeUtils.isClockWise(s.map(p => new THREE.Vector2(p[0], p[1])))) s.reverse(); // y apunta hacia abajo
    const all = [...s, ...inner], n = s.length;
    const W = all.map(([x, y, z = 0]) => P(x, y, z0 + z));
    const tris = triangulate(all.map(p => new THREE.Vector2(p[0], -p[1])), n).map(f => f.map(i => W[i].clone()));
    const c = V();
    for (let i = 0; i < n; i++) c.addScaledVector(W[i], 1 / n);
    let prev = W.slice(0, n);
    for (const [k, dz] of back) {
      const ring = W.slice(0, n).map(p => V(c.x + (p.x - c.x) * k, c.y + (p.y - c.y) * k, p.z + dz));
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        tris.push([prev[j], prev[i], ring[i]], [prev[j], ring[i], ring[j]]);
      }
      prev = ring;
    }
    if (cap && back.length) {
      // tapa trasera con la misma triangulación del contorno (sirve también si no es convexo)
      for (const [a, b, d] of triangulate(s.map(p => new THREE.Vector2(p[0], -p[1])), n)) tris.push([prev[a], prev[d], prev[b]]);
    }
    return flat(fromTris(tris));
  }
  // Perfil de cabeza: plano al centro y redondeado en los bordes. "bumps" agrega relieves suaves [x, y, radio, alto].
  // Devuelve la profundidad de cualquier punto del contorno (en las coordenadas del recorte).
  function dome(sil, depth, pow, bumps = []) {
    const n = sil.length, cx = sil.reduce((t, p) => t + p[0], 0) / n, cy = sil.reduce((t, p) => t + p[1], 0) / n;
    const f = (x, y) => {
      const dx = x - cx, dy = y - cy;
      let far = Infinity, edge = 0;
      if (Math.hypot(dx, dy) > 1e-6) for (let i = 0; i < n; i++) {
        const [ax, ay, az = 0] = sil[i], [bx, by, bz = 0] = sil[(i + 1) % n], ex = bx - ax, ey = by - ay;
        const det = dx * ey - dy * ex;
        if (Math.abs(det) < 1e-9) continue;
        const t = ((ax - cx) * ey - (ay - cy) * ex) / det, u = ((ax - cx) * dy - (ay - cy) * dx) / det;
        if (t > 0 && u >= 0 && u <= 1 && t < far) { far = t; edge = az + (bz - az) * u; }
      }
      const r = Math.min(1, 1 / far);
      return edge + (depth - edge) * Math.sqrt(1 - Math.pow(r, pow)) + bumps.reduce((t, [bx, by, br, h]) => t + h * Math.exp(-((x - bx) ** 2 + (y - by) ** 2) / (br * br)), 0);
    };
    f.ring = (k, inner, gap, ok = () => true) => sil.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k])
      .filter((p, i, all) => ok(p) && inner.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > gap));
    return f;
  }
  function headRelief(conv, sil, inner, z0, back, f, gap, ok) {
    const pts = [...inner.map(([x, y]) => [x, y]), ...f.ring(0.88, inner, gap, ok)];
    return relief(conv(sil), conv(pts.map(([x, y]) => [x, y, f(x, y)])), z0, back);
  }
  // Prisma que sale de la cámara: recorta exactamente la forma vista en la imagen
  function view(poly, zMin = null) {
    const c = poly.map(p => new THREE.Vector2(p[0], p[1]));
    const n = c.length;
    return THREE.ShapeUtils.triangulateShape(c, []).map(t => {
      const D = t.map(i => ray(c[i].x, c[i].y)), mid = V().add(D[0]).add(D[1]).add(D[2]);
      const planes = [0, 1, 2].map(k => {
        const i = t[k], j = t[(k + 1) % 3], nrm = V().crossVectors(D[k], D[(k + 1) % 3]).normalize();
        if (nrm.dot(mid) < 0) nrm.negate();
        return { g: p => (p.x - CAM.x) * nrm.x + (p.y - CAM.y) * nrm.y + (p.z - CAM.z) * nrm.z, rim: (i + 1) % n === j || (j + 1) % n === i };
      });
      if (zMin !== null) planes.push({ g: p => p.z - zMin, rim: true });
      return planes;
    });
  }
  const views = (conv, polys, zMin = null) => polys.flatMap(q => view(conv(q), zMin));
  const oval = (x, y, rx, ry, rot = 0, n = 14) => Array.from({ length: n }, (_, i) => {
    const a = (i + 0.5) / n * Math.PI * 2, u = Math.cos(a) * rx, v = Math.sin(a) * ry;
    return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
  });
  const rr = (x0, y0, x1, y1, r, seg = 4) => [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]]
    .flatMap(([x, y, a0]) => Array.from({ length: seg + 1 }, (_, k) => {
      const a = (a0 + 90 * k / seg) * Math.PI / 180;
      return [x + r * Math.cos(a), y + r * Math.sin(a)];
    }));
  // Placa extruida dibujada en píxeles, con el frente en zFront
  function plate(pts, zFront, depth, bevel = 0, holes = []) {
    const w = l => l.map(([x, y]) => { const p = P(x, y, zFront); return [p.x, p.y]; });
    const g = extrude(w(pts), depth, bevel, holes.map(w));
    g.translate(0, 0, zFront - depth / 2);
    return g;
  }
  const capsule = ([x0, y0], [x1, y1], w, w2 = w) => {
    const a = Math.atan2(y1 - y0, x1 - x0), out = [];
    for (let k = 0; k <= 5; k++) { const t = a + Math.PI / 2 + Math.PI * k / 5; out.push([x0 + Math.cos(t) * w / 2, y0 + Math.sin(t) * w / 2]); }
    for (let k = 0; k <= 5; k++) { const t = a - Math.PI / 2 + Math.PI * k / 5; out.push([x1 + Math.cos(t) * w2 / 2, y1 + Math.sin(t) * w2 / 2]); }
    return out;
  };
  // Cuerpo de revolución en píxeles: filas [y en píxeles o 'mesa', radio en píxeles]
  function turned(cx, zc, rows, n, twist = 0, turn = 0) {
    const u = U(zc), x = P(cx, 461, zc).x;
    const y = v => (v === 'mesa' ? TOP : P(cx, v, zc).y);
    const rings = rows.map(([v, r], k) => Array.from({ length: n }, (_, i) => {
      const a = turn + (i + (k === 0 ? twist : 0)) / n * Math.PI * 2; // solo gira la base: caras en triángulo abajo y rectas arriba
      return V(x + Math.sin(a) * r * u, y(v), zc + Math.cos(a) * r * u);
    }));
    return skin(rings, V(x, y(rows[0][0]), zc), V(x, y(rows[rows.length - 1][0]), zc));
  }
  const tube = (pts, n = 6, round = 0.3) => limb(pts.map(([px, py, z, r]) => { const p = P(px, py, z); return [p.x, p.y, p.z, r * U(z)]; }), n, round);

  // Logotipo: círculo con la silueta recortada (radio 1, y hacia abajo)
  const inner0 = [[29, 84], [28, 61], [61, 39], [76, 4], [74, -31], [71, -64], [60, -62], [38, -47], [0, -43], [-40, -47], [-60, -62], [-70, -64], [-69, -31], [-78, -16], [-76, 16], [-54, 49], [-26, 59], [-32, 76], [-44, 87], [-64, 79], [-84, 54], [-94, 51], [-84, 74], [-59, 96], [-37, 99]].map(([x, y]) => [x / 135, y / 135]);
  const aL = Math.atan2(134, -37), aR = Math.atan2(134, 29) + Math.PI * 2;
  const markPts = [...Array.from({ length: 29 }, (_, i) => { const a = aL + (aR - aL) * i / 28; return [Math.cos(a), Math.sin(a)]; }), ...inner0];
  const markAt = (x, y, r) => markPts.map(([a, b]) => [x + a * r, y + b * r]);

  // ---------- Habitación ----------
  const room = group('Habitacion');
  const ySplit = P(576, 742, WALL).y, xw = 16, zf = WALL + 24;
  const quad = (a, b, c, d) => fromTris([[a, b, c], [a, c, d]]);
  {
    const g = box(xw * 2, 32 - (ySplit - FLOOR), 0.3, 0);
    g.translate(0, (ySplit + FLOOR + 32) / 2, WALL - 0.15);
    put(room, paint(g, M.pared, [{ cut: view([[545, 412], [467, 403], [415, 429], [366, 462], [340, 492], [332, 504], [301, 650], [296, 741], [655, 741], [650, 560], [632, 490], [600, 440]], WALL - 0.02), m: M.fijo_sombra_pared },
      { cut: view([[-12, 306], [14, 301], [13, 317], [-12, 314]], WALL - 0.02), m: M.fijo_luz },
      { cut: [...view([[-48, 300], [-40, 262], [-18, 247], [22, 249], [30, 258], [32, 278], [22, 296], [19, 307], [36, 320], [44, 342], [44, 360], [219, 360], [219, 371], [139, 474], [97, 474], [88, 489], [71, 490], [70, 511], [56, 525], [41, 526], [37, 515], [40, 498], [50, 486], [59, 481], [59, 474], [-78, 474], [-12, 371], [-30, 350]], WALL - 0.02),
        ...view(oval(67, 529, 14, 17), WALL - 0.02)], m: M.fijo_sombra_repisa },
      { cut: [...view([[-300, 228], [225, 228], [225, 640], [-300, 640]], WALL - 0.02), ...view([[225, 232], [745, 232], [745, 745], [225, 745]], WALL - 0.02)], m: M.fijo_luz }]));
  }
  put(room, box(xw * 2, ySplit - FLOOR + 0.3, 0.28, 0), M.pared, [0, (ySplit + FLOOR - 0.3) / 2, WALL - 0.16]);
  put(room, box(xw * 2, 0.3, 24.2, 0), M.piso, [0, FLOOR - 0.16, WALL - 0.2 + 12.1]);
  const edge = [[206, 740], [206, 748], [226.7, 784], [248, 789.5], [225.6, 825], [214.4, 846], [205.5, 863]];
  const under = (y0, y1) => { // franja de la sombra entre dos alturas, con el borde izquierdo calcado
    const at = y => { for (let i = 1; i < edge.length; i++) if (y <= edge[i][1]) { const [a, b] = [edge[i - 1], edge[i]]; return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return edge[edge.length - 1][0]; };
    return view([[616, y0], [616, y1], [at(y1), y1], ...edge.filter(p => p[1] > y0 && p[1] < y1).reverse(), [at(y0), y0]]);
  };
  put(room, paint(quad(V(-xw, FLOOR, WALL), V(xw, FLOOR, WALL), V(xw, ySplit, WALL), V(-xw, ySplit, WALL)), M.fijo_pared, [
    ...Array.from({ length: 10 }, (_, k) => ({ cut: under(741 + k * 12.2, 741 + (k + 1) * 12.2), m: M['fijo_sombra_' + k] }))
  ]));
  put(room, paint(quad(V(-xw, FLOOR, zf), V(xw, FLOOR, zf), V(xw, FLOOR, WALL), V(-xw, FLOOR, WALL)), M.fijo_piso_sombra, [
    { cut: [...view([[-900, 850], [205.5, 850], [205.5, 862], [235, 874], [239, 877.6], [233, 878.5], [280, 886], [60, 886], [-900, 883]]),
      ...view([[640, 850], [2100, 850], [2100, 1900], [1109, 1900], [1109, 925], [991, 904], [920, 895], [916.6, 891.4], [884, 887], [640, 885]]),
      ...view([[-9000, 1018], [20, 1018], [1109, 1018], [9000, 1018], [9000, 30000], [-9000, 30000]])], m: M.fijo_piso },
    ...Array.from({ length: 20 }, (_, k) => ({ cut: view(oval(618, 932, 170 + k * 10.4, 16 + k * 2.2, 0, 28)), m: M['fijo_piso_' + k] }))
  ]));

  // ---------- Cuadros ----------
  const frame = (name, o, i, m, bg) => {
    const g = group(name);
    put(g, plate(rr(...o, 15), WALL + 0.15, 0.15, 0.012, [rr(...i, 7).reverse()]), m);
    put(g, plate(rr(i[0] - 4, i[1] - 4, i[2] + 4, i[3] + 4, 8), WALL + 0.035, 0.03), bg);
    return g;
  };
  const f1 = frame('Cuadro_codigo', [69, 56, 222, 210], [83, 68, 209, 197], M.marco_1, M.azul_marino);
  [[[126, 118], [103.5, 135]], [[103.5, 135], [126, 153]], [[155.5, 109], [137.4, 162]], [[166.4, 118], [189.3, 135]], [[189.3, 135], [166.4, 153]]]
    .forEach(([a, b], k) => put(f1, plate(capsule(a, b, 8), WALL + 0.09 + k * 0.0004, 0.06, 0.01), M.blanco));
  const f2 = frame('Cuadro_gato', [239, 56, 378, 209], [251, 68, 367, 199], M.marco_2, M.papel_1);
  put(f2, plate(markAt(306.8, 134, 49.3), WALL + 0.085, 0.05), M.logo);
  const f3 = frame('Cuadro_hongo', [394, 56, 534, 209], [406, 68, 523, 199], M.marco_3, M.papel_2);
  ['.....kkkkkk.....', '...kkwrrrrrkk...', '..kwwrrwwrrrrk..', '..krrrwwwwrrrk..', '.krrrwwwwwwrrrk.', 'kwwwrwwwwwwrwwwk', 'kwwwrwwwwwwrwwwk', 'kwwrrrwwwwrrrwwk',
   'krrrrrrrrrrrrrrk', 'krrrrkkkkkkrrrrk', 'krrrkkkkkkkkrrrk', '.kkkcckcckcckkk.', '..kkcckcckcckk..', '..kkcccccccckk..', '...kkcccccckk...', '....kkkkkkkk....'].forEach((row, j) => {
    const w = (506.3 - 424) / 16, h = (179.5 - 92.2) / 16;
    for (let i = 0; i < 16;) { // une los cubos seguidos del mismo color
      let e = i + 1;
      while (e < 16 && row[e] === row[i]) e++;
      if (row[i] !== '.') {
        const x0 = 424 + i * w, x1 = 424 + e * w, y0 = 92.2 + j * h, up = row[i] === 'k' ? 0.02 : 0;
        put(f3, plate([[x0, y0], [x1, y0], [x1, y0 + h], [x0, y0 + h]], WALL + 0.1 + up, 0.065 + up), { k: M.hongo_borde, r: M.rojo, w: M.blanco, c: M.crema }[row[i]]);
      }
      i = e;
    }
  });

  // ---------- Ventana ----------
  const W = group('Ventana');
  const cut = (x0, y0, x1, y1, c) => [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]];
  put(W, plate(cut(774, 7, 1143, 446, 12), WALL + 0.21, 0.21, 0, [cut(798, 27, 1123, 437, 4).reverse()]), M.ventana);
  put(W, paint(plate(cut(790, 20, 1130, 442, 2), WALL + 0.13, 0.13, 0, [cut(803, 36, 1113, 421, 2).reverse()]), M.ventana, [
    { cut: [...view([[780, 10], [1140, 10], [1140, 36.5], [803, 36.5]], WALL + 0.12), ...view([[1112.5, 36.5], [1140, 36.5], [1140, 450], [1124, 437], [1112.5, 421]], WALL + 0.12)], m: M.ventana_2 }
  ]));
  put(W, plate(cut(774, 437, 1145, 461, 3), WALL + 0.29, 0.29, 0.008), M.ventana);
  put(W, plate([[951, 30], [967, 30], [967, 425], [951, 425]], WALL + 0.17, 0.1, 0.004), M.ventana);
  put(W, plate([[800, 215], [1116, 215], [1116, 231], [800, 231]], WALL + 0.175, 0.1, 0.004), M.ventana);
  for (let k = 0; k < 24; k++) {
    const y0 = 34 + k * 16.25;
    put(W, plate([[801, y0], [1115, y0], [1115, y0 + 16.25], [801, y0 + 16.25]], WALL + 0.03, 0.03), M['cielo_' + k]);
  }
  const cloudSil = [[190, 395], [230, 348], [272, 346], [300, 305], [355, 282], [410, 300], [440, 348], [480, 355], [510, 395], [508, 440], [480, 470], [440, 472], [412, 464], [388, 482], [350, 484], [300, 475], [245, 480], [200, 450]];
  const cloudIn = [[238, 400, 0.12], [288, 388, 0.13], [350, 340, 0.15], [415, 385, 0.14], [292, 446, 0.16], [355, 450, 0.17], [414, 440, 0.16], [470, 400, 0.12], [236, 445, 0.12], [478, 440, 0.12]];
  const cloud = (x0, y0, x1, y1, k = 1, shade = null) => {
    const f = ([x, y, z = 0]) => [x0 + (x - 190) / 320 * (x1 - x0), y0 + (y - 282) / 208 * (y1 - y0), z * k];
    const g = relief(cWin(cloudSil.map(f)), cWin(cloudIn.map(f)), WALL + 0.07, [[0.94, -0.03]]);
    put(W, shade ? paint(g, M.nube, [{ cut: view(cWin(shade)), m: M.nube_2 }]) : g, M.nube);
  };
  cloud(190, 282, 512, 490); cloud(207, 848, 582, 1083, 1, [[528, 925], [549, 950], [548, 1030], [528, 1070], [620, 1070], [620, 925]]);
  cloud(708, 765, 1083, 995, 1, [[992, 820], [1018, 860], [1032, 905], [1026, 945], [1000, 1000], [1120, 1000], [1120, 810]]);
  cloud(873, 530, 1165, 722, 0.3, [[948, 720], [950, 575], [975, 553], [1015, 555], [1045, 590], [1048, 720]]); cloud(582, 1018, 775, 1096, 0.4);
  put(W, plate(oval(1039.5, 122.3, 41.5, 41.5, 0, 26), WALL + 0.16, 0.1, 0.02), M.sol);
  [[1038, 67, 90], [1038, 177, 90], [984, 122, 0], [1093, 122, 0], [999, 82, 48], [1077.5, 82, -48], [999, 161.5, -48], [1077.5, 161, 48]].forEach(([x, y, d]) => {
    const a = d * Math.PI / 180, c = Math.cos(a) * 5, q = Math.sin(a) * 5;
    put(W, paint(plate(capsule([x - c, y - q], [x + c, y + q], 10.5), WALL + 0.13, 0.07, 0.012), M.sol,
      x === 1093 ? [{ cut: view([[1096, 110], [1110, 110], [1110, 134], [1096, 134]]), m: M.sol_2 }] : x === 999 && y > 150 ? [{ cut: view([[1001, 150], [1012, 150], [1012, 160], [1001, 158]]), m: M.sol_2 }] : []));
  });
  put(W, relief(cWin([[820, 1264], [905, 1182], [945, 1192], [975, 1264]]), cWin([[908, 1235, 0.07]]), WALL + 0.05, [[1, -0.02]]), M.colina);
  put(W, relief(cWin([[938, 1264], [1015, 1178], [1096, 1163], [1096, 1264]]), cWin([[1035, 1225, 0.09]]), WALL + 0.07, [[1, -0.03]]), M.colina_2);

  // ---------- Repisa y planta ----------
  const plant = group('Planta');
  const SH = WALL + 0.92;
  put(plant, plate([[12, 342], [218, 342], [220, 345], [220, 368], [217, 371], [13, 371], [10, 368], [10, 345]], SH, 0.92, 0.03), M.repisa);
  const pz = WALL + 0.5, shelfY = P(100, 342, SH).y;
  {
    const u = U(pz), x = P(83.5, 300, pz).x;
    const rows = [[0, 29], [0.22, 40], [0.48, 39.5], [0.71, 30]];
    put(plant, skin(rows.map(([y, r], k) => Array.from({ length: 7 }, (_, i) => {
      const a = (i + (k % 2) * 0.5) / 7 * Math.PI * 2;
      return V(x + Math.sin(a) * r * u, shelfY + y, pz + Math.cos(a) * r * u);
    })), V(x, shelfY, pz), V(x, shelfY + 0.6, pz)), M.maceta);
  }
  // Pone una geometría hecha en coordenadas del mundo dentro de un grupo que ya está desplazado
  const into = (parent, geo, m) => { const w = parent.getWorldPosition(V()); geo.translate(-w.x, -w.y, -w.z); return put(parent, geo, m); };
  // Rama colgante: se mece desde donde sale de la maceta y cada hoja tiembla un poco
  const rama = group('Rama', ...P(110, 250, WALL + 0.9).toArray(), plant), hanging = [];
  const leaf = (x, y, rx, ry, rot, z, m = M.hoja) => {
    const a = rot * Math.PI / 180, long = rx >= ry ? a : a + Math.PI / 2, L = Math.max(rx, ry);
    const tip = s => [x + Math.cos(long) * L * 0.5 * s, y + Math.sin(long) * L * 0.5 * s, 0.075];
    const geo = relief(oval(x, y, rx, ry, a, 12), [tip(-1), [x + 0.1, y + 0.2, 0.1], tip(1)], z, [[0.96, -0.05]]);
    if (y < 290) return put(plant, geo, m);
    const c = P(x, y, z), h = group('Hoja', ...c.clone().sub(rama.position).toArray(), rama);
    hanging.push(h);
    into(h, geo, m);
  };
  [[54.5, 246, 0.6], [100, 237.6, 0.6], [58, 267, 0.62], [76, 263, 0.75], [113, 263, 0.7], [129, 259, 0.65]]
    .forEach(([x, y, z], i) => leaf(x, y, 15, 12, i * 35 - 40, WALL + z, M.hoja_2));
  [[47.6, 200, 22.5, 14, 18, 0.75], [80.7, 212, 9.5, 10, 0, 0.72], [112.6, 213, 21.5, 14, -5, 0.78], [34.5, 238.7, 23, 15, -15, 0.9], [78, 235, 17, 16, 0, 0.95],
   [142.8, 243.8, 26.5, 15.5, 10, 0.9], [37.8, 283, 20.5, 15, -45, 1.0], [98, 264.5, 14.5, 14.8, 0, 1.0], [160, 291.4, 25, 16, 45, 1.1], [124.6, 301, 18, 22, 8, 1.2],
   [154.4, 334, 15.5, 19, -8, 1.24], [136.3, 371, 16, 19, 0, 1.28], [145.4, 405.8, 18, 16.3, 0, 1.28]].forEach(([x, y, rx, ry, r, z]) => leaf(x, y, rx, ry, r, WALL + z));
  const stem = (pts, parent = plant) => into(parent, tube(pts.map(([x, y, z]) => [x, y, WALL + z, 2.1]), 6), M.tallo);
  into(rama, tube([[78, 285, 0.6], [94, 255, 0.8], [110, 248, 0.88], [125, 258, 1.0], [136, 277, 1.1], [141, 300, 1.17], [142, 335, 1.2], [140, 360, 1.22], [144, 395, 1.24]].map(([x, y, z]) => [x, y, WALL + z, 2.1]), 6), M.tallo);
  [[47.6, 200, 0.72], [80.7, 212, 0.7], [112.6, 213, 0.75], [36, 239, 0.85], [78, 235, 0.9], [142, 245, 0.86], [39, 282, 0.92], [97, 262, 0.95]]
    .forEach(([x, y, z]) => stem([[80, 283, 0.6], [(80 + x) / 2, Math.min(272, (y + 283) / 2 - 4), (0.6 + z) / 2], [x, y, z]]));

  // ---------- Escritorio ----------
  // NEAR acerca a la cámara el escritorio y lo que lleva encima: de frente se ve igual, pero queda separado de la persona
  const NEAR = 0.92, FD = CAM.y + (FLOOR - CAM.y) / NEAR; // FD: las patas siguen llegando al piso después de escalar
  const desk = group('Escritorio');
  const dl = P(20, 697, ZF).x, dr = P(1136, 697, ZF).x, dh = TOP - P(576, 748, ZF).y, mid = (ZF + ZB) / 2;
  put(desk, plate([[28, 697], [1128, 697], [1136, 705], [1136, 739], [1126, 748], [31, 748], [20, 739], [20, 705]], ZF, ZF - ZB, 0.012), M.mesa);
  put(desk, box(dr - dl - 0.2, 0.01, ZF - ZB - 0.04, 0), M.mesa_2, [(dl + dr) / 2, TOP, mid]);
  for (const [a, b] of [[52, 125], [1034, 1105]]) {
    const x0 = P(a, 800, ZF - 0.28).x, x1 = P(b, 800, ZF - 0.28).x, h = TOP - dh - FD;
    put(desk, box(x1 - x0, h + 0.1, ZF - ZB - 0.34, 0), M.mesa_3, [(x0 + x1) / 2, FD + h / 2 + 0.05, mid - 0.11]);
    const right = a > 576, x = right ? x0 - 0.004 : x1 + 0.004, z0 = ZB + 0.06, z1 = ZF - 0.28, y1 = TOP - dh;
    const side = right ? [V(x, FD, z0), V(x, FD, z1), V(x, y1, z1), V(x, y1, z0)] : [V(x, FD, z1), V(x, FD, z0), V(x, y1, z0), V(x, y1, z1)];
    put(desk, paint(fromTris([[side[0], side[1], side[2]], [side[0], side[2], side[3]]]), M.fijo_pata, []));
  }

  // ---------- Silla ----------
  const chair = group('Silla');
  // Respaldo: un solo cojín con bordes redondeados, un poco inclinado hacia atrás
  const respaldo = put(chair, loft([[-3.28, 1.75, 0.07, -2.96], [-3.2, 1.92, 0.16, -2.96], [-2.9, 2.02, 0.21, -2.95], [-2.1, 2.05, 0.23, -2.95], [-1.2, 1.97, 0.23, -2.98], [-0.5, 1.84, 0.21, -3.02],
    [-0.08, 1.68, 0.18, -3.05], [0.12, 1.5, 0.12, -3.07], [0.2, 1.3, 0.05, -3.08]].map(([y, rx, rz, z]) => [y, rx, rz, 0.525, z]), 36, 0.5), M.cuero);
  // Asiento acolchado y ancho, con espacio para las piernas (el respaldo va un poco más atrás que el torso)
  {
    // Tan ancho como el respaldo, medido a la altura donde el respaldo es más ancho
    const back = new THREE.Box3().setFromObject(respaldo);
    const cx = (back.min.x + back.max.x) / 2, hw = (back.max.x - back.min.x) / 2 - 0.04, cz = -2.2, hd = 0.86;
    const yt = -3.18, yb = yt - 0.32;
    put(chair, loft([[yb, hw - 0.08, hd - 0.08, cx, cz], [yb + 0.06, hw, hd, cx, cz], [yt - 0.09, hw, hd, cx, cz], [yt - 0.02, hw - 0.05, hd - 0.05, cx, cz], [yt, hw - 0.14, hd - 0.14, cx, cz]], 40, 0.35), M.cuero_2);
    // Mecanismo debajo del asiento y columna hasta la base de ruedas
    const hub = P(616, 840, -2.45), colTop = P(616, 800, -2.45).y;
    put(chair, loft([[yb - 0.16, 0.5, 0.42, hub.x, hub.z], [yb, 0.55, 0.46, hub.x, hub.z]], 16, 0.4), M.negro);
    put(chair, loft([[colTop, 0.15, 0.15, hub.x, hub.z], [yb - 0.15, 0.15, 0.15, hub.x, hub.z]], 12), M.negro);
    // Apoyabrazos en los bordes del asiento: soporte curvo y almohadilla
    const padY = P(453, 641, -1.3).y - 0.05;
    for (const sx of [-1, 1]) {
      const x = cx + sx * (hw - 0.1);
      put(chair, limb([[x, yt - 0.05, cz - 0.35, 0.07], [x, (yt + padY) / 2, cz - 0.25, 0.065], [x, padY - 0.06, cz - 0.1, 0.06]], 8), M.negro);
      put(chair, loft([[padY - 0.05, 0.13, 0.5, x, cz - 0.05], [padY + 0.07, 0.13, 0.5, x, cz - 0.05]], 16, 0.4), M.apoyo);
    }
  }
  {
    const hub = P(616, 840, -2.45), y0 = FLOOR;
    put(chair, loft([[y0 + 0.2, 0.31, 0.31], [P(616, 800, -2.45).y, 0.28, 0.28]].map(([y, a, b]) => [y, a, b, hub.x, hub.z]), 12), M.negro);
    // Base de cinco brazos con sus ruedas
    for (let k = 0; k < 5; k++) {
      const a = Math.PI + k / 5 * Math.PI * 2, R = 1.45, x = hub.x + Math.sin(a) * R, z = hub.z + Math.cos(a) * R;
      put(chair, limb([[hub.x, y0 + 0.36, hub.z, 0.16], [(hub.x + x) / 2, y0 + 0.36, (hub.z + z) / 2, 0.125], [x, y0 + 0.3, z, 0.09]], 8), M.negro);
      for (const d of [-0.065, 0.065]) {
        const w = flat(new THREE.CylinderGeometry(0.15, 0.15, 0.09, 12).rotateZ(Math.PI / 2).translate(d, 0, 0));
        put(chair, w, M.apoyo, [x, y0 + 0.15, z], [0, a + 0.5, 0]);
      }
    }
  }
  // ---------- Persona ----------
  const man = group('Persona');
  const ZT = -2.0, ZH = -1.5;
  const LAP_FWD = 0.45; // cuánto se adelanta la laptop hacia el centro de la mesa
  const MAN_FWD = 0.7; // la silla y la persona se acercan al escritorio para que los brazos lleguen sin estirarse
  const MCX = 0.525; // eje del cuerpo
  // Torso ovalado, de la cadera al cuello: [y, medio ancho, medio fondo, z]
  put(man, paint(loft([[-3.0, 1.1, 0.72, -2.02], [-2.94, 1.19, 0.8, -2.01], [-2.5, 1.21, 0.82, -1.98], [-2.0, 1.2, 0.79, -1.95], [-1.5, 1.23, 0.75, -1.93], [-1.0, 1.26, 0.69, -1.92], [-0.65, 1.24, 0.62, -1.93],
    [-0.38, 1.08, 0.53, -1.95], [-0.16, 0.78, 0.45, -1.97], [0.0, 0.52, 0.41, -1.98], [0.1, 0.44, 0.4, -1.98]].map(([y, rx, rz, z]) => [y, rx, rz, MCX, z]), 20, 0.85), M.camiseta, [
    { cut: view(cFace([[318, 940], [345, 990], [443, 1038], [545, 1003], [588, 940], [443, 860]]), ZT), m: M.piel }
  ]));
  put(man, loft([[-3.2, 0.95, 0.6, MCX, -2.05], [-3.1, 1.08, 0.72, MCX, -2.03], [-2.8, 1.12, 0.74, MCX, -2.02]], 20, 0.85), M.pantalon); // cadera
  put(man, tube([[628, 452, ZT - 0.15, 36], [629, 430, ZT + 0.02, 37], [629, 395, ZH - 0.35, 37]], 9, 0), M.piel);
  // Brazos: hombro, codo y muñeca con largos naturales. El codo se calcula para que la mano llegue al teclado
  const KEY_Y = CAM.y + (TOP - CAM.y) * NEAR + 0.06;
  for (const s of [-1, 1]) {
    const S = V(MCX + s * 1.17, -0.66, -1.9), W = V(MCX + s * 0.66, KEY_Y + 0.17, 1.02 - MAN_FWD), UP = 1.3, LOW = 1.42;
    const d = V().subVectors(W, S), L = Math.min(d.length(), UP + LOW - 0.02), dir = d.clone().normalize();
    const along = (UP * UP - LOW * LOW + L * L) / (2 * L), pole = V(s * 0.45, -1, -0.1);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const E = S.clone().addScaledVector(dir, along).addScaledVector(pole, Math.sqrt(Math.max(0, UP * UP - along * along)));
    const mix = (a, b, t, rad) => [...a.clone().lerp(b, t).toArray(), rad];
    put(man, limb([mix(S, E, 0.3, 0.26), mix(S, E, 0.62, 0.265), mix(S, E, 0.86, 0.25), [...E.clone().lerp(S.clone().lerp(W, 0.5), 0.06).toArray(), 0.245], mix(E, W, 0.14, 0.25), mix(E, W, 0.4, 0.24), mix(E, W, 0.75, 0.185), mix(E, W, 1, 0.155), mix(E, W, 1.06, 0.15)], 10, 0.2), M.piel_brazo);
    // Manga: nace dentro del torso, redondea el hombro y termina a medio brazo
    put(man, limb([[MCX + s * 0.62, -0.5, -1.94, 0.3], [MCX + s * 0.84, -0.54, -1.92, 0.345], [MCX + s * 1.0, -0.63, -1.88, 0.365], [MCX + s * 1.12, -0.77, -1.82, 0.38], mix(S, E, 0.3, 0.385), mix(S, E, 0.5, 0.375), mix(S, E, 0.53, 0.35)], 14, 0.05), M.camiseta);
    // Mano apoyada en el teclado: palma, cuatro dedos curvos y pulgar
    const h = V(W.x - s * 0.04, KEY_Y + 0.13, W.z + 0.2);
    put(man, blob(0.19, 0.095, 0.21, 1, 0.01), M.piel, h.toArray(), [0.12, -s * 0.15, 0]);
    for (let f = 0; f < 4; f++) {
      const x = h.x + s * (0.13 - f * 0.087), len = [0.2, 0.25, 0.26, 0.23][f];
      put(man, limb([[x, h.y + 0.02, h.z + 0.12, 0.046], [x - s * 0.01, h.y + 0.03, h.z + 0.12 + len * 0.55, 0.044], [x - s * 0.015, h.y - 0.055, h.z + 0.12 + len, 0.036]], 6, 0.6), M.piel);
    }
    put(man, limb([[h.x - s * 0.13, h.y, h.z - 0.03, 0.05], [h.x - s * 0.22, h.y - 0.01, h.z + 0.08, 0.046], [h.x - s * 0.24, h.y - 0.05, h.z + 0.17, 0.038]], 6, 0.6), M.piel);
  }

  // Zapatilla de lona con volumen: la punta mira a +Z, el tobillo está en el origen y la suela en y = 0
  // Secciones del corte, del talón a la punta: [z, medio ancho, alto]
  const SHOE = [[-0.47, 0.17, 0.5], [-0.42, 0.25, 0.63], [-0.28, 0.315, 0.68], [0, 0.335, 0.69], [0.2, 0.34, 0.64], [0.4, 0.355, 0.52], [0.58, 0.365, 0.42], [0.74, 0.35, 0.365], [0.88, 0.29, 0.31], [0.97, 0.18, 0.24]];
  const SOLE_Y = 0.15;
  const shoeAt = z => {
    const i = Math.max(1, SHOE.findIndex(r => r[0] >= z)), [a, b] = [SHOE[i - 1], SHOE[i]], t = (z - a[0]) / (b[0] - a[0]);
    return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  };
  // Punto sobre el corte: a = 0 es el centro del empeine y ±PI/2 los costados; off lo separa de la superficie
  const onShoe = (z, a, off = 0) => {
    const [w, h] = shoeAt(z);
    return V((w + off) * spow(Math.sin(a), 0.8), SOLE_Y + (h - SOLE_Y + off) * spow(Math.cos(a), 0.8), z);
  };
  function sneaker(parent, place) {
    const add = (o, m) => {
      const g = put(parent, o, m);
      g.traverse(c => { if (c.isMesh) c.geometry.applyMatrix4(place); });
    };
    // Suela: contorno del pie en planta, con la punta apenas levantada
    const outline = [[0, 1.05], [0.17, 1.015], [0.31, 0.91], [0.385, 0.74], [0.395, 0.55], [0.37, 0.3], [0.355, 0.05], [0.355, -0.25], [0.3, -0.43], [0.17, -0.53], [0, -0.55]];
    const foot = [...outline, ...outline.slice(1, -1).reverse().map(([x, z]) => [-x, z])];
    const level = (k, y) => foot.map(([x, z]) => V(x * k, y + Math.max(0, z - 0.55) ** 2 * 0.22, 0.25 + (z - 0.25) * k));
    const slab = (rows, m) => {
      const mid = y => V(0, y, 0.25);
      add(skin(rows.map(([k, y]) => level(k, y)), mid(rows[0][1]), mid(rows[rows.length - 1][1])), m);
    };
    slab([[0.95, 0], [0.985, 0.045]], M.zapato_2);
    slab([[0.985, 0.045], [1, 0.07], [1, 0.17], [0.965, 0.2]], M.suela);
    // Corte: empeine arqueado, con puntera de goma, lengüeta a la vista y refuerzo en el talón
    const N = 12, rings = SHOE.map(([z]) => Array.from({ length: N + 1 }, (_, i) => onShoe(z, (i / N - 0.5) * Math.PI)));
    const last = SHOE[SHOE.length - 1];
    add(paint(skin(rings, V(0, 0.3, SHOE[0][0] - 0.03), V(0, 0.18, last[0] + 0.05)), M.zapato, [
      { f: p => p.z - 0.7 - p.x * p.x * 0.9, m: M.suela },
      { f: p => Math.min(0.1 - Math.abs(p.x), p.z - 0.14, p.y - 0.3), m: M.zapato_2 },
      { f: p => -0.3 - p.z, m: M.zapato_2 }
    ]));
    // Cuello acolchado y lengüeta que asoma delante del tobillo
    add(skin(Array.from({ length: 5 }, (_, k) => {
      const a = k / 4 * Math.PI, r = 0.315 + Math.sin(a) * 0.045, y = 0.66 - Math.cos(a) * 0.05;
      return Array.from({ length: 16 }, (_, i) => { const t = i / 16 * Math.PI * 2; return V(Math.sin(t) * r, y + Math.cos(t) * 0.02, -0.03 + Math.cos(t) * r); });
    }), V(0, 0.61, -0.03), V(0, 0.7, -0.03)), M.zapato_2);
    add(limb([[0, 0.6, 0.27, 0.1], [0, 0.72, 0.29, 0.11], [0, 0.8, 0.3, 0.09]], 8, 0.3).scale(1.25, 1, 1), M.zapato);
    // Cordones: cuatro tiras que siguen el empeine, y el lazo
    [0.27, 0.37, 0.47, 0.57].forEach(z => add(limb([-0.62, -0.32, 0, 0.32, 0.62].map(a => [...onShoe(z + Math.abs(a) * 0.03, a, 0.012).toArray(), 0.027]), 6), M.cordon));
    const knot = onShoe(0.24, 0, 0.04);
    add(blob(0.05, 0.04, 0.045, 1, 0.01).translate(...knot.toArray()), M.cordon);
    for (const k of [-1, 1]) {
      const at = ([z, a, r]) => [...onShoe(z, k * a, 0.035).toArray(), r];
      add(limb([[0.24, 0.05, 0.02], [0.2, 0.3, 0.026], [0.23, 0.58, 0.028], [0.31, 0.66, 0.028], [0.33, 0.48, 0.026], [0.27, 0.1, 0.02]].map(at), 6), M.cordon);
      add(limb([[0.25, 0.04, 0.02], [0.37, 0.2, 0.02], [0.47, 0.42, 0.018]].map(at), 6), M.cordon);
    }
  }

  // Piernas y zapatillas (la derecha es el reflejo de la izquierda, como en la imagen)
  const MX = 390 + 730.5 / 3.2;
  for (const s of [1, -1]) {
    // Pierna sentada con volumen: muslo horizontal que sale del asiento, rodilla adelante y canilla que baja hasta la zapatilla
    const px = (pix, z) => P(s > 0 ? pix : 2 * MX - pix, 840, z).x;
    const hip = V(px(574, -2.35), -2.72, -2.35), knee = V(px(508, -0.6), -2.92, -0.6), ankle = V(px(508, -0.45), -4.3, -0.45);
    // Una sola pieza de la cadera al tobillo, con la rodilla redondeada
    const part = (a, b, t, rad, dy = 0) => [...a.clone().lerp(b, t).add(V(0, dy, 0)).toArray(), rad];
    put(man, limb([part(hip, knee, 0, 0.45), part(hip, knee, 0.45, 0.43, 0.04), part(hip, knee, 0.8, 0.39, 0.05), part(hip, knee, 0.97, 0.375, 0.0), part(knee, ankle, 0.14, 0.36), part(knee, ankle, 0.45, 0.325), part(knee, ankle, 1, 0.29)], 12, 0.3), M.pantalon);
    // Ruedo del pantalón sobre la zapatilla, con la punta abierta hacia afuera
    put(man, loft([[ankle.y - 0.06, 0.3, 0.3, ankle.x, ankle.z], [ankle.y - 0.04, 0.335, 0.335, ankle.x, ankle.z], [ankle.y + 0.1, 0.33, 0.33, ankle.x, ankle.z], [ankle.y + 0.12, 0.29, 0.29, ankle.x, ankle.z]], 14), M.pantalon);
    sneaker(man, new THREE.Matrix4().makeTranslation(ankle.x, FLOOR, ankle.z + 0.03).multiply(new THREE.Matrix4().makeRotationY(-s * 0.62)));
  }

  // Cabeza
  const head = group('Cabeza', 0, 0, 0, man);
  const skullSil = [[110, 500], [108, 400], [120, 300], [160, 200], [240, 125], [440, 70], [650, 125], [760, 220], [795, 340], [800, 500], [795, 620], [770, 765, 0.05], [700, 888, 0.15], [600, 955, 0.26], [441, 993, 0.34], [330, 963, 0.26], [205, 890, 0.15], [128, 765, 0.05], [114, 640]];
  const faceZ = dome(skullSil, 0.8, 3.2, [[437, 850, 130, 0.07]]);
  const skull = headRelief(cFace, skullSil,
    [[440, 160, 0.7], [437, 300, 0.93], [437, 475, 1.0], [438, 570, 0.9], [434, 790, 1.04], [437, 860, 1.06], [438, 925, 0.92],
      [300, 312, 0.82], [283, 452, 0.88], [170, 368, 0.5], [162, 446, 0.52], [578, 283, 0.82], [597, 455, 0.88], [715, 290, 0.5], [745, 440, 0.5],
      [145, 570, 0.4], [765, 570, 0.4], [255, 690, 0.82], [625, 690, 0.82], [172, 797, 0.5], [275, 838, 0.8], [165, 730, 0.5], [735, 720, 0.5], [597, 853, 0.8], [700, 810, 0.5],
      [305, 798, 0.93], [577, 803, 0.93], [320, 865, 0.84], [565, 875, 0.84], [403, 877, 1.02], [490, 882, 1.02], [350, 925, 0.68], [535, 925, 0.68]],
    ZH, [[0.98, -0.3], [0.9, -0.6], [0.74, -0.8]], faceZ, 48, p => p[1] > 320);
  put(head, relief(cFace([[112, 520], [120, 640], [150, 740], [240, 815], [440, 850], [660, 815], [750, 740], [788, 620], [792, 520]]), [], ZH - 0.1, [[0.97, -0.35], [0.88, -0.68], [0.6, -0.88]]), M.piel_atras);
  put(head, paint(skull, M.piel, [
    { cut: view(cFace([[357, 832], [440, 842], [526, 831], [490, 850], [440, 857], [390, 850]]), ZH), m: M.labio, toward: 0.02 },
    { cut: views(cFace, [[[163, 505], [200, 458], [270, 455], [358, 472], [363, 515], [270, 488], [205, 490]], [[498, 528], [518, 475], [590, 455], [680, 458], [718, 492], [708, 515], [650, 498], [580, 512]]], ZH), m: M.ceja, toward: 0.07 },
    { cut: view(cFace([[165, 785], [290, 782], [360, 758], [440, 768], [515, 758], [585, 786], [705, 800], [606, 870], [515, 925], [441, 900], [372, 925], [270, 870]]), ZH - 0.15), m: M.barba, toward: 0.05 },
    // barba: la mitad izquierda, la derecha y la perilla se unen alrededor de la boca
    { cut: views(cFace, [
      [[60, 600], [116, 650], [130, 720], [172, 795], [275, 838], [305, 798], [385, 772], [430, 783], [430, 819], [335, 825], [315, 862], [350, 908], [378, 918], [403, 876], [441, 878], [441, 1060], [60, 1060]],
      [[430, 783], [500, 768], [575, 803], [596, 853], [700, 808], [770, 725], [785, 640], [795, 590], [860, 590], [860, 1060], [441, 1060], [441, 878], [480, 880], [497, 885], [510, 915], [565, 875], [545, 822], [520, 822], [430, 819]]
    ], ZH - 0.15), m: M.barba, toward: 0.05 }
  ]));
  {
    const [T, RL, RR, WL, WR, N] = cFace([[436, 590, 0.02], [402, 742, 0.23], [480, 752, 0.23], [366, 755, -0.03], [506, 768, -0.03], [434, 785, 0.0]].map(([x, y, z]) => [x, y, faceZ(x, y) + z])).map(([x, y, z]) => P(x, y, ZH + z));
    put(head, fromTris([[T, RL, RR], [T, WL, RL], [T, RR, WR], [RL, WL, N], [RL, N, RR], [RR, N, WR]]), M.piel);
  }
  put(head, relief(cFace([[112, 492], [82, 492], [50, 505], [42, 580], [75, 665], [125, 702], [130, 600]]), cFace([[80, 570, 0.1]]), ZH - 0.1, [[0.96, -0.14], [0.7, -0.3]]), M.piel);
  put(head, relief(cFace([[788, 500], [822, 500], [860, 515], [864, 580], [840, 668], [780, 705], [778, 600]]), cFace([[824, 575, 0.1]]), ZH - 0.1, [[0.96, -0.14], [0.7, -0.3]]), M.piel);
  // Pelo: frente calcado, casco trasero
  const over = list => list.map(([x, y, d]) => [x, y, faceZ(x, y) + d]);
  put(head, relief(
    cFace([[78, 500], [85, 370], [78, 285], [130, 178], [222, 88], [450, 25], [688, 87], [735, 160], [810, 225], [830, 345], [822, 485, 0.02],
      ...over([[788, 530, 0.05], [740, 370, 0.07], [702, 250, 0.08], [590, 292, 0.1], [552, 275, 0.11], [435, 298, 0.12], [312, 274, 0.11], [165, 300, 0.08], [124, 420, 0.07], [106, 505, 0.06]])]),
    cFace(over([[135, 235, 0.2], [185, 185, 0.18], [238, 205, 0.16], [240, 120, 0.22], [308, 146, 0.2], [440, 115, 0.22], [490, 188, 0.24], [655, 140, 0.2], [640, 235, 0.17], [722, 170, 0.2], [722, 235, 0.14], [785, 330, 0.12]])),
    ZH, [[1, -0.38]], false), M.pelo);
  put(head, relief(
    cFace([[78, 500], [85, 370], [78, 285], [130, 178], [222, 88], [450, 25], [688, 87], [735, 160], [810, 225], [830, 345], [822, 485], [800, 640], [700, 735], [450, 770], [200, 735], [105, 640]]), [],
    ZH - 0.03, [[1, -0.47], [0.95, -0.82], [0.76, -1.05], [0.4, -1.16]]), M.pelo_atras);
  // Lentes
  const ZL = ZH + 0.98;
  const holeL = [[130, 575], [185, 553], [300, 545], [375, 560], [390, 590], [375, 650], [345, 695], [300, 717], [225, 718], [165, 708], [140, 670]];
  const holeR = [[487, 585], [530, 560], [640, 545], [720, 553], [742, 572], [745, 620], [735, 680], [700, 706], [640, 715], [560, 700], [515, 680], [495, 640]];
  put(head, plate(cFace([[85, 535], [110, 532], [205, 520], [330, 530], [400, 555], [430, 558], [465, 552], [510, 535], [640, 520], [760, 530], [795, 540], [790, 575], [765, 585], [758, 640], [745, 690], [705, 728], [640, 735], [570, 728], [510, 700], [480, 640], [462, 605], [436, 597], [410, 605], [390, 660], [355, 712], [310, 733], [230, 737], [170, 725], [130, 690], [118, 640], [105, 580], [85, 570]]),
    ZL, 0.12, 0.012, [cFace(holeL).reverse(), cFace(holeR).reverse()]), M.armazon);
  const grow = (l, k) => { const c = l.reduce((a, p) => [a[0] + p[0] / l.length, a[1] + p[1] / l.length], [0, 0]); return l.map(p => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]); };
  put(head, paint(plate(cFace(grow(holeL, 1.04)), ZL - 0.05, 0.02), M.lente, [{ cut: view(cFace([[100, 500], [375, 500], [305, 570], [170, 710], [100, 760]])), m: M.lente_2 }]));
  put(head, paint(plate(cFace(grow(holeR, 1.04)), ZL - 0.05, 0.02), M.lente, [{ cut: view(cFace([[530, 520], [535, 562], [690, 627], [765, 575], [765, 520]])), m: M.lente_3 }]));
  put(head, tube(cFace([[776, 556, 0.92], [806, 518, 0.3], [815, 500, -0.2]]).map(([x, y, z]) => [x, y, ZH + z, 4.6]), 4), M.armazon);
  put(head, tube(cFace([[98, 552, 0.92], [92, 520, 0.3], [90, 505, -0.2]]).map(([x, y, z]) => [x, y, ZH + z, 4.6]), 4), M.armazon);

  // ---------- Laptop ----------
  const lap = group('Laptop');
  const lz = zDesk(664), lidZ = py => lz + 0.6 * (663 - py) / 161;
  const lidP = cLap([[105, 287], [135, 260], [1008, 260], [1037, 290], [1018, 752], [990, 777], [160, 777], [128, 755]]).map(([x, y]) => [x, y, lidZ(y) - (y < 505 ? 0.035 : 0)]);
  put(lap, relief(lidP, cLap([[137, 285], [1005, 286]]).map(([x, y]) => [x, y, lidZ(y)]), 0, [[1, -0.08]]), M.laptop);
  put(lap, relief(lidP.map(([x, y, z]) => [608 + (x - 608) * 0.93, 583 + (y - 583) * 0.9, z]), [], -0.084, [[1, -0.012]]), M.pantalla);
  put(lap, plate([[477, 663.4], [744, 663.4], [742, 666], [479, 666]], lz + 0.03, 0.02), M.negro);
  put(lap, relief(markAt(608.6, 587.5, 35.2).map(([x, y]) => [x, y, lidZ(y) + 0.04]), [], 0, [[1, -0.06]]), M.logo_2);
  {
    const a = P(482, 664, lz), b = P(738, 664, lz);
    put(lap, box(b.x - a.x, 0.06, 0.7, 0.02), M.laptop, [(a.x + b.x) / 2, TOP + 0.03, lz - 0.43]);
    put(lap, box((b.x - a.x) * 0.86, 0.02, 0.36, 0), M.negro, [(a.x + b.x) / 2, TOP + 0.065, lz - 0.36]);
    put(lap, box(0.7, 0.015, 0.18, 0), M.maceta, [(a.x + b.x) / 2, TOP + 0.065, lz - 0.66]);
  }

  // ---------- Taza ----------
  const mug = group('Taza');
  const mr = 38.4, mz = zDesk(680) - mr * U(0);
  put(mug, paint(turned(828.2, mz, [['mesa', 36], [673, mr], [596, mr], [593.5, 36.5], [594.5, 33], [606, 32.5]], 10, 0, 0.32), M.taza,
    [{ cut: view(markAt(830.3, 637.5, 20), mz + 0.1), m: M.logo_2, toward: 0.03 }]));
  put(mug, turned(828.2, mz, [[605.5, 32.3], [603.5, 32.3]], 10, 0, 0.32), M.cafe);
  put(mug, tube([[862, 613, mz, 4.6], [879, 614, mz, 4.6], [886, 624, mz, 4.6], [886, 640, mz, 4.6], [880, 653, mz, 4.6], [862, 657, mz, 4.6]], 6), M.taza);

  // ---------- Cactus ----------
  const cac = group('Cactus');
  const cz = zDesk(680) - 33 * U(0);
  put(cac, turned(392.5, cz, [['mesa', 33], [653, 40], [619, 42.8], [618, 38], [624, 37]], 8, 0.5, 0.2), M.maceta);
  put(cac, turned(392.5, cz, [[624, 37], [622.5, 37]], 12), M.tierra);
  {
    const N = 20, u = U(cz), x = P(393.6, 600, cz).x;
    const prof = [[622, 24], [606, 29.5], [588, 31], [570, 28.5], [556, 20], [549.5, 10]];
    const rings = prof.map(([py, r]) => Array.from({ length: N }, (_, i) => {
      const a = i / N * Math.PI * 2, k = r * u * (i % 2 ? 0.86 : 1.02);
      return V(x + Math.sin(a) * k, P(393, py, cz).y, cz + Math.cos(a) * k);
    }));
    const topP = V(x, P(393, 547, cz).y, cz), A = [], B = [];
    for (let r = 0; r < rings.length; r++) for (let i = 0; i < N; i++) {
      const j = (i + 1) % N, T = i % 2 ? A : B, R = rings[r], S = rings[r + 1];
      if (S) T.push([R[i], R[j], S[j]], [R[i], S[j], S[i]]); else T.push([R[i], R[j], topP]);
    }
    put(cac, fromTris(A), M.cactus);
    put(cac, fromTris(B), M.cactus_2);
    prof.slice(1, 5).forEach(([py, r], k) => {
      for (let i = 0; i < N; i += 2) for (const d of [0, 8]) {
        if (k === 3 && d) continue;
        const a = i / N * Math.PI * 2, rad = r * u * 1.0, y = P(393, py + d, cz).y;
        put(cac, limb([[x + Math.sin(a) * rad, y, cz + Math.cos(a) * rad, 0.014], [x + Math.sin(a) * (rad + 0.035), y + 0.01, cz + Math.cos(a) * (rad + 0.035), 0.008]], 4), M.espina);
      }
    });
  }
  put(cac, plate(capsule([389, 495], [389, 515], 12.5, 7.5), cz + 0.08, 0.14, 0.025), M.chispa);
  put(cac, plate(capsule([421.5, 509], [410.5, 525], 12.5, 7.5), cz + 0.08, 0.14, 0.025), M.chispa);

  // ---------- Gatos ----------
  // Salen de la superficie del hocico y se abren hacia afuera
  const whisker = (g, conv, a, b, z0, f) => {
    const [p, q] = conv([a, b]), z = z0 + f(a[0], a[1]);
    put(g, tube([[p[0], p[1], z - 0.03, 0.6], [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 0.8, z + 0.02, 0.5], [q[0], q[1], z - 0.08, 0.22]], 4), M.bigote);
  };
  // Atigrado
  const tab = group('Gato_atigrado');
  const tz = zDesk(674) - 0.2;
  put(tab, paint(relief(
    cTab([[52, 690], [70, 600], [95, 535], [175, 432], [275, 375], [385, 366], [480, 380], [620, 420], [655, 560], [682, 700], [655, 812], [430, 800], [180, 810], [100, 800], [70, 745]]),
    cTab([[115, 568, 0.3], [235, 432, 0.25], [270, 513, 0.5], [350, 655, 0.5], [215, 712, 0.32], [160, 690, 0.35], [437, 640, 0.38], [430, 545, 0.4], [395, 450, 0.26], [500, 455, 0.3], [490, 600, 0.36], [545, 690, 0.36], [590, 560, 0.4], [330, 430, 0.25], [420, 730, 0.2]]),
    tz, [[0.99, -0.2], [0.94, -0.4], [0.8, -0.58], [0.5, -0.7]]), M.tab_claro, [
    { cut: views(cTab, [[[190, 598], [257, 632], [190, 636]], [[400, 420], [475, 398], [432, 460], [446, 588], [425, 558], [396, 480]],
      [[490, 450], [540, 498], [524, 580], [516, 692], [490, 690], [484, 560]], [[545, 505], [622, 560], [655, 645], [530, 610], [526, 580]],
      [[60, 660], [78, 570], [112, 522], [114, 568], [118, 602], [160, 697], [110, 690], [72, 680]]], tz - 0.02), m: M.tab_oscuro },
    { cut: views(cTab, [[[215, 718], [405, 635], [436, 690], [436, 722], [560, 830], [160, 830], [185, 765]]], tz - 0.02), m: M.gato_blanco },
    { cut: views(cTab, [[[114, 566], [204, 455], [270, 512], [352, 655], [215, 718], [160, 712], [118, 602]],
      [[80, 535], [175, 415], [275, 355], [345, 350], [345, 385], [318, 418], [326, 445], [305, 470], [245, 432], [204, 455], [114, 566]],
      [[382, 355], [500, 365], [500, 452], [484, 470], [490, 690], [526, 732], [436, 692], [440, 650], [446, 588], [396, 480], [330, 470], [326, 445], [380, 426]],
      [[526, 598], [660, 645], [684, 702], [526, 650]]]), m: M.tab_medio }
  ]));
  // Patas y cola de una sola pieza. Puntos: [x del recorte, alto sobre la mesa, z, radio]
  const tabLimb = (pts, m, layers = [], round = 0.55) => put(tab, paint(limb(pts.map(([x, h, z, rad]) => {
    const [q] = cTab([[x, 780]]);
    return [P(q[0], q[1], tz + z).x, TOP + h, tz + z, rad];
  }), 11, round), m, layers));
  const tx = x => { const [q] = cTab([[x, 780]]); return P(q[0], q[1], tz + 0.5).x; };
  const band = (a, b) => p => Math.min(p.x - tx(a), tx(b) - p.x);
  tabLimb([[130, 0.3, -0.3, 0.14], [66, 0.2, -0.12, 0.15], [52, 0.15, 0.12, 0.145], [90, 0.14, 0.36, 0.14], [165, 0.13, 0.52, 0.13], [235, 0.12, 0.62, 0.115], [285, 0.1, 0.66, 0.08]], M.tab_claro,
    [{ f: band(20, 75), m: M.tab_oscuro }, { f: band(118, 158), m: M.tab_oscuro }, { f: band(205, 400), m: M.tab_oscuro }]);
  tabLimb([[250, 0.34, 0.1, 0.24], [300, 0.24, 0.3, 0.2], [370, 0.15, 0.44, 0.145], [440, 0.13, 0.5, 0.13], [485, 0.135, 0.52, 0.14], [515, 0.12, 0.52, 0.11]], M.gato_blanco);
  put(tab, relief(cTab([[595, 540], [690, 560], [868, 530], [870, 640], [835, 712], [690, 722], [648, 640]]), cTab([[760, 608, 0.18], [700, 675, 0.14], [810, 655, 0.12]]), tz + 0.3, [[0.95, -0.3], [0.7, -0.5]]), M.gato_blanco);
  // Pata apoyada: hombro atigrado y antebrazo blanco
  tabLimb([[575, 0.55, 0.05, 0.26], [592, 0.36, 0.26, 0.23], [640, 0.2, 0.42, 0.175], [730, 0.145, 0.5, 0.14], [840, 0.13, 0.55, 0.125], [900, 0.14, 0.57, 0.145], [945, 0.14, 0.58, 0.145], [972, 0.12, 0.58, 0.11]], M.gato_blanco,
    [{ f: band(618, 640), m: M.tab_medio }, { f: band(300, 668), m: M.tab_claro }]);
  // Pata levantada hacia el cactus: sale del pecho, dobla en el codo y termina en la mano
  put(tab, tube(cTab([[770, 640], [850, 618], [905, 560], [950, 480], [1010, 425], [1068, 395], [1108, 378], [1136, 370]]).map(([x, y], i) => [x, y, tz + [0.2, 0.3, 0.38, 0.42, 0.45, 0.47, 0.48, 0.48][i], [19, 17, 14.5, 12.5, 11.5, 13, 13.5, 10][i]]), 11, 0.5), M.gato_blanco);
  const th = group('Cabeza', 0, 0, 0, tab), thz = tz + 0.62;
  const tSil = [[485, 345], [500, 455], [540, 500], [600, 547], [640, 563], [730, 572], [800, 560], [866, 532], [894, 484], [920, 440], [950, 380], [958, 320], [935, 270], [890, 215], [850, 195], [775, 183], [710, 167], [640, 185], [580, 213], [530, 260], [492, 305]];
  const tabZ = dome(tSil, 0.48, 2.8, [[845, 455, 85, 0.12]]);
  const tHead = headRelief(cTab, tSil,
    [[625, 262, 0.42], [600, 356, 0.5], [690, 255, 0.56], [750, 250, 0.62], [770, 338, 0.74], [655, 400, 0.6], [655, 480, 0.5], [715, 407, 0.68], [715, 480, 0.64], [795, 425, 0.82], [840, 432, 0.96], [866, 462, 0.88], [858, 385, 0.82], [850, 300, 0.66], [915, 300, 0.42], [545, 480, 0.15], [610, 420, 0.48], [820, 490, 0.82], [610, 520, 0.24], [740, 525, 0.55], [890, 335, 0.62], [925, 372, 0.4]],
    thz, [[0.98, -0.22], [0.84, -0.46], [0.52, -0.6]], tabZ, 36);
  put(th, paint(tHead, M.tab_claro, [
    { cut: view(cTab([[835, 430], [862, 416], [885, 413], [888, 428], [870, 461], [838, 445]]), thz), m: M.nariz, toward: 0.05 },
    { cut: views(cTab, [oval(715, 407, 50, 47), oval(890, 330, 32, 48)], thz), m: M.ojo, toward: 0.035 },
    { cut: views(cTab, [[[750, 248], [835, 300], [846, 352], [858, 376], [905, 386], [975, 366], [975, 600], [560, 600], [590, 543], [655, 512], [738, 466], [790, 440], [795, 420], [768, 342]]], thz - 0.25), m: M.gato_blanco },
    { cut: views(cTab, [oval(715, 407, 70, 63), oval(890, 330, 46, 62)], thz), m: M.ojera },
    { cut: views(cTab, [[[575, 218], [606, 199], [680, 232], [735, 265], [760, 302], [722, 282], [665, 245]], [[686, 178], [706, 160], [790, 215], [860, 280], [846, 294], [780, 232]],
      [[635, 189], [655, 178], [748, 240], [738, 258]], [[690, 253], [716, 275], [741, 344], [722, 336], [708, 290]],
      [[600, 416], [665, 401], [665, 414], [614, 440], [602, 472], [538, 494], [546, 478], [592, 462]], [[905, 290], [945, 268], [940, 292], [915, 302]]], thz - 0.2), m: M.tab_raya }
  ]));
  // Oreja: cara frontal calcada y un dorso que baja desde la punta hasta la nuca
  const ear = (g, conv, sil, inn, pink, z, base, extra, tone, hc, back = []) => {
    put(g, paint(relief(conv(sil), conv(inn), z, [], false), base, [...extra, { cut: view(conv(pink), z - 0.12), m: tone }]));
    const W = conv(sil).map(([x, y]) => P(x, y, z)), n = W.length, c = V();
    W.forEach(p => c.addScaledVector(p, 1 / n));
    const [q] = conv([hc]), H = P(q[0], q[1], z), ring = W.map(p => p.clone().lerp(c.clone().lerp(H, 0.3), 0.4).add(V(0, 0, -0.17)));
    const B = c.clone().lerp(H, 0.5).add(V(0, 0, -0.34)), tris = [];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; tris.push([W[i], W[j], ring[j]], [W[i], ring[j], ring[i]], [ring[i], ring[j], B]); }
    const t0 = V().crossVectors(V().subVectors(tris[2][1], tris[2][0]), V().subVectors(tris[2][2], tris[2][0]));
    put(g, paint(fromTris(t0.z > 0 ? tris.map(([a, b, d]) => [a, d, b]) : tris), base, back));
  };
  ear(th, cTab, [[450, 217], [462, 198], [530, 198], [592, 214], [628, 262], [600, 330], [528, 400], [482, 348], [462, 262]], [[558, 297, -0.1], [492, 207, 0.04], [528, 385, 0.05], [612, 262, 0.05]],
    [[457, 220], [488, 205], [620, 262], [560, 297], [527, 391], [482, 332]], thz + 0.22, M.tab_claro,
    [{ cut: view(cTab([[490, 205], [620, 262], [560, 297]]), thz + 0.1), m: M.rosa_2 }], M.rosa, [720, 380]);
  ear(th, cTab, [[705, 172], [760, 110], [805, 45], [828, 23], [852, 55], [880, 160], [890, 225], [775, 205]], [[796, 100, 0.08], [782, 180, 0.08], [835, 150, 0]],
    [[828, 32], [848, 62], [872, 150], [882, 208], [778, 186], [796, 100]], thz + 0.2, M.tab_claro,
    [{ cut: view(cTab([[690, 180], [824, 15], [826, 28], [796, 100], [776, 188], [775, 215], [690, 215]])), m: M.tab_medio }], M.rosa, [720, 380]);
  [[[815, 470], [745, 480]], [[818, 476], [695, 552]], [[822, 482], [722, 562]], [[908, 436], [1012, 356]], [[908, 441], [995, 438]], [[904, 452], [978, 462]]]
    .forEach(([a, b]) => whisker(th, cTab, a, b, thz, tabZ));

  // Blanco y naranja
  const cal = group('Gato_blanco_naranja');
  const kz = zDesk(674) - 0.35;
  // La espalda baja en curva desde la nuca
  const slope = geo => {
    const p = geo.attributes.position, [q] = cCal([[300, 580]]), y0 = P(q[0], q[1], kz).y;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - Math.max(0, p.getY(i) - y0) * Math.min(1, Math.max(0, (kz - 0.08 - p.getZ(i)) / 0.5)) * 0.8);
    return flat(geo);
  };
  put(cal, paint(slope(relief(
    cCal([[135, 400], [430, 400], [455, 518], [520, 578], [560, 650], [605, 715], [636, 800], [640, 910], [615, 985], [520, 1020], [390, 1040], [180, 1035], [150, 960], [105, 832], [130, 800], [118, 730], [90, 625], [102, 570]]),
    cCal([[232, 558, 0.42], [150, 640, 0.26], [342, 510, 0.38], [340, 640, 0.56], [242, 670, 0.5], [262, 770, 0.38], [385, 762, 0.48], [432, 655, 0.4], [458, 728, 0.38], [545, 822, 0.34], [515, 930, 0.36], [425, 912, 0.3], [225, 850, 0.36], [285, 930, 0.3], [505, 640, 0.22]]),
    kz, [[0.99, -0.16], [0.94, -0.36], [0.8, -0.55], [0.5, -0.68]])), M.gato_blanco, [
    { cut: views(cCal, [[[455, 515], [516, 568], [523, 650], [495, 716], [462, 723], [433, 662], [435, 620]], [[560, 652], [607, 703], [634, 780], [632, 805], [600, 819], [540, 762], [538, 738]], [[80, 560], [100, 572], [118, 650], [118, 742], [75, 650]]]), m: M.naranja }
  ]));
  // Patas de una sola pieza: nacen dentro del cuerpo y bajan sin cortes hasta los dedos.
  // Filas de abajo hacia arriba: [alto sobre la mesa, rx, rz, corrimiento en x, z]
  const at = (x, y, z) => { const [q] = cCal([[x, y]]); return P(q[0], q[1], z); };
  const leg = (x, rows, n = 12, e = 0.85) => {
    const cx = at(x, 1040, kz + 0.4).x;
    put(cal, loft(rows.map(([h, rx, rz, dx, z]) => [TOP + h, rx, rz, cx + dx, kz + z]), n, e), M.gato_blanco);
  };
  const toes = (x, z, h, w) => [-1, 1].forEach(k => {
    const cx = at(x, 1040, kz + 0.4).x + k * w;
    put(cal, limb([[cx, TOP + h, kz + z - 0.045, 0.011], [cx, TOP + h * 0.62, kz + z + 0.012, 0.012], [cx, TOP + 0.03, kz + z + 0.012, 0.01]], 5), M.hocico);
  });
  const front = (x, lean) => {
    leg(x, [[0, 0.165, 0.21, 0, 0.5], [0.06, 0.185, 0.235, 0, 0.5], [0.13, 0.175, 0.215, 0, 0.48], [0.2, 0.145, 0.165, 0, 0.43], [0.3, 0.13, 0.145, lean * 0.15, 0.39],
      [0.48, 0.15, 0.165, lean * 0.4, 0.345], [0.66, 0.185, 0.19, lean * 0.7, 0.27], [0.84, 0.21, 0.2, lean, 0.17], [1, 0.2, 0.18, lean, 0.05]]);
    toes(x, 0.725, 0.12, 0.06);
  };
  front(208, 0.03);
  front(338, 0.02);
  // Pata trasera: el muslo redondeado sale del costado y termina en el pie apoyado
  leg(500, [[0, 0.3, 0.2, 0.02, 0.3], [0.1, 0.38, 0.28, 0.04, 0.26], [0.3, 0.42, 0.34, 0.06, 0.2], [0.5, 0.39, 0.32, 0.07, 0.13], [0.7, 0.3, 0.26, 0.08, 0.05], [0.84, 0.16, 0.16, 0.08, -0.04]], 14, 0.95);
  leg(452, [[0, 0.16, 0.25, 0, 0.5], [0.06, 0.18, 0.27, 0, 0.5], [0.13, 0.165, 0.25, 0, 0.47], [0.2, 0.12, 0.2, 0.02, 0.4], [0.24, 0.05, 0.1, 0.03, 0.34]]);
  toes(452, 0.755, 0.12, 0.055);
  // La otra pata trasera asoma apenas por detrás
  leg(140, [[0, 0.13, 0.2, 0, 0.28], [0.06, 0.145, 0.22, 0, 0.28], [0.14, 0.14, 0.2, 0.01, 0.25], [0.28, 0.15, 0.2, 0.05, 0.16], [0.48, 0.14, 0.2, 0.09, 0.08], [0.62, 0.07, 0.1, 0.12, 0.04]]);
  // Cola: nace en la parte de atrás del cuerpo, rodea la cadera y descansa sobre la mesa
  const tail = [[600, -0.3, 0.16, 0.13], [660, -0.22, 0.13, 0.13], [690, 0, 0.125, 0.125], [672, 0.24, 0.12, 0.12], [620, 0.42, 0.115, 0.115], [565, 0.54, 0.1, 0.1], [528, 0.6, 0.075, 0.075]]
    .map(([x, z, h, r]) => [at(x, 1040, kz + z).x, TOP + h, kz + z, r]);
  const tip = at(575, 1040, kz + 0.5).x;
  put(cal, paint(limb(tail, 9, 0.6), M.naranja, [{ f: p => Math.min(tip - p.x, p.z - kz - 0.3), m: M.gato_blanco }]));
  const kh = group('Cabeza', 0, 0, 0, cal), khz = kz + 0.5;
  const kSil = [[75, 212], [105, 190], [185, 132], [280, 115], [365, 130], [440, 190], [488, 245], [493, 345], [485, 385], [440, 440], [380, 480], [320, 495], [250, 492], [180, 470], [110, 425], [70, 380], [55, 320], [65, 260]];
  const calZ = dome(kSil, 0.48, 2.8, [[232, 385, 75, 0.12]]);
  const kHead = headRelief(cCal, kSil,
    [[186, 205, 0.46], [265, 160, 0.42], [190, 247, 0.62], [292, 258, 0.68], [240, 275, 0.78], [196, 352, 0.86], [246, 358, 0.94], [218, 396, 0.92], [412, 245, 0.46], [385, 180, 0.28], [440, 330, 0.42], [375, 348, 0.62], [310, 432, 0.6], [282, 388, 0.76], [232, 425, 0.72], [430, 405, 0.28], [152, 292, 0.6], [336, 306, 0.68], [100, 250, 0.32], [105, 330, 0.36], [150, 432, 0.34], [360, 458, 0.26]],
    khz, [[0.98, -0.22], [0.84, -0.48], [0.52, -0.62]], calZ, 36);
  put(kh, paint(kHead, M.gato_blanco, [
    { cut: view(cCal([[187, 358], [215, 352], [245, 353], [249, 369], [219, 396]]), khz), m: M.nariz, toward: 0.05 },
    { cut: views(cCal, [oval(152, 290, 33, 36), oval(336, 306, 41, 36)], khz), m: M.ojo, toward: 0.035 },
    { cut: view(cCal([[219, 396], [249, 369], [284, 388], [306, 430], [268, 432], [224, 415]]), khz), m: M.hocico },
    { cut: views(cCal, [oval(152, 290, 41, 43), oval(336, 306, 48, 43)], khz), m: M.ojera_2 },
    { cut: views(cCal, [[[30, 333], [85, 326], [104, 318], [125, 328], [186, 322], [190, 247], [265, 160], [285, 90], [30, 90]], [[265, 160], [285, 90], [540, 90], [540, 345], [490, 348], [447, 373], [410, 363], [375, 345], [300, 330], [294, 258]]]), m: M.naranja }
  ]));
  ear(kh, cCal, [[72, 222], [68, 110], [78, 40], [100, 36], [140, 52], [215, 122], [190, 165], [105, 225]], [[94, 130, -0.04], [172, 136, 0.06], [104, 200, 0.06]],
    [[78, 46], [92, 42], [184, 135], [104, 211], [80, 206]], khz + 0.12, M.naranja,
    [{ cut: view(cCal([[78, 110], [80, 206], [104, 211], [92, 165]]), khz), m: M.rosa }], M.rosa_3, [275, 300]);
  ear(kh, cCal, [[365, 131], [410, 90], [490, 65], [515, 76], [516, 150], [496, 262], [465, 270], [400, 200]], [[440, 178, -0.06], [405, 112, 0.05], [474, 245, 0.06], [500, 90, 0.04]],
    [[370, 142], [412, 98], [500, 70], [511, 90], [491, 238], [472, 256], [436, 182], [386, 166]], khz + 0.12, M.naranja, [], M.rosa_2, [275, 300]);
  [[[165, 372], [62, 345]], [[165, 380], [78, 362]], [[160, 386], [50, 415]], [[282, 390], [325, 394]], [[282, 398], [322, 405]], [[284, 404], [318, 420]]]
    .forEach(([a, b]) => whisker(kh, cCal, a, b, khz, calZ));

  // ---------- Final ----------
  // Cuarto en penumbra para que resalte la luz de la pantalla: los colores fijos y el rebote de luz
  // bajan igual que las luces de la escena (ver escritorio3d.js). El cielo de afuera queda claro.
  const ROOM = 0.5;
  Object.values(M).filter(m => /^(cielo|fijo)_/.test(m.name)).forEach(m => {
    m.emissive = m.color.clone().multiplyScalar(/^fijo/.test(m.name) ? ROOM : 1); m.color = new THREE.Color(0); // color fijo: no recibe luz ni sombras
  });
  // Lo de afuera (nubes, sol y colinas) sigue con la luz del día
  for (const name of ['nube', 'nube_2', 'sol', 'sol_2', 'colina', 'colina_2']) M[name].emissive = M[name].color.clone().multiplyScalar(0.55);
  // Rebote de luz: una parte del color no depende del sol, por eso sus sombras son más suaves y cálidas
  const bounce = { gato_blanco: 0.4, gato_blanco_luz: 0.4, tab_claro_luz: 0.3, hocico: 0.4, rosa_2: 0.4, rosa_3: 0.5, piel_atras: 0.3, mesa_3: 0.16, suela: 0.1, cordon: 0.1, naranja: 0.36, ojera: 0.32, ojera_2: 0.34, rosa: 0.3, nariz: 0.3, tab_claro: 0.3, tab_medio: 0.24, tab_raya: 0.24, tab_oscuro: 0.1,
    piel: 0.3, piel_brazo: 0.3, hoja: 0.2, nube: 0.2, maceta: 0.26, cactus: 0.14, cactus_2: 0.14, taza: 0.08, laptop: 0.08, ventana: 0.1, marco_1: 0.1, marco_2: 0.1, marco_3: 0.1 };
  for (const [name, k] of Object.entries(bounce)) {
    M[name].emissive.add(M[name].color.clone().multiplyScalar(k * ROOM));
    M[name].color.multiplyScalar(1 - k);
  }
  // Acerca la orientación de cada cara al frente para que el contraste entre caras sea como en la imagen
  const ease = { Persona: 0.8, Gato_atigrado: 1.5, Gato_blanco_naranja: 1.5, Ventana: 0.5, Planta: 0.5 };
  for (const g of root.children) {
    const k = ease[g.name];
    if (k) g.traverse(o => {
      if (!o.isMesh) return;
      const n = o.geometry.attributes.normal, v = V();
      for (let i = 0; i < n.count; i++) {
        v.set(n.getX(i), n.getY(i), n.getZ(i) * (1 + k)).normalize();
        n.setXYZ(i, v.x, v.y, v.z);
      }
    });
  }
  root.traverse(o => {
    if (!o.isMesh) return;
    const m = o.material.name;
    o.castShadow = !/^(cielo|fijo|bigote|repisa)|_atras$/.test(m);
    o.receiveShadow = !/^(cielo|fijo|piel_brazo|cuero_frente)|_luz$/.test(m);
  });
  root.updateMatrixWorld(true);
  const closer = new THREE.Matrix4().makeTranslation(CAM.x, CAM.y, CAM.z)
    .multiply(new THREE.Matrix4().makeScale(NEAR, NEAR, NEAR))
    .multiply(new THREE.Matrix4().makeTranslation(-CAM.x, -CAM.y, -CAM.z));
  // La laptop va más hacia el centro de la mesa que en la ilustración
  const nearer = new THREE.Matrix4().makeTranslation(0, 0, MAN_FWD);
  const forward = new THREE.Matrix4().makeTranslation(0, 0, LAP_FWD).multiply(closer);
  for (const g of [desk, lap, mug, cac, tab, cal, man, chair]) {
    const meshes = [], others = [];
    g.traverse(o => { if (o.isMesh) meshes.push(o); else others.push(o); });
    meshes.forEach(o => o.geometry.applyMatrix4((g === lap ? forward : g === man || g === chair ? nearer : closer).clone().multiply(o.matrixWorld)));
    [...meshes, ...others].forEach(o => { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); });
  }
  // Punto de giro de cada objeto: centro de su base
  root.updateMatrixWorld(true);
  const pivot = g => {
    const b = new THREE.Box3().setFromObject(g), c = V((b.min.x + b.max.x) / 2, b.min.y, (b.min.z + b.max.z) / 2);
    g.children.forEach(o => o.position.sub(c));
    g.position.add(c);
  };
  [head, th, kh].forEach(pivot);
  root.children.forEach(pivot);
  root.traverse(o => {
    if (!o.isMesh) return;
    let g = o.parent;
    while (!g.name) g = g.parent;
    o.name = g.name + '_' + o.material.name;
  });

  // ---------- Animación de ambiente ----------
  root.updateMatrixWorld(true);
  // Vapor del café: bolitas suaves que suben, crecen y se desvanecen
  let coffee = null;
  mug.traverse(o => { if (o.isMesh && o.material === M.cafe) coffee = o; });
  const top = new THREE.Box3().setFromObject(coffee).getCenter(V());
  const steam = new THREE.Group();
  steam.name = 'Vapor';
  root.add(steam);
  const puffGeo = blob(1, 1, 1, 1, 0.06), puffs = [];
  for (let i = 0; i < 7; i++) {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x8a8a8a, roughness: 1, transparent: true, opacity: 0, depthWrite: false });
    m.name = 'vapor';
    const o = new THREE.Mesh(puffGeo, m);
    o.name = 'Vapor_' + i;
    steam.add(o);
    puffs.push(o);
  }
  // Luz fría de la pantalla de la laptop: ilumina la cara del programador y se refleja en los lentes
  let screen = null;
  lap.traverse(o => { if (o.isMesh && o.material === M.pantalla) screen = o; });
  const glow = new THREE.Box3().setFromObject(screen).getCenter(V());
  const face = new THREE.Box3().setFromObject(head).getCenter(V());
  const SCREEN = 3;
  const screenLight = new THREE.SpotLight(new THREE.Color('#3d84ff'), SCREEN, 5.4, 0.5, 0.9, 1.2);
  screenLight.name = 'Luz_pantalla';
  screenLight.position.copy(glow).add(V(0, 0.1, -0.3));
  screenLight.target.position.copy(face);
  root.add(screenLight, screenLight.target);
  // Resplandor que se derrama sobre la mesa, las manos y la camisa
  const SPILL = 6;
  const spill = new THREE.PointLight(new THREE.Color('#3f8cff'), SPILL, 4.5, 1.5);
  spill.name = 'Luz_pantalla_reflejo';
  spill.position.copy(glow).add(V(0, -0.2, -0.5));
  root.add(spill);
  M.pantalla.emissive = new THREE.Color('#4a86ff'); // la pantalla está encendida
  for (const name of ['lente', 'lente_2', 'lente_3']) { M[name].roughness = 0.15; M[name].metalness = 0.3; }
  M.lente.emissive = new THREE.Color('#4f7fe0');
  M.lente_2.emissive = M.lente_3.emissive = new THREE.Color('#b8d4ff'); // el brillo neón de la pantalla en los vidrios
  // Halo neón detrás de la tapa: se ve desde el frente como un borde de luz alrededor de la laptop
  const haloTex = (() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const cx = cv.getContext('2d'), gr = cx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(110,170,255,0.8)'); gr.addColorStop(0.5, 'rgba(80,150,255,0.35)'); gr.addColorStop(1, 'rgba(60,120,255,0)');
    cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(cv);
  })();
  const haloMat = new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  haloMat.name = 'halo_pantalla';
  const lid = new THREE.Box3().setFromObject(screen), lidSize = lid.getSize(V());
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(lidSize.x * 1.35, lidSize.y * 1.5), haloMat);
  halo.name = 'Halo_pantalla';
  halo.position.copy(glow).add(V(0, 0.05, -0.12));
  root.add(halo);
  // La pantalla brilla parejo y parpadea seguido, en ráfagas cortas; el reflejo en los lentes la sigue
  const flicker = t => {
    let f = 1 + 0.03 * Math.sin(t * 5.3);
    for (const [period, offset] of [[2.9, 0], [4.3, 1.4], [6.1, 3.2]]) {
      const b = (t + offset) % period;
      if (b < 0.35) f *= Math.sin(b * 70) > 0.1 ? 1 : 0.25;
    }
    return f;
  };
  root.userData.animar = t => {
    // Rama colgante de la planta: se mece despacio y cada hoja tiembla un poco
    rama.rotation.z = 0.035 * Math.sin(t * 1.1);
    rama.rotation.x = 0.02 * Math.sin(t * 0.8 + 1);
    hanging.forEach((h, i) => { h.rotation.z = 0.09 * Math.sin(t * 1.9 + i * 1.7); h.rotation.x = 0.07 * Math.sin(t * 1.5 + i); });
    const f = flicker(t);
    screenLight.intensity = SCREEN * f;
    spill.intensity = SPILL * f;
    haloMat.opacity = 0.45 * f;
    M.pantalla.emissiveIntensity = f;
    M.lente.emissiveIntensity = M.lente_2.emissiveIntensity = M.lente_3.emissiveIntensity = f;
    puffs.forEach((o, i) => {
      const p = (t * 0.2 + i / puffs.length) % 1;
      o.position.set(top.x + Math.sin(p * 5 + i * 2.1) * 0.15 * p + (i % 2 ? 0.1 : -0.1) * (1 - p), top.y + 0.04 + p * 1.2, top.z + Math.cos(p * 4 + i) * 0.08);
      o.scale.setScalar(0.06 + 0.17 * p);
      o.rotation.set(p * 2 + i, p * 3, 0);
      o.material.opacity = 0.55 * Math.sin(Math.PI * p) * (1 - 0.4 * p);
    });
  };
  root.userData.animar(1);
  return root;
};
