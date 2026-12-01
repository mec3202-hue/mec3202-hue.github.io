"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/content";

const links = [
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** Fixed top bar; highlights the section currently in view. */
export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      let current = "";
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 80) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="nav" aria-label="Primary">
      <a className="nav-logo" href="#home">
        {profile.firstName} <span>{profile.lastName}</span>
      </a>
      <ul className="nav-links">
        {links.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "active" : undefined} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
