import type { Room } from "@/lib/domain/types";
import { isImagePath, publicPathToUrl } from "@/lib/media/preview";

export function RoomList({ rooms }: { rooms: Room[] }) {
  if (!rooms.length) {
    return (
      <div className="empty-state">
        <strong>No hay salas creadas.</strong>
        <p>Una sala es una pequena exposicion o version del museo hecha por un huesped.</p>
      </div>
    );
  }

  return (
    <div className="simple-list">
      {rooms.map((room) => (
        <article key={room.id} className="simple-item">
          {isImagePath(room.coverImage) ? (
            <img className="card-image" src={publicPathToUrl(room.coverImage)} alt={room.title} />
          ) : null}
          <div className="artwork-card-head">
            <strong>{room.title}</strong>
            <span className={`status status-${room.status === "active" ? "alive" : "archived"}`}>
              {room.status}
            </span>
          </div>
          <p>{room.manifesto}</p>
        </article>
      ))}
    </div>
  );
}
