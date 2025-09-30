const fs = require('fs');

class Producto {
    constructor(nombre, precio, categoria, stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
    }

    aplicarDescuento(porcentaje) {
        this.precio = this.precio * (1 - porcentaje / 100);
    }
}

const productos = [
    new Producto("Laptop", 15000, "Electrónica", 10),
    new Producto("Camiseta", 350, "Ropa", 50),
    new Producto("Smartphone", 12000, "Electrónica", 15),
    new Producto("Zapatos", 800, "Calzado", 20),
    new Producto("Libro", 250, "Educación", 100)
];

fs.writeFile('productos.json', JSON.stringify(productos, null, 2), (err) => {
    if (err) {
        console.error('Error al guardar el archivo:', err);
    } else {
        console.log('Archivo productos.json guardado correctamente');
    }
});

productos[0].aplicarDescuento(10); 
console.log(`Nuevo precio de ${productos[0].nombre}: $${productos[0].precio.toFixed(2)}`);
