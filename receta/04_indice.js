db = db.getSiblingDB("farmabajio");

// ANTES del indice:
printjson(db.recetas.find({ "paciente.paciente_id": "PAC-50" }).explain("executionStats").executionStats);

// Crear el indice sobre el paciente
db.recetas.createIndex({ "paciente.paciente_id": 1 });

// DESPUES del indice: 
printjson(db.recetas.find({ "paciente.paciente_id": "PAC-50" }).explain("executionStats").executionStats);
