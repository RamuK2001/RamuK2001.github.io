import { useState } from "react";
import { ChevronsDown, ChevronsUp } from "lucide-react";
import { experienceData } from "../data/portfolio";
import TypedHeading from "../components/TypedHeading";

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
        <TypedHeading id="work-heading">Work experience</TypedHeading>
        <button type="button" className="text-button" onClick={() => setOpen(expanded ? [] : allProjects)}>
          {expanded ? <>Collapse all <ChevronsUp /></> : <>Expand all <ChevronsDown /></>}
        </button>
      </div>
      <div className="timeline">
        {experienceData.map(({ company, logo, duration, role, summary, technologies, projects }, index) => (
          <article className="job" key={company}>
            <div className="employer">
              <img className="employer-logo" src={logo} alt="" width="56" height="56" loading="lazy" />
              <div>
                <h3>{company}</h3>
                <p>{duration}</p>
              </div>
            </div>
            <div className="job-body">
              <h4>{role}</h4>
              <p>{summary}</p>
              <ul className="tags" aria-label="Key technologies">
                {technologies.map(tool => <li key={tool}>{tool}</li>)}
              </ul>
              {projects.map((project, i) => {
                const shown = open.includes(project);
                const id = `project-${index}-${i}`;
                return (
                  <div className="project" key={project.title}>
                    <h5>
                      <button aria-expanded={shown} aria-controls={id} type="button" onClick={() => toggle(project)}>
                        {project.title}
                        <span className="disclosure" aria-hidden="true" />
                      </button>
                    </h5>
                    <div className="project-panel" aria-hidden={!shown} id={id}>
                      <ul className="project-details">
                        {project.points.map(point => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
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
