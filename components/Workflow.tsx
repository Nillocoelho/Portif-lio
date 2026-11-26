import { workflow } from "@/data/profile";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Workflow() {
  return (
    <Section id="processo" index="05" label="Processo">
      <SectionHeading id="processo" title={<>Como funciona a <em>contratação</em></>} />
      <ol className="steps section-body">
        {workflow.map(({ title, description }, index) => (
          <li key={title}>
            <span className="step-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
