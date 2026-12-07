const list = document.querySelectorAll(".list");

function activeLink()
{
    list.forEach((item) =>
    item.classList.remove('active'));
    this.classList.add('active');
}

list.forEach((item) =>
item.addEventListener('click', activeLink));

//BOTONES PERFIL//
var divPerfil = document.getElementById('div-perfil');
var divContent = document.getElementById('div-info-conten');
var perfilText = document.getElementById('perfil-text');



// Textos de la presentación: perfil y cada herramienta
var textoPerfil = [
    "Diseñador gráfico con más de 9 años de experiencia en la industria, especializado en identidad de marca, branding comercial, empaques, impresión y rotulación para interiores y exteriores. He acompañado a empresas y emprendedores desde la idea hasta la pieza final, cuidando cada detalle de producción.",
    "Desde hace más de 2 años me formo en desarrollo web. Completé el bootcamp de 4Geeks Academy y el certificado en Desarrollo Web de la Universidad Santa María La Antigua de Panamá, donde consolidé las bases del desarrollo front end y back end.",
    "Hoy trabajo con React, Node.js, SQL y HTML, e integro la inteligencia artificial en mi flujo de trabajo para agilizar el desarrollo. Mi diferencial es unir criterio visual y código: construyo productos digitales que comunican la marca con claridad y funcionan de forma sólida."
];

var herramientas = {
    react: { img: 'react-color.svg', fondo: '#20232A', color: '#ffffff',
        texto: "Desarrollo interfaces con React basadas en componentes reutilizables, manejo de estado y rutas, cuidando que el diseño se traduzca fielmente a la pantalla. Conecto el front end con APIs propias construidas en Node.js y bases de datos SQL para crear aplicaciones completas." },
    htmlcss: { img: ['html-color.png', 'css-color.png'], fondo: 'linear-gradient(135deg, #E14F26 0%, #1B73B8 60%)', color: '#ffffff',
        texto: "Construyo la base de cada proyecto con HTML semántico y accesible, y llevo mi experiencia en diseño al navegador con CSS: layouts en Flexbox y Grid, diseño responsive y animaciones cuidadas. El resultado son sitios bien estructurados, fáciles de mantener y fieles a la tipografía, el color y el espaciado de cada marca." },
    js: { img: 'js-color.png', fondo: '#F2E529', color: '#0F0F11',
        texto: "JavaScript es el centro de mi trabajo, del navegador al servidor con Node.js. Integro herramientas de inteligencia artificial en el proceso de desarrollo para agilizar la escritura de código, las pruebas y la depuración, sin perder el control sobre la calidad del resultado." },
    aips: { img: ['ai-color.png', 'ps-color.png'], fondo: 'linear-gradient(135deg, #F7941D 0%, #001C34 55%)', color: '#ffffff',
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
    texto.style.color = h.color;
    divPerfil.style.background = h.fondo;
    divContent.appendChild(logos);
    divContent.appendChild(texto);
}

function activarReact() { mostrarHerramienta('react'); }
function activarHtmlCss() { mostrarHerramienta('htmlcss'); }
function activarJs() { mostrarHerramienta('js'); }
function activarAiPs() { mostrarHerramienta('aips'); }

function activarPerfil()
{
    divContent.innerHTML = '';
    divPerfil.style.background = '#0F0F11';
    textoPerfil.forEach(function (t) {
        var p = document.createElement('p');
        p.textContent = t;
        p.style.color = '#ffffff';
        divContent.appendChild(p);
    });
}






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






