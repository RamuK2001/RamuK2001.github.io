import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export function MotionToggle() {
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const followPreference = () => setPlaying(!preference.matches);
    preference.addEventListener("change", followPreference);
    return () => preference.removeEventListener("change", followPreference);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("animate-data", playing);
    return () => document.documentElement.classList.remove("animate-data");
  }, [playing]);

  const label = playing ? "Pause background animation" : "Play background animation";
  return (
    <button type="button" className="icon-button motion-control" aria-label={label}
      title={label} onClick={() => setPlaying(current => !current)}>
      {playing ? <Pause size={16} /> : <Play size={16} />}
    </button>
  );
}

// Keep the tracks still while a short, round stroke moves along each one.
export function DataPath({ d, delay = 0 }) {
  return (
    <>
      <path className="track" d={d} />
      <path className="signal" d={d} pathLength="100" style={{ animationDelay: -delay + "s" }} />
    </>
  );
}

const layers = [
  { x: 16, nodes: [120, 190, 260] },
  { x: 124, nodes: [62, 126, 190, 254, 318] },
  { x: 232, nodes: [30, 94, 158, 222, 286, 350] },
  { x: 340, nodes: [94, 158, 222, 286] },
  { x: 448, nodes: [150, 230] },
];

function NeuralNetwork() {
  return (
    <svg className="neural-net" viewBox="0 0 468 380">
      {layers.map(({ x, nodes }, i) => (
        <g key={x}>
          {nodes.map((y, j) => (
            <g key={y}>
              {layers[i + 1]?.nodes.map((nextY, k) => {
                const d = `M${x} ${y} L${layers[i + 1].x} ${nextY}`;
                return k === (j + 2 * i) % layers[i + 1].nodes.length
                  ? <DataPath key={nextY} d={d} delay={i * 1.5 + j * 2.4} />
                  : <path key={nextY} className="track" d={d} />;
              })}
              <circle className="neuron" cx={x} cy={y} r="4.5" />
              {(i + j) % 3 === 0 && <circle className="node-ring" cx={x} cy={y} r="10" />}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

function DataPipeline() {
  return (
    <svg className="data-pipeline" viewBox="0 0 500 390">
      <g className="pipeline-lines">
        <ellipse cx="66" cy="194" rx="22" ry="7" />
        <path d="M44 194v34a22 7 0 0 0 44 0v-34M44 211a22 7 0 0 0 44 0" />
        <path d="M0 211H44M0 93h66v32l-24 24H0M0 307h93l30-30h104" />
      </g>
      <DataPath d="M88 211H255" />
      <DataPath d="M130 211V138Q130 123 145 123H279L341 61H475" delay={4.3} />
      <DataPath d="M130 211V248Q130 264 146 264H305L382 341H480" delay={1.3} />
      <DataPath d="M255 211H340Q354 211 354 197V147Q354 132 369 132H500" delay={2.8} />
      <DataPath d="M0 292H38L66 264V235" delay={2.1} />
      <DataPath d="M66 187V166L116 116V66H221" delay={1.2} />
      <circle className="neuron" cx="130" cy="211" r="5" />
      <circle className="neuron" cx="237" cy="123" r="4" />
      <circle className="neuron" cx="225" cy="264" r="4" />
      <circle className="node-ring" cx="130" cy="211" r="10" />
      {[13, 23, 17, 34, 25, 41, 31, 47, 28].map((height, i) => (
        <rect className="data-bar" x={51 + i * 10} y={365 - height} width="5" height={height} rx="1"
          style={{ animationDelay: -i * .47 + "s" }} key={i} />
      ))}
    </svg>
  );
}

export default function BackgroundVisuals() {
  return (
    <div className="data-background" aria-hidden="true">
      <DataPipeline />
      <NeuralNetwork />
    </div>
  );
}
