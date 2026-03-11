const listItems = document.querySelectorAll('.navigation .list');
const indicator = document.querySelector('.indicator');

/**
 * Función que mueve el indicador neón al pasar el mouse.
 * Esto recupera la interactividad de la versión anterior.
 */
function handleMove() {
    listItems.forEach((item) => item.classList.remove('active'));
    this.classList.add('active');
    
    // Cambiar color neón según el data-color definido en HTML
    const activeColor = this.getAttribute('data-color');
    indicator.style.background = activeColor;
    indicator.style.boxShadow = `0 0 30px ${activeColor}`;
}

// Aplicamos el evento a cada opción del menú inferior
listItems.forEach((item) => {
    item.addEventListener('mouseover', handleMove);
});

console.log("Magic UI Ultra Crystal v2: Navegación inferior reactiva y efectos de cristal aplicados.");