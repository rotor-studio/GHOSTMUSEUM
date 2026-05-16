# Museo Huésped

Museo Huésped es un prototipo artístico-tecnológico para un museo distribuido: una colección digital que puede sobrevivir gracias a nodos voluntarios, réplicas transparentes y capas de almacenamiento separadas del servidor web tradicional.

El repositorio arranca vacio a proposito. No trae obras, huespedes ni salas de ejemplo visibles: la primera coleccion la construyes tu.

## Principios
- No se autopropaga.
- No instala nada sin consentimiento.
- No oculta procesos.
- No recolecta datos personales innecesarios.
- Todo nodo debe ser voluntario, auditable y desactivable.

## Arquitectura inicial
- `src/app/`: interfaz web local con Next.js y TypeScript.
- `museum-data/`: manifiesto, obras, nodos de ejemplo y estado de supervivencia.
- `src/lib/domain/`: esquemas y validación.
- `src/lib/survival/`: cálculo del índice vital.
- `src/lib/connectors/`: stubs para IPFS, pinning, torrent y capa permanente.
- `src/cli/`: CLI local para validar, añadir obras y exportar snapshots.
- `docs/`: arquitectura, protocolo, hosting y modelo curatorial.

## Instalación
```bash
npm install
```

## Desarrollo local
```bash
npm run dev
```

Abre `http://localhost:3000`.

## CLI básica
```bash
npm run museum -- validate
npm run museum -- add-artwork --id pieza-nueva --title "Nueva pieza"
npm run museum -- export-static
npm run museum -- survival-report
npm run museum -- generate-torrent --id pieza-nueva
npm run museum -- export-bundle
npm run museum -- export-bundle --room sala-inicial
npm run museum -- import-bundle --path exports/bundles/mi-bundle/bundle.json
```

## Cómo añadir una obra
1. La forma mas simple ya no es editar JSON: abre `http://localhost:3000/admin` y usa el formulario local.
2. Si prefieres terminal, añade o importa el medio en `public/media/` o `public/uploads/`.
3. Crea la entrada en `museum-data/artworks.json` o usa `museum add-artwork`.
4. Si quieres distribucion local por torrent, genera el `.torrent` desde la ficha de la obra o con `museum generate-torrent`.
5. Valida con `npm run museum -- validate`.
6. Si más adelante se habilitan conectores reales, añade CID, magnet o referencia permanente.

## Estado inicial
- `artworks.json` empieza vacio.
- `seeds.json`, `hosts.json`, `rooms.json`, `relations.json` y `events.json` empiezan vacios.
- La interfaz muestra estados vacios explicados para que sepas que hacer primero.

## Bundles huesped
- `export-bundle` crea un paquete replicable del museo o de una sala.
- Cada bundle incluye datos curatoriales y copia los medios locales necesarios.
- `import-bundle` absorbe ese paquete en otra instalacion de Ghost Museum.
- Es la primera capa real de replicacion entre museos fantasma, antes de IPFS o sincronizacion P2P continua.

## Scripts
- `npm run dev`: arranca la app en modo desarrollo.
- `npm run build`: compila la web.
- `npm run start`: sirve la build.
- `npm run lint`: valida estilo y posibles errores.
- `npm run test`: ejecuta tests de dominio.

## Despliegue en Raspberry Pi
- La opcion mas simple es servir Ghost Museum en la Pi por `http://IP:3100`.
- El repo ya incluye `deploy/ghostmuseum.service` para `systemd`.
- Tambien incluye `deploy/nginx-ghostmuseum.conf` si quieres ponerlo detras de `nginx`.
- Guia corta: [docs/raspberry-pi.md](docs/raspberry-pi.md)

## Roadmap técnico
- Integrar conectores reales de IPFS y pinning.
- Añadir una capa de administracion con autenticacion local opcional si el proyecto se abre a terceros.
- Añadir ingestión curatorial y versionado de manifest.
- Incorporar métricas de disponibilidad reales por obra y por nodo.
- Estudiar publicación opcional en capa permanente con gestión segura de claves fuera del repo.

## Glosario
- `huésped`: nodo voluntario que aloja parte del museo.
- `semilla`: copia que ayuda a mantener viva una obra o un paquete.
- `nodo`: instancia local o remota que conserva y sirve datos.
- `sala`: agrupación curatorial o vista de obras.
- `CID`: identificador de contenido en sistemas tipo IPFS.
- `réplica`: copia verificable de una pieza o conjunto de datos.
- `estado vital`: índice sintético de supervivencia del museo.

## Documentacion recomendada
- Guia inicial no tecnica: [docs/guia-para-dummies.md](docs/guia-para-dummies.md)
- Vista local: [docs/local-preview.md](docs/local-preview.md)
- Arquitectura: [docs/architecture.md](docs/architecture.md)
- Protocolo: [docs/protocol.md](docs/protocol.md)

Consulta [ETHICS.md](ETHICS.md) antes de conectar servicios externos.
