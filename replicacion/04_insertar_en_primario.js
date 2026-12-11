// Guardar recetas en el servidor primario dentro del primario  ->  docker exec -it mongo1 mongosh

use farmabajio

db.recetas.insertMany([
  { folio: "REC-1", sucursal: "Aguascalientes", paciente: { paciente_id: "PAC-1", nombre: "María López" }, medicamentos: [{ nombre: "Paracetamol 500 mg", dosis: "1 tableta cada 8 horas" }] },
  { folio: "REC-2", sucursal: "Zacatecas", paciente: { paciente_id: "PAC-2", nombre: "Juan Pérez" }, medicamentos: [{ nombre: "Amoxicilina 500 mg", dosis: "1 cápsula cada 8 horas" }] },
  { folio: "REC-3", sucursal: "Jalisco", paciente: { paciente_id: "PAC-3", nombre: "Ana García" }, medicamentos: [{ nombre: "Ibuprofeno 400 mg", dosis: "1 tableta cada 12 horas" }] }
])