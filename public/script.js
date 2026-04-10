// Verificamos que el archivo cargó en la consola del navegador
console.log("¡El archivo script.js ha sido cargado correctamente!");

const boton = document.getElementById('btn-saludo');
const textoMensaje = document.getElementById('mensaje-js');

boton.addEventListener('click', () => {
    textoMensaje.innerText = "¡El JavaScript también está funcionando! 🚀";
    textoMensaje.style.color = "#61dafb";
    
    // También lanzamos una alerta para estar 100% seguros
    alert("¡Hola desde el cliente!");
});