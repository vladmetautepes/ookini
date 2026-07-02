function calcularPrecio(precioUnitario, cantidad) {
  const total = precioUnitario * cantidad;
  return total;
}

function puedeReservar(tazasDisponibles) {
  return tazasDisponibles > 0;
}


const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");

botonReservar.addEventListener("click", function() {
  const tazasActuales = Number(contadorTazas.textContent);

  if (puedeReservar(tazasActuales)) {
    contadorTazas.textContent = tazasActuales - 1;
    return contadorTazas
  } else {
    botonReservar.textContent = "Sin cupos";
    botonReservar.disabled = true;
  }
});

//const botonReservar = document.querySelector ("#boton-reservar");

//botonReservar.addEventListener("click", function(){
//  console.log("El usuario hizo clic")
//});
