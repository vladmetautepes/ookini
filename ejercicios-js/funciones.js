//Reto 1: Reto 1: El Convertidor de Edad Perruna (Nivel Fácil)
//Dicen que un año humano equivale a 7 años de un perro.
//Tu misión: Crea una función llamada calcularEdadPerruna que reciba la edad de un humano y devuelva cuántos años tendría si fuera un perro.
//Ejemplo: Si le pasas 2, debería devolver 14.

function calcularEdadPerruna(edadHumana , añosPerro) {
    const edadPerruna = (edadHumana * añosPerro);
    return edadPerruna
}
console.log(calcularEdadPerruna(15 , 7));


//RETO 1: VERSION MEJORADA: La version anterior obligaba a poner si o si 7, el total de 1 año humano a años perrunos, 
//pero simplemente se podia incluir el 7 en la funcion para que solo tubiera que meter el numero de años humanos y 
//devolviera ya la multiplicacion

function calcularEdadPerruna(edadHumana) {
    return edadHumana * 7;
}


//Reto 2: Reto 2: El Validador de Gamers (Nivel Medio)
//Imagina que estás programando el acceso a un torneo de videojuegos online donde solo pueden jugar mayores de 13 años.
//Tu misión: Crea una función llamada puedeJugar que reciba la edad del usuario. Si tiene 13 años o más, debe devolver 
//el texto "¡Acceso concedido!". Si tiene menos, debe devolver "Acceso denegado. Eres muy joven".
//Pista: Vas a necesitar usar un if dentro de la función.


function puedeJugar(edadJugador) {
    return (edadJugador < 13)
}

if (puedeJugar(10)) {
    console.log("Acceso denegado. Eres Muy Joven");
}
    
else {
     console.log("Puedes Jugar");
}


//VERSION MEJORADA RETO 2: Haz que la función haga exactamente lo que pide el ejercicio:


function puedeJugar(edadJugador) {

    if (edadJugador >= 13) {
        return "¡Acceso concedido!";
    }

    return "Acceso denegado. Eres muy joven";
}
console.log(puedeJugar(20))


//RETO 3: El Calculador de Descuentos (Nivel Pro)
//Estás armando el carrito de compras de una tienda de ropa en línea.
//Tu misión: Crea una función llamada aplicarDescuento. Esta función debe recibir dos datos: el precioOriginal
//de la prenda y el porcentajeDescuento (por ejemplo, 10, 20 o 50). La función debe calcular el precio final con
//el descuento ya restado y devolver ese número.
//Ejemplo: Si el precio es 100 y el descuento es 20, debería devolver 80.


function aplicarDescuento(precioOriginal , porcentajeDescuento) {

    const montoDescuento = (precioOriginal * porcentajeDescuento) / 100;
    const precioFinal = precioOriginal - montoDescuento
    return precioFinal 
}
console.log(aplicarDescuento(100 , 20))


// VERSION MEJORADA DE RETO 3: se puede hacer en una sola linea, en el anterior codigo de ese reto
// hubo error al hacer la resta asigné la variable (porcentajeDescuento) en vez de (montoDescuento)


function aplicarDescuento(precioOriginal, porcentajeDescuento) {
    return precioOriginal - (precioOriginal * porcentajeDescuento / 100);
}
console.log(aplicarDescuento(1000 , 30))


//RETO 4: Una entrada de cine cuesta 12 dólares.
//Tu misión
//Crea una función llamada calcularTotalEntradas que reciba la cantidad de entradas que quiere comprar una persona y 
//devuelva el costo total.


function calcularTotalEntradas (cantidadEntradas) {
    return cantidadEntradas * 12;
}
console.log(calcularTotalEntradas(10));


//RETO:5 Verificador de Contraseña


function validarContraseña (numeroCaracteres){
    if (numeroCaracteres >= 8) {
        return ("contraseña valida")
    }
    else {
        return ("contraseña demasiado corta")
    }
}
console.log(validarContraseña(7));


//RETO 6: Calculadora de Propina (Nivel Pro)


function calcularTotalConPropina (totalCuenta , propina) { 
    const porcentajePropina = (totalCuenta * propina) / 100;
    const totalConPropina = totalCuenta + porcentajePropina;
    return totalConPropina;
}
console.log(calcularTotalConPropina(100, 50));


//RETO 7: Semáforo Inteligente


function estadoSemaforo(colorSemaforo){
    if (colorSemaforo === "verde"){
         return ("avanza");
    }
    else if (colorSemaforo === "amarillo") {
        return ("precaucion");
}
    else if (colorSemaforo === "rojo") {
        return ("detente");
    }
    else {
        return ("error, Ingresa un color (verde, amarillo o rojo)")
    }
}

console.log(estadoSemaforo("amarillo"))


//Versión corregida RETO 7: Error en ortografia, puse amrillo en vez de amarillo, lo que hace que si alguien pone bien el amarillo 
//le lanza a else, ("error, ingresa un color (verde, amarillo, rojo")