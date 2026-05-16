import Link from "next/link";

import { AddArtworkForm } from "@/components/admin/add-artwork-form";
import { AddEventForm } from "@/components/admin/add-event-form";
import { AddHostForm } from "@/components/admin/add-host-form";
import { AddRelationForm } from "@/components/admin/add-relation-form";
import { AddRoomForm } from "@/components/admin/add-room-form";
import { AddSeedForm } from "@/components/admin/add-seed-form";
import { SectionCard } from "@/components/section-card";
import { loadArtworks, loadEvents, loadHosts, loadRooms, loadSeeds } from "@/lib/data/museum";

export default async function AdminPage() {
  const repoUrl = "https://github.com/rotor-studio/GHOSTMUSEUM";
  const artworks = await loadArtworks();
  const rooms = await loadRooms();
  const seeds = await loadSeeds();
  const hosts = await loadHosts();
  const events = await loadEvents();

  return (
    <main className="page-shell">
      <header className="hero compact">
        <div>
          <p className="eyebrow">administracion local</p>
          <h1>Ghost Museum</h1>
          <p className="hero-copy">
            Panel minimo para sembrar obras, semillas y salas en local. No publica nada en redes
            externas por si solo.
          </p>
        </div>
        <div className="hero-aside">
          <span className="kicker">Coleccion actual</span>
          <strong>{artworks.length}</strong>
          <span>
            {artworks.length} obras · {seeds.length} semillas · {rooms.length} salas ·{" "}
            {hosts.length} huespedes · {events.length} actos
          </span>
          <a className="repo-link" href={repoUrl} target="_blank" rel="noreferrer">
            Ver repositorio
          </a>
        </div>
      </header>

      <div className="content-grid">
        <SectionCard
          title="Sembrar una obra"
          eyebrow="alta local"
          description="Sirve para crear la primera version de una obra dentro del museo."
        >
          <AddArtworkForm />
        </SectionCard>

        <SectionCard
          title="Crear una semilla"
          eyebrow="propuesta"
          description="Sirve para registrar una propuesta inicial antes o despues de existir una obra."
        >
          <AddSeedForm />
        </SectionCard>

        <SectionCard
          title="Crear una sala"
          eyebrow="curaduria"
          description="Sirve para agrupar obras en una pequeña exposicion o para crear un fork."
        >
          <AddRoomForm />
        </SectionCard>

        <SectionCard
          title="Crear un huesped"
          eyebrow="infraestructura"
          description="Sirve para registrar quien aloja, conserva o adopta piezas."
        >
          <AddHostForm />
        </SectionCard>

        <SectionCard
          title="Crear una relacion"
          eyebrow="grafo"
          description="Sirve para conectar obras, semillas y salas con una logica curatorial."
        >
          <AddRelationForm />
        </SectionCard>

        <SectionCard
          title="Registrar un acto"
          eyebrow="cuidado"
          description="Sirve para dejar constancia de una accion: proponer, alojar, restaurar o bifurcar."
        >
          <AddEventForm />
        </SectionCard>

        <SectionCard
          title="Que hace exactamente"
          eyebrow="transparencia"
          description="Esto es lo que ocurre cuando guardas elementos curatoriales desde este panel."
        >
          <ul className="plain-list">
            <li>Guarda el archivo subido en `public/uploads/` si adjuntas uno.</li>
            <li>Anade o actualiza la entrada en `museum-data/artworks.json`.</li>
            <li>Anade o actualiza semillas en `museum-data/seeds.json`.</li>
            <li>Anade o actualiza salas en `museum-data/rooms.json`.</li>
            <li>Anade o actualiza huespedes en `museum-data/hosts.json`.</li>
            <li>Anade o actualiza relaciones en `museum-data/relations.json`.</li>
            <li>Anade o actualiza actos de cuidado en `museum-data/events.json`.</li>
            <li>Puede generar un `.torrent` local y su magnet de forma explicita.</li>
            <li>No sube nada a IPFS ni a Arweave automaticamente.</li>
          </ul>
          <p className="small-note">
            Vuelve a <Link href="/museum">la portada del museo</Link> para ver la coleccion actualizada.
          </p>
        </SectionCard>
      </div>
    </main>
  );
}
