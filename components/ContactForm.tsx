"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { contact, whatsappLink } from "@/data/contact";

export function ContactForm({ projectTypes }: { projectTypes: string[] }) {
  const [preparedLink, setPreparedLink] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const projectType = String(data.get("type") ?? "");
    const message = String(data.get("message") ?? "").trim();

    if (message.length < 10) {
      const field = event.currentTarget.elements.namedItem("message") as HTMLTextAreaElement;
      field.setCustomValidity("Descreva seu projeto em pelo menos 10 caracteres.");
      field.reportValidity();
      return;
    }

    const url = whatsappLink([
      "Olá, Dan! Gostaria de conversar sobre um projeto.",
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Tipo de projeto: ${projectType}`,
      "",
      message,
    ].join("\n"));

    setPreparedLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="contact-form" method="post" onSubmit={handleSubmit} onChange={() => setPreparedLink("")} aria-describedby="form-consent">
      <noscript><p>Ative o JavaScript para usar o formulário ou <a className="text-link" href={contact.whatsapp}>fale pelo WhatsApp</a>.</p></noscript>
      <div className="form-row">
        <label>Nome<input name="name" autoComplete="name" required maxLength={100} pattern={".*\\S.*"} placeholder="Seu nome" /></label>
        <label>E-mail<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="voce@exemplo.com" /></label>
      </div>
      <label>Tipo de projeto
        <span className="select-wrap">
          <select name="type" required defaultValue="">
            <option value="" disabled>Selecione uma opção</option>
            {[...projectTypes, "Outro / Ainda não sei"].map((type) => <option key={type}>{type}</option>)}
          </select>
          <ChevronDown size={18} aria-hidden="true" />
        </span>
      </label>
      <label>Mensagem
        <textarea name="message" rows={4} required minLength={10} maxLength={1000} placeholder="O que você gostaria de desenvolver?"
          onInput={(event) => event.currentTarget.setCustomValidity("")} />
      </label>
      <label id="form-consent" className="consent">
        <input type="checkbox" name="consent" required />
        <span>Concordo em compartilhar estes dados com Dan Coelho pelo WhatsApp para receber retorno sobre meu projeto.</span>
      </label>
      <button className="button button-primary" type="submit"><MessageCircle size={19} aria-hidden="true" /> Continuar no WhatsApp</button>
      <div role="status" className="form-feedback">
        {preparedLink && <p>Mensagem pronta. Revise e confirme o envio no WhatsApp. <a className="text-link" href={preparedLink} target="_blank" rel="noopener noreferrer">Abrir novamente</a></p>}
      </div>
    </form>
  );
}
