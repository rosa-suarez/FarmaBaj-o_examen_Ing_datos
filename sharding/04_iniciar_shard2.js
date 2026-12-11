// Iniciar el shard 2 -> mongosh (docker exec -it shard2 mongosh)

rs.initiate({ _id: "rsShard2", members: [{ _id: 0, host: "shard2:27017" }] })

exit