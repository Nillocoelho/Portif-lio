import { experiences } from "@/data/profile";

export function Experience() {
  return (
    <details id="experiencia" className="experience">
      <summary>Experiência profissional</summary>
      <ol className="experience-list">
        {experiences.map(({ company, role, period, summary, highlights }) => (
          <li key={company}>
            <h3>{role}</h3>
            <p className="experience-period">{company} · {period}</p>
            <p>{summary}</p>
            <ul>{highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          </li>
        ))}
      </ol>
    </details>
  );
}
