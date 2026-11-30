// MENÚ PARA CELULARES

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function() {
    menu.classList.toggle("active");

    menuBtn.textContent =
        menu.classList.contains("active") ? "✕" : "☰";
});

// CERRAR MENÚ AL SELECCIONAR UNA OPCIÓN

document.querySelectorAll("#menu a").forEach(function(link) {
    link.addEventListener("click", function() {
        menu.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// AÑO AUTOMÁTICO

document.getElementById("year").textContent =
    new Date().getFullYear();

// FORMULARIO DE CONTACTO

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;

    document.getElementById("respuesta").textContent =
        "¡Gracias, " + nombre +
        "! Tu mensaje fue validado correctamente.";

    formulario.reset();
});