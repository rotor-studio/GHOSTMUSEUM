import Link from "next/link";
import { notFound } from "next/navigation";

import { GenerateTorrentForm } from "@/app/artworks/[id]/generate-torrent-form";
import { SectionCard } from "@/components/section-card";
import { getMuseumSnapshot } from "@/lib/data/museum";
import { isImagePath, publicPathToUrl } from "@/lib/media/preview";

type ArtworkPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { id } = await params;
  const { artworks, hosts, rooms, relations, events, seeds } = await getMuseumSnapshot();
  const artwork = artworks.find((item) => item.id === id);

  if (!artwork) {
    notFound();
  }

  const relatedHosts = hosts.filter((host) => host.hostedArtworkIds.includes(artwork.id));
  const relatedRooms = rooms.filter((room) => room.artworkIds.includes(artwork.id));
  const relatedRelations = relations.filter(
    (relation) =>
      (relation.fromType === "artwork" && relation.fromId === artwork.id) ||
      (relation.toType === "artwork" && relation.toId === artwork.id)
  );
  const relatedEvents = events.filter(
    (event) => event.subjectType === "artwork" && event.subjectId === artwork.id
  );
  const seed = seeds.find((item) => item.artworkId === artwork.id);

  return (
    <main className="page-shell narrow">
      <Link href="/museum" className="back-link">
        ← Volver al museo
      </Link>

      <SectionCard
        title={artwork.title}
        eyebrow={artwork.status}
        description="Esta ficha resume una obra: archivo, contexto, cuidado y formas de replicarla."
      >
        {isImagePath(artwork.coverImage || artwork.localPath) ? (
          <img
            className="detail-image"
            src={publicPathToUrl(artwork.coverImage || artwork.localPath)}
            alt={artwork.title}
          />
        ) : null}
        <div className="detail-grid">
          <div>
            <p className="detail-label">Autoria</p>
            <p>{artwork.author}</p>
          </div>
          <div>
            <p className="detail-label">Ano</p>
            <p>{artwork.year}</p>
          </div>
          <div>
            <p className="detail-label">Tipo</p>
            <p>{artwork.mediaType}</p>
          </div>
          <div>
            <p className="detail-label">Ruta local</p>
            <p>{artwork.localPath}</p>
          </div>
        </div>
        <p>{artwork.description}</p>
        <ul className="reference-list">
          <li>CID: {artwork.ipfsCid ?? "sin replica IPFS todavia"}</li>
          <li>Torrent: {artwork.torrentMagnet ?? "sin magnet disponible"}</li>
          <li>Capa permanente: {artwork.arweaveTx ?? "sin copia permanente"}</li>
        </ul>
        {artwork.localPath.startsWith("public/") ? (
          <div className="download-stack">
            <a className="secondary-button" href={`/${artwork.localPath.replace(/^public\//, "")}`}>
              Abrir archivo local
            </a>
            <GenerateTorrentForm artworkId={artwork.id} />
          </div>
        ) : null}
        <div className="tag-row">
          {artwork.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </SectionCard>

      <div className="content-grid single-column">
        <SectionCard
          title="Semilla curatorial"
          eyebrow="como entra"
          description="Explica por que esta pieza entro en el museo y desde que intencion."
        >
          <p>{seed?.declaration ?? "Todavia no hay semilla curatorial declarada para esta obra."}</p>
        </SectionCard>

        <SectionCard
          title="Quien la cuida"
          eyebrow="huespedes"
          description="Muestra quien esta alojando o sosteniendo esta pieza."
        >
          {relatedHosts.length ? (
            <ul className="plain-list">
              {relatedHosts.map((host) => (
                <li key={host.id}>
                  {host.alias}: {host.statement}
                </li>
              ))}
            </ul>
          ) : (
            <p>Nadie la aloja todavia.</p>
          )}
        </SectionCard>

        <SectionCard
          title="En que salas aparece"
          eyebrow="contextos"
          description="Lista las salas o exposiciones donde esta obra ha sido incluida."
        >
          {relatedRooms.length ? (
            <ul className="plain-list">
              {relatedRooms.map((room) => (
                <li key={room.id}>{room.title}</li>
              ))}
            </ul>
          ) : (
            <p>Todavia no forma parte de ninguna sala.</p>
          )}
        </SectionCard>

        <SectionCard
          title="Relaciones"
          eyebrow="grafo minimo"
          description="Conexiones simples entre esta obra y otras piezas o salas."
        >
          {relatedRelations.length ? (
            <ul className="plain-list">
              {relatedRelations.map((relation) => (
                <li key={relation.id}>
                  {relation.relationType}: {relation.note}
                </li>
              ))}
            </ul>
          ) : (
            <p>Esta obra todavia no ha sido relacionada con otras.</p>
          )}
        </SectionCard>

        <SectionCard
          title="Actos de cuidado"
          eyebrow="traza"
          description="Historial minimo de propuestas, adopciones o anotaciones sobre la obra."
        >
          {relatedEvents.length ? (
            <ul className="plain-list">
              {relatedEvents.map((event) => (
                <li key={event.id}>
                  {event.eventType}: {event.note}
                </li>
              ))}
            </ul>
          ) : (
            <p>Aun no hay actos de cuidado registrados sobre esta obra.</p>
          )}
        </SectionCard>
      </div>
    </main>
  );
}
