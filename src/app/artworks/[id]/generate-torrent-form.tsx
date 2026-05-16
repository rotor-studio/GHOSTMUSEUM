"use client";

import { useState, useTransition } from "react";

export function GenerateTorrentForm({ artworkId }: { artworkId: string }) {
  const [message, setMessage] = useState("Genera un .torrent local solo si quieres distribuir esta obra por tu cuenta.");
  const [isPending, startTransition] = useTransition();

  return (
    <div className="torrent-actions">
      <a className="secondary-button" href={`/api/artworks/${artworkId}/torrent`}>
        Descargar .torrent
      </a>
      <button
        type="button"
        className="secondary-button"
        disabled={isPending}
        onClick={() => {
          startTransition(async () => {
            const response = await fetch(`/api/artworks/${artworkId}/torrent`);
            if (!response.ok) {
              const payload = (await response.json()) as { error?: string };
              setMessage(payload.error ?? "No se pudo generar el torrent.");
              return;
            }
            setMessage("Torrent disponible. Si la descarga no comenzo, usa el enlace de descarga.");
          });
        }}
      >
        {isPending ? "Generando..." : "Preparar torrent"}
      </button>
      <p className="small-note">{message}</p>
    </div>
  );
}
