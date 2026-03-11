const listItems = document.querySelectorAll('.navigation .list');
const indicator = document.querySelector('.indicator');

/**
 * Función para actualizar el estado del menú inferior
 * al pasar el mouse por encima (hover fluido)
 */
function handleHover() {
    listItems.forEach((item) => item.classList.remove('active'));
    this.classList.add('active');
    
    // Obtener el color desde el atributo data-color del HTML
    const activeColor = this.getAttribute('data-color');
    indicator.style.background = activeColor;
    indicator.style.boxShadow = `0 0 25px ${activeColor}`;
}

// Escuchar el evento de mouseover para que el indicador se mueva "de corrido"
listItems.forEach((item) => {
    item.addEventListener('mouseover', handleHover);
});

console.log("Magic UI Master: Sistema cargado correctamente.");