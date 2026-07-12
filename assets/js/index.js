const botonPintar = document.querySelector("#botonPintar")
const botonColores = document.querySelector("#botonColores")
const botonCajas = document.querySelector("#botonCajas")

botonPintar.addEventListener('click', () => {
    window.location.href = 'assets/pages/pintar.html';
});

botonColores.addEventListener('click', () => {
    window.location.href = 'assets/pages/4-colores.html';
});

botonCajas.addEventListener('click', () => {
    window.location.href = 'assets/pages/cajas.html';
});