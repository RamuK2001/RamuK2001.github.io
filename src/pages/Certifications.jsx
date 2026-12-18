import { ArrowUpRight } from "lucide-react";
import { certifications } from "../data/portfolio";

export default function Certifications() {
  return (
    <section className="wrap section" id="/certifications" aria-labelledby="cert-heading">
      <h2 id="cert-heading" data-reveal>Certifications</h2>
      <div className="credentials" data-reveal-children>
        {certifications.map(({ logo, issuer, title, date, link }) => (
          <a href={link} key={title} target="_blank" rel="noreferrer" className="credential">
            <img src={logo} alt="" loading="lazy" width="68" height="68" />
            <div>
              <h3>{title}</h3>
              <p>{issuer} · {date}</p>
            </div>
            <ArrowUpRight aria-label="View credential" size={20} />
          </a>
        ))}
      </div>
    </section>
  );
}
