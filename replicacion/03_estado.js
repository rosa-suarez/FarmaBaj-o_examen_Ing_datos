// Ver cual servidor es el primario y cuales los secundarios

rs.status().members.forEach(m => print(m.name + " -> " + m.stateStr))