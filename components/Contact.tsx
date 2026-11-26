import { Mail, MessageCircle, Code2 } from "lucide-react";
import { contact, whatsappLink } from "@/data/contact";
import { services } from "@/data/services";
import { ContactForm } from "./ContactForm";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { GitHubIcon } from "./BrandIcons";

export function Contact() {
  return (
    <Section id="contato" className="contact-section">
      <div className="contact-layout">
        <div className="contact-copy">
          <SectionHeading id="contato" eyebrow="Contato" title="Vamos tirar sua ideia do papel?"
            description="Conte um pouco sobre seu projeto. Vamos conversar sobre a melhor solução para sua necessidade." />
          <div className="direct-contact">
            <a href={whatsappLink("Olá, Dan! Gostaria de conversar sobre um projeto.")} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={22} aria-hidden="true" /><span><strong>WhatsApp</strong><br />{contact.phone}</span>
            </a>
            <a href={`mailto:${contact.email}`}><Mail size={22} aria-hidden="true" /><span><strong>E-mail</strong><br />{contact.email}</span></a>
          </div>
          <div className="contact-links">
            <a className="text-link" href={contact.github} target="_blank" rel="noopener noreferrer"><GitHubIcon className="size-4" /> GitHub</a>
            <a className="text-link" href={contact.repository} target="_blank" rel="noopener noreferrer"><Code2 size={18} aria-hidden="true" /> Repositório do portfólio</a>
          </div>
        </div>
        <ContactForm projectTypes={services.map(({ title }) => title)} />
      </div>
    </Section>
  );
}
