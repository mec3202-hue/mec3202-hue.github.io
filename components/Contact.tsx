import { profile } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact">
      <SectionHeading
        label="Get In Touch"
        title="Let's Work Together"
        sub="Open to full-time roles and internships in marketing, marketing analytics, and business analytics."
      />
      <div className="contact-links">
        <a href={`mailto:${profile.email}`} className="contact-link gold">Email Mason ↗</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link outline">
          LinkedIn Profile ↗
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="contact-link outline">
          GitHub Projects ↗
        </a>
      </div>
    </section>
  );
}
