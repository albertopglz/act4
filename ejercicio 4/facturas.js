const fs = require('fs');

class Factura {
    constructor(id, cliente, productos, total) {
        this.id = id;
        this.cliente = cliente;
        this.productos = productos;
        this.total = total;
    }

    calcularIVA() {
        return this.total * 0.16;
    }
}

const facturas = [
    new Factura(1, "Alberto", [{nombre: "Laptop", precio: 15000, cantidad: 1}], 15000),
    new Factura(2, "Lucía", [{nombre: "Camiseta", precio: 350, cantidad: 2}], 700),
    new Factura(3, "Carlos", [{nombre: "Smartphone", precio: 12000, cantidad: 1}], 12000),
    new Factura(4, "Mariana", [{nombre: "Zapatos", precio: 800, cantidad: 2}], 1600),
    new Factura(5, "Jorge", [{nombre: "Libro", precio: 250, cantidad: 4}], 1000)
];

fs.writeFile('facturas.json', JSON.stringify(facturas, null, 2), (err) => {
    if (err) console.error('Error al guardar el archivo:', err);
    else console.log('Archivo facturas.json guardado correctamente');
});

console.log(`IVA de la factura 1: $${facturas[0].calcularIVA().toFixed(2)}`);
