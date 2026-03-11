const listItems = document.querySelectorAll('.navigation .list');
const indicator = document.querySelector('.indicator');

/**
 * Función para actualizar el estado visual del menú inferior
 * al pasar el mouse (hover corrido)
 */
function handleMove() {
    // Quitamos la clase active de todos para que el hover mande
    listItems.forEach((item) => item.classList.remove('active'));
    this.classList.add('active');
    
    // Cambiamos el color neón del indicador según el atributo data-color
    const newColor = this.getAttribute('data-color');
    indicator.style.background = newColor;
    indicator.style.boxShadow = `0 0 25px ${newColor}`;
}

// Escuchamos el evento mouseover para el efecto fluido
listItems.forEach((item) => {
    item.addEventListener('mouseover', handleMove);
});

console.log("Magic App: Distribución y efectos listos.");