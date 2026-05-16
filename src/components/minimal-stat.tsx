export function MinimalStat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="mini-stat">
      <span className="mini-stat-label">{label}</span>
      <strong>{value}</strong>
      {hint ? <span className="small-note">{hint}</span> : null}
    </div>
  );
}
