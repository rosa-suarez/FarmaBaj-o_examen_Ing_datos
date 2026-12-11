// Pruebas de la validacion
db = db.getSiblingDB("farmabajio");

// Receta sin paciente
db.recetas.insertOne({
  folio: "REC-0001",
  fecha: new Date(),
  sucursal: "Aguascalientes",
  medicamentos: [{ medicamento_id: "MDC-001", nombre: "Paracetamol 500 mg", dosis: "1 tableta cada 8 horas" }]
});

// Receta sin medicamentos
db.recetas.insertOne({
  folio: "REC-0002",
  fecha: new Date(),
  sucursal: "Zacatecas",
  paciente: { paciente_id: "PAC-001", nombre: "María López" }
});