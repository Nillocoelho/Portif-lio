import { technologies } from "@/data/profile";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function TechStack() {
  return (
    <Section id="tecnologias" className="tech-section">
      <SectionHeading id="tecnologias" eyebrow="Tecnologias" title="Ferramentas que uso no desenvolvimento" />
      <div className="tech-grid">
        {technologies.map(({ title, items }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
