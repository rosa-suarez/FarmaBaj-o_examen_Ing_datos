// Iniciar el servidor de configuración -> mongosh (docker exec -it configsvr mongosh)

rs.initiate({ _id: "rsConfig", configsvr: true, members: [{ _id: 0, host: "configsvr:27017" }] })

exit