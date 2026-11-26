"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";

export function MobileNav({ links, whatsapp }: { links: { href: string; label: string }[]; whatsapp: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div className="mobile-nav" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <button
        type="button"
        ref={toggle}
        className="nav-toggle"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
      </button>
      <nav id="mobile-navigation" aria-label="Navegação principal" hidden={!open} className="mobile-panel">
        <ul>{links.map(({ href, label }) => (
          <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
        ))}</ul>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </nav>
    </div>
  );
}
