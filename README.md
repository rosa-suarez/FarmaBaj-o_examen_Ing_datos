# FarmaBajío - Examen Tercer Parcial, Ingeniería de Datos I
# Rosa Lizeth Suárez Medina | 7C 

Repositorio con los archivos usados para montar los servidores de MongoDB con Docker y los scripts de cada sección del examen.

## Requisitos

- Docker Desktop (encendido)
- No es necesario instalar MongoDB: se usa la imagen `mongo:7.0` y su consola `mongosh` desde los contenedores.

## Cómo se ejecutaron los comandos

Para las secciones II, III y IV, los comandos se ejecutaron directamente en la terminal (PowerShell) o en la consola de MongoDB (mongosh), copiándolos y pegándolos. Después se guardaron en archivos dentro de este repositorio, organizados por sección, para documentar lo que se ejecutó y permitir repetirlo.

Cada archivo indica al inicio dónde se ejecuta:
- `-> powershell`: en la terminal.
- `-> mongosh`: dentro de la consola de MongoDB (`docker exec -it <contenedor> mongosh`).

Los archivos están numerados en el orden en que se ejecutaron.

## Estructura

```
farmabajio-examen/
├── estrucura_receta.json           Sección II: estrcutura de la receta
├── receta/                         Sección II: recetas en MongoDB
├── replicacion/                    Sección III: replica set
└── sharding/                       Sección IV: clúster con sharding
```

## Sección II: Recetas (`receta/`)

Un servidor de MongoDB en Docker.

1. `01_crear_coleccion.js`: crea la colección `recetas` con validación (no acepta recetas sin paciente o sin medicamentos).
2. `02_pruebas_validacion.js`: intenta guardar recetas incompletas y una completa.
3. `03_generar_recetas.js`: carga 10,000 recetas de prueba.
4. `04_indice.js`: compara la búsqueda por paciente antes y después de crear el índice.

## Sección III: Replica set (`replicacion/`)

Tres servidores (`mongo1`, `mongo2`, `mongo3`) creados con `docker run` en la red `farma-red`.

1. `01_crear_servidores.txt`: crea la red y los 3 servidores.
2. `02_iniciar_replica.js`: inicia el replica set `rs0`.
3. `03_estado.js`: muestra cuál es el primario y cuáles los secundarios.
4. `04_insertar_en_primario.js`: guarda recetas en el primario.
5. `05_leer_secundario.js`: comprueba que las recetas están en un secundario.
6. `06_simular_falla.txt`: apaga el primario.
7. `07_nuevo_primario.js`: muestra quién tomó su lugar y a qué hora.
8. `08_hora_apagado.txt`: muestra a qué hora se apagó el primario.
9. `09_reencender.txt`: vuelve a encender el servidor y revisa su estado.

## Sección IV: Sharding (`sharding/`)

Esta sección usa Docker Compose porque el clúster tiene cuatro servidores con configuraciones distintas: un servidor de configuración, dos shards y un mongos.

Para encender el clúster, desde la carpeta `sharding`:

```
docker compose -f compose.sharding.yml up -d
```

1. `01_levantar_cluster.txt`: enciende los 4 servidores.
2. `02_iniciar_configsvr.js`: inicia el servidor de configuración.
3. `03_iniciar_shard1.js` y `04_iniciar_shard2.js`: inician los shards.
4. `05_agregar_shards.js`: agrega los shards al clúster y comprueba que los reconoce.
5. `06_configurar_ventas.js`: crea la colección `ventas` repartida por folio con hash.
6. `07_cargar_50000_ventas.js`: carga 50,000 ventas de prueba.
7. `08_distribucion.js`: muestra cuántas ventas quedaron en cada shard.
8. `09_buscar_por_folio.js` y `10_buscar_por_sucursal.js`: comparan a cuántos shards va cada búsqueda.