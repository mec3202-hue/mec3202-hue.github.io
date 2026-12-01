import { skills } from "@/data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills">
      <SectionHeading
        label="What I Bring"
        title="Skills & Tools"
        sub="A full toolkit spanning marketing strategy, campaign analytics, business intelligence, and data visualization; built to add value across marketing, analytics, and operations roles."
      />
      <ul className="skills-grid">
        {skills.map((skill, i) => (
          <Reveal as="li" key={skill.name} className="skill-card" index={i}>
            <h3 className="skill-name">{skill.name}</h3>
            <ul className="skill-tags" aria-label={`${skill.name} skills`}>
              {skill.tags.map((t) => (
                <li key={t} className="skill-tag">{t}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
