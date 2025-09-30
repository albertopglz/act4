const fs = require('fs');

class Cliente {
    constructor(nombre, telefono, email, saldo) {
        this.nombre = nombre;
        this.telefono = telefono;
        this.email = email;
        this.saldo = saldo;
    }

    realizarCompra(monto) {
        this.saldo -= monto;
    }
}

const clientes = [
    new Cliente("Alberto", "555-1234", "alberto@gmail.com", 5000),
    new Cliente("Lucía", "555-5678", "lucia@gmail.com", 3000),
    new Cliente("Carlos", "555-9012", "carlos@gmail.com", 4000),
    new Cliente("Mariana", "555-3456", "mariana@gmail.com", 3500),
    new Cliente("Jorge", "555-7890", "jorge@gmail.com", 4500)
];

fs.writeFile('clientes.json', JSON.stringify(clientes, null, 2), (err) => {
    if (err) console.error('Error al guardar el archivo:', err);
    else console.log('Archivo clientes.json guardado correctamente');
});

clientes[0].realizarCompra(1200);
console.log(`Nuevo saldo de ${clientes[0].nombre}: $${clientes[0].saldo.toFixed(2)}`);
