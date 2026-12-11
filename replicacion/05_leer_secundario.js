// Comprobar que las recetas tambien estan en un secundario dentro de un secundario  ->  docker exec -it mongo2 mongosh

// Permitir lecturas en el secundario
db.getMongo().setReadPref("secondaryPreferred")

use farmabajio
db.recetas.find()