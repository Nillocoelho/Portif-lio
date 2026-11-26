import { workflow } from "@/data/profile";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Workflow() {
  return (
    <Section id="processo" className="workflow-section">
      <SectionHeading id="processo" eyebrow="Processo" title="Como funciona a contratação" />
      <ol className="workflow-grid">
        {workflow.map(({ title, description }, index) => (
          <li key={title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
