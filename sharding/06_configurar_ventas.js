// Activar sharding y crear la coleccion ventas con folio hasheado -> mongosh (mongos)

sh.enableSharding("farmabajio")
sh.shardCollection("farmabajio.ventas", { folio: "hashed" })