const fs = require('fs');

class Mascota {
    constructor(nombre, especie, edad, dueño) {
        this.nombre = nombre;
        this.especie = especie;
        this.edad = edad;
        this.dueño = dueño;
    }

    cumplirAños() {
        this.edad += 1;
    }
}

const mascotas = [
    new Mascota("don chucho", "Perro", 3, "Alberto"),
    new Mascota("Michi", "Gato", 2, "Lucía"),
    new Mascota("Heaven", "Perro", 5, "Devin"),
    new Mascota("Moon", "Gato", 1, "Mariana"),
    new Mascota("Nemo", "Pez", 1, "Jorge")
];

fs.writeFile('mascotas.json', JSON.stringify(mascotas, null, 2), (err) => {
    if (err) console.error('Error al guardar el archivo:', err);
    else console.log('Archivo mascotas.json guardado correctamente');
});

mascotas[0].cumplirAños();
console.log(`Edad de ${mascotas[0].nombre} ahora: ${mascotas[0].edad} años`);
