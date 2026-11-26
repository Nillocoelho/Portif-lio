import { MessageCircle } from "lucide-react";
import { contact, whatsappLink } from "@/data/contact";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-row">
        <p>© {new Date().getFullYear()} Danillo Coelho. Desenvolvedor de Software.</p>
        <ul>
          <li><a href={contact.github} target="_blank" rel="noopener noreferrer"><GitHubIcon className="size-4" /> GitHub</a></li>
          <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon className="size-4" /> LinkedIn</a></li>
          <li><a href={whatsappLink("Olá, Dan! Vi seu portfólio e gostaria de conversar.")} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a></li>
        </ul>
      </div>
    </footer>
  );
}
