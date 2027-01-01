/*
  ESCRITORIO 3D DE LA PORTADA
  ---------------------------
  Muestra en la sección #escena3d el modelo de escritorio3d-modelo.js.
  De frente usa la misma cámara y la misma luz que la ilustración original (1152 x 922 px).
  Arrastrar gira la escena y un doble clic vuelve a la vista de frente.
  La rama colgante de la planta se mece, el café bota vapor y la pantalla de la laptop parpadea de vez en cuando
  (se detiene si la escena no se ve o si el sistema pide reducir el movimiento).
  Funciona abriendo index.html con doble clic o desde un servidor (necesita internet para Three.js).
*/
(function () {
  'use strict';

  // El modelo está hecho para esta versión de Three.js: no la cambies sin probarlo.
  const THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  const seccion = document.getElementById('escena3d');
  if (!seccion) return;
  const lienzo = seccion.querySelector('canvas');

  function fallo(error) {
    console.error('No se pudo iniciar la escena 3D:', error);
    seccion.classList.remove('lista');
    seccion.classList.add('error');
  }

  const libreria = document.createElement('script');
  libreria.src = THREE_URL;
  libreria.onload = function () {
    try { iniciar(window.THREE); } catch (error) { fallo(error); }
  };
  libreria.onerror = function () { fallo('no se pudo descargar Three.js'); };
  document.head.appendChild(libreria);

  function iniciar(THREE) {
    /* ---------- Render ---------- */
    const FONDO = '#a79f9f'; // el color de la pared con el cuarto en penumbra
    const render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true });
    render.outputEncoding = THREE.sRGBEncoding;
    render.shadowMap.enabled = true;
    render.shadowMap.type = THREE.PCFSoftShadowMap;
    // Las sombras no se recalculan en cada cuadro: solo al inicio y, mientras hay animación, cada pocos cuadros
    render.shadowMap.autoUpdate = false;
    render.shadowMap.needsUpdate = true;

    const escena = new THREE.Scene();
    escena.background = new THREE.Color(FONDO);
    const modelo = window.buildScene(THREE);
    escena.add(modelo);
    const ambiente = modelo.userData.animar; // rama de la planta, vapor y parpadeo de la pantalla

    /* ---------- Luz ---------- */
    const rgb = function (r, g, b) { return new THREE.Color().setRGB(r, g, b); };
    // Cuarto en penumbra: estas dos luces bajan a la mitad (el modelo baja igual sus colores fijos)
    // para que resalte la luz neón de la pantalla, que viene en el modelo
    escena.add(new THREE.HemisphereLight(rgb(0.27, 0.32, 0.49), rgb(0.19, 0.23, 0.38), 0.5));
    const sol = new THREE.DirectionalLight(rgb(1, 0.94, 0.73), 0.72);
    sol.target.position.set(0, -0.5, -1);
    sol.position.set(0.86, 1.33, 1).normalize().multiplyScalar(20).add(sol.target.position);
    sol.castShadow = true;
    const sombra = window.matchMedia('(max-width: 767px)').matches ? 2048 : 4096;
    sol.shadow.mapSize.set(sombra, sombra);
    Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: 1, far: 45 });
    sol.shadow.bias = -0.0004;
    sol.shadow.normalBias = 0.012;
    sol.shadow.radius = 1.5;
    escena.add(sol, sol.target);

    /* ---------- Cámara y encuadre ---------- */
    const DIST = 25, W = 1152, H = 922; // tamaño de la ilustración original
    // Alto de la ilustración que siempre se ve. Con 800 llega hasta debajo de la mesa y el modelo
    // se ve más grande en pantallas horizontales; con 922 siempre se ven también las zapatillas.
    const ALTO_VISIBLE = 800;
    const PIE_MESA = 1015; // hasta aquí llegan las patas del escritorio: si hay espacio, se centra contándolas
    const INCLINACION = Math.atan((461 - 270) / 2500);
    const camara = new THREE.PerspectiveCamera(21, 1, 0.5, 150);
    // Al girar, la cámara también se acerca al centro de los objetos. De frente no cambia nada.
    const centroGiro = new THREE.Vector3(0, -0.2, -0.6), centro = new THREE.Vector3();
    const vista = { x: 0, y: 0, destinoX: 0, destinoY: 0 };

    function dibujar() {
      const giro = Math.min(1, Math.hypot(vista.x, vista.y) / 0.6);
      centro.copy(centroGiro).multiplyScalar(giro);
      const alto = INCLINACION + vista.y;
      camara.position.set(
        Math.sin(vista.x) * Math.cos(alto),
        Math.sin(alto),
        Math.cos(vista.x) * Math.cos(alto)
      ).multiplyScalar(DIST).add(centro);
      camara.lookAt(centro);
      render.render(escena, camara);
    }

    function ajustarTamano() {
      const ancho = Math.max(lienzo.clientWidth, 1), alto = Math.max(lienzo.clientHeight, 1);
      const margen = parseFloat(getComputedStyle(seccion).getPropertyValue('--margen-menu')) || 0;
      const util = Math.max(alto - margen, 1);
      // Escala: píxeles de pantalla por cada píxel de la ilustración.
      const escala = Math.min(ancho / W, util / ALTO_VISIBLE);
      // Si sobra alto (celular) se centra; si falta, solo se recorta lo que está debajo de la mesa.
      const arriba = margen + Math.max(0, util - PIE_MESA * escala) / 2;
      camara.aspect = ancho / alto;
      camara.fov = THREE.MathUtils.radToDeg(2 * Math.atan(alto / (2 * escala * DIST * 100)));
      render.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      render.setSize(ancho, alto, false);
      camara.setViewOffset(ancho, alto, 0, alto / 2 - (arriba + H / 2 * escala), ancho, alto);
      dibujar();
    }

    /* ---------- Animación: giro suave de la cámara y movimiento del ambiente ---------- */
    // El ambiente se mueve solo si la escena está en pantalla, la pestaña está visible
    // y el usuario no pidió reducir el movimiento. Si no, solo se dibuja cuando gira la cámara.
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cuadro = 0, anterior = 0, enPantalla = true, cuadros = 0;
    const vivo = function () { return !!ambiente && !quieto.matches && enPantalla && !document.hidden; };

    function paso(ahora) {
      cuadro = 0;
      const dt = Math.min((ahora - anterior) / 1000, 0.05);
      anterior = ahora;
      const suave = 1 - Math.exp(-dt * 9);
      vista.x += (vista.destinoX - vista.x) * suave;
      vista.y += (vista.destinoY - vista.y) * suave;
      const falta = Math.abs(vista.destinoX - vista.x) + Math.abs(vista.destinoY - vista.y);
      if (falta < 0.0005) {
        vista.x = vista.destinoX;
        vista.y = vista.destinoY;
      }
      const animado = vivo();
      if (animado) {
        ambiente(ahora / 1000);
        if (++cuadros % 4 === 0) render.shadowMap.needsUpdate = true; // la sombra de las hojas sigue a la rama
      }
      dibujar();
      if (animado || falta >= 0.0005) cuadro = requestAnimationFrame(paso);
    }
    function arrancar() {
      if (cuadro) return;
      anterior = performance.now();
      cuadro = requestAnimationFrame(paso);
    }
    function mover(x, y) {
      vista.destinoX = THREE.MathUtils.clamp(x, -1.2, 1.2);
      vista.destinoY = THREE.MathUtils.clamp(y, -0.05, 0.6);
      if (quieto.matches) {
        vista.x = vista.destinoX;
        vista.y = vista.destinoY;
        dibujar();
      } else {
        arrancar();
      }
    }
    new IntersectionObserver(function (entradas) {
      enPantalla = entradas[0].isIntersecting;
      if (enPantalla) arrancar();
    }).observe(seccion);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) arrancar(); });
    if (quieto.addEventListener) quieto.addEventListener('change', arrancar);

    /* ---------- Mouse y pantalla táctil ---------- */
    let arrastre = null;
    lienzo.addEventListener('pointerdown', function (e) {
      if (arrastre || (e.pointerType === 'mouse' && e.button !== 0)) return;
      arrastre = { id: e.pointerId, x: e.clientX, y: e.clientY, vx: vista.destinoX, vy: vista.destinoY };
      lienzo.setPointerCapture(e.pointerId);
      seccion.classList.add('arrastrando');
    });
    lienzo.addEventListener('pointermove', function (e) {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      mover(arrastre.vx - (e.clientX - arrastre.x) * 0.005, arrastre.vy + (e.clientY - arrastre.y) * 0.003);
    });
    function soltar(e) {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      arrastre = null;
      seccion.classList.remove('arrastrando');
    }
    lienzo.addEventListener('pointerup', soltar);
    lienzo.addEventListener('pointercancel', soltar);
    lienzo.addEventListener('dblclick', function () { mover(0, 0); });

    // Si el navegador libera la memoria gráfica, se vuelve a dibujar al recuperarla.
    lienzo.addEventListener('webglcontextrestored', function () {
      render.shadowMap.needsUpdate = true;
      dibujar();
    });

    new ResizeObserver(ajustarTamano).observe(lienzo);
    ajustarTamano();
    seccion.classList.add('lista');
    arrancar();
  }
})();
