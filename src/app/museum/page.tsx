import Link from "next/link";

import { ArtworkList } from "@/components/artwork-list";
import { EventList } from "@/components/event-list";
import { HostList } from "@/components/host-list";
import { MinimalStat } from "@/components/minimal-stat";
import { RoomList } from "@/components/room-list";
import { SectionCard } from "@/components/section-card";
import { SeedList } from "@/components/seed-list";
import { SurvivalPanel } from "@/components/survival-panel";
import { getMuseumSnapshot } from "@/lib/data/museum";

export default async function MuseumPage() {
  const repoUrl = "https://github.com/rotor-studio/GHOSTMUSEUM";
  const { manifest, artworks, seeds, hosts, rooms, events, sampleState, survival } =
    await getMuseumSnapshot();
  const endangeredArtworks = artworks.filter((artwork) =>
    survival.endangeredArtworkIds.includes(artwork.id)
  );
  const recentEvents = [...events].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);
  const visibleRooms = rooms.slice(0, 3);
  const visibleSeeds = seeds.slice(0, 3);

  return (
    <main className="page-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">ghost museum / museo distribuido</p>
          <h1>Ghost Museum</h1>
          <p className="hero-copy">{manifest.tagline}</p>
        </div>
        <div className="hero-aside">
          <span className="kicker">Estado general</span>
          <strong>{survival.score}/100</strong>
          <span>{survival.label}</span>
          <a className="repo-link" href={repoUrl} target="_blank" rel="noreferrer">
            Ver repositorio
          </a>
        </div>
      </header>

      <div className="content-grid">
        <SectionCard title="Portada" eyebrow="institucion fantasma">
          <p className="section-note">Que es: una introduccion corta al museo y a su proposito.</p>
          <p>
            {manifest.curatorialIntent} Ahora el museo empieza a pensarse como un sistema de
            cuidado: una obra existe si alguien la propone, la aloja, la relaciona o la rescata.
          </p>
        </SectionCard>

        <SectionCard title="Manifiesto inicial" eyebrow="principios">
          <p className="section-note">
            Que es: las reglas simples que explican como quiere comportarse este museo.
          </p>
          <ol className="manifesto-list">
            {manifest.manifesto.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </SectionCard>

        <SectionCard title="Estado de supervivencia" eyebrow="archivo vivo">
          <p className="section-note">
            Que es: una lectura rapida de si el museo esta vivo, fragil o casi vacio.
          </p>
          <SurvivalPanel sampleState={sampleState} survival={survival} />
        </SectionCard>

        <SectionCard title="Convertirse en nodo huésped" eyebrow="hospitalidad">
          <p className="section-note">Que es: las acciones minimas para ayudar a conservar el museo.</p>
          <p>
            Para participar no hace falta entender toda la teoria. Solo una accion clara: alojar,
            cuidar o relacionar una pieza para que no desaparezca.
          </p>
          <pre className="code-block">
            <code>{`npm install
npm run dev
npm run museum -- validate
npm run museum -- survival-report`}</code>
          </pre>
          <p className="small-note">
            Ningun nodo debe ejecutarse sin consentimiento, ni instalar procesos ocultos, ni
            autopropagarse.
          </p>
          <p className="small-note">
            Si quieres cargar obra nueva sin tocar JSON a mano, usa el{" "}
            <Link href="/admin">panel de administracion local</Link>.
          </p>
        </SectionCard>

        <SectionCard title="Guia rapida" eyebrow="para dummies">
          <p className="section-note">Que es: un resumen de uso en menos de un minuto.</p>
          <ul className="plain-list">
            <li>Para ver el museo: abre esta portada y entra en una obra.</li>
            <li>Para sembrar una obra: entra en el panel admin y rellena un formulario.</li>
            <li>Para cuidarla: manten su archivo, relaciona la pieza o incluyela en una sala.</li>
            <li>Para replicarla: descarga o genera su torrent local.</li>
            <li>IPFS y la capa permanente siguen siendo opcionales y manuales.</li>
          </ul>
        </SectionCard>

        <SectionCard title="Resumen vital" eyebrow="ahora mismo">
          <p className="section-note">
            Que es: cuantos elementos reales tiene el museo en este momento.
          </p>
          <div className="mini-stat-grid">
            <MinimalStat label="Obras" value={artworks.length} />
            <MinimalStat label="Semillas" value={seeds.length} />
            <MinimalStat label="Huespedes" value={hosts.length} />
            <MinimalStat label="Salas" value={rooms.length} />
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Obras"
        eyebrow="coleccion visible"
        description="Aqui aparecen las piezas que ya existen como obras registradas dentro del museo."
      >
        <ArtworkList artworks={artworks} />
      </SectionCard>

      <div className="content-grid">
        <SectionCard
          title="Obras en peligro"
          eyebrow="necesitan cuidado"
          description="Piezas que todavia no tienen suficiente cuidado, contexto o replicas."
        >
          {endangeredArtworks.length ? (
            <ul className="plain-list">
              {endangeredArtworks.map((artwork) => (
                <li key={artwork.id}>
                  <Link href={`/artworks/${artwork.id}`}>{artwork.title}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>No hay obras en peligro inmediato.</p>
          )}
        </SectionCard>

        <SectionCard
          title="Huespedes"
          eyebrow="quien cuida"
          description="Personas o nodos que alojan piezas y mantienen vivo el museo."
        >
          <HostList hosts={hosts} />
        </SectionCard>

        <SectionCard
          title="Salas mutantes"
          eyebrow="versiones del museo"
          description="Pequenas exposiciones o versiones del museo que pueden cambiar o bifurcarse."
        >
          <RoomList rooms={visibleRooms} />
        </SectionCard>

        <SectionCard
          title="Semillas curatoriales"
          eyebrow="lo que entra primero"
          description="Propuestas iniciales que aun no han sido suficientemente cuidadas o desarrolladas."
        >
          <SeedList seeds={visibleSeeds} />
        </SectionCard>

        <SectionCard
          title="Ultimos actos de cuidado"
          eyebrow="historial"
          description="Pequenas acciones que muestran como cambia el museo con el tiempo."
        >
          <EventList events={recentEvents} />
        </SectionCard>
      </div>

      <footer className="footer-bar">
        <span>Version {manifest.version}</span>
        <Link href="/admin">Panel admin</Link>
        <a href={repoUrl} target="_blank" rel="noreferrer">
          Repositorio
        </a>
        {artworks[0] ? <Link href={`/artworks/${artworks[0].id}`}>Abrir primera obra</Link> : null}
      </footer>
    </main>
  );
}
