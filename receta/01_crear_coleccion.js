// Pasos previos en powershell:
// 1. Encender MongoDB: docker run -d --name farmabajio-mongo -p 27017:27017 mongo:7.0
// 2. Entrar a la consola de MongoDB: docker exec -it farmabajio-mongo mongosh
// 3. Usar la base de datos farmabajio: use farmabajio

// MongoDB rechaza cualquier receta sin paciente o sin medicamentos
db = db.getSiblingDB("farmabajio");

db.createCollection("recetas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["paciente", "medicamentos"],
      properties: {
        paciente: { bsonType: "object" },
        medicamentos: { bsonType: "array", minItems: 1 }
      }
    }
  }
});
