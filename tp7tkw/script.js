const imagen = document.querySelector('.imagen-seguimiento');
const body = document.querySelector('body');
let mousePresionado = false;

// Evento cuando se presiona el mouse
body.addEventListener('mousedown', () => {
    mousePresionado = true;
});

// Evento cuando se suelta el mouse
body.addEventListener('mouseup', () => {
    mousePresionado = false;
});

// Evento cuando el mouse se mueve
body.addEventListener('mousemove', (evento) => {
    if (mousePresionado) {
        imagen.style.top = evento.clientY + 'px';
        imagen.style.left = evento.clientX + 'px';
    }
});

