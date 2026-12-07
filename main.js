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
    "Diseñador gráfico con más de 9 años de experiencia en impresión, empaques, rotulación, identidad de marca y branding comercial.",
    "Desde hace más de 2 años me formo en desarrollo web: completé el bootcamp de 4Geeks Academy y el certificado en Desarrollo Web de la Universidad Santa María La Antigua de Panamá.",
    "Hoy trabajo con React, Node.js, SQL y HTML, e integro la inteligencia artificial para agilizar el desarrollo. Uno criterio visual y código para crear productos que se ven bien y funcionan."
];

var herramientas = {
    ai: { img: 'ai-color.png', fondo: '#F7941D', color: '#0F0F11',
        texto: "Más de 9 años creando logotipos, identidades de marca, ilustración vectorial, empaques y material publicitario para impresión y medios digitales." },
    ps: { img: 'ps-color.png', fondo: '#001C34', color: '#ffffff',
        texto: "Retoque fotográfico, composición y piezas visuales para publicidad, redes sociales y web, con el ojo de quien lleva años preparando archivos para producción." },
    react: { img: 'react-color.svg', fondo: '#20232A', color: '#ffffff',
        texto: "Construyo interfaces con React a partir de componentes reutilizables, conectadas a APIs propias con Node.js y bases de datos SQL." },
    html: { img: 'html-color.png', fondo: '#E14F26', color: '#ffffff',
        texto: "Maquetación semántica y accesible: la base de cada proyecto web que diseño y desarrollo." },
    css: { img: 'css-color.png', fondo: '#1B73B8', color: '#ffffff',
        texto: "Llevo mi experiencia en diseño al navegador: layouts con Flexbox y Grid, diseño responsive y animaciones cuidadas." },
    js: { img: 'js-color.png', fondo: '#F2E529', color: '#0F0F11',
        texto: "JavaScript es el centro de mi trabajo, del navegador a Node.js. Uso inteligencia artificial para agilizar la escritura, las pruebas y la depuración del código." }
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






