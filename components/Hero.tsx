import Image from "next/image";
import { Code2, MapPin, MessageCircle } from "lucide-react";
import portrait from "@/public/foto.jpg";
import { profile } from "@/data/profile";
import { quoteMessage, whatsappLink } from "@/data/contact";

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="availability"><span aria-hidden="true" />{profile.availability}</p>
          <h1 id="hero-title">Desenvolvimento web que <em>transforma ideias em soluções.</em></h1>
          <p className="hero-description">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={whatsappLink(quoteMessage)} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={19} aria-hidden="true" /> Solicitar um orçamento
            </a>
            <a className="button button-secondary" href="#projetos">Conhecer projetos</a>
          </div>
          <p className="hero-location"><MapPin size={17} aria-hidden="true" />{profile.location} <span aria-hidden="true">·</span> Atendimento remoto</p>
        </div>
        <figure className="hero-portrait">
          <div className="portrait-image">
            <Image
              src={portrait}
              alt="Danillo Coelho"
              fill
              loading="eager"
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 899px) 390px, 400px"
              placeholder="blur"
            />
          </div>
          <figcaption>
            <span className="portrait-mark"><Code2 size={23} aria-hidden="true" /></span>
            <span><strong>{profile.brand}</strong><br /><span>Desenvolvedor Full Stack</span></span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
