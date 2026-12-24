import { ArrowDown, Award, Bot, Briefcase, CheckCircle2, Database, Download, ListChecks, Mail, MapPin, UploadCloud, Zap } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { certifications, profile } from "../data/portfolio";
import TechStack from "../components/TechStack";
import CountUp from "../components/CountUp";
import TypedHeading from "../components/TypedHeading";

const metrics = [
  [Briefcase, 4, "+", "Years of experience"],
  [UploadCloud, 20, "+ TB", "Data migrated to Azure"],
  [Database, 2.5, "B+", "Product records classified"],
  [ListChecks, 1800, "+", "Automated AI platform tests"],
  [Award, certifications.length, "", "Certifications"],
  [Zap, 85, "%", "Faster environment setup"],
  [CheckCircle2, 99, "%", "Pipeline success rate"],
  [Bot, 60, "%", "Fewer lookups per AI answer"],
];

export function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} aria-label="GitHub" title="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
      <a href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
      <a href={"mailto:" + profile.email} aria-label="Email" title="Email"><Mail /></a>
    </div>
  );
}

export default function Home() {
  return (
    <section className="home" aria-labelledby="name">
      <div className="hero">
        <div className="wrap hero-inner">
          <div className="intro">
            <p className="eyebrow">Data &amp; AI Engineer</p>
            <TypedHeading as="h1" id="name" accent="Karnati.">Ramakrishna</TypedHeading>
            <p className="intro-text">
              I build data platforms on <strong>Azure&nbsp;Databricks</strong> and <strong>Microsoft&nbsp;Fabric</strong>,
              and <strong>AI&nbsp;agents</strong> that answer business questions in plain English.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#/experience">View experience <ArrowDown size={18} /></a>
              <a className="button secondary" href={profile.resume} download>
                <Download size={18} /> Download resume
              </a>
            </div>
            <div className="byline">
              <Socials />
              <span className="location"><MapPin size={16} /> {profile.location}</span>
            </div>
          </div>
          <TechStack />
        </div>
      </div>
      <dl className="wrap metrics" aria-label="Career highlights">
        {metrics.map(([Icon, value, suffix, label]) => (
          <div className="metric" key={label}>
            <dt><Icon aria-hidden="true" />{label}</dt>
            <dd><CountUp value={value} suffix={suffix} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
