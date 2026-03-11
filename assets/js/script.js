const listItems = document.querySelectorAll('.navigation .list');
const indicator = document.querySelector('.indicator');

/**
 * Actualiza el indicador y el estado activo al pasar el mouse
 */
function handleHover() {
    listItems.forEach((item) => item.classList.remove('active'));
    this.classList.add('active');
    
    // Obtener el color definido en el HTML y aplicarlo al indicador
    const newColor = this.getAttribute('data-color');
    indicator.style.background = newColor;
    indicator.style.boxShadow = `0 0 25px ${newColor}`;
}

// Escuchar el evento de hover para el efecto "de corrido"
listItems.forEach((item) => {
    item.addEventListener('mouseover', handleHover);
});

console.log("Magic UI Suite: Cargado con footer y centrado profesional.");