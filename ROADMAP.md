# GHOST MUSEUM · Hoja de ruta 0.1

**Rotor Studio · Diciembre de 2026 · Borrador para revisar antes de implementar**

Referencia conceptual: [WHITEPAPER.md](WHITEPAPER.md).

## 1. Estado de partida

El [repositorio GHOSTMUSEUM](https://github.com/rotor-studio/GHOSTMUSEUM) contiene un prototipo local con Next.js y TypeScript, datos curatoriales JSON en `museum-data/`, validación de dominio, cálculo de supervivencia, interfaz y CLI. El README describe exportación/importación de paquetes del museo o de una sala, generación de torrents y despliegue en Raspberry Pi. Los conectores IPFS y pinning todavía se describen como pendientes de implementar.

Esto es una lectura de la documentación, no un resultado de pruebas ejecutadas. Preservar el código y los archivos originales. La revisión inicial decidirá qué funciona actualmente y qué necesita reparación.

## 2. Plan de la web explicativa

Construir primero una web de presentación, accesible sin cuenta, en el proyecto existente. No simular que ya hay una red, votos o ventas reales.

| Vista | Finalidad | Contenido |
|---|---|---|
| Inicio | Comprender la propuesta en segundos | «Un museo que intenta sobrevivir», explicación corta, grafo vivo o demo marcada como simulación, enlace al white paper. |
| Cómo funciona | Mostrar la dependencia de la comunidad | Animación de tres huéspedes con estados online/offline; pérdida y recuperación de una obra; diferencia entre conservar y acceder. |
| Museo | Visitar la colección | Galería, exposiciones, obras y sus enlaces únicos, disponible/ausente, registro público de ventas acordado. |
| Principios | Explicar el experimento | Memoria común, invitación, una persona/un voto, curaduría compartida, economía del excedente; ejemplo de 10 € y 4 € de coste. |
| Participar | Mostrar qué significa ser huésped | Condiciones de acceso por invitación, control del espacio aportado y salida voluntaria. Sin registro abierto inicialmente. |
| Miembros (privado) | Gestionar el museo | Panel personal, estado de custodia, decisiones pendientes, curaduría, actas y cuentas. Acceso privado desde la primera versión funcional. |

**Diseño:** lenguaje sobrio, cercano a una infraestructura cultural; blanco/negro, tipografía clara y un color para los estados de actividad. Nodos que aparecen y se apagan, relaciones que cambian; evitar mapas con IP o ubicación doméstica. Accesibilidad con etiquetas de texto, alternativa estática de la animación y opción de movimiento reducido. La interfaz debe permitir votar en pocos clics. La web puede tener al comienzo una visualización didáctica claramente señalada, sustituible por datos verificados del museo cuando existan.

**Entregable:** diseño navegable y adaptable, sin exponer datos de miembros ni afirmar que la red funciona antes de probarla.

## 3. Desarrollo por fases y pruebas de aceptación

### Fase 0 · Recuperar el prototipo
- Abrir una rama de trabajo y registrar commit de partida, dependencias, instrucciones de instalación y estructura actual.
- Ejecutar instalación reproducible, pruebas, lint y compilación según los scripts del repositorio. Inventariar rutas, esquemas y conectores reales frente a simulados.
- Con una obra sintética o propia autorizada, probar alta, visualización, exportación e importación de un bundle en dos instancias aisladas. Probar restauración de una copia local.

**Aceptación:** informe de estado, fallos reproducibles y demostración de réplica manual; ningún dato real ni servicio público nuevo.

### Fase 1 · Identificación, firma y paquetes verificables
- Separar identificador estable de obra, versión y referencia al contenido (hash/CID). Manifiesto con autoría declarada, licencia, fecha, medios y firma. Proteger las claves fuera del proyecto; contemplar rotación, revocación y rectificación.
- Aprovechar los bundles actuales; comprobar integridad, tamaño, formato y permisos antes de importar. Reutilizar esquemas de dominio; versionar formatos.
- Evaluar ZIP/bundle como transporte inicial, IPFS para las obras autorizadas y paquetes exportables para preservación. No publicar automáticamente medios o metadatos.

**Aceptación:** obra reproducible, enlace estable; una modificación no autorizada se rechaza; una versión anterior sigue identificable. Verificación criptográfica separada de identidad legal.

### Fase 2 · Memoria compartida y participación
- Piloto de 3–5 personas invitadas. Una identidad de miembro, múltiples dispositivos opcionales y permisos explícitos de custodia. Alta, baja, pérdida de clave y revocación documentadas.
- Registrar eventos firmados, identificadores únicos, validación de miembros y reglas de reconciliación entre nodos. Iniciar con intercambio manual o entre nodos autenticados; elegir después sincronización incremental según los resultados. Definir cómo se resuelven votos simultáneos, duplicados, revocaciones y particiones de red. Un registro firmado no garantiza por sí solo consenso.
- Mantener separados el catálogo público y el registro interno de miembros y cuentas. Cifrar los datos internos y aplicar control de acceso en todas las rutas y exportaciones; ningún dato privado en almacenamiento público.
- Asamblea mínima: propuesta, plazo, sí/no/abstención, resultado y acta. Una persona, un voto; gobernanza y reglas de sorteo aprobadas. No modificar la constitución por decisión automática.
- Curaduría: propuestas temáticas, exposiciones en paralelo, registro de decisiones. Definir quórum, mayorías, los supuestos de bloqueo y apelación, y normas de retirada de obras.

**Aceptación:** dos nodos reconstruyen el mismo registro tras desconectar y reconectar; el voto duplicado no cuenta; los datos privados no se recuperan desde el espacio público; una exposición propuesta por miembros puede publicarse conforme a las reglas.

### Fase 3 · Red de custodia y supervivencia
- Iniciar una demostración controlada con tres nodos instalados de forma deliberada; una Raspberry Pi puede asumir el primer acceso y facilitar el encuentro de nodos. Sus propietarios eligen qué alojan, cuota, horario y salida. No explorar equipos ajenos ni auto-instalar software.
- Comparar intercambio autenticado de bundles y un conector IPFS para contenido expresamente autorizado. Las réplicas son datos, no programas ejecutados sin autorización. Evaluar coste, latencia, seguridad e interoperabilidad.
- Medir por obra: réplicas verificadas, réplicas disponibles ahora, última verificación y estado desconocido cuando no haya evidencia. Objetivo de tres equipos independientes; reparación automática solo dentro de la comunidad autorizada y del presupuesto de almacenamiento definido.
- Distinguir acceso de conservación: un archivo offline puede estar íntegro aunque no visible en la web. El grafo público representa estados reales con retraso medido y sin identificar domicilios.
- Puerta de entrada inicial: DNS dinámico (No-IP u opción equivalente), HTTPS, configuración de red y acceso autenticado. Comprobar si la red permite conexiones entrantes; si no, valorar un relay autorizado. Mantener el dominio como fachada, no como única copia del catálogo. Posteriormente evaluar varias puertas de entrada y [DNSLink/IPNS](https://docs.ipfs.tech/concepts/ipfs-gateway/); un enlace estable no garantiza disponibilidad.

**Aceptación:** añadir una obra a tres equipos; detener el primero y acceder desde otro; desconectar los huéspedes de una obra y mostrar ausencia; reactivar uno y recuperar la obra; verificar copia en un cuarto huésped consentido cuando falte una réplica. El primer punto de entrada puede sustituirse sin perder la colección ni alterar su identificador.

### Fase 4 · Economía simulada
- Crear un registro interno auditable de operaciones ficticias, con moneda de prueba no convertible, fecha, obra, precio, coste de producción (incluye trabajo creativo si corresponde), costes comunes aprobados y excedente.
- Comparar modelos: reparto igualitario entre miembros que superan un mínimo de participación y reparto por tiempo de custodia con techo por persona. Definir intervalo, elegibilidad y tratamiento del artista como miembro; usar ventanas de tiempo verificadas, evitar contar varias veces los dispositivos de una persona.
- Ensayar una fórmula de necesidad de conservación a partir del tamaño y disponibilidad de la colección, capacidad de los huéspedes y costes estimados. El algoritmo recomienda un umbral acotado y reproducible; la comunidad lo aprueba. Evitar convertir escasez, almacenamiento o conexión continua en rentabilidad desproporcionada.
- Simular costes declarados elevados, miembros nuevos/inactivos, cuotas desiguales, retirada antes de una venta, interrupciones de conexión y redondeos. Comparar quién gana/pierde con cada modelo.
- El público solo ve la información de venta aprobada; los miembros pueden auditar cálculos y actas, no datos personales de pago. No habilitar transacciones reales hasta consensuar derechos, necesidad de figura jurídica, obligaciones fiscales y gestión de pagos.

**Aceptación:** para 10 € netos y 4 € de coste sin otros gastos, el excedente simulado suma exactamente 6 €; nunca se reparte más de lo disponible. Misma persona, mismo criterio, sin duplicar aportaciones por dispositivos. Recalcular un reparto desde el registro y obtener el mismo resultado. Sin dinero real.

### Fase 5 · Piloto artístico
- Probar una colección de pocas obras autorizadas, 3–5 (y luego 10–20) huéspedes, una asamblea y dos exposiciones. Medir carga, horas, resiliencia, accesibilidad y experiencia de incorporación/salida.
- Documentar el experimento con capturas y una breve grabación de cómo el museo crece y mengua. Recoger comentarios y revisar el white paper. Escalar hacia el límite de 500 únicamente si la operación resulta sostenible.

**Aceptación:** una audiencia comprende y experimenta la dependencia entre la comunidad y la institución; el museo conserva y muestra obras sin depender del primer huésped; la gobernanza y contabilidad son verificables e inteligibles.

## 4. Decisiones abiertas

- ¿Qué significa participar lo suficiente para tener derecho al excedente? ¿Tiempo verificable, mínimo, tope, o combinación? ¿Qué periodo se mide?
- ¿Quién invita y cómo se aprueba una alta o baja cuando hay un límite de miembros? ¿Qué ocurre si alguien renuncia o necesita desconectarse?
- ¿Qué costes de producción y comunes se admiten, y cómo se aprueban? ¿Cómo se resuelven disputas?
- ¿Qué mayoría y quórum exige cada tipo de decisión? ¿Votos individuales visibles o solo resultados verificables?
- ¿Qué información de venta será pública? ¿Qué obras pueden distribuirse y bajo qué licencia? ¿Cómo se retira una obra, incluyendo las copias ya entregadas?
- ¿Cómo distinguir el nodo desconectado del que ha perdido su copia? ¿Qué dependencia redunda la puerta de entrada?

Las decisiones se documentarán, no se incorporarán como hechos consumados. La fórmula económica y el tamaño de la comunidad son parte del experimento.

## 5. Siguiente encargo para Codex

> Abre el repositorio `rotor-studio/GHOSTMUSEUM` y revisa `WHITEPAPER.md` y `ROADMAP.md` junto a las instrucciones y documentación existentes. Trabaja únicamente en la fase 0. Crea una rama de desarrollo, identifica las partes ya implementadas y las simuladas, verifica el entorno y las pruebas, y demuestra exportación/importación de una obra sintética entre dos instancias locales aisladas. Documenta los resultados, las incidencias y el siguiente cambio propuesto. No actives conectores públicos, no expongas nodos a Internet, no manejes dinero real ni modifiques las reglas éticas. No fusiones ni despliegues cambios sin revisión. Tras la fase 0, plantea los primeros cambios de la web explicativa descritos en el apartado 2.

## Fuentes técnicas

- [README del prototipo](https://github.com/rotor-studio/GHOSTMUSEUM#readme)
- [Arquitectura](https://github.com/rotor-studio/GHOSTMUSEUM/blob/main/docs/architecture.md), [protocolo](https://github.com/rotor-studio/GHOSTMUSEUM/blob/main/docs/protocol.md) y [ética](https://github.com/rotor-studio/GHOSTMUSEUM/blob/main/ETHICS.md) existentes.
- IPFS: [identificación por contenido](https://docs.ipfs.tech/concepts/content-addressing/), [direcciones web](https://docs.ipfs.tech/how-to/address-ipfs-on-web/), [disponibilidad y gateways](https://docs.ipfs.tech/how-to/gateway-best-practices/).

Esta hoja de ruta es una propuesta de desarrollo, no una confirmación de que las funcionalidades futuras estén operativas.
