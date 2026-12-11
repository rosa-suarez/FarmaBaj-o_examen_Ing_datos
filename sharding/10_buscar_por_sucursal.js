// Buscar las ventas de una sucursal y ver a cuántos shards fue -> mongosh (mongos)

db.ventas.countDocuments({ sucursal: "Zacatecas" })

const e2 = db.ventas.find({ sucursal: "Zacatecas" }).explain()
print("Etapa: " + e2.queryPlanner.winningPlan.stage + " | Shards consultados: " + e2.queryPlanner.winningPlan.shards.length)
