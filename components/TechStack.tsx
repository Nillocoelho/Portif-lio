import { technologies } from "@/data/profile";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function TechStack() {
  return (
    <Section id="tecnologias" index="04" label="Stack">
      <SectionHeading id="tecnologias" title="Ferramentas do dia a dia" />
      <dl className="stack-list section-body">
        {technologies.map(({ title, items }) => (
          <div key={title}>
            <dt className="label">{title}</dt>
            <dd>{items.map((item) => <span key={item}>{item}</span>)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
