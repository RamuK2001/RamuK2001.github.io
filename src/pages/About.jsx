import { BarChart3, Cloud, Code2, GraduationCap, Layers, Network, Trophy, Workflow } from "lucide-react";
import { skills } from "../data/portfolio";

const icons = [Layers, Network, Code2, Cloud, Workflow, BarChart3];

export function Skills() {
  return (
    <section className="wrap section" id="/skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading" data-reveal>Technical skills</h2>
      <div className="skills" data-reveal-children>
        {skills.map(({ title, tools }, i) => {
          const Icon = icons[i];
          return (
            <div key={title}>
              <Icon size={26} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{tools}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function About() {
  return (
    <section className="wrap section about" id="/about" aria-labelledby="about-heading">
      <div data-reveal-children>
        <h2 id="about-heading">About me</h2>
        <p>I’m Ramakrishna, a Data and AI Engineer based in Hyderabad, India. I started out building software in Java, then spent four years at Infosys working on data pipelines, lakehouses and cloud infrastructure.</p>
        <p>At Tiger Analytics, I work on conversational AI. When someone asks a question about their data, they can see the numbers, explore a chart, and check the exact SQL query that produced the answer.</p>
        <h3><GraduationCap /> Education</h3>
        <p><strong>B.Tech in Electronics &amp; Communication Engineering</strong><br />
          Vardhaman College of Engineering, Hyderabad<br />
          Jun 2018 – May 2022
        </p>
      </div>
      <div className="awards" data-reveal-children>
        <h3><Trophy /> Awards and recognition</h3>
        <p>I led the architecture and delivery walkthrough for external auditors that helped Infosys earn the{" "}
          <a href="https://partner.microsoft.com/en-us/partnership/specialization/data-warehouse-migration#tab-4" target="_blank" rel="noreferrer">
            Data Warehouse Migration to Microsoft Azure specialization
          </a>.
        </p>
        <p>Clients recognized me for resolving a critical incident during month-end close and for helping other teams automate deployments and improve ETL practices.</p>
        <p>At Infosys, I received quarterly <strong>Rise Insta awards</strong>, the <strong>Business Ninja Award</strong> and an <strong>Outstanding</strong> rating in two annual performance reviews.</p>
      </div>
    </section>
  );
}
