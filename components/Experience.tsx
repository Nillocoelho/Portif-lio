import { experiences } from "@/data/profile";

export function Experience() {
  return (
    <div id="experiencia" className="timeline">
      <h3 className="subheading">Experiência</h3>
      <ol>
        {experiences.map(({ company, role, period, summary, highlights }) => (
          <li key={company}>
            <p className="label">{period}</p>
            <div><h4>{role}</h4><p className="company">{company}</p></div>
            <div><p className="summary">{summary}</p><p className="highlights">{highlights.join(" · ")}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
