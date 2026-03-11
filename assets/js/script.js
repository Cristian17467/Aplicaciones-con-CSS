const listItems = document.querySelectorAll('.navigation .list');
const indicator = document.querySelector('.indicator');

function activateLink() {
    listItems.forEach((item) => item.classList.remove('active'));
    this.classList.add('active');
    
    // Cambiar color del indicador según data-color
    const color = this.getAttribute('data-color');
    indicator.style.background = color;
    indicator.style.boxShadow = `0 0 20px ${color}`;
}

// Al pasar el mouse se activa el efecto "de corrido"
listItems.forEach((item) => {
    item.addEventListener('mouseover', activateLink);
});