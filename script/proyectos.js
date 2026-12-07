// Galería de proyectos conectada a GitHub.
//
// Para conectarla:
// 1. En index.html, escribe tu usuario de GitHub en data-github de la sección #proyectos.
// 2. En GitHub, agrega el topic "portafolio" a cada repositorio que quieras mostrar
//    (en el repositorio: About > ⚙ > Topics). Si ninguno lo tiene, se muestran los más recientes.
// 3. Opcional: en About pon una descripción y la URL del sitio publicado (aparece el botón "Ver sitio"),
//    y en Settings > Social preview sube una imagen de portada para la tarjeta.
//    Los demás topics del repositorio se muestran como etiquetas (por ejemplo react, nodejs, sql).
//
// Sin usuario configurado (o si GitHub no responde) se muestran tarjetas de "Próximamente".
(function () {
  const TOPIC = 'portafolio';
  const MAXIMO = 6;
  const CACHE_MIN = 30; // GitHub permite 60 consultas por hora sin token: se guarda la respuesta un rato

  const seccion = document.getElementById('proyectos');
  if (!seccion) return;
  const galeria = document.getElementById('proyectos-galeria');
  const verTodo = document.getElementById('proyectos-mas');

  const el = (tag, clase, texto) => {
    const e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  };
  // "mi-app_tienda" -> "Mi app tienda"
  const titulo = nombre => {
    const t = nombre.replace(/[-_]+/g, ' ').trim();
    return t.charAt(0).toUpperCase() + t.slice(1);
  };

  function tarjeta(repo, usuario) {
    const art = el('article', 'proyecto');

    const portada = el('div', 'proyecto-portada');
    const img = el('img');
    img.src = 'https://opengraph.githubassets.com/1/' + usuario + '/' + repo.name;
    img.alt = 'Vista previa de ' + titulo(repo.name);
    img.loading = 'lazy';
    img.onerror = () => { img.remove(); portada.classList.add('sin-imagen'); portada.textContent = titulo(repo.name).charAt(0); };
    portada.appendChild(img);
    art.appendChild(portada);

    const cuerpo = el('div', 'proyecto-cuerpo');
    cuerpo.appendChild(el('h3', 'proyecto-titulo', titulo(repo.name)));
    cuerpo.appendChild(el('p', 'proyecto-descripcion', repo.description || 'Proyecto de desarrollo web.'));

    const etiquetas = el('ul', 'proyecto-etiquetas');
    const tags = (repo.topics || []).filter(t => t !== TOPIC);
    if (!tags.length && repo.language) tags.push(repo.language);
    tags.slice(0, 5).forEach(t => etiquetas.appendChild(el('li', '', t)));
    cuerpo.appendChild(etiquetas);

    const enlaces = el('div', 'proyecto-enlaces');
    const enlace = (href, texto, clase) => {
      const a = el('a', 'proyecto-boton ' + clase, texto);
      a.href = href; a.target = '_blank'; a.rel = 'noopener';
      enlaces.appendChild(a);
    };
    if (repo.homepage) enlace(repo.homepage, 'Ver sitio', 'principal');
    enlace(repo.html_url, 'Código', 'secundario');
    cuerpo.appendChild(enlaces);

    art.appendChild(cuerpo);
    return art;
  }

  function proximamente() {
    galeria.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const art = el('article', 'proyecto vacio');
      const portada = el('div', 'proyecto-portada sin-imagen');
      portada.appendChild(el('ion-icon')).setAttribute('name', 'code-slash-outline');
      art.appendChild(portada);
      const cuerpo = el('div', 'proyecto-cuerpo');
      cuerpo.appendChild(el('h3', 'proyecto-titulo', 'Próximamente'));
      cuerpo.appendChild(el('p', 'proyecto-descripcion', 'Estoy preparando este espacio para mostrar mis proyectos de desarrollo web.'));
      art.appendChild(cuerpo);
      galeria.appendChild(art);
    }
    verTodo.hidden = true;
  }

  async function repositorios(usuario) {
    const clave = 'proyectos-github-' + usuario;
    try {
      const guardado = JSON.parse(sessionStorage.getItem(clave));
      if (guardado && Date.now() - guardado.t < CACHE_MIN * 60000) return guardado.datos;
    } catch (e) { /* sin caché */ }
    const r = await fetch('https://api.github.com/users/' + encodeURIComponent(usuario) + '/repos?sort=updated&per_page=100',
      { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error('GitHub respondió ' + r.status);
    const datos = (await r.json()).map(({ name, description, html_url, homepage, topics, language, fork, archived, pushed_at }) =>
      ({ name, description, html_url, homepage, topics, language, fork, archived, pushed_at }));
    try { sessionStorage.setItem(clave, JSON.stringify({ t: Date.now(), datos })); } catch (e) { /* sin caché */ }
    return datos;
  }

  async function cargar(usuario) {
    if (!usuario) return proximamente();
    galeria.setAttribute('aria-busy', 'true');
    try {
      const propios = (await repositorios(usuario)).filter(r => !r.fork && !r.archived);
      const marcados = propios.filter(r => (r.topics || []).includes(TOPIC));
      const lista = (marcados.length ? marcados : propios).slice(0, MAXIMO);
      if (!lista.length) return proximamente();
      galeria.innerHTML = '';
      lista.forEach(r => galeria.appendChild(tarjeta(r, usuario)));
      verTodo.href = 'https://github.com/' + encodeURIComponent(usuario) + '?tab=repositories';
      verTodo.hidden = false;
    } catch (e) {
      console.warn('No se pudieron cargar los proyectos de GitHub:', e);
      proximamente();
    } finally {
      galeria.removeAttribute('aria-busy');
    }
  }

  cargar(seccion.dataset.github.trim());
})();
