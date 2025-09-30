const fs = require('fs');

class Evento {
    constructor(nombre, fecha, lugar, costoEntrada) {
        this.nombre = nombre;
        this.fecha = fecha;
        this.lugar = lugar;
        this.costoEntrada = costoEntrada;
    }

    cambiarFecha(nuevaFecha) {
        this.fecha = nuevaFecha;
    }
}

const eventos = [
    new Evento("Concierto Rock", "2025-10-15", "Auditorio Nacional", 1200),
    new Evento("Feria del Libro", "2025-11-01", "Centro Cultural", 150),
    new Evento("Exposición de Arte", "2025-12-05", "Museo de Arte", 200),
    new Evento("Festival de Cine", "2026-01-20", "Cinepolis Plaza", 250),
    new Evento("Conferencia Tecnología", "2026-02-10", "Hotel Grand", 500)
];

fs.writeFile('eventos.json', JSON.stringify(eventos, null, 2), (err) => {
    if (err) console.error('Error al guardar el archivo:', err);
    else console.log('Archivo eventos.json guardado correctamente');
});

eventos[0].cambiarFecha("2025-10-20");
console.log(`Nueva fecha de ${eventos[0].nombre}: ${eventos[0].fecha}`);
