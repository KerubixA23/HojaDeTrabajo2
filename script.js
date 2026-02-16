let boton1 = document.getElementById("boton1");
let boton2 = document.getElementById("boton2");

boton1.addEventListener("click", mostrarMensaje1);
boton2.addEventListener("click", mostrarMensaje2);

function mostrarMensaje1() {
    alert("¡Has hecho clic en el Botón 1!");
}

function mostrarMensaje2() {
    alert("¡Has hecho clic en el Botón 2!");
}   