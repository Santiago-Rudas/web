/*
  ESCRITORIO 3D DE LA PORTADA
  ---------------------------
  Muestra en la sección #escena3d el modelo de escritorio3d-modelo.js.
  De frente usa la misma cámara que la ilustración original (1152 x 922 px), con luz de habitación real:
  sol cálido que hace sombras, claridad que rebota en las paredes y el brillo tenue de la pantalla.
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
    const FONDO = '#8d8074'; // el color de la pared en sombra
    const render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true });
    render.outputEncoding = THREE.sRGBEncoding;
    render.toneMapping = THREE.ACESFilmicToneMapping; // las luces fuertes se suavizan como en una foto
    render.toneMappingExposure = 0.72;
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
    // Luz de una habitación real: un entorno con ventanales, techo y paredes da la claridad que rebota
    // por todas partes, y el sol de la tarde entra por delante a la derecha y hace las sombras.
    (function () {
      const cuarto = new THREE.Scene();
      const panel = function (color, fuerza, ancho, alto, x, y, z) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(ancho, alto),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(color).convertSRGBToLinear().multiplyScalar(fuerza), side: THREE.DoubleSide }));
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        cuarto.add(m);
      };
      const lado = function (color, fuerza) {
        return new THREE.MeshBasicMaterial({ color: new THREE.Color(color).convertSRGBToLinear().multiplyScalar(fuerza), side: THREE.BackSide });
      };
      // derecha, izquierda, techo, piso, frente, fondo
      cuarto.add(new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), [
        lado('#e6d8cc', 0.34), lado('#c3c4d2', 0.16), lado('#f0e8e4', 0.4), lado('#9c7458', 0.2), lado('#cfc8c8', 0.22), lado('#c4bfc6', 0.2)]));
      panel('#fff1dc', 7, 6, 5, 7.5, 2.5, 7); // ventanal por donde entra el sol
      panel('#bcd8ff', 3, 4, 5, 6, 2, -9.4); // la ventana que se ve al fondo
      panel('#cfe0ff', 1.4, 4, 5, -9.4, 2, 4); // claridad fría del otro lado
      const pm = new THREE.PMREMGenerator(render);
      escena.environment = pm.fromScene(cuarto, 0.03).texture;
      pm.dispose();
    })();
    const sol = new THREE.SpotLight(new THREE.Color('#ffdab4').convertSRGBToLinear(), 3.6, 0, 0.4, 1, 0);
    sol.target.position.set(0, -0.5, -0.5);
    sol.position.set(0.95, 1.05, 1.1).normalize().multiplyScalar(20).add(sol.target.position);
    sol.castShadow = true;
    const celular = window.matchMedia('(max-width: 767px)').matches;
    sol.shadow.mapSize.set(celular ? 1536 : 2560, celular ? 1536 : 2560);
    Object.assign(sol.shadow.camera, { near: 8, far: 40 });
    sol.shadow.bias = -0.0006;
    sol.shadow.normalBias = 0.03;
    sol.shadow.radius = 3;
    escena.add(sol, sol.target);
    // Borde de luz fría que llega desde la ventana del fondo
    const cielo = new THREE.DirectionalLight(new THREE.Color('#a9ccff').convertSRGBToLinear(), 0.7);
    cielo.position.set(5, 4, -7);
    escena.add(cielo);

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
        if (++cuadros % (celular ? 10 : 4) === 0) render.shadowMap.needsUpdate = true; // la sombra de las hojas sigue a la rama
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
