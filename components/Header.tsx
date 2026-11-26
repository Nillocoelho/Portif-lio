import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contact, quoteMessage, whatsappLink } from "@/data/contact";
import { MobileNav } from "./MobileNav";

const links = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#processo", label: "Processo" },
  { href: "/#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-row">
        <Link className="brand" href="/#inicio">Danillo Coelho<span>.</span></Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <ul>{links.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <a className="link header-cta" aria-label="Solicitar orçamento pelo WhatsApp" href={whatsappLink(quoteMessage)} target="_blank" rel="noopener noreferrer">
          <span className="cta-full">Solicitar orçamento</span><span className="cta-short">Orçamento</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <MobileNav links={links} whatsapp={contact.whatsapp} />
      </div>
    </header>
  );
}
