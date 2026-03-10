// --- Lógica de la Navegación Inferior (Active on Hover) ---
const list = document.querySelectorAll('.list');
const indicator = document.querySelector('.indicator');

function activeLink() {
    // Quita la clase 'active' de todos
    list.forEach((item) => item.classList.remove('active'));
    // La añade al elemento actual
    this.classList.add('active');
    
    // Cambio dinámico de color del indicador
    let newColor = this.getAttribute('data-color');
    indicator.style.background = newColor;
    indicator.style.boxShadow = `0 0 20px ${newColor}`;
}

// Escuchar el evento de pasar el mouse
list.forEach((item) => {
    item.addEventListener('mouseover', activeLink);
});

// --- Animación de entrada suave para el Título ---
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.animate-fade-in');
    header.style.opacity = '0';
    header.style.transform = 'translateY(-20px)';
    header.style.transition = 'all 1s ease-out';
    
    setTimeout(() => {
        header.style.opacity = '1';
        header.style.transform = 'translateY(0)';
    }, 200);
});

console.log("%c Magic Suite Integrada - Cargada Correctamente ", "color: #2dfc52; font-weight: bold; font-size: 12px;");