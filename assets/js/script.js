// Seleccionamos todos los elementos de la lista del menú inferior
const listItems = document.querySelectorAll('.navigation .list');
const indicator = document.querySelector('.indicator');

// Función para manejar el estado activo y el color neón dinámico
function activeHoverLink() {
    // Primero, removemos la clase 'active' de TODOS los elementos
    listItems.forEach((item) => {
        item.classList.remove('active');
    });
    // Luego, añadimos 'active' SOLO al elemento actual sobre el que está el mouse
    this.classList.add('active');
    
    // Obtener color dinámico y aplicarlo al indicador con Glow
    let newColor = this.getAttribute('data-color');
    indicator.style.background = newColor;
    indicator.style.boxShadow = `0 0 25px ${newColor}`;
}

// CAMBIO 2: Asignamos el evento 'mouseover' (pasar el mouse por encima)
// Esto crea el efecto "de corrido" al deslizar el puntero.
listItems.forEach((item) => {
    item.addEventListener('mouseover', activeHoverLink);
});

// Mensaje decorativo en consola
console.log("%c Magic Wave v2.0 - Ready ", "background: #2dfc52; color: #000; font-weight: bold; padding: 5px;");