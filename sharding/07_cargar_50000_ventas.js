// Cargar 50,000 ventas de prueba -> mongosh (mongos)

use farmabajio

const sucursales = ["Aguascalientes", "Zacatecas", "Jalisco"];
let lote = [];
for (let i = 1; i <= 50000; i++) {
  lote.push({
    folio: i,
    sucursal: sucursales[Math.floor(Math.random() * 3)],
    fecha: new Date(2026, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
    cliente: "CLI-" + (Math.floor(Math.random() * 5000) + 1),
    total: Math.round((Math.random() * 1500 + 20) * 100) / 100
  });
  if (lote.length === 5000) { db.ventas.insertMany(lote); lote = []; }
}

// Comprobar el total -> mongosh

db.ventas.countDocuments()