// Iniciar el shard 1 -> mongosh (docker exec -it shard1 mongosh)

rs.initiate({ _id: "rsShard1", members: [{ _id: 0, host: "shard1:27017" }] })

exit