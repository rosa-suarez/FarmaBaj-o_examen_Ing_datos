// Agregar los dos shards al cluster -> mongosh (docker exec -it mongos mongosh)

sh.addShard("rsShard1/shard1:27017")
sh.addShard("rsShard2/shard2:27017")

// Comprobar que el cluster reconoce los dos shards -> mongosh

db.adminCommand({ listShards: 1 })