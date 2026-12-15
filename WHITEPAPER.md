# GHOST MUSEUM
## Un museo que intenta sobrevivir

**White paper 0.1 · Rotor Studio (Román Torre y Ángeles Angulo) · Diciembre de 2026**

Borrador de trabajo para debate. No es todavía un reglamento definitivo ni una oferta económica.

### 1. La obra

Ghost Museum (Museo Huésped) plantea un museo sin sede permanente, compuesto por una comunidad de personas y por los ordenadores que deciden alojarlo. Su colección no pertenece a una máquina concreta. Puede multiplicar sus copias, cambiar de ubicación y permanecer incluso cuando desaparece el ordenador que la originó.

La referencia de partida es *Walkaway*, de Cory Doctorow. Si una memoria puede sobrevivir a su soporte original, ¿qué sucedería si una institución cultural pudiera hacer lo mismo? ¿Y si, además de conservar obras, la comunidad compartiese las decisiones y el valor económico que estas generan?

La infraestructura es parte de la obra. El museo es tanto la colección como el acto continuado de mantenerla viva.

### 2. Un museo que depende de su comunidad

Cada obra aspira a tener al menos tres copias íntegras en equipos independientes, idealmente accesibles a la vez. Cuando se pierde una copia, el museo detecta la carencia y busca nuevos espacios entre los miembros que han autorizado alojar obras. No necesita pedir aprobación para cada transferencia dentro de las condiciones que esos miembros hayan aceptado. Nadie recibe software ni archivos sin consentimiento; cada huésped puede limitar el almacenamiento, desconectarse o abandonar la red.

La autonomía del proyecto reside en la organización de su memoria: las copias se verifican y distribuyen según unas reglas compartidas. El sistema muestra su estado real, incluso cuando no alcanza el objetivo de tres copias.

La exposición es variable. Una pieza conservada en tres ordenadores desconectados existe en el archivo, pero puede quedar temporalmente inaccesible. Cuando un huésped vuelve a conectarse, la pieza reaparece. Un museo con una comunidad activa es un museo más vivo. Si la comunidad desaparece, la institución pierde su capacidad material de existir.

### 3. La comunidad y su gobierno

- Comunidad cerrada por invitación, con un límite inicial propuesto de **500 miembros**. El piloto será mucho más pequeño.
- Una membresía por persona, independientemente de cuántos dispositivos conecte. Artistas y personas que apoyan el museo tienen los mismos derechos.
- Una persona, un voto. No hay un director permanente, votos ponderados por dinero ni privilegios por poseer más equipos.
- Cualquier miembro puede proponer obras, exposiciones, temas o cambios en las reglas. Las decisiones comunes deben ser sencillas, verificables y accesibles: sí, no, abstención, plazo y resultado.
- Un mecanismo compartido puede elegir, por sorteo verificable entre propuestas admitidas, el tema de una próxima exposición. La máquina aplica reglas acordadas; no gobierna.
- La colección común puede admitir múltiples lecturas y exposiciones simultáneas. Un grupo minoritario puede proponer una lectura propia sin monopolizar el museo.

La participación, incluida la custodia, forma parte de la práctica artística. El valor de la comunidad no se mide por la acumulación de equipos ni por la cantidad de votos emitidos.

### 4. Una economía del excedente común

El proyecto quiere experimentar con la distribución del valor entre quienes sostienen el museo. El artista declara el coste de producción de una obra, incluido, cuando proceda, el trabajo creativo. El artista propone el precio y declara esos costes antes de la venta, bajo las reglas comunes de transparencia y aprobación que se establezcan.

Ejemplo conceptual: si una venta deja 10 € disponibles para cubrir costes y distribuir el excedente y producir la obra costó 4 €, se restituyen esos 4 € y los 6 € restantes constituyen excedente común, salvo los costes comunes explícitos y previamente acordados. Los gastos justificados son distintos del beneficio.

Todos los miembros deben poder acceder al reparto bajo las mismas condiciones. La aportación real importa: la custodia durante un periodo mínimo, o un reparto por tiempo de custodia limitado por persona, son dos fórmulas que se estudiarán. Ninguna debe favorecer desproporcionadamente a quien dispone de más máquinas o puede dejarlas encendidas indefinidamente. El algoritmo puede estimar las necesidades de conservación de la colección y ajustar el umbral de participación dentro de límites aprobados; no modifica unilateralmente los derechos económicos.

Antes de manejar dinero real se hará una simulación, sin criptomonedas, especulación ni promesas de rentabilidad. La comunidad decidirá la fórmula final, costes admisibles, periodos y mecanismo de revisión. Cualquier fase comercial requerirá revisar su encaje jurídico, fiscal y administrativo y los derechos de las obras.

### 5. Autoría, identidad y memoria

Cada obra tendrá un identificador y una dirección persistente, más una huella criptográfica por versión. Un manifiesto firmado por el artista o por quien tenga autorización recoge título, autoría declarada, licencia, fecha, huellas y versiones. Cambiar los archivos genera una versión nueva; no borra su historia.

La verificación de una firma demuestra el vínculo con una clave, no prueba por sí sola la identidad ni la titularidad de derechos. Ambas requieren un procedimiento de acreditación y rectificación.

Las copias de las obras y el registro de acontecimientos (propuestas, decisiones, versiones y custodia) pueden verificarse y mantenerse en nodos independientes. No es imprescindible una cadena de bloques. Interesa construir una memoria común auditable sin convertir cada dato en información pública e inmutable: se prevén controles de acceso, rectificaciones y retirada de contenidos.

### 6. Dos espacios de un mismo museo

**Espacio público.** Colección y exposiciones, enlace único de cada obra, estado de disponibilidad, obras vendidas y animación de nodos conectados o desconectados. No muestra cuentas internas, datos personales ni ubicaciones precisas de los hogares. El público puede ver el registro de ventas que se decida publicar (sin datos privados de compradores).

**Espacio de miembros.** Una entrada personal con las obras que se custodian, decisiones pendientes, propuestas curatoriales, asamblea, actas, administración y contabilidad verificable. Los miembros pueden comprobar el cálculo del excedente y su reparto. No es necesario hacer públicos datos personales de pago para que las cuentas sean transparentes dentro de la comunidad.

### 7. Qué queremos demostrar

Una máquina estable, quizá una Raspberry Pi con DNS dinámico, puede ser la primera puerta de entrada. Pero las obras y la memoria se conservarán fuera de ella. El museo debe funcionar entre nodos autorizados y poder recuperarse desde otra máquina. Los enlaces no deberían identificar un ordenador concreto.

La primera demostración consistirá en alojar una pequeña colección en tres equipos, apagar el primero, recuperar una obra desde los otros y ver en directo qué cambia cuando una obra queda sin huéspedes conectados. Una comunidad pequeña decidirá una exposición y simulará una venta con reparto común.

Ghost Museum propone una institución cultural en la que la capacidad de existir, decidir y generar valor depende de la participación de las personas que la mantienen.

---

**Punto de partida:** [GHOSTMUSEUM](https://github.com/rotor-studio/GHOSTMUSEUM) · [Principios éticos actuales](https://github.com/rotor-studio/GHOSTMUSEUM/blob/main/ETHICS.md) · [Arquitectura inicial](https://github.com/rotor-studio/GHOSTMUSEUM/blob/main/docs/architecture.md).

**Documento asociado:** [ROADMAP.md](ROADMAP.md).
