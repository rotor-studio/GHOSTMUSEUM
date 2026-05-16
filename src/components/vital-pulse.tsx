import type { SurvivalScore } from "@/lib/survival/calculate";

export function VitalPulse({ survival }: { survival: SurvivalScore }) {
  const pct = `${survival.score}%`;

  return (
    <div className="vital-pulse">
      <div className="vital-meter" aria-label={`Estado vital ${survival.score} sobre 100`}>
        <div className="vital-meter-fill" style={{ width: pct }} />
      </div>
      <div className="vital-meta">
        <strong>{survival.score}/100</strong>
        <span>{survival.label}</span>
        <span>Pulso: {survival.pulse}</span>
      </div>
    </div>
  );
}
