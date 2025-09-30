const fs = require('fs');

class Empleado {
    constructor(nombre, puesto, salario, añosExperiencia) {
        this.nombre = nombre;
        this.puesto = puesto;
        this.salario = salario;
        this.añosExperiencia = añosExperiencia;
    }

    calcularBono() {
        return this.salario * 0.10;
    }
}

const empleados = [
    new Empleado("Alberto", "Ingeniero", 20000, 5),
    new Empleado("Lucía", "Medico", 25000, 8),
    new Empleado("Carlos", "Arquitecto", 18000, 3),
    new Empleado("Mariana", "Abogada", 22000, 6),
    new Empleado("Jorge", "Economista", 21000, 4)
];

fs.writeFile('empleados.json', JSON.stringify(empleados, null, 2), (err) => {
    if (err) console.error('Error al guardar el archivo:', err);
    else console.log('Archivo empleados.json guardado correctamente');
});

console.log(`Bono de ${empleados[0].nombre}: $${empleados[0].calcularBono().toFixed(2)}`);
