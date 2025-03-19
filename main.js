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



function activarAi()
{
    divContent.innerHTML= '';
    //crea elemento img
    var imagenAi = document.createElement('img');
    imagenAi.src = 'imagenes/logos-software/ai-color.png'
    var textAi = document.createElement('p');
    textAi.textContent = "Como diseñador gráfico en Adobe Illustrator, destacó en la creación de logotipos, ilustraciones, arte vectorial, y diseño de materiales promocionales como flyers y tarjetas de presentación. Mi habilidad se extiende al diseño de envases, camisetas y elementos gráficos para sitios web.";
    textAi.style.color = '#0F0F11';
    divPerfil.style.backgroundColor = '#F7941D';
    divContent.appendChild(imagenAi);
    divContent.appendChild(textAi);
}

function activarPs()
{
    divContent.innerHTML= '';
        
    //crea elemento img
    var imagenPs = document.createElement('img');
    imagenPs.src = 'imagenes/logos-software/ps-color.png';

    var textPs = document.createElement('p');
    textPs.textContent = "Con experiencia en Adobe Photoshop, en la creación y manipulación de imágenes, abordando diversas áreas como retoque fotográfico, composición visual y diseño de elementos gráficos para aplicaciones variadas. Mis habilidades se extienden desde la edición avanzada de fotografías hasta la creación de composiciones visuales impactantes para publicidad, redes sociales y proyectos multimedia.";

    
    textPs.style.color = '#ffffff';

    divPerfil.style.backgroundColor = '#001C34';

    divContent.appendChild(imagenPs);
    divContent.appendChild(textPs);

}

function activarAe()
{
    divContent.innerHTML= '';
        
    //crea elemento img
    var imagenAe = document.createElement('img');
    imagenAe.src = 'imagenes/logos-software/ae-color.png';

    var textAe = document.createElement('p');
    textAe.textContent = "He desarrollado habilidades en la creación y manipulación de elementos visuales, abordando diversas áreas como animación, efectos especiales y diseño de gráficos en movimiento para aplicaciones variadas.";

    
    textAe.style.color = '#ffffff';

    divPerfil.style.backgroundColor = '#11005C';

    divContent.appendChild(imagenAe);
    divContent.appendChild(textAe);

}

function activarHtml()
{
    divContent.innerHTML= '';
        
    //crea elemento img
    var imagenHtml = document.createElement('img');
    imagenHtml.src = 'imagenes/logos-software/html-color.png';

    var textHtml = document.createElement('p');
    textHtml.textContent = "Como diseñador gráfico, me atrajo el fascinante mundo del diseño de páginas web y decidí aventurarme en la programación, fusionando mis habilidades en diseño y maquetación web.";

    
    textHtml.style.color = '#ffffff';

    divPerfil.style.backgroundColor = '#E14F26';

    divContent.appendChild(imagenHtml);
    divContent.appendChild(textHtml);

}

function activarCss()
{
    divContent.innerHTML= '';
        
    //crea elemento img
    var imagenCss = document.createElement('img');
    imagenCss.src = 'imagenes/logos-software/css-color.png';

    var textCss = document.createElement('p');
    textCss.textContent = "Aprender CSS ha sido una de las experiencias más gratificantes para mí. Combinar esta habilidad con mi destreza en diseño se siente orgánico y natural. Espero poder maximizar mis habilidades y ofrecer proyectos de alta calidad visual.";

    
    textCss.style.color = '#ffffff';

    divPerfil.style.backgroundColor = '#1B73B8';

    divContent.appendChild(imagenCss);
    divContent.appendChild(textCss);

}

function activarJs()
{;
    divContent.innerHTML= '';
        
    //crea elemento img
    var imagenJs = document.createElement('img');
    imagenJs.src = 'imagenes/logos-software/js-color.png';

    var textJs = document.createElement('p');
    textJs.textContent = "Programador autodidacta en busca de abrirse camino en la industria. Estaré compartiendo los proyectos que realice en mi camino hacia la excelencia, con el objetivo de convertirme en el mejor en mi campo del programador.diseñador y programador ";
    
    
    textJs.style.color = '#0F0F11';

    divPerfil.style.backgroundColor = '#F2E529';

    divContent.appendChild(imagenJs);
    divContent.appendChild(textJs);

}

function activarPerfil()
{
    divContent.innerHTML= '';

    var rutaAlArchivo = 'ruta/al/archivo/archivo.txt';

    var textuserOne = document.createElement('p');
    textuserOne.textContent = "Soy un diseñador gráfico autodidacta con más de 7 años de experiencia en la industria gráfica, empezando en diseño para impresión, paquetería y rotulaciones tanto para interiores como exteriores. A lo largo de mi trayectoria, he ampliado mi experiencia hacia áreas como la creación de logotipos, marcas, branding y diseño gráfico comercial.";

    var textuserTwo = document.createElement('p');
    textuserTwo.textContent = "Mi compromiso constante con el aprendizaje y la mejora ha sido un motor que ha ampliado mi camino profesional. La curiosidad y la búsqueda de la excelencia me abrieron un camino al diseño de páginas web, fusionando mis habilidades en diseño gráfico, branding y desarrollo web.";

    var textuserThree = document.createElement('p');
    textuserThree.textContent = "Mi enfoque es ofrecer soluciones gráficas integrales, fusionando la estética visual con la funcionalidad web, para proporcionar a mis clientes productos que no solo destacan visualmente, sino que también cumplen con los objetivos comerciales de manera efectiva. Estoy comprometido con la excelencia y la innovación constante en cada proyecto que emprendo.";

    textuserOne.style.color = '#ffffff';
    textuserTwo.style.color = '#ffffff';
    textuserThree.style.color = '#ffffff';

    divPerfil.style.backgroundColor = '#0F0F11';

        divContent.appendChild(textuserOne);
        divContent.appendChild(textuserTwo);
        divContent.appendChild(textuserThree);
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






