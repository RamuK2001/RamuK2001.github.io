import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { MotionToggle } from "./BackgroundVisuals";

const links = [
  ["/", "Home"],
  ["/experience", "Experience"],
  ["/skills", "Skills"],
  ["/certifications", "Certifications"],
  ["/about", "About"],
];

export function Brand() {
  return (
    <a className="brand" href="#/" aria-label="Ramakrishna Karnati home">
      <svg viewBox="0 0 58 34" width="58" height="34" fill="currentColor" aria-hidden="true">
        <path d="M1 33V1h14c14 0 16 17 5 21l8 11h-9l-9-15h5c6 0 6-10 0-10H8v25z" />
        <path fill="var(--accent)" d="M28 1h7v13L46 1h9L41 17l14 16h-9L35 20v13h-7z" />
      </svg>
    </a>
  );
}

export default function Navbar({ light, onThemeToggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("/");
  const toggle = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    if (open) nav.current.querySelector("a").focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const sections = [...links, ["/contact"]].map(([id]) => document.getElementById(id));
    const trackSection = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.28);
      setActive(atBottom ? "/contact" : current.at(-1)?.id ?? "/");
    };
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, []);

  return (
    <header className="site-header"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current.focus();
        }
      }}
      onClick={event => {
        if (event.target.closest("a")) setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <Brand />
        <nav ref={nav} aria-label="Main" id="navigation" className={open ? "nav is-open" : "nav"}>
          {links.map(([id, label]) => (
            <a href={"#" + id} key={id} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <MotionToggle />
          <ThemeToggle light={light} onToggle={onThemeToggle} />
          <a className="button contact-link" href="#/contact"
            aria-current={active === "/contact" ? "location" : undefined}>
            Let’s talk <ArrowUpRight size={17} />
          </a>
          <button className="icon-button menu" type="button" ref={toggle}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-controls="navigation" aria-expanded={open}
            onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
