/*
  FIGURAS DE LA ESCENA 3D: la persona y los dos gatos
  ---------------------------------------------------
  Cada cuerpo se esculpe como un volumen continuo: esferas, óvalos y cápsulas que se funden entre sí,
  de modo que hombros, caderas, codos y patas no tienen cortes. Después el volumen se convierte en malla
  con normales suaves y el color va en los vértices. Lo usa escritorio3d-modelo.js.
  Unidades: 1 equivale a unos 24 cm. X derecha, Y arriba, Z hacia la cámara.
*/
window.crearFiguras = function (THREE, { M, put, group, limb, sneaker }) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---------- Volúmenes (distancia al borde: negativa por dentro) ---------- */
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const step = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const mixN = (a, b, t) => a + (b - a) * t;
  const join = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
  const meet = (a, b, k) => -join(-a, -b, k);
  const ball = (x, y, z, cx, cy, cz, r) => Math.sqrt((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2) - r;
  const egg = (x, y, z, cx, cy, cz, rx, ry, rz) => {
    const px = (x - cx) / rx, py = (y - cy) / ry, pz = (z - cz) / rz;
    const k0 = Math.sqrt(px * px + py * py + pz * pz);
    if (k0 < 1e-4) return -Math.min(rx, ry, rz);
    const k1 = Math.sqrt((px / rx) ** 2 + (py / ry) ** 2 + (pz / rz) ** 2);
    return k0 * (k0 - 1) / k1;
  };
  // Cápsula entre dos puntos con radio distinto en cada punta
  const rod = (x, y, z, a, b, ra, rb) => {
    const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
    const t = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1);
    return Math.sqrt((px - bx * t) ** 2 + (py - by * t) ** 2 + (pz - bz * t) ** 2) - (ra + (rb - ra) * t);
  };
  const chain = (x, y, z, pts, k) => {
    let d = 1e3;
    for (let i = 0; i < pts.length - 1; i++) d = join(d, rod(x, y, z, pts[i], pts[i + 1], pts[i][3], pts[i + 1][3]), k);
    return d;
  };

  /* ---------- Color ---------- */
  const rgb = hex => { const c = new THREE.Color(hex).convertSRGBToLinear(); return [c.r, c.g, c.b]; };
  const blend = (a, b, t) => [mixN(a[0], b[0], t), mixN(a[1], b[1], t), mixN(a[2], b[2], t)];
  const skinMat = (name, rough) => { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: rough, metalness: 0 }); m.name = name; return m; };
  const MAT = { piel: skinMat('figura_piel', 0.62), tela: skinMat('figura_tela', 0.95), pelo: skinMat('figura_pelo', 0.7), gato: skinMat('figura_gato', 0.9), ojo: skinMat('figura_ojo', 0.12) };

  /* ---------- De volumen a malla ---------- */
  // f: volumen; lo, hi: caja que lo contiene; h: tamaño de la celda; tint: color de cada punto
  // En el celular la malla es un poco más gruesa: se arma más rápido y a ese tamaño no se nota
  const DETALLE = window.matchMedia('(max-width: 767px)').matches ? 1.2 : 1;
  function sculpt(f, lo, hi, h, tint) {
    h *= DETALLE;
    const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h) + 2), [nx, ny, nz] = n, sy = nx, sz = nx * ny;
    const o = lo.map(v => v - h * 0.5), D = new Float32Array(nx * ny * nz), B = 6;
    // Los bloques lejos del borde no se calculan punto por punto
    for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
      const ie = Math.min(i + B, nx), je = Math.min(j + B, ny), ke = Math.min(k + B, nz), c = (B - 1) / 2;
      const d = f(o[0] + (i + c) * h, o[1] + (j + c) * h, o[2] + (k + c) * h), far = Math.abs(d) > B * h * 1.35;
      for (let z = k; z < ke; z++) for (let y = j; y < je; y++) for (let x = i; x < ie; x++)
        D[x + y * sy + z * sz] = far ? d : f(o[0] + x * h, o[1] + y * h, o[2] + z * h);
    }
    const id = new Int32Array(nx * ny * nz).fill(-1), pos = [], tri = [], corner = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1];
    const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
      const q = x + y * sy + z * sz;
      let inside = 0;
      for (let c = 0; c < 8; c++) if (D[q + corner[c]] < 0) inside++;
      if (!inside || inside === 8) continue;
      let px = 0, py = 0, pz = 0, m = 0;
      for (const [a, b] of edges) {
        const da = D[q + corner[a]], db = D[q + corner[b]];
        if ((da < 0) === (db < 0)) continue;
        const t = da / (da - db);
        px += (a & 1) + ((b & 1) - (a & 1)) * t; py += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; pz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; m++;
      }
      id[q] = pos.length / 3;
      pos.push(o[0] + (x + px / m) * h, o[1] + (y + py / m) * h, o[2] + (z + pz / m) * h);
    }
    const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) tri.push(a, c, b, a, d, c); else tri.push(a, b, c, a, c, d); };
    for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
      const q = x + y * sy + z * sz, s = D[q] < 0;
      if (s !== D[q + 1] < 0) quad(id[q - sy - sz], id[q - sz], id[q], id[q - sy], !s);
      if (s !== D[q + sy] < 0) quad(id[q - 1 - sz], id[q - 1], id[q], id[q - sz], !s);
      if (s !== D[q + sz] < 0) quad(id[q - 1 - sy], id[q - sy], id[q], id[q - 1], !s);
    }
    const count = pos.length / 3, P = new Float32Array(pos), N = new Float32Array(pos.length), C = new Float32Array(pos.length), e = h * 0.35;
    for (let i = 0; i < count; i++) {
      let x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], gx, gy, gz, L;
      for (let pass = 0; pass < 2; pass++) {
        const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e);
        gx = a - b - c + d; gy = -a - b + c + d; gz = -a + b - c + d;
        L = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1; gx /= L; gy /= L; gz /= L;
        if (pass === 0) { const s = clamp(f(x, y, z), -h * 0.5, h * 0.5); x -= gx * s; y -= gy * s; z -= gz * s; }
      }
      // Oclusión: los pliegues y las uniones reciben menos luz
      const near = clamp(f(x + gx * 0.09, y + gy * 0.09, z + gz * 0.09) / 0.09, 0, 1), wide = clamp(f(x + gx * 0.28, y + gy * 0.28, z + gz * 0.28) / 0.28, 0, 1);
      const ao = 0.3 + 0.7 * (0.45 * near + 0.55 * wide), c = tint(x, y, z);
      P.set([x, y, z], i * 3); N.set([gx, gy, gz], i * 3); C.set([c[0] * ao, c[1] * ao, c[2] * ao], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    g.setAttribute('color', new THREE.BufferAttribute(C, 3));
    g.setIndex(tri);
    return g;
  }
  const add = (g, geo, m) => { const o = put(g, geo, m); o.userData.liso = o.userData.propio = true; return o; };
  // Ojo: esfera brillante con iris y pupila que miran hacia dir
  function eye(g, x, y, z, r, dir, iris, angIris, angPupil, white) {
    const geo = new THREE.SphereGeometry(r, 36, 28), p = geo.attributes.position, c = new Float32Array(p.count * 3), d = V(...dir).normalize(), v = V();
    geo.rotateX(Math.PI / 2);
    geo.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d)));
    const I = rgb(iris), W = rgb(white), K = rgb('#0b0a0a');
    for (let i = 0; i < p.count; i++) {
      const a = v.fromBufferAttribute(p, i).angleTo(d);
      c.set(blend(blend(K, blend(I, [I[0] * 0.35, I[1] * 0.35, I[2] * 0.35], step(angIris * 0.7, angIris, a)), step(angPupil - 0.05, angPupil + 0.05, a)), W, step(angIris - 0.05, angIris + 0.05, a)), i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
    geo.translate(x, y, z);
    add(g, geo, MAT.ojo);
    const s = new THREE.SphereGeometry(r * 0.13, 10, 8).translate(x + d.x * r * 0.94 + r * 0.25, y + d.y * r * 0.94 + r * 0.32, z + d.z * r * 0.9);
    add(g, s, brillo);
  }
  const brillo = new THREE.MeshBasicMaterial({ color: 0xffffff }); brillo.name = 'figura_brillo';
  const wire = (g, pts, m) => { const o = put(g, limb(pts, 12, 0.5), m); o.userData.propio = true; return o; };

  /* ================= PERSONA ================= */
  // top: alto de la mesa; seat: alto del asiento; floor: piso; key: [x, y, z] del centro del teclado
  function persona({ seat, floor, key, X }) {
    const man = group('Persona'), zc = -0.45;
    const skin = rgb('#d9a07c'), blush = rgb('#c9826a'), lip = rgb('#b06a5c'), beard = rgb('#4b2f22'), hairC = rgb('#4a2e20'), hairL = rgb('#6e4730');
    const shirt = rgb('#3c5488'), shirtD = rgb('#2c3f6b'), denim = rgb('#2b3a55'), denimL = rgb('#46597c');

    // --- Brazos: hombro, codo y muñeca con largos reales; el codo se calcula
    const arms = [-1, 1].map(s => {
      const S = V(s * 0.98, -0.62, zc + 0.02), W = V(key[0] - X + s * 0.5, key[1] + 0.2, key[2] - 0.36), up = 1.22, low = 1.16;
      const d = W.clone().sub(S), L = Math.min(d.length(), up + low - 0.03), dir = d.clone().normalize(), along = (up * up - low * low + L * L) / (2 * L);
      const pole = V(s * 0.55, -1, -0.25); pole.addScaledVector(dir, -pole.dot(dir)).normalize();
      return { s, S, W, E: S.clone().addScaledVector(dir, along).addScaledVector(pole, Math.sqrt(Math.max(0, up * up - along * along))) };
    });
    const arr = v => [v.x, v.y, v.z];

    // --- Camiseta: torso, hombros y mangas en un solo volumen
    const hemDir = arms.map(a => a.E.clone().sub(a.S).normalize());
    const wrinkle = (x, y, z) => 0.014 * Math.sin(y * 9 + Math.sin(x * 4) * 1.6 + z * 3) * step(-1.3, -2.5, y) + 0.01 * Math.sin((x + y * 0.8) * 8 + z * 5) * step(0.25, 0.9, Math.abs(x));
    const shirtF = (x, y, z) => {
      let d = egg(x, y, z, 0, -1.02, zc + 0.02, 0.9, 0.86, 0.52);
      d = join(d, egg(x, y, z, 0, -1.95, zc + 0.08, 0.84, 0.98, 0.57), 0.35);
      d = join(d, egg(x, y, z, 0, -2.66, zc + 0.02, 1.0, 0.72, 0.73), 0.3);
      d = join(d, rod(x, y, z, [-0.74, -0.5, zc], [0.74, -0.5, zc], 0.33, 0.33), 0.25);
      d = join(d, rod(x, y, z, [0, -0.62, zc], [0, -0.12, zc + 0.03], 0.5, 0.36), 0.3);
      for (let i = 0; i < 2; i++) {
        const { S, E } = arms[i], h = hemDir[i], m = [S.x + h.x * 0.8, S.y + h.y * 0.8, S.z + h.z * 0.8];
        const sl = rod(x, y, z, arr(S), m, 0.32, 0.315), cut = (x - S.x) * h.x + (y - S.y) * h.y + (z - S.z) * h.z - 0.66;
        d = join(d, meet(sl, cut, 0.04), 0.16);
      }
      d = meet(d, y + 0.16 - Math.max(0, zc + 0.05 - z) * 0.25, 0.05); // escote
      d = meet(d, -(y + 2.66), 0.05);
      return d + wrinkle(x, y, z);
    };
    add(man, sculpt(shirtF, [-1.75, -3.05, -1.35], [1.75, 0.1, 0.75], 0.056, (x, y, z) => {
      const neck = step(0.1, 0.02, Math.abs(Math.hypot(x, z - zc) - 0.42) + Math.abs(y + 0.2)), hem = step(-2.56, -2.6, y);
      return blend(shirt, shirtD, Math.max(neck, hem) * 0.7);
    }), MAT.tela);

    // --- Pantalón: cadera, muslos sobre el asiento, rodillas y canillas en un solo volumen
    const hip = s => [s * 0.42, seat + 0.43, zc + 0.05], knee = s => [s * 0.56, seat + 0.4, zc + 1.85], ankle = s => [s * 0.6, floor + 0.5, zc + 1.72];
    const jeansF = (x, y, z) => {
      let d = egg(x, y, z, 0, seat + 0.5, zc, 0.88, 0.52, 0.62);
      const s = x < 0 ? -1 : 1; // el cuerpo es simétrico: basta con la pierna de este lado
      const H = hip(s), K = knee(s), A = ankle(s), mid = [mixN(H[0], K[0], 0.5), mixN(H[1], K[1], 0.5) + 0.03, mixN(H[2], K[2], 0.5)];
      let leg = join(rod(x, y, z, H, mid, 0.44, 0.38), rod(x, y, z, mid, K, 0.38, 0.305), 0.1);
      const calf = [K[0] + s * 0.01, mixN(K[1], A[1], 0.35), K[2] - 0.05];
      let shin = join(rod(x, y, z, K, calf, 0.3, 0.27), rod(x, y, z, calf, A, 0.27, 0.225), 0.1);
      shin = meet(shin, -(y - A[1] + 0.04), 0.04);
      leg = join(leg, shin, 0.14);
      d = join(d, leg, 0.16);
      d = Math.max(d, seat - 0.02 - y - Math.max(0, z - (zc + 1.1)) * 9); // se apoya plano en el asiento
      const fold = 0.016 * Math.sin((z - y * 1.3) * 13 + x * 3) * step(0.75, 0.15, Math.hypot(y - K[1], z - K[2])) + 0.006 * Math.sin(y * 15 + z * 6 + x * 5) * step(0.7, 0.1, y - A[1]) + 0.012 * Math.sin(z * 11 + x * 6) * step(0.9, 0.1, z - zc);
      return d + fold;
    };
    add(man, sculpt(jeansF, [-1.15, floor + 0.4, -1.3], [1.15, seat + 1.15, 1.95], 0.056, (x, y, z) => {
      const s = x < 0 ? -1 : 1, K = knee(s), worn = step(0.5, 0, Math.hypot(y - K[1] - 0.15, z - K[2])) * 0.55, hem = step(floor + 0.53, floor + 0.5, y);
      return blend(blend(denim, denimL, worn + 0.12 * Math.sin(x * 9) ** 2), denimL, hem * 0.6);
    }), MAT.tela);
    for (const s of [-1, 1]) {
      const A = ankle(s);
      sneaker(man, new THREE.Matrix4().makeTranslation(X + A[0], floor, A[2] + 0.02).multiply(new THREE.Matrix4().makeRotationY(s * 0.16)).multiply(new THREE.Matrix4().makeScale(0.84, 0.84, 0.86)));
    }

    // --- Brazos y manos
    for (const { s, S, E, W } of arms) {
      const out = E.clone().lerp(W, 0.28), h = [W.x - s * 0.03, W.y - 0.06, W.z + 0.24];
      const start = S.clone().lerp(E, 0.35);
      const fingers = [0, 1, 2, 3].map(f => {
        const fx = h[0] + s * (0.135 - f * 0.09), l = [0.2, 0.26, 0.28, 0.25][f], z0 = h[2] + 0.13, sp = s * (0.03 - f * 0.02);
        return [[fx, h[1] + 0.0, z0, 0.05], [fx + sp * 0.6, h[1] + 0.035, z0 + l * 0.5, 0.047], [fx + sp, h[1] - 0.05, z0 + l, 0.038]];
      });
      const thumb = [[h[0] - s * 0.09, h[1] - 0.01, h[2] - 0.1, 0.06], [h[0] - s * 0.2, h[1] - 0.02, h[2] + 0.05, 0.052], [h[0] - s * 0.225, h[1] - 0.06, h[2] + 0.19, 0.042]];
      const armF = (x, y, z) => {
        let d = rod(x, y, z, arr(start), arr(E), 0.215, 0.185);
        d = join(d, rod(x, y, z, arr(E), arr(out), 0.18, 0.2), 0.1);
        d = join(d, rod(x, y, z, arr(out), arr(W), 0.2, 0.115), 0.1);
        d = join(d, egg(x, y, z, h[0], h[1], h[2] - 0.02, 0.18, 0.075, 0.21), 0.09);
        if (z > h[2] - 0.35) {
          for (const c of fingers) d = join(d, chain(x, y, z, c, 0.02), 0.025);
          d = join(d, chain(x, y, z, thumb, 0.03), 0.04);
        }
        return d;
      };
      const all = [S, E, W], lo = [0, 1, 2].map(i => Math.min(...all.map(p => arr(p)[i])) - 0.3), hi = [0, 1, 2].map(i => Math.max(...all.map(p => arr(p)[i])) + 0.3);
      hi[2] += 0.5;
      add(man, sculpt(armF, lo, hi, 0.032, (x, y, z) => blend(skin, blush, 0.35 * step(h[2] + 0.2, h[2] + 0.45, z) + 0.25 * step(0.25, 0.05, Math.hypot(x - E.x, y - E.y, z - E.z)))), MAT.piel);
    }

    // --- Cabeza (origen entre los ojos)
    const head = group('Cabeza', 0, 0, 0, man), HY = 1.06, HZ = zc + 0.2;
    const baseF = (x, y, z) => {
      const ax = Math.abs(x);
      let d = egg(x, y, z, 0, 0.27, -0.12, 0.7, 0.68, 0.79);
      d = join(d, egg(x, y, z, 0, -0.16, 0.1, 0.55, 0.7, 0.58), 0.2);
      d = join(d, egg(x, y, z, 0, -0.52, 0.16, 0.41, 0.36, 0.45), 0.18);
      d = join(d, egg(x, y, z, 0, -0.3, -0.38, 0.42, 0.5, 0.36), 0.25); // nuca
      return join(d, ball(ax, y, z, 0.05, -0.8, 0.4, 0.15), 0.18);
    };
    // Barba: patillas, mejillas, bigote y mentón, con borde suave
    const mouthAt = (x, y) => (x / 0.18) ** 2 + ((y + 0.577 - x * x * 1.1) / 0.064) ** 2;
    const beardAt = (x, y, z) => {
      const ax = Math.abs(x), line = -0.47 + 0.4 * step(0.26, 0.56, ax);
      let b = step(0.05, -0.06, y - line) * step(0, 0.12, z + 0.12 * step(-0.2, -0.32, y)) ;
      b = Math.max(b, step(0.36, 0.25, ax) * step(-0.37, -0.43, y) * step(0.4, 0.5, z));
      b = Math.max(b, step(0.5, 0.56, ax) * step(0.1, 0.02, y) * step(-0.02, 0.05, z) * step(0.3, 0.2, z));
      return b * step(0.68, 0.63, ax)  * step(-1.12, -1.0, y);
    };
    const faceF = (x, y, z) => {
      const ax = Math.abs(x);
      let d = baseF(x, y, z);
      d = join(d, rod(x, y, z, [0, -0.6, -0.2], [0, -1.55, -0.26], 0.37, 0.41), 0.16); // cuello
      if (z > 0.2) {
        d = join(d, rod(ax, y, z, [0.1, 0.15, 0.6], [0.4, 0.15, 0.5], 0.075, 0.07), 0.12); // arco de las cejas
        d = -join(-d, ball(ax, y, z, 0.255, -0.01, 0.8, 0.17), 0.13); // cuencas
        d = join(d, ball(ax, y, z, 0.33, -0.26, 0.44, 0.2), 0.16); // pómulos
        let nose = rod(x, y, z, [0, 0.08, 0.61], [0, -0.27, 0.79], 0.05, 0.075);
        nose = join(nose, ball(x, y, z, 0, -0.295, 0.8, 0.088), 0.06);
        nose = join(nose, ball(ax, y, z, 0.088, -0.315, 0.715, 0.058), 0.05);
        nose = -join(-nose, ball(ax, y, z, 0.045, -0.385, 0.755, 0.03), 0.02);
        d = join(d, nose, 0.07);
        // párpados alrededor del ojo
        const lid = ball(ax, y, z, 0.255, -0.01, 0.535, 0.158), open = Math.max((y - 0.035) * -1 - ax * 0.02, -(y * -1 - 0.085));
        d = join(d, meet(lid, Math.min(0.03 - y - (ax - 0.255) ** 2 * 1.8, y + 0.085 - (ax - 0.255) ** 2 * 1.8), 0.02), 0.03);
      }
      if (ax > 0.5) { // orejas
        let ear = egg(ax, y, z + y * 0.15, 0.735, -0.03, -0.07, 0.07, 0.2, 0.125);
        ear = -join(-ear, egg(ax, y, z + y * 0.15, 0.815, -0.02, -0.045, 0.05, 0.125, 0.07), 0.03);
        d = join(d, ear, 0.05);
      }
      const b = beardAt(x, y, z);
      return d - b * 0.03 + 0.035 * step(1.6, 0.4, mouthAt(x, y)) * step(0.45, 0.55, z);
    };
    add(head, sculpt(faceF, [-0.85, -1.5, -1.0], [0.85, 0.75, 1.0], 0.031, (x, y, z) => {
      const ax = Math.abs(x);
      let c = blend(skin, blush, 0.45 * step(0.26, 0.05, Math.hypot(ax - 0.36, y + 0.24)) * step(0.3, 0.5, z) + 0.45 * step(0.14, 0.04, Math.hypot(x, y + 0.3)) * step(0.6, 0.7, z) + 0.4 * step(0.68, 0.78, ax) * 0.7);
      return blend(c, beard, 0.95 * step(0.25, 0.8, beardAt(x, y, z)));
    }), MAT.piel);
    // Labios: pieza aparte y más fina, cerrados y con las comisuras hacia arriba
    const lipRow = (y0, lift, r, z0, arch) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [t * 0.17, y0 + lift * t * t + arch * Math.sin(Math.PI * Math.min(1, t * 2.2)), z0 - 2.1 * (t * 0.17) ** 2, r * Math.sqrt(1 - t * t * 0.9)]; });
    const upper = lipRow(-0.562, 0.042, 0.026, 0.677, 0.008), lower = lipRow(-0.612, 0.09, 0.034, 0.668, 0);
    add(head, sculpt((x, y, z) => join(chain(Math.abs(x), y, z, upper, 0.004), chain(Math.abs(x), y, z, lower, 0.004), 0.008), [-0.23, -0.7, 0.5], [0.23, -0.46, 0.76], 0.014, () => lip), MAT.piel);
    // Pelo: crece desde la línea de la frente, rodea las orejas y se peina hacia atrás y al lado
    const hairLine = (x, z) => {
      const side = mixN(0.1 * step(0.12, 0.02, z) + 0.02, -0.6, step(-0.12, -0.5, z));
      return mixN(side, 0.47 + 0.06 * Math.cos(x * 5), step(0.1, 0.42, z));
    };
    const lockAt = (x, y, z) => 0.6 * Math.sin((x + z * 0.3) * 27 + Math.sin(z * 4 + y * 3) * 1.6) + 0.4 * Math.sin((x - z * 0.15) * 16 + 1 + Math.sin(z * 3) * 2);
    const hairF = (x, y, z) => {
      const t = step(0.3, 0.9, y);
      let d = baseF(x, y, z) - 0.055 - 0.06 * t;
      d = join(d, egg(x, y, z, 0.06, 0.84, 0.22, 0.5, 0.17, 0.42), 0.16);
      const lock = lockAt(x, y, z);
      return meet(d - 0.008 * lock * (0.5 + 0.5 * t), hairLine(x, z) - y, 0.07);
    };
    add(head, sculpt(hairF, [-0.9, -0.6, -1.1], [0.9, 1.15, 0.85], 0.042, (x, y, z) => blend(hairC, hairL, 0.35 + 0.16 * lockAt(x, y, z))), MAT.pelo);
    // Cejas
    for (const s of [-1, 1]) {
      const arc = [[s * 0.12, 0.195, 0.685, 0.026], [s * 0.22, 0.225, 0.66, 0.031], [s * 0.33, 0.22, 0.6, 0.027], [s * 0.43, 0.165, 0.515, 0.015]], curve = new THREE.CatmullRomCurve3(arc.map(a => V(a[0], a[1], a[2])));
      const b = Array.from({ length: 13 }, (_, i) => { const p = curve.getPoint(i / 12), u = i / 12; return [p.x, p.y, p.z, 0.034 * Math.sin(Math.PI * (0.16 + 0.78 * u)) ** 0.7]; });
      add(head, sculpt((x, y, z) => chain(x, y, z, b, 0.006), [Math.min(s * 0.05, s * 0.48), 0.08, 0.4], [Math.max(s * 0.05, s * 0.48), 0.3, 0.8], 0.018, () => beard), MAT.pelo);
      eye(head, s * 0.255, -0.01, 0.535, 0.14, [-s * 0.02, -0.2, 1], '#6b4527', 0.47, 0.2, '#e9e4de');
    }
    // Lentes: aros redondeados, puente y patillas; los vidrios dejan ver los ojos
    const ring = s => Array.from({ length: 43 }, (_, i) => {
      const a = i / 40 * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), e = 0.62;
      const x = s * 0.285 + 0.235 * Math.sign(c) * Math.abs(c) ** e, y = -0.02 + 0.175 * Math.sign(q) * Math.abs(q) ** e - 0.02 * (q < 0 ? Math.abs(x) : 0);
      return [x, y, 0.815 - 0.28 * x * x, 0.027];
    });
    for (const s of [-1, 1]) {
      const r = ring(s);
      wire(head, r, M.armazon);
      wire(head, [[s * 0.52, 0.07, 0.74, 0.027], [s * 0.64, 0.075, 0.62, 0.024], [s * 0.715, 0.065, 0.25, 0.021], [s * 0.72, 0.05, -0.06, 0.021], [s * 0.715, -0.05, -0.17, 0.018]], M.armazon);
      const glass = (pts, m, dz) => {
        const c = pts.reduce((t, p) => [t[0] + p[0] / pts.length, t[1] + p[1] / pts.length], [0, 0]), p = [], idx = [];
        p.push(c[0], c[1], 0.83 - 0.28 * c[0] ** 2 + dz);
        pts.forEach(([x, y, z]) => p.push(x, y, z + dz));
        for (let i = 1; i < pts.length; i++) idx.push(0, i, i + 1);
        idx.push(0, pts.length, 1);
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setIndex(idx); g.computeVertexNormals();
        add(head, g, m);
      };
      glass(r.slice(0, 40), M.lente, 0);
      const cx = s * 0.285; // reflejo de la pantalla en diagonal
      glass([[cx - 0.02, 0.11], [cx - 0.1, 0.11], [cx - 0.19, -0.03], [cx - 0.19, -0.12]].reverse().map(([x, y]) => [x, y, 0.815 - 0.28 * x * x]), s < 0 ? M.lente_2 : M.lente_3, 0.006);
    }
    wire(head, [[-0.06, 0.035, 0.812, 0.024], [0, 0.055, 0.825, 0.024], [0.06, 0.035, 0.812, 0.024]], M.armazon);
    head.children.forEach(o => { o.geometry.rotateX(0.13); o.geometry.translate(0, HY, HZ); });
    man.traverse(o => { if (o.isMesh && o.userData.propio) o.geometry.translate(X, 0, 0); });
    return { man, head };
  }

  /* ================= GATOS ================= */
  const pinkC = rgb('#d98f86'), black = rgb('#15110f');
  // Cabeza de gato, origen en el centro del cráneo y mirando a +Z
  function catHead(parent, place, tint, iris, inner) {
    const head = group('Cabeza', 0, 0, 0, parent);
    const ear = (x, y, z, r, dz) => rod(x, y, (z + 0.03 - dz) / 0.5, [0.25, 0.24, 0], [0.37, 0.64, 0], r, 0.02) * 0.62;
    const f = (x, y, z) => {
      const ax = Math.abs(x);
      let d = egg(x, y, z, 0, 0.02, 0, 0.47, 0.4, 0.43);
      d = join(d, ball(ax, y, z, 0.2, -0.12, 0.14, 0.245), 0.12);
      d = join(d, rod(x, y, z, [0, 0.08, 0.34], [0, -0.06, 0.45], 0.08, 0.06), 0.1);
      d = -join(-d, ball(ax, y, z, 0.2, 0.03, 0.47, 0.085), 0.07);
      d = join(d, egg(ax, y, z, 0.075, -0.135, 0.39, 0.115, 0.09, 0.115), 0.05);
      d = join(d, egg(x, y, z, 0, -0.215, 0.34, 0.1, 0.07, 0.1), 0.05);
      d = join(d, egg(x, y, z, 0, -0.07, 0.485, 0.042, 0.03, 0.03), 0.02);
      const lid = ball(ax, y, z, 0.195, 0.03, 0.325, 0.117);
      d = join(d, meet(lid, Math.min(0.068 - (y - 0.03) + (0.195 - ax) * 0.35, (y - 0.03) + 0.08), 0.015), 0.025);
      if (y > 0.1) { let e = ear(ax, y, z, 0.17, 0); e = -join(-e, ear(ax, y - 0.0, z, 0.115, 0.085), 0.02); d = join(d, e, 0.06); }
      return d;
    };
    add(head, sculpt(f, [-0.62, -0.5, -0.55], [0.62, 0.78, 0.62], 0.032, (x, y, z) => {
      const ax = Math.abs(x);
      if (Math.hypot(x / 0.05, (y + 0.07) / 0.035) < 1.05 && z > 0.44) return pinkC;
      let c = tint(x, y, z);
      const line = z > 0.36 && y < -0.1 ? Math.max(step(0.016, 0.005, ax) * step(-0.16, -0.14, y), step(0.018, 0.006, Math.abs(y + 0.165 - 0.045 * Math.sin(Math.min(ax / 0.13, 1) * Math.PI) * -0.6)) * step(0.14, 0.11, ax)) : 0;
      c = blend(c, black, line * 0.65);
      c = blend(c, black, 0.75 * step(0.028, 0.008, Math.abs(ball(ax, y, z, 0.195, 0.03, 0.325, 0.117))) * step(0.34, 0.37, z) * step(0.125, 0.1, Math.hypot(ax - 0.195, y - 0.03)));
      if (y > 0.24 && ear(ax, y, z, 0.13, 0.085) < 0.02 && z > -0.03) c = blend(c, inner, 0.85 * step(0.24, 0.34, y));
      return c;
    }), MAT.gato);
    for (const s of [-1, 1]) {
      eye(head, s * 0.195, 0.03, 0.325, 0.107, [s * 0.16, -0.02, 1], iris, 0.86, 0.5, '#1c1612');
      for (let i = 0; i < 3; i++) wire(head, [[s * 0.13, -0.12 - i * 0.025, 0.47, 0.0055], [s * 0.34, -0.1 - i * 0.045, 0.45, 0.005], [s * 0.56, -0.14 - i * 0.075, 0.36, 0.0025]], M.bigote);
    }
    head.children.forEach(o => o.geometry.applyMatrix4(place));
    return head;
  }
  const at = (x, y, z, ry, rx = 0, rz = 0, k = 1) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V(k, k, k));
  const noise = (x, y, z) => Math.sin(x * 7 + Math.sin(z * 5)) * Math.sin(y * 6 + z * 4) ;

  // Gato sentado: pecho erguido, codos pegados al cuerpo, muslos doblados y pies hacia adelante
  function gatoSentado(x, y, z, turn) {
    const g = group('Gato_blanco_naranja'), W = rgb('#e6ddd4'), O = rgb('#cf8a45');
    const f = (px, py, pz) => {
      const ax = Math.abs(px), s = px < 0 ? -1 : 1;
      let d = egg(px, py, pz, 0, 0.5, -0.42, 0.47, 0.5, 0.5);
      d = join(d, rod(px, py, pz, [0, 0.72, -0.34], [0, 1.25, -0.06], 0.42, 0.33), 0.25);
      d = join(d, ball(px, py, pz, 0, 1.12, 0.05, 0.33), 0.18);
      d = join(d, rod(px, py, pz, [0, 1.35, -0.02], [0, 1.72, 0.08], 0.28, 0.25), 0.2);
      d = join(d, egg(ax, py, pz, 0.34, 0.42, -0.2, 0.2, 0.37, 0.43), 0.1); // muslo
      d = join(d, rod(ax, py, pz, [0.4, 0.1, -0.3], [0.42, 0.09, 0.2], 0.1, 0.085), 0.08); // pie
      d = join(d, egg(ax, py, pz, 0.42, 0.095, 0.27, 0.12, 0.1, 0.16), 0.05);
      // pata delantera: hombro, codo un poco atrás, antebrazo recto, muñeca y mano
      let leg = rod(ax, py, pz, [0.21, 1.02, 0.06], [0.215, 0.66, 0.02], 0.19, 0.135);
      leg = join(leg, rod(ax, py, pz, [0.215, 0.66, 0.02], [0.185, 0.2, 0.14], 0.13, 0.088), 0.08);
      leg = join(leg, egg(ax, py, pz, 0.185, 0.09, 0.21, 0.118, 0.095, 0.16), 0.07);
      d = join(d, leg, 0.07);
      for (const t of [-0.04, 0.04]) { // dedos
        d = -join(-d, rod(ax, py, pz, [0.185 + t, 0.13, 0.37], [0.185 + t, 0.02, 0.385], 0.008, 0.008), 0.02);
        d = -join(-d, rod(ax, py, pz, [0.42 + t, 0.13, 0.43], [0.42 + t, 0.02, 0.445], 0.008, 0.008), 0.02);
      }
      d = join(d, chain(px, py, pz, [[0.05, 0.16, -0.82, 0.12], [0.42, 0.1, -0.88, 0.1], [0.72, 0.09, -0.55, 0.095], [0.76, 0.09, -0.1, 0.09], [0.66, 0.085, 0.24, 0.08], [0.52, 0.08, 0.46, 0.055]], 0.06), 0.05);
      return Math.max(d, -py);
    };
    const patch = (px, py, pz, cx, cy, cz, r) => step(r + 0.04, r - 0.04, Math.hypot(px - cx, py - cy, pz - cz) + 0.05 * noise(px * 2, py * 2, pz * 2));
    add(g, sculpt(f, [-0.75, -0.05, -1.1], [0.95, 1.95, 0.6], 0.046, (px, py, pz) => blend(W, O, 0.95 * Math.max(patch(px, py, pz, 0.42, 1.05, -0.42, 0.3), patch(px, py, pz, 0.5, 0.52, -0.5, 0.27), patch(px, py, pz, -0.4, 0.85, -0.55, 0.34), step(0.55, 0.62, px) * step(0.24, 0.18, py)))), MAT.gato);
    const body = at(x, y, z, turn);
    g.children.forEach(o => o.geometry.applyMatrix4(body));
    const head = catHead(g, body.clone().multiply(at(0, 1.98, 0.2, -0.25, 0.08)), (px, py, pz) => {
      const ax = Math.abs(px + 0.02 * Math.sin(py * 20)), cap = step(-0.02, 0.04, py - 0.02 + ax * 0.1 + (pz < 0.05 ? 0.1 : 0)), blaze = step(0.05, 0.09, ax - Math.max(0, 0.2 - py) * 0.35);
      return blend(W, O, 0.95 * cap * (pz > 0.1 ? blaze : 1));
    }, '#b9a13c', rgb('#c98880'));
    return { g, head };
  }
  // Gato echado: cuerpo apoyado, una pata estirada en la mesa y la otra levantada desde el hombro
  function gatoEchado(x, y, z, turn) {
    const g = group('Gato_atigrado'), W = rgb('#e3d8cc'), T = rgb('#b07a45'), D = rgb('#4a3020');
    const f = (px, py, pz) => {
      const ax = Math.abs(px);
      let d = rod(px, py, pz, [0, 0.44, -0.95], [0, 0.46, -0.2], 0.44, 0.4);
      d = join(d, egg(px, py, pz, 0, 0.5, 0.08, 0.36, 0.42, 0.38), 0.2);
      d = join(d, rod(px, py, pz, [0, 0.62, 0.12], [0, 0.95, 0.38], 0.29, 0.25), 0.2);
      d = join(d, egg(ax, py, pz, 0.36, 0.36, -0.95, 0.19, 0.34, 0.4), 0.1); // muslo
      d = join(d, rod(ax, py, pz, [0.43, 0.09, -0.95], [0.46, 0.085, -0.42], 0.1, 0.085), 0.07);
      d = join(d, egg(ax, py, pz, 0.46, 0.09, -0.35, 0.115, 0.09, 0.15), 0.05);
      // pata apoyada: el codo queda en la mesa, debajo del hombro
      let leg = rod(px, py, pz, [-0.25, 0.48, 0.05], [-0.29, 0.16, 0.0], 0.19, 0.135);
      leg = join(leg, rod(px, py, pz, [-0.29, 0.14, 0.0], [-0.24, 0.1, 0.62], 0.125, 0.09), 0.08);
      leg = join(leg, egg(px, py, pz, -0.235, 0.095, 0.73, 0.115, 0.095, 0.16), 0.06);
      // pata levantada: hombro, codo doblado y mano a la altura del cactus
      let up = rod(px, py, pz, [0.25, 0.55, 0.1], [0.28, 0.42, 0.42], 0.19, 0.125);
      up = join(up, rod(px, py, pz, [0.28, 0.42, 0.42], [0.27, 0.78, 0.8], 0.12, 0.085), 0.08);
      up = join(up, egg(px, py, pz, 0.27, 0.87, 0.9, 0.105, 0.11, 0.13), 0.06);
      d = join(join(d, leg, 0.07), up, 0.08);
      for (const t of [-0.038, 0.038]) d = -join(-d, rod(px, py, pz, [-0.235 + t, 0.14, 0.885], [-0.235 + t, 0.02, 0.9], 0.008, 0.008), 0.02);
      d = join(d, chain(px, py, pz, [[-0.05, 0.3, -1.32, 0.13], [-0.35, 0.13, -1.5, 0.11], [-0.68, 0.1, -1.25, 0.1], [-0.76, 0.095, -0.8, 0.095], [-0.72, 0.09, -0.35, 0.09], [-0.62, 0.085, -0.05, 0.06]], 0.08), 0.06);
      return Math.max(d, -py);
    };
    const stripes = (px, py, pz, k) => step(0.15, 0.6, Math.sin(pz * k + Math.sin(py * 5 + Math.abs(px) * 3) * 0.9));
    add(g, sculpt(f, [-0.95, -0.05, -1.7], [0.7, 1.25, 1.12], 0.046, (px, py, pz) => {
      const tail = px < -0.5 && py < 0.24 || pz < -1.38;
      if (tail) return blend(T, D, step(-0.1, 0.3, Math.sin((pz + px * 0.3) * 16)));
      const white = Math.max(step(0.34, 0.16, py + 0.04 * noise(px, py, pz * 2)), step(0.2, 0.34, pz) * step(0.34, 0.2, Math.abs(px)), step(0.45, 0.58, pz));
      return blend(blend(T, D, 0.9 * stripes(px, py, pz, 11) * step(0.25, 0.45, py)), W, white);
    }), MAT.gato);
    const body = at(x, y, z, turn);
    g.children.forEach(o => o.geometry.applyMatrix4(body));
    const head = catHead(g, body.clone().multiply(at(0, 1.22, 0.5, -0.32, 0.02, -0.08)), (px, py, pz) => {
      const ax = Math.abs(px);
      let c = T;
      const top = step(0.1, 0.2, py) * step(0.1, 0.6, Math.sin(ax * 42 + 1.2)) * step(0.3, 0.24, ax), side = step(0.25, 0.3, ax) * step(0.1, 0.05, py) * step(0.2, 0.7, Math.sin(py * 34 + pz * 8));
      c = blend(c, D, 0.85 * Math.max(top, side * (pz < 0.36 ? 1 : 0)));
      const muzzle = Math.max(step(-0.04, -0.1, py - ax * 0.15), step(0.06, 0.03, ax - Math.max(0, 0.1 - py) * 0.5) * step(0.2, 0.05, py)) * step(0.05, 0.2, pz);
      return blend(c, W, muzzle);
    }, '#8fa044', rgb('#c98880'));
    return { g, head };
  }
  return { persona, gatoSentado, gatoEchado };
};
