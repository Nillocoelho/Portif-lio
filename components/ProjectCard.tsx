import Image from "next/image";
import { Check } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { GitHubIcon } from "./BrandIcons";

export function ProjectCard({ project, featured }: { project: ProjectItem; featured: boolean }) {
  const actions = [
    { href: project.demo, label: project.demoLabel ?? "Ver demonstração" },
    { href: project.github, label: "Ver código" },
    { href: project.readme, label: "Ver README" },
    { href: project.apiDocs, label: "Documentação da API" },
  ];

  return (
    <article className={`project-card${featured ? " project-featured" : ""}`}>
      <figure className="project-figure">
        <div className="project-image">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={featured ? "(max-width: 639px) calc(100vw - 40px), (max-width: 899px) calc(100vw - 80px), 660px" : "(max-width: 639px) calc(100vw - 40px), (max-width: 1200px) 47vw, 575px"}
          />
        </div>
        <figcaption>{project.image.caption}</figcaption>
      </figure>
      <div className="project-content">
        <p className="project-category">{project.category}{project.status && <span className="status">{project.status}</span>}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="check-list">
          {project.highlights.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}
        </ul>
        <ul className="tags" aria-label="Tecnologias utilizadas">{project.techs.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        {project.nextSteps && (
          <details className="project-roadmap">
            <summary>Próximos passos</summary>
            <ul>{project.nextSteps.map((step) => <li key={step}>{step}</li>)}</ul>
            {project.plannedTechs && <p>Tecnologias previstas — {project.plannedTechs.join(", ")}.</p>}
          </details>
        )}
        {actions.some(({ href }) => href) && <div className="project-actions">
          {actions.map(({ href, label }) => href && (
            <a key={label} className="text-link" href={href} target={href.startsWith("https://") ? "_blank" : undefined} rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}>
              {href === project.github && <GitHubIcon className="size-4" />}{label}
            </a>
          ))}
        </div>}
      </div>
    </article>
  );
}
