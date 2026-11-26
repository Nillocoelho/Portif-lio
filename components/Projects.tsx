import { projects } from "@/data/profile";
import type { ProjectCategory } from "@/types/portfolio";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";

const categoryOrder: ProjectCategory[] = ["Site", "Aplicação web", "Backend e API", "Mobile"];

export function Projects() {
  const orderedProjects = [...projects].sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category));

  return (
    <Section id="projetos" index="02" label="Projetos">
      <SectionHeading id="projetos" title={<>Trabalhos <em>selecionados</em></>}
        description="Interfaces web, APIs e aplicativos — com o que já foi entregue e o que ainda está em andamento." />
      <div className="project-list section-body">
        {orderedProjects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </Section>
  );
}
