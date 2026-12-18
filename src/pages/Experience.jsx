import { useState } from "react";
import { ChevronsDown, ChevronsUp, Minus, Plus } from "lucide-react";
import { experienceData } from "../data/portfolio";

const allProjects = experienceData.flatMap(job => job.projects);

export default function Experience() {
  const [open, setOpen] = useState([allProjects[0]]);
  const expanded = open.length === allProjects.length;

  function toggle(project) {
    setOpen(current => current.includes(project)
      ? current.filter(item => item !== project)
      : [...current, project]);
  }

  return (
    <section className="wrap section" id="/experience" aria-labelledby="work-heading">
      <div className="heading-row">
        <h2 id="work-heading" data-reveal>Work experience</h2>
        <button type="button" className="text-button" onClick={() => setOpen(expanded ? [] : allProjects)}>
          {expanded ? <>Collapse all <ChevronsUp /></> : <>Expand all <ChevronsDown /></>}
        </button>
      </div>
      <div className="timeline">
        {experienceData.map(({ company, duration, role, summary, technologies, projects }, index) => (
          <article className="job" key={company}>
            <div className="employer" data-reveal>
              <h3>{company}</h3>
              <p>{duration}</p>
            </div>
            <div className="job-body">
              <h4 data-reveal>{role}</h4>
              <p data-reveal>{summary}</p>
              <ul className="tags" aria-label="Key technologies" data-reveal>
                {technologies.map(tool => <li key={tool}>{tool}</li>)}
              </ul>
              {projects.map((project, i) => {
                const shown = open.includes(project);
                const id = `project-${index}-${i}`;
                return (
                  <div className="project" key={project.title}>
                    <h5 data-reveal>
                      <button aria-expanded={shown} aria-controls={id} type="button" onClick={() => toggle(project)}>
                        {project.title}
                        {shown ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
                      </button>
                    </h5>
                    <ul className="project-details" hidden={!shown} id={id} data-reveal-children>
                      {project.points.map(point => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
