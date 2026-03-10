const list = document.querySelectorAll('.list');
const indicator = document.querySelector('.indicator');

// Función para manejar el estado activo y el color neón dinámico
function activeLink() {
    list.forEach((item) => {
        item.classList.remove('active');
    });
    this.classList.add('active');
    
    // Obtener color dinámico y aplicarlo al indicador con Glow
    const newColor = this.getAttribute('data-color');
    indicator.style.background = newColor;
    indicator.style.boxShadow = `0 0 30px ${newColor}`;
}

// Activar por Hover
list.forEach((item) => {
    item.addEventListener('mouseover', activeLink);
});

// Mensaje de éxito en consola
console.log("%c Magic Interactive App v3.0 - Online ", "background: #2dfc52; color: #000; font-weight: bold; padding: 5px;");