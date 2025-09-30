const fs = require('fs');

class Usuario {
    constructor(nombre, email, contraseña) {
        this.nombre = nombre;
        this.email = email;
        this.contraseña = contraseña;
    }

    cambiarContraseña(nuevaContraseña) {
        this.contraseña = nuevaContraseña;
    }
}

const usuarios = [
    new Usuario("Alberto", "alberto@gmail.com", "pass123"),
    new Usuario("Lucía", "lucia@gmail.com", "abc456"),
    new Usuario("Carlos", "carlos@gmail.com", "qwerty"),
    new Usuario("Mariana", "mariana@gmail.com", "xyz789"),
    new Usuario("Jorge", "jorge@gmail.com", "123456")
];

fs.writeFile('usuarios.json', JSON.stringify(usuarios, null, 2), (err) => {
    if (err) {
        console.error('Error al guardar el archivo:', err);
    } else {
        console.log('Archivo usuarios.json guardado correctamente');
    }
});

usuarios[0].cambiarContraseña("nuevaPass123");
console.log(`Nueva contraseña de ${usuarios[0].nombre}: ${usuarios[0].contraseña}`);
