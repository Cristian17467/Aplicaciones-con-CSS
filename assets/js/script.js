// --- Lógica de la Navegación Inferior (Active on Click) ---
const list = document.querySelectorAll('.navigation .list');

function activeLink() {
    list.forEach((item) => {
        item.classList.remove('active');
    });
    this.classList.add('active');
}

// Escuchar el evento de click (como en el original)
list.forEach((item) => {
    item.addEventListener('click', activeLink);
});

// Mensaje decorativo en consola
console.log("%c Magic Suite Final - Ready ", "background: #2dfc52; color: #000; font-weight: bold; padding: 5px;");