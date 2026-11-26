import { Check, Globe, LayoutDashboard, PanelsTopLeft, Plug } from "lucide-react";
import { services } from "@/data/services";
import { whatsappLink } from "@/data/contact";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

const icons = { institutional: Globe, landing: PanelsTopLeft, system: LayoutDashboard, integration: Plug };

export function Services() {
  return (
    <Section id="servicos" className="service-section">
      <SectionHeading
        id="servicos"
        eyebrow="Serviços"
        title="O que posso desenvolver para você"
        description="Da apresentação do seu negócio na web à automação das tarefas que tomam tempo no dia a dia."
      />
      <div className="services-grid">
        {services.map((service) => {
          const Icon = icons[service.id];
          return (
            <article key={service.id} className="service-card">
              <div className="service-icon"><Icon size={23} aria-hidden="true" /></div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="check-list">
                  {service.features.map((feature) => (
                    <li key={feature}><Check aria-hidden="true" size={16} />{feature}</li>
                  ))}
                </ul>
                <a className="text-link" aria-label={`Solicitar orçamento — ${service.title}`} href={whatsappLink(service.message)} target="_blank" rel="noopener noreferrer">
                  Solicitar orçamento
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
