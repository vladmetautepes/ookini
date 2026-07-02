// Blucle para mostrar el numero de tazas pedidas por 3 clientes en el dia

const numberTazas = [1 , 2 , 1]
let totalTazas = 0

for (const number of numberTazas) {
    totalTazas = totalTazas + number
}

console.log(totalTazas)

// Bucle para mostrar si una persona pregunta las 3 leyes de la fisica

//const leyesFisica = ["ley1: un objeto no cambiará su movimiento..." ,
//     "ley2: los objetos más pesados necesitan una fuerza mayor..." ,
//      "ley3: por cada acción hay una reacción..."]

//for (const leyes of leyesFisica) {
//    console.log(leyes)
//}
//console.log(leyesFisica)

//FATHER: "Misma mondá pero mas organizado"

//const LEY1 = "Ley de Inercia: Un cuerpo permanece en reposo o en movimiento rectilíneo uniforme si no actúa una fuerza neta sobre él.";
//const LEY2 =  "Ley Fundamental de la Dinámica: La fuerza neta es igual a la masa por la aceleración (F = m × a).";//
//const LEY3 = "Ley de Acción y Reacción: A toda acción corresponde una reacción de igual magnitud y sentido contrario.";

//const leyesNewton = [LEY1 , LEY2 , LEY3]

//for (const LEY of leyesNewton) {
//    console.log(LEY) }


// Definición de las leyes de Newton como constantes independientes

const PRIMERA_LEY = "Ley de Inercia: Un cuerpo permanece en reposo o en movimiento rectilíneo uniforme si no actúa una fuerza neta sobre él.";

const SEGUNDA_LEY = "Ley Fundamental de la Dinámica: La fuerza neta es igual a la masa por la aceleración (F = m × a).";

const TERCERA_LEY = "Ley de Acción y Reacción: A toda acción corresponde una reacción de igual magnitud y sentido contrario.";

// Agrupar las leyes en un arreglo para recorrerlas
const leyesNewton = [
    PRIMERA_LEY,
    SEGUNDA_LEY,
    TERCERA_LEY
];

// Bucle para mostrar cada ley

for (const [indice, ley] of leyesNewton.entries()) {
    console.log(`Ley ${indice + 1}: ${ley}`);
}


 