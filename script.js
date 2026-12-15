// Función reutilizable para mostrar u ocultar información extra
function alternarDetalle(idElemento, boton) {
    const cajaTexto = document.getElementById(idElemento);

    if (cajaTexto.style.display === "block") {
        cajaTexto.style.display = "none";
        boton.textContent = "Ver tareas";
    } else {
        cajaTexto.style.display = "block";
        boton.textContent = "Ocultar tareas";
    }
}