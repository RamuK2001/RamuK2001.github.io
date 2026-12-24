import { useSyncExternalStore } from "react";
import { BrainCircuit } from "lucide-react";
import { FaAws } from "react-icons/fa";
import { SiApachespark, SiFastapi, SiLanggraph, SiModelcontextprotocol, SiTerraform } from "react-icons/si";
import { DataPath } from "./BackgroundVisuals";

const columns = [
  [
    { name: "Agentic AI", tools: ["LangGraph", "MCP"] },
    { name: "FastAPI", tools: ["PostgreSQL", "Redis"] },
    { name: "AWS", tools: ["EC2", "RDS", "ECS"] },
  ],
  [
    { name: "Microsoft Azure", tools: ["Azure DevOps", "Terraform"] },
    { name: "Microsoft Fabric", tools: ["ETL orchestration", "Lakehouse"] },
    { name: "Azure Databricks", tools: ["PySpark", "Spark SQL"] },
  ],
];

const coreStack = [
  "Agentic AI", "AWS", "Microsoft Azure", "Azure Databricks", "Microsoft Fabric", "Azure DevOps",
];

const desktopOrder = columns.flat().map(({ name }) => name);

const logos = {
  "Agentic AI": BrainCircuit,
  LangGraph: SiLanggraph,
  MCP: SiModelcontextprotocol,
  FastAPI: SiFastapi,
  PostgreSQL: "postgresql.svg",
  Redis: "redis.svg",
  AWS: FaAws,
  EC2: "aws-ec2.svg",
  RDS: "aws-rds.svg",
  ECS: "aws-ecs.svg",
  "Microsoft Azure": "azure.svg",
  "Azure DevOps": "azure-devops.svg",
  Terraform: SiTerraform,
  "Microsoft Fabric": "fabric.svg",
  "ETL orchestration": "fabric-pipeline.svg",
  Lakehouse: "fabric-lakehouse.svg",
  "Azure Databricks": "databricks.svg",
  PySpark: SiApachespark,
  "Spark SQL": "spark-sql.svg",
};

function Logo({ name }) {
  const Icon = logos[name];
  if (typeof Icon === "string") return <img src={`/assets/logos/${Icon}`} data-tool={name} alt="" />;
  return <Icon data-tool={name} aria-hidden="true" />;
}

function MobileStack() {
  return (
    <figure className="tech-stack mobile-stack" style={{ "--tool-count": coreStack.length }}>
      <figcaption className="eyebrow">Core stack</figcaption>
      <div className="stack-diagram">
        <svg className="stack-branches" viewBox="0 0 160 400" preserveAspectRatio="none" aria-hidden="true">
          {coreStack.map((name, i) => {
            const y = (i + 0.5) * 400 / coreStack.length;
            // Stagger arrivals one second apart, in the same order as the logos.
            return <DataPath key={name} d={`M12 200 H22 C92 200 58 ${y} 132 ${y} H155`} delay={coreStack.length - 1 - i} />;
          })}
        </svg>
        <ul>
          {coreStack.map((name, i) => (
            <li key={name} style={{ "--tool-index": i }}><Logo name={name} /><strong>{name}</strong></li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

// Render only the icons used by the current layout.
const phone = window.matchMedia("(max-width: 759px)");
function subscribe(onChange) {
  phone.addEventListener("change", onChange);
  return () => phone.removeEventListener("change", onChange);
}

export default function TechStack() {
  const isPhone = useSyncExternalStore(subscribe, () => phone.matches);
  if (isPhone) return <MobileStack />;

  return (
    <figure className="tech-stack" style={{ "--tool-count": desktopOrder.length }}>
      <figcaption className="sr-only">Core technologies</figcaption>
      {columns.map(column => (
        <ul className="stack-column" key={column[0].name}>
          {column.map(({ name, tools }) => (
            <li key={name} style={{ "--tool-index": desktopOrder.indexOf(name) }}>
              <strong><Logo name={name} />{name}</strong>
              <div className="stack-details">
                {tools.map((tool, j) => (
                  <span key={tool} style={{ "--echo": `${(j + 1) * 160}ms` }}><Logo name={tool} />{tool}</span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      ))}
    </figure>
  );
}
