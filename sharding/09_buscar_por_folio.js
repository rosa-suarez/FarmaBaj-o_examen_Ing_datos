// Buscar una venta por su folio y ver a cuantos shards fue -> mongosh (mongos)

db.ventas.find({ folio: 12345 })

const e1 = db.ventas.find({ folio: 12345 }).explain()
print("Etapa: " + e1.queryPlanner.winningPlan.stage + " | Shards consultados: " + e1.queryPlanner.winningPlan.shards.length)