document.querySelector('body').addEventListener('mousemove', eyeball);

function eyeball()
{
    const eye = document.querySelectorAll('.eye');
    eye.forEach(function(eye){
        let x = (eye.getBoundingClientRect().left) + (eye.clientWidth / 2);
        let y = (eye.getBoundingClientRect().top) + (eye.clientHeight / 2);
    

    let radian = Math.atan2(event.pageX - x, event.pageY - y);
    let rotation = (radian * (180 / Math.PI) * -1) + 270;
    eye.style.transform = "rotate("+rotation+"deg)"

    })};


const ham = document.querySelector('.ham');
const enlaces = document.querySelector('.enlaces-menu');
const icons = document.querySelector('.icons-conten');
const barras = document.querySelectorAll('.ham span');

ham.addEventListener('click', ()=> {
    enlaces.classList.toggle('active');
    icons.classList.toggle('active');
    barras.forEach(function (child) { child.classList.toggle('animado'); });
});

var btnAbrirPopup1 = document.getElementById('btnAbrirPopup1'),
    btnAbrirPopup2 = document.getElementById('btnAbrirPopup2'),
    btnAbrirPopup3 = document.getElementById('btnAbrirPopup3'),
    btnAbrirPopup4 = document.getElementById('btnAbrirPopup4'),
    btnAbrirPopup5 = document.getElementById('btnAbrirPopup5'),
    btnAbrirPopup6 = document.getElementById('btnAbrirPopup6'),
    overlayLogos1 = document.getElementById('overlay-logos1'),
    overlayLogos2 = document.getElementById('overlay-logos2'),
    overlayLogos3 = document.getElementById('overlay-logos3'),
    overlayLogos4 = document.getElementById('overlay-logos4'),
    overlayLogos5 = document.getElementById('overlay-logos5'),
    overlayLogos6 = document.getElementById('overlay-logos6'),
    popup1 = document.getElementById('popup1'),
    popup2 = document.getElementById('popup2'),
    popup3 = document.getElementById('popup3'),
    popup4 = document.getElementById('popup4'),
    popup5 = document.getElementById('popup5'),
    popup6 = document.getElementById('popup6'),
    btnCerrarPopup1 = document.getElementById('btn-cerrar-popup1'),
    btnCerrarPopup2 = document.getElementById('btn-cerrar-popup2'),
    btnCerrarPopup3 = document.getElementById('btn-cerrar-popup3'),
    btnCerrarPopup4 = document.getElementById('btn-cerrar-popup4'),
    btnCerrarPopup5 = document.getElementById('btn-cerrar-popup5'),
    btnCerrarPopup6 = document.getElementById('btn-cerrar-popup6');

    btnAbrirPopup1.addEventListener('click', function(){
        overlayLogos1.classList.add('active');
        popup1.classList.add('active');
    });

    btnCerrarPopup1.addEventListener('click', function(){
        overlayLogos1.classList.remove('active');
        popup1.classList.remove('active');
    });

    btnAbrirPopup2.addEventListener('click', function(){
        overlayLogos2.classList.add('active');
        popup2.classList.add('active');
    });

    btnCerrarPopup2.addEventListener('click', function(){
        overlayLogos2.classList.remove('active');
        popup2.classList.remove('active');
    });

    btnAbrirPopup3.addEventListener('click', function(){
        overlayLogos3.classList.add('active');
        popup3.classList.add('active');
    });

    btnCerrarPopup3.addEventListener('click', function(){
        overlayLogos3.classList.remove('active');
        popup3.classList.remove('active');
    });

    btnAbrirPopup4.addEventListener('click', function(){
        overlayLogos4.classList.add('active');
        popup4.classList.add('active');
    });

    btnCerrarPopup4.addEventListener('click', function(){
        overlayLogos4.classList.remove('active');
        popup4.classList.remove('active');
    });

    btnAbrirPopup5.addEventListener('click', function(){
        overlayLogos5.classList.add('active');
        popup5.classList.add('active');
    });

    btnCerrarPopup5.addEventListener('click', function(){
        overlayLogos5.classList.remove('active');
        popup5.classList.remove('active');
    });

    btnAbrirPopup6.addEventListener('click', function(){
        overlayLogos6.classList.add('active');
        popup6.classList.add('active');
    });

    btnCerrarPopup6.addEventListener('click', function(){
        overlayLogos6.classList.remove('active');
        popup6.classList.remove('active');
    });


