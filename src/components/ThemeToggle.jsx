import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ light, onToggle }) {
  const label = light ? "Switch to dark mode" : "Switch to light mode";

  return (
    <button className="icon-button theme-toggle" type="button" aria-label={label} title={label}
      onClick={onToggle}>
      {light ? <Moon size={20} /> : <Sun size={21} />}
    </button>
  );
}
