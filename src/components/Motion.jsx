import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const Motion = createContext(null);
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

export function MotionProvider({ children }) {
  const [playing, setPlaying] = useState(() => !reduced.matches);

  useEffect(() => {
    const followPreference = () => setPlaying(!reduced.matches);
    reduced.addEventListener("change", followPreference);
    return () => reduced.removeEventListener("change", followPreference);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("animate-data", playing);
    return () => document.documentElement.classList.remove("animate-data");
  }, [playing]);

  return <Motion.Provider value={{ playing, setPlaying }}>{children}</Motion.Provider>;
}

export function MotionToggle() {
  const { playing, setPlaying } = useContext(Motion);
  const label = playing ? "Pause animations" : "Play animations";
  return (
    <button type="button" className="icon-button motion-control" aria-label={label}
      title={label} onClick={() => setPlaying(current => !current)}>
      {playing ? <Pause size={16} /> : <Play size={16} />}
    </button>
  );
}

// Complete one-time effects on pause. Only unseen items can animate on resume.
export function useEntrance(threshold = 0) {
  const { playing } = useContext(Motion);
  const target = useRef(null);
  const [phase, setPhase] = useState("waiting");

  useEffect(() => {
    if (phase === "play" && !playing) setPhase("static");
    if (phase !== "waiting" || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < threshold) return;
      observer.disconnect();
      setPhase(playing ? "play" : "static");
    }, { threshold });
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [phase, playing, threshold]);

  return [target, playing && window.IntersectionObserver ? phase : "static"];
}

export function DrawIcon({ icon: Icon, delay = 0, size = 24 }) {
  const [target, phase] = useEntrance(0.4);

  useLayoutEffect(() => {
    // Normalize each Lucide stroke so short and long paths finish together.
    for (const shape of target.current.children) shape.setAttribute("pathLength", "1");
  }, []);

  return (
    <Icon ref={target} size={size} aria-hidden="true" data-draw={phase}
      style={{ "--draw-delay": delay + "ms" }} />
  );
}
