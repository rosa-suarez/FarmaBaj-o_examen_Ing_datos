// Generar 10,000 recetas de prueba
db = db.getSiblingDB("farmabajio");

const sucursales = ["Aguascalientes", "Zacatecas", "Jalisco"];
const meds = [
  { medicamento_id: "MDC-001", nombre: "Paracetamol 500 mg", dosis: "1 tableta cada 8 horas" },
  { medicamento_id: "MDC-002", nombre: "Amoxicilina 500 mg", dosis: "1 cápsula cada 8 horas" },
  { medicamento_id: "MDC-003", nombre: "Ibuprofeno 400 mg", dosis: "1 tableta cada 12 horas" }
];
const recetas = [];
for (let i = 1; i <= 10000; i++) {
  const p = Math.floor(Math.random() * 2000) + 1; // 2,000 pacientes distintos
  recetas.push({
    folio: "REC-" + i,
    fecha: new Date(2026, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
    sucursal: sucursales[i % 3],
    paciente: { paciente_id: "PAC-" + p, nombre: "Paciente " + p },
    medico: { medico_id: "MED-" + (i % 5 + 1), nombre: "Médico " + (i % 5 + 1) },
    medicamentos: [ meds[i % 3] ]
  });
}
const resultado = db.recetas.insertMany(recetas);

print("Total de recetas: " + db.recetas.countDocuments());
