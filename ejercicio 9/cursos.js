const fs = require('fs');

class Curso {
    constructor(nombre, duracion, instructor, costo) {
        this.nombre = nombre;
        this.duracion = duracion;
        this.instructor = instructor;
        this.costo = costo;
        this.estudiantes = [];
    }

    inscribirEstudiante(estudiante) {
        this.estudiantes.push(estudiante);
    }
}

const cursos = [
    new Curso("JavaScript Básico", "4 semanas", "Alberto", 2000),
    new Curso("Node.js Intermedio", "6 semanas", "Lucía", 3000),
    new Curso("React Avanzado", "8 semanas", "Carlos", 4000),
    new Curso("Python para Data Science", "10 semanas", "Mariana", 5000),
    new Curso("Bases de Datos SQL", "5 semanas", "Jorge", 2500)
];

fs.writeFile('cursos.json', JSON.stringify(cursos, null, 2), (err) => {
    if (err) console.error('Error al guardar el archivo:', err);
    else console.log('Archivo cursos.json guardado correctamente');
});
