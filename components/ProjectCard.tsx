import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const actions = [
    { href: project.demo, label: project.demoLabel ?? "Ver demonstração" },
    { href: project.github, label: "Código no GitHub" },
    { href: project.readme, label: "README" },
    { href: project.apiDocs, label: "Documentação da API" },
  ];

  return (
    <article className="project">
      <figure className="project-figure">
        <div className="project-image">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 600px"
          />
        </div>
        <figcaption className="label">{project.image.caption}</figcaption>
      </figure>
      <div>
        <p className="label">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <dl className="project-meta">
          {project.status && <div><dt className="label">Status</dt><dd>{project.status}</dd></div>}
          <div><dt className="label">Destaques</dt><dd><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
          <div><dt className="label">Stack</dt><dd>{project.techs.join(", ")}</dd></div>
        </dl>
        {project.nextSteps && (
          <details className="project-roadmap">
            <summary>Próximos passos</summary>
            <ul>{project.nextSteps.map((step) => <li key={step}>{step}</li>)}</ul>
            {project.plannedTechs && <p>Tecnologias previstas: {project.plannedTechs.join(", ")}.</p>}
          </details>
        )}
        {actions.some(({ href }) => href) && <div className="project-actions">
          {actions.map(({ href, label }) => href && (
            <a key={label} className="link" href={href} target={href.startsWith("https://") ? "_blank" : undefined} rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}>
              {label} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>}
      </div>
    </article>
  );
}
