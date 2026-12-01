"use client";

import { useState } from "react";
import { materials, projectGroups, videos } from "@/data/content";
import Carousel from "./Carousel";
import Collapsible from "./Collapsible";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ALL = "all";

export default function Projects() {
  const [filter, setFilter] = useState<string>(ALL);
  const groups = filter === ALL ? projectGroups : projectGroups.filter((g) => g.id === filter);
  const filters = [{ id: ALL, title: "All Work" }, ...projectGroups];

  return (
    <section id="projects">
      <SectionHeading
        label="My Work"
        title="Portfolio Projects"
        sub="Organized by function: market research and strategy, marketing analytics, sales & revenue analytics, and frontend development, demonstrating range across the marketing-to-revenue pipeline."
      />

      <div className="filter-bar" role="group" aria-label="Filter projects by category">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="filter-chip"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.title}
          </button>
        ))}
      </div>

      {groups.map((group) => (
        <div key={group.id} className="project-group">
          <Reveal className="group-header">
            <h3 className="group-title">{group.title}</h3>
            <p className="group-sub">{group.subtitle}</p>
          </Reveal>
          <div className={`projects-grid cols-${group.columns}`}>
            {group.projects.map((p, i) => (
              <Reveal
                key={p.num}
                index={i}
                className={p.size === "wide" ? "span-full" : p.size === "featured" ? "span-2" : ""}
              >
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      ))}

      {filter === ALL && (
        <div className="media-panels">
          <Collapsible title="Marketing Videos">
            <Carousel
              label="Marketing videos"
              maxWidth={360}
              items={videos.map((v) => (
                <div key={v.id} className="video-frame">
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ))}
            />
          </Collapsible>
          <Collapsible title="Marketing Materials">
            <Carousel
              label="Marketing materials"
              maxWidth={420}
              items={materials.map((m) => (
                // Plain <img>: static export, and these flyers are already web-sized.
                // eslint-disable-next-line @next/next/no-img-element
                <img key={m.src} src={m.src} alt={m.alt} className="material-img" loading="lazy" />
              ))}
            />
          </Collapsible>
        </div>
      )}
    </section>
  );
}
