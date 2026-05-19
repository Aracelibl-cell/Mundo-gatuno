document.getElementById('formularioGato')?.addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.getElementById('nombre').value;
  const c=document.getElementById('cuidado').value;
  document.getElementById('resultado').textContent=`Gracias, ${n}. Recuerda cuidar bien el área de ${c}.`;
});

function obtenerUbicacion() {
 let texto = document.getElementById("ubicacion");

  if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(
      function(posicion) {

        let lat = posicion.coords.latitude;
        let lon = posicion.coords.longitude;

        texto.innerHTML =
          " Estás explorando el mundo gatuno desde:<br>" +
          "Latitud: " + lat +
          "<br>Longitud: " + lon;
      },

      function() {
        texto.innerHTML =
          " No se pudo obtener tu ubicación.";
      }
    );

  } else {
    texto.innerHTML =
      "Tu navegador no soporta geolocalización.";
  }
}
let cambiado = false;

function cambiarTexto() {
  let texto = document.getElementById("texto");
if (cambiado) {
    texto.innerHTML = "Los gatos duermen mucho ";
    texto.style.color = "black";
  } else {
    texto.innerHTML = "¡Los gatos pueden saltar 6 veces su tamaño! ";
    texto.style.color = "red";
  }

  cambiado = !cambiado;
}