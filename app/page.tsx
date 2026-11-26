import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { Workflow } from "@/components/Workflow";
import { contact } from "@/data/contact";
import { profile, technologies } from "@/data/profile";
import { services } from "@/data/services";
import { siteUrl } from "@/data/site";

export default function Home() {
  const personId = `${siteUrl ?? ""}#dan-coelho`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: profile.brand,
        jobTitle: profile.role,
        url: siteUrl,
        image: siteUrl ? new URL("/foto.jpg", siteUrl).href : "/foto.jpg",
        email: contact.email,
        telephone: contact.phone,
        sameAs: [contact.github, contact.linkedin],
        knowsAbout: technologies.flatMap(({ items }) => items),
      },
      ...services.map(({ title, description }) => ({
        "@type": "Service",
        name: title,
        description,
        provider: { "@id": personId },
        url: `${siteUrl ?? ""}#servicos`,
      })),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
        <Projects />
        <About />
        <TechStack />
        <Workflow />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
