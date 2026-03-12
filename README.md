# 🌟 Magic UI - Master Interactive Navigation

Este proyecto es una interfaz de usuario (UI) de vanguardia que implementa efectos avanzados de **Glassmorphism**, **iluminación neón persistente** y navegación orgánica. La pieza central es una esfera interactiva y un menú inferior con memoria de posición.

## ✨ Características Principales

* **Menú Wave con Memoria**: La barra de navegación inferior no vuelve al centro; se mantiene fija en el último icono seleccionado por el usuario.
* **Glassmorphism Coherente**: Tanto el menú central como el inferior comparten un diseño de cristal transparente con desenfoque (`backdrop-filter`).
* **Iconos Neón Constantes**: Los iconos del menú central poseen un resplandor luminoso individual y constante que resalta sobre el fondo oscuro.
* **Efecto de Recorte Realista**: El indicador del menú inferior utiliza una máscara de borde sólido para simular un hundimiento físico en la barra de cristal.
* **Navbar Premium**: Incluye un botón de contacto con efecto de "glow" al activarlo y una estructura totalmente responsiva.

## 🛠️ Tecnologías Utilizadas

* **HTML5 / CSS3 Avanzado**: Uso extensivo de variables (`:root`), Flexbox y animaciones Keyframes.
* **JavaScript Vanilla**: Lógica de interacción para la persistencia del estado `active`.
* **Bootstrap 5**: Maquetación y rejilla para asegurar el orden visual.
* **Iconografía**: Ionicons y FontAwesome para una estética moderna.

## 📁 Estructura del Proyecto

## text
* **/**
* **├── index.html          # Estructura principal y scripts de persistencia**
* **├── assets/**
* **│   ├── css/**
* **│   │   └── style.css   # Estilos de Glassmorphism, Neón y Wave Effect**
* **│   └── img/**
* **│       └── fondo.jpg   # Fondo de partículas/estelar personalizado**

## 🚀 Guía de Personalización
* **Ajustar el Brillo del Menú Central**
* **Si deseas cambiar la intensidad de los iconos luminosos, busca la clase .glow-item en el CSS:**

* **CSS**
* **.glow-item { box-shadow: 0 0 15px var(--clr); /* Aumenta el px para más brillo */ }**

## Modificar el Botón de Contacto
 * **Para cambiar el color del botón en el Navbar al tocarlo:**

## CSS
* **.glow-on-select:active {**
    * **box-shadow: 0 0 20px #TU_COLOR; /* Cambia el color del resplandor }**
## Transparencia Global
* **Puedes controlar el nivel de "cristal" en todo el sitio ajustando la variable --blur-val en el archivo CSS.**
* **____________________________________________________________________________________________________________**
* **Desarrollado por Tu Nombre | MAGIC LAB STUDIO © 2026.**