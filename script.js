document.getElementById("miboton").onclick = function() {
    const nombre = document.getElementById("nombreinput").value;
    const mensaje = document.getElementById("mensaje");

    if (nombre) {
        mensaje.innerText = "¡Hola, " + nombre + ", espero que tengas una estadía Tanquetástica!";
    } else {
        mensaje.innerText = "Por Favor, ingresa tu nombre.";
    }
};

let segundos = 0;
function actualizarTemporizador() {
    segundos++;
    document.getElementById("temporizador").innerText = segundos;
}
setInterval(actualizarTemporizador, 1000);