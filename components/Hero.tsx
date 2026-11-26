import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import portrait from "@/public/foto.jpg";
import { profile } from "@/data/profile";
import { quoteMessage, whatsappLink } from "@/data/contact";

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="shell">
        <div className="hero-top label">
          <p><span className="dot" aria-hidden="true" />{profile.availability}</p>
          <p>{profile.location} — Atendimento remoto</p>
        </div>
        <div className="hero-main">
          <div>
            <h1 id="hero-title">Sites e sistemas web feitos <em>sob medida</em> para o seu negócio.</h1>
            <div className="hero-grid">
              <p className="hero-description">{profile.tagline}</p>
              <div className="hero-actions">
                <a className="button button-solid" href={whatsappLink(quoteMessage)} target="_blank" rel="noopener noreferrer">
                  Solicitar orçamento <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a className="button button-ghost" href="#projetos">Ver projetos <ArrowDown size={18} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-image">
              <Image src={portrait} alt="Danillo Coelho" fill loading="eager" sizes="(max-width: 639px) 380px, (max-width: 1023px) 300px, 460px" placeholder="blur" />
            </div>
            <figcaption className="label"><span>Danillo Coelho</span><span>Full Stack</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
