# Franelas Mundial 2026 ⚽👕

Proyecto desarrollado como parte del curso de Nivelación Fullstack en la **UNET**. Esta aplicación es una SPA (Single Page Application) enfocada en la comercialización de indumentaria deportiva con un diseño estético moderno y funcional.

## 🚀 Características Técnicas

* **Persistencia de Datos:** Uso de `localStorage` para guardar el presupuesto del usuario, con carga automática al iniciar la sesión (`window.onload`).
* **Arquitectura de Interfaz:** Diseño responsivo basado en CSS Grid y Flexbox, optimizado para dispositivos móviles.
* **Interactividad Avanzada:** Implementación de la API de Canvas para visualización dinámica de datos financieros.
* **Consumo de API:** Integración de `Fetch API` con manejo asíncrono (`async/await`) y renderizado directo en el DOM.
* **Código Defensivo:** Uso de `Event Delegation` y selectores jerárquicos `.closest()` para garantizar la robustez del código frente a cambios en el HTML.
* **Accesibilidad:** Cumplimiento de estándares mediante etiquetas semánticas (`<main>`, `<nav>`, `<header>`) y atributos ARIA.

## 🛠️ Tecnologías Utilizadas

* **Frontend:** HTML5, CSS3.
* **Lógica:** JavaScript (ES6+).
* **APIs del Navegador:** `Geolocation`, `Web Storage`, `Canvas API`, `Fetch API`.

## 📦 Estructura del Proyecto

```text
/
├── index.html       # Estructura semántica de la página.
├── style.css        # Estilos modernos, temas claro/oscuro y diseño responsivo.
├── app.js           # Lógica de negocio, consumo de API y persistencia.
└── README.md        # Documentación del proyecto.