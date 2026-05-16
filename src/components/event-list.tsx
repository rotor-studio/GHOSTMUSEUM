import type { CareEvent } from "@/lib/domain/types";

export function EventList({ events }: { events: CareEvent[] }) {
  if (!events.length) {
    return (
      <div className="empty-state">
        <strong>No hay actos de cuidado registrados.</strong>
        <p>Apareceran aqui cuando alguien proponga, aloje, relacione o restaure una pieza.</p>
      </div>
    );
  }

  return (
    <ul className="event-list">
      {events.map((event) => (
        <li key={event.id}>
          <strong>{event.eventType}</strong>: {event.note}
        </li>
      ))}
    </ul>
  );
}
