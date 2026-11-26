import { BriefcaseBusiness, Download, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { Experience } from "./Experience";

export function About() {
  return (
    <Section id="sobre" className="about-section">
      <div className="about-layout">
        <div>
          <SectionHeading id="sobre" eyebrow="Sobre mim" title="Da interface à estrutura por trás dela" />
          <div className="about-copy">{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <a className="text-link" href={profile.resume} download><Download size={17} aria-hidden="true" /> Baixar currículo</a>
        </div>
        <aside className="qualifications" aria-label="Formação e atuação">
          <div>
            <BriefcaseBusiness size={23} aria-hidden="true" />
            <div><h3>Atuação</h3><p>{profile.qualifications[0]}</p><p>{profile.qualifications[1]}</p></div>
          </div>
          <div>
            <GraduationCap size={24} aria-hidden="true" />
            <div><h3>Formação</h3><p>{profile.qualifications[2]}</p><p>{profile.qualifications[3]}</p></div>
          </div>
        </aside>
      </div>
      <Experience />
    </Section>
  );
}
