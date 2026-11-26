import Link from "next/link";
import { contact } from "@/data/contact";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-row">
        <p>© {new Date().getFullYear()} Danillo Coelho — João Pessoa, PB</p>
        <ul>
          <li><a href={contact.repository} target="_blank" rel="noopener noreferrer">Código deste site</a></li>
          <li><Link href="/#inicio">Voltar ao topo ↑</Link></li>
        </ul>
      </div>
    </footer>
  );
}
