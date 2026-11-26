import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { Experience } from "./Experience";

export function About() {
  return (
    <Section id="sobre" index="03" label="Sobre">
      <SectionHeading id="sobre" title={<>Da interface à <em>estrutura</em> por trás dela</>} />
      <div className="about-copy section-body">
        {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <a className="button button-solid resume-button" href={profile.resume} download>
          <Download size={20} aria-hidden="true" /> Baixar currículo <span className="resume-meta">PDF · 46 KB</span>
        </a>
      </div>
      <div className="facts">
        <div><h3>Atuação</h3><p>{profile.qualifications[0]}</p><p>{profile.qualifications[1]}</p></div>
        <div><h3>Formação</h3><p>{profile.qualifications[2]}</p><p>{profile.qualifications[3]}</p></div>
      </div>
      <Experience />
    </Section>
  );
}
