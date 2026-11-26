import { projects } from "@/data/profile";
import type { ProjectCategory } from "@/types/portfolio";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";

const categoryOrder: ProjectCategory[] = ["Site", "Aplicação web", "Backend e API", "Mobile"];

export function Projects() {
  const orderedProjects = [...projects].sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category));

  return (
    <Section id="projetos" className="project-section">
      <SectionHeading id="projetos" eyebrow="Portfólio" title="Projetos selecionados"
        description="Conheça um pouco do meu trabalho com interfaces web, APIs e aplicativos." />
      <div className="projects-grid">
        {orderedProjects.map((project, index) => <ProjectCard key={project.title} project={project} featured={index === 0} />)}
      </div>
    </Section>
  );
}
