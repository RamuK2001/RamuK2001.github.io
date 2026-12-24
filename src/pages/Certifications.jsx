import { ArrowUpRight } from "lucide-react";
import { certifications } from "../data/portfolio";
import TypedHeading from "../components/TypedHeading";
import { useEntrance } from "../components/Motion";

function Badge({ logo, index }) {
  const [target, phase] = useEntrance(0.6);
  return (
    <span ref={target} className="badge" data-badge={phase} style={{ "--badge-delay": index * 100 + "ms" }}>
      <img src={logo} alt="" loading="lazy" width="68" height="68" />
    </span>
  );
}

export default function Certifications() {
  return (
    <section className="wrap section" id="/certifications" aria-labelledby="cert-heading">
      <TypedHeading id="cert-heading">Certifications</TypedHeading>
      <div className="credentials">
        {certifications.map(({ logo, issuer, title, date, link }, i) => (
          <a href={link} key={title} target="_blank" rel="noreferrer" className="credential">
            <Badge logo={logo} index={i} />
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
