import type { ReactNode } from "react";

type SectionProps = { id: string; index: string; label: string; className?: string; children: ReactNode };

export function Section({ id, index, label, className = "", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section ${className}`} tabIndex={-1}>
      <div className="shell section-layout">
        <p className="section-index label" aria-hidden="true"><span>{index}</span><span>{label}</span></p>
        <div>{children}</div>
      </div>
    </section>
  );
}
