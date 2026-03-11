const listItems = document.querySelectorAll('.navigation .list');
const indicator = document.querySelector('.indicator');

/**
 * Función que mueve el indicador wave al pasar el mouse.
 */
function handleMove() {
    listItems.forEach((item) => item.classList.remove('active'));
    this.classList.add('active');
    
    // Cambia el color del neón según el atributo data-color
    const activeColor = this.getAttribute('data-color');
    indicator.style.background = activeColor;
    indicator.style.boxShadow = `0 0 25px ${activeColor}`;
}

// Aplicamos el evento mouseover para una sensación ultra fluida
listItems.forEach((item) => {
    item.addEventListener('mouseover', handleMove);
});

console.log("Magic UI Ultra Crystal v4: Interfaz centrada y luminosa lista.");