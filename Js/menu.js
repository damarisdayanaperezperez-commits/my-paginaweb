// ===============================
// MENÚ HAMBURGUESA RESPONSIVE
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const boton = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu");
    const enlaces = menu.querySelectorAll("a");

    // Abrir / cerrar menú
    boton.addEventListener("click", () => {
        boton.classList.toggle("active");
        menu.classList.toggle("active");
    });

    // Cerrar al seleccionar una opción
    enlaces.forEach(enlace => {
        enlace.addEventListener("click", () => {
            boton.classList.remove("active");
            menu.classList.remove("active");
        });
    });

    // Al volver a escritorio elimina las clases
    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            boton.classList.remove("active");
            menu.classList.remove("active");
        }

    });

});