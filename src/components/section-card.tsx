import type { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  children: ReactNode;
};

export function SectionCard({ title, eyebrow, description, children }: SectionCardProps) {
  return (
    <section className="section-card">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
      <div className="section-body">{children}</div>
    </section>
  );
}
