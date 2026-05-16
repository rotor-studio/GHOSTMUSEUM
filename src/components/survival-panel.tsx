import type { SurvivalState } from "@/lib/domain/types";
import type { SurvivalScore } from "@/lib/survival/calculate";

import { VitalPulse } from "@/components/vital-pulse";

export function SurvivalPanel({
  sampleState,
  survival,
}: {
  sampleState: SurvivalState;
  survival: SurvivalScore;
}) {
  return (
    <div className="survival-layout">
      <VitalPulse survival={survival} />
      <ul className="metric-list">
        <li>
          <span>Huespedes activos</span>
          <strong>{survival.details.activeHosts}</strong>
        </li>
        <li>
          <span>Salas activas</span>
          <strong>{survival.details.activeRooms}</strong>
        </li>
        <li>
          <span>Forks visibles</span>
          <strong>{survival.details.forkedRooms}</strong>
        </li>
        <li>
          <span>Obras en peligro</span>
          <strong>{survival.details.endangeredArtworks}</strong>
        </li>
      </ul>
      <p className="small-note">
        Ultima lectura de ejemplo: {new Date(sampleState.checkedAt).toLocaleString("es-ES")}. El
        indice actual se recalcula en local a partir de los JSON del museo.
      </p>
    </div>
  );
}
