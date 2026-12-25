import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BrainCircuit } from "lucide-react";
import { FaAws } from "react-icons/fa";
import { SiApachespark, SiFastapi, SiLanggraph, SiModelcontextprotocol, SiTerraform } from "react-icons/si";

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

// Each stroke shares a 100-unit perimeter so the tip and tail stay together
// through the corners, even on a long, narrow phone row.
function ToolTrace({ onLap }) {
  return (
    <svg className="tool-trace" aria-hidden="true" fill="none" onAnimationIteration={onLap}>
      <rect pathLength="100" strokeDasharray="0 72 .5 1.5 1 1 1.5 1 2 .5 19 0" stroke="var(--blue)" opacity=".74" />
      <rect pathLength="100" strokeDasharray="0 86 14 0" opacity=".5" />
      <rect pathLength="100" strokeDasharray="0 95 5 0" />
      <rect pathLength="100" strokeDasharray=".75 99.25" stroke="var(--trace-tip)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

// The trace itself advances the sequence, so it cannot outrun a pause or hover.
function ToolRow({ as: Row = "div", index, sequence, children }) {
  const hovering = useRef(false);
  const active = sequence.current === index;

  function inspect(event) {
    if (event.pointerType === "touch") return;
    hovering.current = true;
    sequence.select(index);
  }

  function moveLight(event) {
    if (!hovering.current || !document.documentElement.classList.contains("animate-data")) return;
    const row = event.currentTarget;
    const { left, top } = row.getBoundingClientRect();
    // Update only this row's background, without re-rendering the stack.
    row.style.setProperty("--light-at", `${event.clientX - left}px ${event.clientY - top}px`);
  }

  return (
    <Row className="tool-row" data-active={active || undefined}
      onPointerEnter={inspect}
      onPointerMove={moveLight}
      onPointerLeave={() => { hovering.current = false; }}
      onPointerUp={event => { if (event.pointerType === "touch") sequence.select(index); }}>
      {active && <ToolTrace onLap={() => { if (!hovering.current) sequence.advance(); }} />}
      {children}
    </Row>
  );
}

function MobileStack({ sequence }) {
  return (
    <>
      <figcaption className="eyebrow">Core stack</figcaption>
      <div className="stack-diagram">
        <svg className="stack-branches" viewBox="0 0 160 400" preserveAspectRatio="none" aria-hidden="true">
          {coreStack.map((name, i) => {
            const y = (i + 0.5) * 400 / coreStack.length;
            const d = `M12 200 H22 C92 200 58 ${y} 132 ${y} H155`;
            return (
              <g key={name} data-active={sequence.current === i || undefined}>
                <path className="track" d={d} />
                <path className="signal" d={d} pathLength="100" />
              </g>
            );
          })}
        </svg>
        <ul>
          {coreStack.map((name, i) => (
            <ToolRow as="li" key={name} index={i} sequence={sequence}>
              <Logo name={name} /><strong>{name}</strong>
            </ToolRow>
          ))}
        </ul>
      </div>
    </>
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
  const stack = useRef(null);
  const [visible, setVisible] = useState(true);
  const [current, select] = useState(0);
  const count = isPhone ? coreStack.length : desktopOrder.length;
  const sequence = { current: current % count, select, advance: () => select(i => (i + 1) % count) };

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(stack.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={stack} className={isPhone ? "tech-stack mobile-stack" : "tech-stack"} data-visible={visible}>
      {isPhone ? <MobileStack sequence={sequence} /> : <DesktopStack sequence={sequence} />}
    </figure>
  );
}

function DesktopStack({ sequence }) {
  return (
    <>
      <figcaption className="sr-only">Core technologies</figcaption>
      {columns.map(column => (
        <ul className="stack-column" key={column[0].name}>
          {column.map(({ name, tools }) => (
            <li key={name}>
              <ToolRow index={desktopOrder.indexOf(name)} sequence={sequence}>
                <strong><Logo name={name} />{name}</strong>
                <div className="stack-details">
                  {tools.map((tool, j) => (
                    <span key={tool} style={{ "--echo": `${(j + 1) * 110}ms` }}><Logo name={tool} />{tool}</span>
                  ))}
                </div>
              </ToolRow>
            </li>
          ))}
        </ul>
      ))}
    </>
  );
}
