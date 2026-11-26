import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { whatsappLink } from "@/data/contact";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <Section id="servicos" index="01" label="Serviços">
      <SectionHeading
        id="servicos"
        title={<>O que posso <em>construir</em> para você</>}
        description="Da apresentação do seu negócio na web à automação das tarefas que tomam tempo no dia a dia."
      />
      <ol className="service-list section-body">
        {services.map((service, index) => (
          <li key={service.id} className="service-row">
            <span className="service-num label" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{service.title}</h3>
            <div>
              <p>{service.description}</p>
              <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <a className="link" aria-label={`Solicitar orçamento — ${service.title}`} href={whatsappLink(service.message)} target="_blank" rel="noopener noreferrer">
                Solicitar orçamento <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
