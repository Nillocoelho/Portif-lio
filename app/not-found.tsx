import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="not-found">
        <div className="shell">
          <p className="label">Erro 404</p>
          <h1>Esta página <em>não existe.</em></h1>
          <p className="not-found-text">O endereço pode ter mudado ou foi digitado errado. Volte para o início e continue por lá.</p>
          <Link className="button button-solid" href="/"><ArrowLeft size={18} aria-hidden="true" /> Voltar ao início</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
