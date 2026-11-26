import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  title: ReactNode;
  description?: string;
};

export function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <h2 id={`${id}-title`}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}
