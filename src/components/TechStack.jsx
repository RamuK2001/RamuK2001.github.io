import { BrainCircuit } from "lucide-react";
import { DataPath } from "./BackgroundVisuals";

const stack = [
  ["Microsoft Azure", "Cloud infrastructure", "azure"],
  ["Azure Data Factory", "Data ingestion & orchestration", "data-factory"],
  ["Azure Databricks", "PySpark & Delta Lake", "databricks"],
  ["Microsoft Fabric", "Lakehouses & analytics", "fabric"],
  ["Azure DevOps", "CI/CD with YAML pipelines", "azure-devops"],
  ["Agentic AI", "LangChain, LangGraph & MCP"],
];

export default function TechStack() {
  return (
    <figure className="tech-stack">
      <figcaption className="eyebrow">Core stack</figcaption>
      <div className="stack-diagram">
        <svg className="stack-branches" viewBox="0 0 160 400" preserveAspectRatio="none" aria-hidden="true">
          {stack.map(([name], i) => {
            const y = (i + 0.5) * 400 / stack.length;
            return <DataPath key={name} d={`M12 200 H22 C92 200 58 ${y} 132 ${y} H155`} delay={1.8 * i} />;
          })}
        </svg>
        <ul>
          {stack.map(([name, detail, logo]) => (
            <li key={name}>
              {logo
                ? <img src={`/assets/logos/${logo}.svg`} width="32" height="32" alt="" />
                : <BrainCircuit size={32} strokeWidth={1.6} aria-hidden="true" />}
              <div><strong>{name}</strong><span>{detail}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
