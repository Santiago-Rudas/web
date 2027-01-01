// Marca en el menú la sección que se está viendo
const enlacesMenu = document.querySelectorAll('.navigation .list a');

const observadorMenu = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        enlacesMenu.forEach(function (enlace) {
            if (enlace.getAttribute('href') === '#' + entrada.target.id) {
                enlace.parentElement.classList.toggle('active', entrada.isIntersecting);
            }
        });
    });
}, { rootMargin: '-50% 0px -50% 0px' }); // cuenta la sección que cruza el centro de la pantalla

enlacesMenu.forEach(function (enlace) {
    observadorMenu.observe(document.querySelector(enlace.getAttribute('href')));
});

//BOTONES PERFIL//
var divContent = document.getElementById('div-info-conten');



// Textos de la presentación: perfil y cada herramienta
var textoPerfil = [
    "Diseñador gráfico con más de 9 años de experiencia en la industria, especializado en identidad de marca, branding comercial, empaques, impresión y rotulación para interiores y exteriores. He acompañado a empresas y emprendedores desde la idea hasta la pieza final, cuidando cada detalle de producción.",
    "Desde hace más de 2 años me formo en desarrollo web. Completé el bootcamp de 4Geeks Academy y el certificado en Desarrollo Web de la Universidad Santa María La Antigua de Panamá, donde consolidé las bases del desarrollo front end y back end.",
    "Hoy trabajo con React, Node.js, SQL y HTML, e integro la inteligencia artificial en mi flujo de trabajo para agilizar el desarrollo. Mi diferencial es unir criterio visual y código: construyo productos digitales que comunican la marca con claridad y funcionan de forma sólida."
];

var herramientas = {
    react: { img: 'react-color.svg',
        texto: "Desarrollo interfaces con React basadas en componentes reutilizables, manejo de estado y rutas, cuidando que el diseño se traduzca fielmente a la pantalla. Conecto el front end con APIs propias construidas en Node.js y bases de datos SQL para crear aplicaciones completas." },
    htmlcss: { img: ['html-color.png', 'css-color.png'],
        texto: "Construyo la base de cada proyecto con HTML semántico y accesible, y llevo mi experiencia en diseño al navegador con CSS: layouts en Flexbox y Grid, diseño responsive y animaciones cuidadas. El resultado son sitios bien estructurados, fáciles de mantener y fieles a la tipografía, el color y el espaciado de cada marca." },
    js: { img: 'js-color.png',
        texto: "JavaScript es el centro de mi trabajo, del navegador al servidor con Node.js. Integro herramientas de inteligencia artificial en el proceso de desarrollo para agilizar la escritura de código, las pruebas y la depuración, sin perder el control sobre la calidad del resultado." },
    aips: { img: ['ai-color.png', 'ps-color.png'],
        texto: "Más de 9 años de experiencia con Adobe Illustrator y Photoshop. En Illustrator creo logotipos, sistemas de identidad visual, ilustración vectorial y empaques; en Photoshop, retoque fotográfico, fotomontaje y piezas para publicidad, redes sociales y web. Preparo artes finales listos para producción, tanto para impresión como para medios digitales." }
};

function mostrarHerramienta(clave)
{
    var h = herramientas[clave];
    divContent.innerHTML = '';
    // Una o dos insignias (HTML · CSS y Ai · Ps van juntas)
    var logos = document.createElement('div');
    var archivos = [].concat(h.img);
    logos.className = archivos.length > 1 ? 'logos-par dos' : 'logos-par';
    archivos.forEach(function (archivo) {
        var imagen = document.createElement('img');
        imagen.src = 'imagenes/logos-software/' + archivo;
        imagen.alt = archivo.split('-')[0].toUpperCase();
        logos.appendChild(imagen);
    });
    var texto = document.createElement('p');
    texto.textContent = h.texto;
    divContent.appendChild(logos);
    divContent.appendChild(texto);
}

function mostrarPerfil()
{
    divContent.innerHTML = '';
    textoPerfil.forEach(function (t) {
        var p = document.createElement('p');
        p.textContent = t;
        divContent.appendChild(p);
    });
}

var botonesHerramienta = document.querySelectorAll('.boton-tool');

botonesHerramienta.forEach(function (boton) {
    boton.addEventListener('click', function () {
        botonesHerramienta.forEach(function (b) { b.classList.toggle('active', b === boton); });
        var clave = boton.dataset.herramienta;
        if (clave === 'perfil') mostrarPerfil();
        else mostrarHerramienta(clave);
    });
});

// LOGICA BOTON DE MENU PARA REDES

var abrirRedesMenu = document.getElementById("btnAbrirredes"),
cerrarRedesMenu = document.getElementById("btn-cerrar-redes"),
activarPestRedes = document.getElementById("overlay-redes");

abrirRedesMenu.addEventListener('click', function(){
    activarPestRedes.classList.add('active');
});

cerrarRedesMenu.addEventListener('click', function(){
    activarPestRedes.classList.remove('active');
});
