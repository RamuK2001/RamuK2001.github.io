import { useLayoutEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Navbar, { Brand } from "./components/Navbar";
import BackgroundVisuals from "./components/BackgroundVisuals";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import About, { Skills } from "./pages/About";
import Certifications from "./pages/Certifications";
import Contact from "./pages/Contact";
import { profile } from "./data/portfolio";

function useScrollReveal() {
  useLayoutEffect(() => {
    if (!window.IntersectionObserver) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(entries => {
      // Stagger content entering together, without making fast scrollers wait.
      let delay = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.remove("reveal-pending");
        if (motion.matches || target.matches(":focus-within")) continue;
        target.style.setProperty("--reveal-delay", delay + "ms");
        target.classList.add("reveal-in");
        delay = Math.min(delay + 60, 180);
      }
    });

    // Prepare the hero before paint. Start its entrance on the first visible frame.
    document.querySelectorAll("[data-reveal], [data-reveal-children] > *")
      .forEach(element => {
        if (!motion.matches && element.closest(".hero")) element.classList.add("reveal-pending");
        observer.observe(element);
      });
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  const [light, setLight] = useState(() => document.documentElement.classList.contains("light"));

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("light", light);
    document.querySelector('meta[name="theme-color"]').content = light ? "#f6faff" : "#050c18";
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {
      // Themes also work when the browser blocks storage.
    }
  }, [light]);

  // Keep existing GitHub Pages links such as #/experience working on a fresh load.
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, []);

  useScrollReveal();

  return (
    <>
      <a className="skip-link" href="#/">Skip to content</a>
      <BackgroundVisuals />
      <Navbar light={light} onThemeToggle={() => setLight(current => !current)} />
      <main id="/" tabIndex={-1}>
        <Home />
        <Experience />
        <Skills />
        <Certifications />
        <About />
        <Contact />
      </main>
      <footer className="wrap footer">
        <Brand />
        <small>© {new Date().getFullYear()} {profile.name}</small>
        <a href="#/">Back to top <ArrowUp size={16} /></a>
      </footer>
    </>
  );
}
