import { education } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about">
      <div className="about-text">
        <SectionHeading label="Background" title="About Mason" />
        <p className="about-body">
          Mason is a <strong>marketing and business analytics professional</strong> based in West Lafayette, Indiana,
          with a passion for turning data into clear strategy and measurable results. He brings hands-on experience
          across <strong>campaign analytics, CRM management, dashboard reporting, and market research</strong>,
          combining the creative thinking of a marketer with the rigor of an analyst.
        </p>
        <p className="about-body">
          Currently pursuing his <strong>MBA in Marketing &amp; Information Technology</strong> at Purdue University Global, Mason is actively
          seeking roles in <strong>marketing, marketing analytics, and business analytics</strong> where he can apply
          his portfolio of real-world projects from day one; whether that means building dashboards, analyzing campaign
          performance, or translating data into business decisions.
        </p>
        {education.map((e) => (
          <div key={e.degree} className="edu-block">
            <p className="edu-degree">{e.degree}</p>
            <p className="edu-school">{e.school}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
