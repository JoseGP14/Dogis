/**
 * mainMenu.jsx
 * Punto de entrada de React: conecta el componente Menu con Menu.html.
 */
import React from 'react';
import ReactDOM from 'react-dom/client'; // Permite dibujar React en la página
import Menu from './Menu.jsx';           // Componente con las tarjetas

// Busca en Menu.html el <div id="react-menu">
const contenedor = document.getElementById('react-menu');

// Solo dibuja si el contenedor existe (evita errores en otras páginas)
if (contenedor) {
    ReactDOM.createRoot(contenedor).render(
        // StrictMode ayuda a detectar problemas durante el desarrollo
        <React.StrictMode>
            <Menu />
        </React.StrictMode>
    );
}
