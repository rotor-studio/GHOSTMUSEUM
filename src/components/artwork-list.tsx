import Link from "next/link";

import type { Artwork } from "@/lib/domain/types";
import { isImagePath, publicPathToUrl } from "@/lib/media/preview";

export function ArtworkList({ artworks }: { artworks: Artwork[] }) {
  if (!artworks.length) {
    return (
      <div className="empty-state">
        <strong>No hay obras todavia.</strong>
        <p>Empieza en el panel admin para sembrar la primera pieza del museo.</p>
      </div>
    );
  }

  return (
    <div className="artwork-grid">
      {artworks.map((artwork) => (
        <Link key={artwork.id} href={`/artworks/${artwork.id}`} className="artwork-card">
          {isImagePath(artwork.coverImage || artwork.localPath) ? (
            <img
              className="card-image"
              src={publicPathToUrl(artwork.coverImage || artwork.localPath)}
              alt={artwork.title}
            />
          ) : null}
          <div className="artwork-card-head">
            <span className={`status status-${artwork.status}`}>{artwork.status}</span>
            <span>{artwork.year}</span>
          </div>
          <h3>{artwork.title}</h3>
          <p className="muted">{artwork.author}</p>
          <p>{artwork.description}</p>
          <p className="small-note">
            {artwork.torrentMagnet ? "torrent listo" : "sin torrent local"} ·{" "}
            {artwork.ipfsCid ? "cid presente" : "sin cid"}
          </p>
          <div className="tag-row">
            {artwork.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  );
}
