const listItems = document.querySelectorAll('.navigation .list');
const indicator = document.querySelector('.indicator');

/**
 * Gestiona el estado activo y el color del indicador neón
 */
function handleActive() {
    listItems.forEach((item) => item.classList.remove('active'));
    this.classList.add('active');
    
    // Cambiar color y brillo según el atributo del HTML
    const activeColor = this.getAttribute('data-color');
    indicator.style.background = activeColor;
    indicator.style.boxShadow = `0 0 25px ${activeColor}`;
}

// Activa el cambio al hacer clic
listItems.forEach((item) => {
    item.addEventListener('click', handleActive);
});

console.log("Magic UI Crystal Edition: Cargado.");