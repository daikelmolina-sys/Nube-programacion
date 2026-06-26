/**
 * PROYECTO: Tienda de Franelas Mundial 2026
 * Desarrollador: Daikel Molina
 * Revisión y Refactorización: Ajuste defensivo y arquitectónico integral.
 */

const formulario = document.getElementById('form-presupuesto');
const listaUbicacion = document.getElementById('ubicacion');
const btnToggleTheme = document.getElementById('toggle-theme');

/**
 * Evento cíclico de inicio. Carga la persistencia del almacenamiento
 * local de inmediato en la carga inicial (Solución al Hallazgo 3).
 */
window.onload = () => {
    // Inicialización de la geolocalización
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition((pos) => {
            listaUbicacion.innerText = `Lat: ${pos.coords.latitude.toFixed(2)}`;
        });
    }

    // Solución Hallazgo 3: Leer el almacenamiento local inmediatamente al arrancar
    const presupuestoPersistido = localStorage.getItem('presupuesto');
    if (presupuestoPersistido) {
        document.getElementById('monto').value = presupuestoPersistido;
        dibujarGraficoCanvas(presupuestoPersistido);
    } else {
        dibujarGraficoCanvas();
    }

    // Inicialización opcional del tema visual guardado
    const temaVisualGuardado = localStorage.getItem('tema_visual');
    if (temaVisualGuardado === 'claro') {
        document.body.setAttribute('data-theme', 'claro');
    }

    // Invocación activa de la API externa
    consumirAPI();
};

/**
 * Gestor del evento click para conmutar el tema claro u oscuro.
 */
btnToggleTheme.addEventListener('click', () => {
    const temaActual = document.body.getAttribute('data-theme');
    if (temaActual === 'claro') {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('tema_visual', 'oscuro');
    } else {
        document.body.setAttribute('data-theme', 'claro');
        localStorage.setItem('tema_visual', 'claro');
    }
});

/**
 * Gestor del formulario para guardar datos.
 */
formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    const monto = document.getElementById('monto').value;
    localStorage.setItem('presupuesto', monto);

    dibujarGraficoCanvas(monto);
    alert("Presupuesto guardado en el sistema.");
});

/**
 * Renderiza el gráfico financiero usando la API de Canvas.
 * @param {number|string} montoGuardado - Monto financiero.
 */
function dibujarGraficoCanvas(montoGuardado = 0) {
    const canvas = document.getElementById('graficoCanvas');
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(10, 10, 350, 40);

    ctx.fillStyle = "white";
    ctx.font = "16px 'Plus Jakarta Sans', sans-serif";

    if (montoGuardado > 0) {
        ctx.fillText(`Presupuesto actual: $${montoGuardado}`, 100, 35);
    } else {
        ctx.fillText("Estado del presupuesto", 100, 35);
    }
}

/**
 * Solución Hallazgo 4: Consumo ACTIVO de datos de red mediante mutación directa del DOM
 */
async function consumirAPI() {
    // Buscamos el elemento dentro de la función para asegurar que el DOM ya existe
    const contenedor = document.getElementById('api-content');

    // Verificación de seguridad (lógica defensiva)
    if (!contenedor) {
        console.warn("El elemento 'api-content' no se encontró en el DOM.");
        return;
    }

    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        const data = await res.json();
        contenedor.innerText = data.title;
    } catch (err) {
        contenedor.innerText = "Error al conectar con el servidor.";
    }
}

// Aseguramos que todo el DOM esté cargado antes de ejecutar nada
document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar persistencia
    const presupuesto = localStorage.getItem('presupuesto');
    if (presupuesto) document.getElementById('monto').value = presupuesto;

    // 2. Ejecutar funciones críticas
    consumirAPI();
    console.log("DOM listo y funciones ejecutadas.");
});

/**
 * Solución Hallazgo 4: Sanación de la travesía del DOM mediante delegación de eventos
 * y uso de .closest() para evitar el uso del frágil previousElementSibling.
 */
document.body.addEventListener('click', (e) => {
    // Verificamos si el clic ocurrió en un botón de compra
    if (e.target.classList.contains('btn-comprar')) {
        const boton = e.target;
        const nombre = boton.getAttribute('data-nombre');
        const precio = parseInt(boton.getAttribute('data-precio'));

        // Solución recomendada por el profesor: Uso de .closest() para desacoplar estructuralmente
        const contenedorTarjeta = boton.closest('.tarjeta');
        const inputCantidad = contenedorTarjeta.querySelector('.input-cantidad');
        const cantidad = parseInt(inputCantidad.value);

        // Solución Hallazgo 4: Lógica defensiva con límites numéricos estrictos (máximo 10)
        if (cantidad > 0 && cantidad <= 10) {
            const total = precio * cantidad;
            alert(`🛒 ¡Excelente elección! Agregaste ${cantidad} franela(s) de ${nombre} por un total de $${total}.`);
        } else {
            alert("⚠️ Error en cantidad: Por favor, selecciona una cantidad válida entre 1 y 10 unidades.");
        }
    }
});