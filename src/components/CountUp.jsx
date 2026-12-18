import { useEffect, useRef, useState } from "react";

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const motionQuery = "(prefers-reduced-motion: reduce)";

export default function CountUp({ value, suffix }) {
  const target = useRef(null);
  const [count, setCount] = useState(() => window.matchMedia(motionQuery).matches ? value : 0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(motionQuery);
    if (reducedMotion.matches || !window.IntersectionObserver) {
      setCount(value);
      return;
    }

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
      else stop();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });

    function stop() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reducedMotion.removeEventListener("change", finish);
    }

    function finish() {
      stop();
      setCount(value);
    }

    observer.observe(target.current);
    reducedMotion.addEventListener("change", finish);
    return stop;
  }, [value]);

  return (
    <>
      <span className="sr-only">{number.format(value)}{suffix}</span>
      <span ref={target} aria-hidden="true">{number.format(count)}{suffix}</span>
    </>
  );
}
