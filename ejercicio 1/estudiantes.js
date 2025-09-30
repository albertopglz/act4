const fs = require('fs');

class Estudiante {
    constructor(nombre, edad, carrera, promedio) {
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
        this.promedio = promedio;
        this.totalCalificaciones = promedio ? 1 : 0; 
    }

    aprobarMateria(calificacion) {
        this.promedio = ((this.promedio * this.totalCalificaciones) + calificacion) / (this.totalCalificaciones + 1);
        this.totalCalificaciones++;
    }
}

const estudiantes = [
    new Estudiante("Alberto", 20, "Ingeniería", 8.5),
    new Estudiante("Lucía", 22, "Medicina", 9.2),
    new Estudiante("Carlos", 19, "Arquitectura", 7.8),
    new Estudiante("Mariana", 21, "Derecho", 8.0),
    new Estudiante("Jorge", 23, "Economía", 8.7)
];

fs.writeFile('estudiantes.json', JSON.stringify(estudiantes, null, 2), (err) => {
    if (err) {
        console.error('Error al guardar el archivo:', err);
    } else {
        console.log('Archivo estudiantes.json guardado correctamente');
    }
});

estudiantes[0].aprobarMateria(9);
console.log(`Nuevo promedio de ${estudiantes[0].nombre}: ${estudiantes[0].promedio.toFixed(2)}`);
