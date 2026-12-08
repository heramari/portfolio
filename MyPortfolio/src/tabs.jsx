import { useEffect, useState } from "react";
import "./css/tabs.css";

const DEFAULT_TABS = [
  { label: "About Me", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Experiences", id: "experiences" },
];

export default function Tabs({ tabs = DEFAULT_TABS }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const update = () => {
      const sections = tabs
        .map((tab) => document.getElementById(tab.id))
        .filter(Boolean);
      if (sections.length === 0) return;

      let current = null;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 120) current = section.id;
      });

      const last = sections[sections.length - 1];
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;
      if (atBottom && last.getBoundingClientRect().top < window.innerHeight * 0.5) {
        current = last.id;
      }

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [tabs]);

  return (
    <nav className="site-tabs" aria-label="Page sections">
      <div className="site-tabs__inner">
        <ul className="site-tabs__list">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <a
                href={`#${tab.id}`}
                className={`site-tabs__tab${tab.id === active ? " is-active" : ""}`}
                aria-current={tab.id === active ? "true" : undefined}
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
