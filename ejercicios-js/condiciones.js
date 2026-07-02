
//En la cafeteria una persona puede reservar maximo 2 tazas por dia en preparaciones especiales
//Si la persona ya tiene 1 taza resevada y quiere una mas ¿deberia poder hacerlo?

const maxTazasEscpeciales = 2
const reservaTazasPersona = 1 + 1

if (reservaTazasPersona > maxTazasEscpeciales) {
    console.log("No hay mas reservas especiales")
}
else if (reservaTazasPersona === 0) {
    console.log("No se puede reservar 0 tazas")
}
else {
    console.log("Reserva confirmada")
}
