// Escena del escritorio. Los objetos se ubican con la cámara deducida de la ilustración original; la persona y los gatos vienen de escritorio3d-figuras.js.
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
  mat('pared', '#cfc8c2'); mat('piso', '#b98a63'); mat('blanco', '#f0e8e8'); mat('mesa', '#c9986a'); mat('mesa_2', '#c9986a'); mat('mesa_3', '#f0ebe6');
  mat('marco_1', '#f2eeea'); mat('marco_2', '#dcc0a9'); mat('marco_3', '#dabda7'); mat('azul_marino', '#364062');
  mat('papel_1', '#e0d6d4'); mat('papel_2', '#e8d8ca'); mat('logo', '#534846'); mat('logo_2', '#4a4745');
  mat('hongo_borde', '#4d4340'); mat('rojo', '#c93a36'); mat('crema', '#ecd3b4'); mat('ventana', '#f2eeea'); mat('ventana_2', '#b5acb4'); mat('repisa', '#c9986a');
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
  mat('nube', '#e8dedf'); mat('sol', '#eec73b'); mat('sol_2', '#eec73b'); mat('colina', '#92b885'); mat('colina_2', '#76a673');
  mat('hoja', '#6f9c38'); mat('hoja_2', '#567d2e'); mat('tallo', '#84a840'); mat('maceta', '#efe9e3'); mat('tierra', '#4a3a33');
  mat('cuero', '#8f5136'); mat('negro', '#25252b'); mat('apoyo', '#2c2c33');
  mat('zapato', '#3e3737'); mat('zapato_2', '#514848'); mat('suela', '#d9d3d6'); mat('cordon', '#dcd7da');
  mat('armazon', '#2b2829'); mat('lente', '#afa3a3'); mat('lente_2', '#b8aeb0'); mat('lente_3', '#bea9a4');
  mat('laptop', '#cfd1d6'); mat('pantalla', '#25324f'); mat('taza', '#f1ece7'); mat('cafe', '#50362a');
  mat('cactus', '#5f8a3a'); mat('cactus_2', '#7ba446'); mat('espina', '#b7a357'); mat('chispa', '#f5c846');
  mat('metal', '#a9a9ad', 0.3); mat('bigote', '#f7f2f2');

  for (const [name, rough, metal] of [['mesa', 0.62], ['mesa_2', 0.62], ['piso', 0.55], ['repisa', 0.55], ['laptop', 0.38, 0.35], ['taza', 0.22], ['maceta', 0.45], ['cuero', 0.48], ['cafe', 0.15],
    ['negro', 0.45], ['apoyo', 0.6], ['metal', 0.25, 0.9], ['armazon', 0.3], ['hoja', 0.5], ['hoja_2', 0.5], ['marco_1', 0.5], ['marco_2', 0.5], ['marco_3', 0.5], ['ventana', 0.5], ['cactus', 0.65], ['cactus_2', 0.65], ['suela', 0.6]])
    Object.assign(M[name], { roughness: rough, metalness: metal || 0 });
  // Madera: vetas calculadas en la tarjeta gráfica, a lo largo de X; tabla es el ancho de cada tabla (0: una sola pieza)
  const madera = (m, tabla) => {
    m.onBeforeCompile = sh => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vVeta;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvVeta = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vVeta;
        float azar(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(azar(i), azar(i + vec2(1.0, 0.0)), f.x), mix(azar(i + vec2(0.0, 1.0)), azar(i + vec2(1.0, 1.0)), f.x), f.y); }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
        { vec2 q = vec2(vVeta.x, vVeta.z + vVeta.y * 0.9); float tono = 1.0, junta = 1.0;
          ${tabla ? `float fila = floor(q.y / ${tabla.toFixed(2)}), largo = 5.0, x0 = q.x + azar(vec2(fila, 3.0)) * largo, n = floor(x0 / largo);
          tono = 0.86 + 0.24 * azar(vec2(fila, n)); float a = fract(q.y / ${tabla.toFixed(2)}) * ${tabla.toFixed(2)}, b = fract(x0 / largo) * largo;
          junta = mix(0.55, 1.0, smoothstep(0.0, 0.025, min(min(a, ${tabla.toFixed(2)} - a), min(b, largo - b)))); q += vec2(n * 7.0, fila * 3.7);` : ''}
          float g = ruido(vec2(q.x * 0.35, q.y * 5.0)), v = ruido(vec2(q.x * 0.9, q.y * 9.0 + g * 5.0)), fina = ruido(vec2(q.x * 3.0, q.y * 55.0));
          diffuseColor.rgb *= tono * junta * (0.8 + 0.2 * v + 0.12 * g + 0.1 * fina); }`);
    };
    m.customProgramCacheKey = () => 'madera' + tabla;
  };
  madera(M.mesa, 0); madera(M.mesa_2, 0); madera(M.repisa, 0); madera(M.piso, 0.75);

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
  // Recortes ampliados de la ilustración desde donde se midieron la ventana y la laptop
  const crop = (ox, oy, k) => list => list.map(([x, y, z = 0]) => [ox + x / k, oy + y / k, z]);
  const cWin = crop(750, 0, 3), cLap = crop(430, 420, 1500 / 470);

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
  const xw = 40; // medio ancho de la pared y del piso
  put(room, box(xw * 2, 32, 0.3, 0), M.pared, [0, FLOOR + 16, WALL - 0.15]);
  put(room, box(xw * 2, 0.3, 24.2, 0), M.piso, [0, FLOOR - 0.15, WALL - 0.2 + 12.1]);
  put(room, box(xw * 2, 0.34, 0.07, 0.015), M.blanco, [0, FLOOR + 0.17, WALL + 0.035]); // zócalo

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
  const round = pts => new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0)), true).getPoints(72).slice(0, -1).map(q => [q.x, q.y]);
  const cloud = (x0, y0, x1, y1, k = 1) => {
    const f = ([x, y, z = 0]) => [x0 + (x - 190) / 320 * (x1 - x0), y0 + (y - 282) / 208 * (y1 - y0), z * k];
    const g = relief(cWin(round(cloudSil).map(f)), cWin(cloudIn.map(f)), WALL + 0.07, [[0.94, -0.03]]);
    put(W, g, M.nube);
  };
  cloud(190, 282, 512, 490); cloud(207, 848, 582, 1083);
  cloud(708, 765, 1083, 995);
  cloud(873, 530, 1165, 722, 0.3); cloud(582, 1018, 775, 1096, 0.4);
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
    const prof = new THREE.CatmullRomCurve3([[26, 0], [33, 0.06], [40, 0.27], [39, 0.5], [32, 0.68], [30, 0.74]].map(([r, y]) => V(r * u, y, 0))).getPoints(24);
    put(plant, loft([...prof.map(q => [q.y, q.x, q.x, x, pz]), [0.72, 27 * u, 27 * u, x, pz], [0.62, 26 * u, 26 * u, x, pz]].map(([y, ...q]) => [shelfY + y, ...q]), 48), M.maceta);
  }
  // Pone una geometría hecha en coordenadas del mundo dentro de un grupo que ya está desplazado
  const into = (parent, geo, m) => { const w = parent.getWorldPosition(V()); geo.translate(-w.x, -w.y, -w.z); return put(parent, geo, m); };
  // Rama colgante: se mece desde donde sale de la maceta y cada hoja tiembla un poco
  const rama = group('Rama', ...P(110, 250, WALL + 0.9).toArray(), plant), hanging = [];
  const leaf = (x, y, rx, ry, rot, z, m = M.hoja) => {
    const a = rot * Math.PI / 180, long = rx >= ry ? a : a + Math.PI / 2, L = Math.max(rx, ry);
    const c0 = P(x, y, z), k = U(z), geo = new THREE.SphereGeometry(1, 22, 12), q = geo.attributes.position, W2 = Math.min(rx, ry) * k, L2 = L * k;
    for (let i = 0; i < q.count; i++) { // hoja carnosa: ovalada, con punta, nervio al centro y caída suave
      const u = q.getX(i), v = q.getY(i), w = q.getZ(i);
      q.setXYZ(i, u * L2, v * W2 * (1 - 0.22 * u), w * 0.05 + 0.1 * v * v - 0.12 * u * u - 0.035 * Math.exp(-v * v * 40) * (1 - u * u));
    }
    geo.computeVertexNormals();
    geo.rotateZ(-long).rotateX(-0.25).translate(c0.x, c0.y, c0.z);
    if (y < 290) return put(plant, geo, m);
    const c = c0, h = group('Hoja', ...c.clone().sub(rama.position).toArray(), rama);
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
    put(desk, paint(fromTris([[side[0], side[1], side[2]], [side[0], side[2], side[3]]]), M.mesa_3, []));
  }

  // ---------- Silla ----------
  // Hecha a la medida de la persona: asiento bajo los muslos y respaldo pegado a la espalda
  const chair = group('Silla');
  {
    const X = 0.5, yt = -3.18, yb = yt - 0.3, cz = -0.42, hw = 1.14, hd = 0.9, zb = -1.24;
    put(chair, loft([[-2.98, 1.0, 0.05, zb + 0.06], [-2.92, 1.1, 0.13, zb + 0.06], [-2.6, 1.17, 0.19, zb + 0.06], [-1.9, 1.2, 0.2, zb + 0.03], [-1.1, 1.17, 0.19, zb - 0.02], [-0.5, 1.1, 0.17, zb - 0.07],
      [-0.2, 1.0, 0.14, zb - 0.1], [-0.06, 0.88, 0.09, zb - 0.11], [-0.02, 0.76, 0.03, zb - 0.115]].map(([y, rx, rz, z]) => [y, rx, rz, X, z]), 56, 0.5), M.cuero);
    put(chair, loft([[yb, hw - 0.12, hd - 0.12, X, cz], [yb + 0.05, hw - 0.02, hd - 0.02, X, cz], [yb + 0.13, hw, hd, X, cz], [yt - 0.09, hw, hd, X, cz], [yt - 0.02, hw - 0.06, hd - 0.06, X, cz], [yt, hw - 0.18, hd - 0.18, X, cz]], 56, 0.5), M.cuero);
    // Unión del respaldo, mecanismo, columna y base de cinco ruedas
    put(chair, limb([[X, yb - 0.06, cz - 0.3, 0.13], [X, yb - 0.05, zb - 0.1, 0.13], [X, yb + 0.25, zb - 0.22, 0.12], [X, -2.3, zb - 0.16, 0.1]], 14), M.negro);
    put(chair, loft([[yb - 0.16, 0.42, 0.38, X, cz], [yb, 0.5, 0.44, X, cz]], 32, 0.5), M.negro);
    const y0 = FLOOR;
    put(chair, loft([[y0 + 0.5, 0.11, 0.11, X, cz], [yb - 0.1, 0.11, 0.11, X, cz]], 24), M.metal);
    put(chair, loft([[y0 + 0.24, 0.24, 0.24, X, cz], [y0 + 0.5, 0.19, 0.19, X, cz], [y0 + 0.85, 0.16, 0.16, X, cz]], 24), M.negro);
    for (let k = 0; k < 5; k++) {
      const a = Math.PI + k / 5 * Math.PI * 2, R = 1.2, x = X + Math.sin(a) * R, z = cz + Math.cos(a) * R;
      put(chair, limb([[X, y0 + 0.4, cz, 0.13], [(X + x) / 2, y0 + 0.37, (cz + z) / 2, 0.1], [x, y0 + 0.29, z, 0.07]], 14), M.negro);
      for (const d of [-0.06, 0.06]) put(chair, new THREE.CylinderGeometry(0.13, 0.13, 0.08, 28).rotateZ(Math.PI / 2).translate(d, 0, 0).toNonIndexed(), M.apoyo, [x, y0 + 0.13, z], [0, a + 0.5, 0]);
    }
    // Apoyabrazos
    const padY = -2.2;
    for (const sx of [-1, 1]) {
      const x = X + sx * (hw + 0.1);
      put(chair, limb([[x - sx * 0.3, yb - 0.02, cz - 0.2, 0.06], [x, yb + 0.02, cz - 0.2, 0.06], [x + sx * 0.02, yt + 0.25, cz - 0.2, 0.058], [x, padY - 0.04, cz - 0.15, 0.055]], 14), M.negro);
      put(chair, loft([[padY - 0.06, 0.1, 0.4, x, cz - 0.15], [padY - 0.03, 0.125, 0.43, x, cz - 0.15], [padY + 0.03, 0.125, 0.43, x, cz - 0.15], [padY + 0.06, 0.1, 0.4, x, cz - 0.15]], 32, 0.4), M.apoyo);
    }
  }
  // ---------- Persona ----------
  // El cuerpo y los gatos se esculpen en escritorio3d-figuras.js; aquí quedan las zapatillas
  const LAP_FWD = 0.45; // cuánto se adelanta la laptop hacia el centro de la mesa
  const SEAT = -3.18; // alto del asiento
  const MCX = 0.5; // eje del cuerpo, de la silla y de la laptop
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

  // ---------- Laptop ----------
  const lap = group('Laptop');
  const lz = zDesk(664), lidZ = py => lz + 0.6 * (663 - py) / 161;
  const lidP = cLap(rr(105, 260, 1037, 777, 40).map(([x, y]) => [571 + (x - 571) * (1 - 0.045 * (y - 260) / 517), y])).map(([x, y]) => [x, y, lidZ(y) - (y < 505 ? 0.035 : 0)]);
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
  const suave = pts => new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0))).getPoints(20).map(q => [q.x, q.y, pts[0][2], pts[0][3]]);
  const mr = 38.4, mz = zDesk(680) - mr * U(0);
  put(mug, paint(turned(828.2, mz, [['mesa', 36], [673, mr], [596, mr], [593.5, 36.5], [594.5, 33], [606, 32.5]], 48, 0, 0.32), M.taza,
    [{ cut: view(markAt(830.3, 637.5, 20), mz + 0.1), m: M.logo_2, toward: 0.03 }]));
  put(mug, turned(828.2, mz, [[605.5, 32.3], [603.5, 32.3]], 48, 0, 0.32), M.cafe);
  put(mug, limb(suave([[862, 613, mz, 4.6], [879, 614, mz, 4.6], [886, 624, mz, 4.6], [886, 640, mz, 4.6], [880, 653, mz, 4.6], [862, 657, mz, 4.6]]).map(([x, y, z, r]) => [...P(x, y, z).toArray(), r * U(z)]), 16), M.taza);

  // ---------- Cactus ----------
  const cac = group('Cactus');
  const cz = zDesk(680) - 33 * U(0);
  put(cac, turned(392.5, cz, [['mesa', 33], [653, 40], [619, 42.8], [618, 38], [624, 37]], 48, 0.5, 0.2), M.maceta);
  put(cac, turned(392.5, cz, [[624, 37], [622.5, 37]], 48), M.tierra);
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

  // ---------- Final ----------
  const DIA = 1;
  function sombras() {
    root.traverse(o => {
      if (!o.isMesh) return;
      const m = o.material.name;
      o.castShadow = !/^(cielo|nube|sol|colina|bigote|lente|figura_brillo|figura_contacto)/.test(m);
      o.receiveShadow = !/^(cielo|nube|sol|colina|lente|figura_brillo|figura_contacto)/.test(m);
      if (!o.userData.liso) suavizar(o.geometry);
    });
  }
  // Normales suaves: las caras que forman un ángulo pequeño se sombrean como una sola superficie curva
  function suavizar(g, angle = 48) {
    const p = g.attributes.position, n = p.count, limit = Math.cos(angle * Math.PI / 180), ix = g.index ? g.index.array : null;
    if (ix) return; // las geometrías con índice ya comparten sus normales
    const face = new Float32Array(n), unit = new Float32Array(n), map = new Map(), a = V(), b = V(), c = V();
    for (let i = 0; i < n; i += 3) {
      a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); b.cross(c);
      const L = b.length() || 1;
      face[i] = b.x; face[i + 1] = b.y; face[i + 2] = b.z; unit[i] = b.x / L; unit[i + 1] = b.y / L; unit[i + 2] = b.z / L;
      for (let k = i; k < i + 3; k++) {
        const key = Math.round(p.getX(k) * 2e3) + ',' + Math.round(p.getY(k) * 2e3) + ',' + Math.round(p.getZ(k) * 2e3), l = map.get(key);
        if (l) l.push(k); else map.set(key, [k]);
      }
    }
    const N = new Float32Array(n * 3);
    for (const l of map.values()) for (const k of l) {
      const f = k - k % 3; let x = 0, y = 0, z = 0;
      for (const q of l) { const h = q - q % 3; if (unit[f] * unit[h] + unit[f + 1] * unit[h + 1] + unit[f + 2] * unit[h + 2] > limit) { x += face[h]; y += face[h + 1]; z += face[h + 2]; } }
      const L = Math.hypot(x, y, z) || 1;
      N[k * 3] = x / L; N[k * 3 + 1] = y / L; N[k * 3 + 2] = z / L;
    }
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  }
  // El cielo y el paisaje brillan con la luz del día; lo demás solo recibe la luz de la escena
  Object.values(M).filter(m => /^(cielo|nube|sol|colina)/.test(m.name)).forEach(m => { m.emissive = m.color.clone().multiplyScalar(DIA); m.color = new THREE.Color(0); m.toneMapped = false; });
  root.updateMatrixWorld(true);
  const closer = new THREE.Matrix4().makeTranslation(CAM.x, CAM.y, CAM.z)
    .multiply(new THREE.Matrix4().makeScale(NEAR, NEAR, NEAR))
    .multiply(new THREE.Matrix4().makeTranslation(-CAM.x, -CAM.y, -CAM.z));
  // La laptop va más hacia el centro de la mesa que en la ilustración
  const forward = new THREE.Matrix4().makeTranslation(0, 0, LAP_FWD).multiply(closer);
  for (const g of [desk, lap, mug, cac]) {
    const meshes = [], others = [];
    g.traverse(o => { if (o.isMesh) meshes.push(o); else others.push(o); });
    meshes.forEach(o => o.geometry.applyMatrix4((g === lap ? forward : closer).clone().multiply(o.matrixWorld)));
    [...meshes, ...others].forEach(o => { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); });
  }
  // La laptop, a escala de la persona y centrada frente a ella
  {
    const b = new THREE.Box3().setFromObject(lap), cx = (b.min.x + b.max.x) / 2, k = 0.84;
    lap.children.forEach(o => o.geometry.translate(-cx, -b.min.y, -1.6).scale(k, k, k).translate(MCX, b.min.y, 1.62));
  }
  const deskTop = new THREE.Box3().setFromObject(desk).max.y;
  const figuras = window.crearFiguras(THREE, { M, put, group, limb, sneaker });
  const { man, head } = figuras.persona({ seat: SEAT, floor: FLOOR, key: [MCX, deskTop + 0.07, 1.36], X: MCX });
  const { head: th } = figuras.gatoEchado(-3.5, deskTop, 1.95, 1.0);
  const { head: kh } = figuras.gatoSentado(3.85, deskTop, 1.95, -0.25);
  sombras();
  // Sombra de contacto: oscurece la superficie justo debajo de cada objeto apoyado
  {
    const cv = document.createElement('canvas'); cv.width = cv.height = 64;
    const cx = cv.getContext('2d'), gr = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (const [t, a] of [[0, 1], [0.45, 0.8], [0.7, 0.35], [0.88, 0.08], [1, 0]]) gr.addColorStop(t, 'rgba(255,255,255,' + a + ')');
    cx.fillStyle = gr; cx.fillRect(0, 0, 64, 64);
    const map = new THREE.CanvasTexture(cv), contact = group('Contacto');
    const spot = (x, y, z, rx, rz, o) => {
      const m = new THREE.MeshBasicMaterial({ color: 0x1a0f0a, map, transparent: true, opacity: o, depthWrite: false }); m.name = 'figura_contacto';
      const q = new THREE.Mesh(new THREE.PlaneGeometry(rx * 2, rz * 2).rotateX(-Math.PI / 2), m);
      q.position.set(x, y + 0.006, z); q.renderOrder = -1; q.userData.liso = true; contact.add(q);
    };
    const under = (g, k, o) => { const b = new THREE.Box3().setFromObject(g); spot((b.min.x + b.max.x) / 2, deskTop, (b.min.z + b.max.z) / 2, (b.max.x - b.min.x) / 2 * k, (b.max.z - b.min.z) / 2 * k, o); };
    under(mug, 1.25, 0.5); under(cac, 1.3, 0.5); under(lap, 1.15, 0.4);
    spot(3.85, deskTop, 1.75, 1.0, 1.0, 0.5); spot(-3.7, deskTop, 1.75, 1.45, 0.95, 0.5);
    for (const sx of [-1, 1]) spot(MCX + sx * 0.63, FLOOR, 1.5, 0.6, 0.95, 0.6);
    spot(MCX, FLOOR, -0.42, 2.1, 1.9, 0.5);
  }
  // Punto de giro de cada objeto: centro de su base
  root.updateMatrixWorld(true);
  const pivot = g => {
    const b = new THREE.Box3().setFromObject(g), c = V((b.min.x + b.max.x) / 2, b.min.y, (b.min.z + b.max.z) / 2);
    g.children.forEach(o => o.position.sub(c));
    g.position.add(c);
  };
  [head, th, kh].forEach(pivot);
  root.children.filter(g => g.name !== 'Contacto').forEach(pivot);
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
  const puffs = [], humo = (() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 64;
    const cx = cv.getContext('2d'), gr = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,0.7)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    cx.fillStyle = gr; cx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(cv);
  })();
  for (let i = 0; i < 9; i++) {
    const m = new THREE.SpriteMaterial({ map: humo, transparent: true, opacity: 0, depthWrite: false });
    m.name = 'vapor';
    const o = new THREE.Sprite(m);
    o.name = 'Vapor_' + i;
    steam.add(o);
    puffs.push(o);
  }
  // Luz fría de la pantalla de la laptop: ilumina la cara del programador y se refleja en los lentes
  let screen = null;
  lap.traverse(o => { if (o.isMesh && o.material === M.pantalla) screen = o; });
  const glow = new THREE.Box3().setFromObject(screen).getCenter(V());
  const face = new THREE.Box3().setFromObject(head).getCenter(V());
  const SCREEN = 1.1;
  const screenLight = new THREE.SpotLight(new THREE.Color('#9cc0ff'), SCREEN, 5.4, 0.5, 0.9, 1.2);
  screenLight.name = 'Luz_pantalla';
  screenLight.position.copy(glow).add(V(0, 0.1, -0.3));
  screenLight.target.position.copy(face);
  root.add(screenLight, screenLight.target);
  // Resplandor que se derrama sobre la mesa, las manos y la camisa
  const SPILL = 0.8;
  const spill = new THREE.PointLight(new THREE.Color('#9cc0ff'), SPILL, 2.2, 1.5);
  spill.name = 'Luz_pantalla_reflejo';
  spill.position.copy(glow).add(V(0, -0.2, -0.5));
  root.add(spill);
  M.pantalla.emissive = new THREE.Color('#4a86ff'); // la pantalla está encendida
  // Vidrios casi transparentes: dejan ver los ojos y apenas reflejan la pantalla
  for (const [name, o] of [['lente', 0.1], ['lente_2', 0.16], ['lente_3', 0.16]]) Object.assign(M[name], { roughness: 0.05, transparent: true, opacity: o, depthWrite: false, emissive: new THREE.Color('#8fb8ff') });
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
    haloMat.opacity = 0.2 * f;
    M.pantalla.emissiveIntensity = f;
    M.lente.emissiveIntensity = M.lente_2.emissiveIntensity = M.lente_3.emissiveIntensity = f;
    puffs.forEach((o, i) => {
      const p = (t * 0.2 + i / puffs.length) % 1;
      o.position.set(top.x + Math.sin(p * 5 + i * 2.1) * 0.15 * p + (i % 2 ? 0.1 : -0.1) * (1 - p), top.y + 0.04 + p * 1.2, top.z + Math.cos(p * 4 + i) * 0.08);
      o.scale.set(0.3 + 0.5 * p, 0.45 + 0.75 * p, 1);
      o.material.opacity = 0.9 * Math.sin(Math.PI * p) * (1 - 0.4 * p);
    });
  };
  root.userData.animar(1);
  return root;
};
