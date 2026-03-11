const listItems = document.querySelectorAll('.navigation .list');
const indicator = document.querySelector('.indicator');

/**
 * Gestiona el movimiento del indicador wave al pasar el mouse.
 */
function handleMove() {
    listItems.forEach((item) => item.classList.remove('active'));
    this.classList.add('active');
    
    // Cambia el color del neón según el atributo data-color del HTML
    const activeColor = this.getAttribute('data-color');
    indicator.style.background = activeColor;
    indicator.style.boxShadow = `0 0 25px ${activeColor}`;
}

// Activa la interactividad 'mouseover' solicitada
listItems.forEach((item) => {
    item.addEventListener('mouseover', handleMove);
});

console.log("Magic UI Ultra Crystal v3: Finalizada.");