import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { siteUrl } from "@/data/site";
import "./globals.css";

const title = "Dan Coelho | Desenvolvimento Web em João Pessoa";
const description = "Dan Coelho desenvolve sites institucionais, landing pages, sistemas web e integrações de APIs para empresas e profissionais.";
const socialImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Dan Coelho — Desenvolvimento web" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title,
  description,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: profile.brand,
    type: "website",
    locale: "pt_BR",
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#main-content" className="skip-link">Ir para o conteúdo principal</a>
        {children}
      </body>
    </html>
  );
}
