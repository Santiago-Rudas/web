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
    html: { img: 'html-color.png', fondo: '#E14F26', color: '#ffffff',
        texto: "Escribo HTML semántico y accesible como base de cada proyecto. Una estructura bien pensada mejora el posicionamiento en buscadores, facilita el mantenimiento y garantiza que el contenido llegue a todos los usuarios." },
    css: { img: 'css-color.png', fondo: '#1B73B8', color: '#ffffff',
        texto: "Llevo mi experiencia en diseño al navegador con layouts en Flexbox y Grid, diseño responsive y animaciones cuidadas. Mi formación visual me permite respetar la tipografía, el color y el espaciado de cada marca en cualquier tamaño de pantalla." },
    js: { img: 'js-color.png', fondo: '#F2E529', color: '#0F0F11',
        texto: "JavaScript es el centro de mi trabajo, del navegador al servidor con Node.js. Integro herramientas de inteligencia artificial en el proceso de desarrollo para agilizar la escritura de código, las pruebas y la depuración, sin perder el control sobre la calidad del resultado." },
    ai: { img: 'ai-color.png', fondo: '#F7941D', color: '#0F0F11',
        texto: "Más de 9 años de experiencia en Adobe Illustrator creando logotipos, sistemas de identidad visual, ilustración vectorial, empaques y material publicitario. Preparo artes finales listos para producción, tanto para impresión de gran formato como para medios digitales." },
    ps: { img: 'ps-color.png', fondo: '#001C34', color: '#ffffff',
        texto: "Dominio de Adobe Photoshop en retoque fotográfico, fotomontaje y composición de piezas para publicidad, redes sociales y sitios web. Optimizo cada imagen según su destino final, equilibrando calidad visual y rendimiento." }
};

function mostrarHerramienta(clave)
{
    var h = herramientas[clave];
    divContent.innerHTML = '';
    var imagen = document.createElement('img');
    imagen.src = 'imagenes/logos-software/' + h.img;
    imagen.alt = clave;
    var texto = document.createElement('p');
    texto.textContent = h.texto;
    texto.style.color = h.color;
    divPerfil.style.backgroundColor = h.fondo;
    divContent.appendChild(imagen);
    divContent.appendChild(texto);
}

function activarAi() { mostrarHerramienta('ai'); }
function activarPs() { mostrarHerramienta('ps'); }
function activarReact() { mostrarHerramienta('react'); }
function activarHtml() { mostrarHerramienta('html'); }
function activarCss() { mostrarHerramienta('css'); }
function activarJs() { mostrarHerramienta('js'); }

function activarPerfil()
{
    divContent.innerHTML = '';
    divPerfil.style.backgroundColor = '#0F0F11';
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






