const notas = [];

for (let i = 0; i < 5; i++) {
    const nota = Number(
        prompt(`Ingrese la nota ${i + 1}`)
    );

    notas.push(nota);
}

let suma = 0;

for (const nota of notas) {
    suma += nota;
}

const promedio = suma / notas.length;

console.log(`Promedio: ${promedio}`);
