const fs = require('fs');

class OrdenDeCompra {
    constructor(id, cliente, productos) {
        this.id = id;
        this.cliente = cliente;
        this.productos = productos; // Array de objetos {nombre, precio, cantidad}
        this.total = 0;
    }

    calcularTotal() {
        this.total = this.productos.reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0);
        return this.total;
    }
}

const ordenes = [
    new OrdenDeCompra(1, "Alberto", [{nombre: "Laptop", precio: 15000, cantidad: 1}]),
    new OrdenDeCompra(2, "Lucía", [{nombre: "Camiseta", precio: 350, cantidad: 2}]),
    new OrdenDeCompra(3, "Carlos", [{nombre: "Smartphone", precio: 12000, cantidad: 1}]),
    new OrdenDeCompra(4, "Mariana", [{nombre: "Zapatos", precio: 800, cantidad: 2}]),
    new OrdenDeCompra(5, "Jorge", [{nombre: "Libro", precio: 250, cantidad: 4}])
];

ordenes.forEach(orden => orden.calcularTotal());

fs.writeFile('ordenes.json', JSON.stringify(ordenes, null, 2), (err) => {
    if (err) console.error('Error al guardar el archivo:', err);
    else console.log('Archivo ordenes.json guardado correctamente');
});

console.log(`Total de la primera orden: $${ordenes[0].total.toFixed(2)}`);
