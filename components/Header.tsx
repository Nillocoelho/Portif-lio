import { ArrowUpRight } from "lucide-react";
import { contact, quoteMessage, whatsappLink } from "@/data/contact";
import { MobileNav } from "./MobileNav";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#processo", label: "Processo" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-row">
        <a className="brand" href="#inicio">Dan Coelho<span>.</span></a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <ul>{links.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <a className="link header-cta" href={whatsappLink(quoteMessage)} target="_blank" rel="noopener noreferrer">
          Solicitar orçamento <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <MobileNav links={links} whatsapp={contact.whatsapp} />
      </div>
    </header>
  );
}
