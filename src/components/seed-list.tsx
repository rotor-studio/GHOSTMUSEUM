import type { Seed } from "@/lib/domain/types";
import { isImagePath, publicPathToUrl } from "@/lib/media/preview";

export function SeedList({ seeds }: { seeds: Seed[] }) {
  if (!seeds.length) {
    return (
      <div className="empty-state">
        <strong>No hay semillas curatoriales.</strong>
        <p>Una semilla es una propuesta inicial que todavia necesita cuidado y contexto.</p>
      </div>
    );
  }

  return (
    <div className="simple-list">
      {seeds.map((seed) => (
        <article key={seed.id} className="simple-item">
          {isImagePath(seed.coverImage || seed.localPath) ? (
            <img
              className="card-image"
              src={publicPathToUrl(seed.coverImage || seed.localPath)}
              alt={seed.title}
            />
          ) : null}
          <div className="artwork-card-head">
            <strong>{seed.title}</strong>
            <span className={`status status-${seed.status === "alive" ? "alive" : "fragile"}`}>
              {seed.status}
            </span>
          </div>
          <p>{seed.declaration}</p>
        </article>
      ))}
    </div>
  );
}
