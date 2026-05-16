# Guia Para Dummies

## Que es esto
Museo Huesped es un prototipo de museo distribuido. Eso significa que las obras no tienen por que vivir en un solo servidor. Varias personas pueden guardar copias y ayudar a que el museo siga existiendo.

## La idea nueva, explicada muy simple
El museo ahora se entiende mejor con cinco palabras:

- `obra`: la pieza visible.
- `semilla`: una propuesta inicial.
- `huesped`: una persona o nodo que la cuida.
- `sala`: una pequena exposicion o version del museo.
- `cuidado`: cualquier accion que evita que algo desaparezca.

La regla importante es esta:

```text
si nadie la cuida, la obra se debilita
```

## Que funciona hoy
- Puedes abrir la web local del museo y navegar por la portada y las obras.
- El museo arranca vacio, listo para que pongas tu primer contenido.
- Puedes guardar metadatos de obras en `museum-data/artworks.json`.
- Puedes calcular un estado vital del museo.
- Puedes preparar referencias para IPFS, torrent o almacenamiento permanente.

## Que NO funciona todavia
- No se suben archivos automaticamente a IPFS.
- No hay sincronizacion automatica entre nodos.
- Todavia no hay formularios simples para crear huespedes, salas o relaciones desde la web.

## Como se sube una obra hoy
Ahora ya hay una forma simple desde la web local.

### Opcion recomendada: panel de administracion
1. Abre:

```text
http://localhost:3000/admin
```

2. Rellena el formulario.
3. Si quieres, adjunta el archivo directamente.
4. Guarda la obra.

Resultado:
- el archivo se guarda en `public/uploads/` si has subido uno;
- los datos se guardan en `museum-data/artworks.json`;
- si marcas la opcion correspondiente, se genera un `.torrent` local.

### Opcion manual o por terminal
Tambien puedes hacerlo guardando el archivo y registrando sus datos.

### Paso 1. Guardar el archivo
Pon el archivo de la obra en una ruta local controlada por el proyecto. La opcion mas simple es:

```text
public/media/
```

Ejemplo:

```text
public/media/mi-obra.jpg
```

### Paso 2. Registrar la obra
Hay dos maneras:

#### Opcion A. Editar el JSON a mano
Abre:

```text
museum-data/artworks.json
```

Y añade un objeto como este:

```json
{
  "id": "mi-obra",
  "title": "Mi Obra",
  "author": "Tu Nombre",
  "year": 2026,
  "description": "Descripcion breve de la pieza.",
  "mediaType": "image",
  "localPath": "public/media/mi-obra.jpg",
  "tags": ["foto", "archivo"],
  "status": "fragile"
}
```

#### Opcion B. Usar el comando simple
Desde la carpeta del proyecto:

```bash
npm run museum -- add-artwork --id mi-obra --title "Mi Obra" --author "Tu Nombre" --localPath "public/media/mi-obra.jpg" --mediaType image --tags "foto,archivo"
```

Luego valida:

```bash
npm run museum -- validate
```

## Hay una interfaz simple para subir obras
Si. Ahora existe una pantalla local en:

```text
/admin
```

Sirve para:
- subir un archivo local;
- rellenar los metadatos principales;
- guardar la obra en el proyecto;
- generar un `.torrent` local si lo pides.

## Se pueden bajar las obras por torrent
Ahora ya existe una version local inicial.

Estado actual:
- cada obra puede tener un campo `torrentMagnet`;
- la ficha individual puede generar y descargar un archivo `.torrent`;
- el proyecto puede generar ese `.torrent` tambien desde CLI.

Importante:
- esto no publica nada solo;
- para que una obra circule por torrent hace falta que alguien la comparta voluntariamente con un cliente torrent;
- el proyecto no arranca seeds ocultas ni procesos en segundo plano fuera de tu control.

## Como se alojan los archivos ahora
Ahora mismo, de la forma mas simple:

1. Los archivos viven en el propio proyecto local.
2. La ruta se guarda en `localPath`.
3. La web lee los metadatos y muestra la obra como parte de la coleccion.

La forma recomendada en esta fase es:
- archivos propios subidos en `public/media/` o `public/uploads/`;
- metadatos en `museum-data/artworks.json`.

## Como se alojarian mas adelante
La idea del proyecto es separar varias capas:

### Capa 1. Local
Una copia en el repositorio o en una carpeta controlada por el nodo huesped.

### Capa 2. IPFS
La obra puede tener un `ipfsCid`. Eso permitiria localizarla por contenido en la red IPFS.

### Capa 3. Torrent
La obra puede tener un `torrentMagnet`. Eso permitiria distribuir paquetes por red P2P.

### Capa 4. Permanente
La obra puede tener un `arweaveTx` u otra referencia archival para copias mas duraderas.

## Entonces donde esta realmente cada obra
Hoy, la respuesta real es:
- en su `localPath`;
- y opcionalmente referenciada por `ipfsCid`, `torrentMagnet` o `arweaveTx` si los rellenas a mano.

Pero esas capas externas no se publican automaticamente desde la app actual.

## Como se ve si una obra esta viva o en riesgo
Cada obra tiene un campo `status`:
- `alive`: bien replicada o estable.
- `fragile`: existe, pero con poca redundancia.
- `missing`: falta o no esta disponible.
- `archived`: conservada en una capa mas estable.

Ademas, el proyecto calcula un indice general de supervivencia del museo.

Puedes verlo en la web y tambien por terminal:

```bash
npm run museum -- survival-report
```

## Comandos utiles
```bash
npm run dev
npm run museum -- validate
npm run museum -- add-artwork --id mi-obra --title "Mi Obra"
npm run museum -- survival-report
npm run museum -- export-static
```

## Resumen corto
- Si quieres ver el museo: abre la web local.
- Si quieres empezar: abre `/admin` y crea la primera obra.
- Si quieres anadir una obra: guarda el archivo y registralo en `artworks.json` o con CLI.
- Si quieres torrent o IPFS reales: eso aun no esta conectado.
- Ya existe una administracion simple para obras, pero no todavia para todas las capas curatoriales.
