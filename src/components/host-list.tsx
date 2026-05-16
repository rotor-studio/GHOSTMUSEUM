import type { HostProfile } from "@/lib/domain/types";

export function HostList({ hosts }: { hosts: HostProfile[] }) {
  if (!hosts.length) {
    return (
      <div className="empty-state">
        <strong>No hay huespedes registrados.</strong>
        <p>Un huesped es una persona o nodo que aloja y cuida piezas.</p>
      </div>
    );
  }

  return (
    <div className="simple-list">
      {hosts.map((host) => (
        <article key={host.id} className="simple-item">
          <div className="artwork-card-head">
            <strong>{host.alias}</strong>
            <span>{host.careScore} cuidado</span>
          </div>
          <p>{host.statement}</p>
        </article>
      ))}
    </div>
  );
}
