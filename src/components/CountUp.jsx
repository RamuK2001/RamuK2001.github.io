import { useEffect, useState } from "react";
import { useEntrance } from "./Motion";

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

export default function CountUp({ value, suffix }) {
  const [target, phase] = useEntrance(0.5);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (phase !== "play") return;

    const scale = Number.isInteger(value) ? 1 : 10;
    let frame;
    let previous;
    let elapsed = 0;

    function tick(now) {
      // A delayed paint on page load should not skip most of the count.
      elapsed += Math.min(64, now - (previous ?? now));
      previous = now;
      const progress = Math.min(1, elapsed / 1600);
      const eased = 1 - (1 - progress) ** 2;
      setCount(Math.round(eased * value * scale) / scale);
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, value]);

  return (
    <>
      <span className="sr-only">{number.format(value)}{suffix}</span>
      <span ref={target} aria-hidden="true">{number.format(phase === "static" ? value : count)}{suffix}</span>
    </>
  );
}
