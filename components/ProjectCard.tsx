import type { Project } from "@/data/content";

function ProjectLinks({ links }: { links: Project["links"] }) {
  return (
    <>
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="proj-link">
          {l.label}
        </a>
      ))}
    </>
  );
}

function Tools({ tools }: { tools: string[] }) {
  return (
    <ul className="project-tools" aria-label="Tools used">
      {tools.map((t) => (
        <li key={t} className="tool-badge">{t}</li>
      ))}
    </ul>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const { num, kicker, title, question, description, tools, links, size } = project;
  const heading = (
    <>
      <p className="project-num">{num} · {kicker}</p>
      <h4 className="project-title">{title}</h4>
    </>
  );

  if (size === "wide") {
    return (
      <article className="project-card wide">
        <div className="project-stripe" />
        <div className="wide-content">
          <div className="wide-left">
            {heading}
            {question && <blockquote className="project-question">&ldquo;{question}&rdquo;</blockquote>}
            <p className="project-desc">{description}</p>
          </div>
          <div className="wide-right">
            <Tools tools={tools} />
            <ProjectLinks links={links} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={`project-card ${size === "featured" ? "featured" : ""}`}>
      <div className="project-stripe" />
      <div className="project-top">
        {heading}
        {question && <blockquote className="project-question">&ldquo;{question}&rdquo;</blockquote>}
        <p className="project-desc">{description}</p>
        <Tools tools={tools} />
      </div>
      <div className="project-bottom">
        <ProjectLinks links={links} />
      </div>
    </article>
  );
}
