// Ver quien tomo el lugar del primario y a que hora fue elegido en mongosh dentro de mongo2  ->  docker exec -it mongo2 mongosh

rs.status().members.forEach(m => print(m.name + " -> " + m.stateStr))

rs.status().members.filter(m => m.stateStr == "PRIMARY").forEach(m => print("Nuevo primario: " + m.name + " | elegido a las: " + m.electionDate.toISOString()))