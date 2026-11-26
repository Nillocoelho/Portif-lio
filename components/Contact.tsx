import { ArrowUpRight } from "lucide-react";
import { contact, whatsappLink } from "@/data/contact";
import { services } from "@/data/services";
import { ContactForm } from "./ContactForm";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contato" index="06" label="Contato" className="contact">
      <h2 id="contato-title">Vamos tirar sua ideia do <em>papel?</em></h2>
      <div className="contact-grid">
        <div className="contact-direct">
          <p className="contact-intro">Conte um pouco sobre o projeto. Respondo com os próximos passos e uma estimativa inicial.</p>
          <div>
            <span className="label">E-mail</span>
            <a className="big" href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div>
            <span className="label">WhatsApp</span>
            <a className="big" href={whatsappLink("Olá, Danillo! Gostaria de conversar sobre um projeto.")} target="_blank" rel="noopener noreferrer">{contact.phone}</a>
          </div>
          <div className="contact-links">
            <a className="link" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="link" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <ContactForm projectTypes={services.map(({ title }) => title)} />
      </div>
    </Section>
  );
}
