import { contact, quoteMessage, whatsappLink } from "@/data/contact";
import { profile } from "@/data/profile";
import { MobileNav } from "./MobileNav";
import { Terminal } from "lucide-react";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre mim" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-row">
        <a className="brand" href="#inicio">
          <span className="brand-mark"><Terminal aria-hidden="true" size={19} /></span>
          {profile.brand}
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <ul>{links.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <a className="button button-header" href={whatsappLink(quoteMessage)} target="_blank" rel="noopener noreferrer">
          Solicitar orçamento
        </a>
        <MobileNav links={links} whatsapp={contact.whatsapp} />
      </div>
    </header>
  );
}
