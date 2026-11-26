import type { Metadata, Viewport } from "next";
import { Geist_Mono, Newsreader, Public_Sans } from "next/font/google";
import { profile } from "@/data/profile";
import { siteUrl } from "@/data/site";
import "./globals.css";

const sans = Public_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });

const title = "Danillo Coelho | Desenvolvimento Web em João Pessoa";
const description = "Danillo Coelho desenvolve sites institucionais, landing pages, sistemas web e integrações de APIs para empresas e profissionais.";
const socialImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Danillo Coelho — Desenvolvimento web" };

export const viewport: Viewport = { themeColor: "#0f1a2b" };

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
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">Ir para o conteúdo principal</a>
        {children}
      </body>
    </html>
  );
}
