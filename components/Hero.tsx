import { heroStats, profile } from "@/data/content";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <p className="hero-eyebrow">{profile.eyebrow}</p>
        <h1>
          {profile.firstName}
          <br />
          <em>{profile.lastName}</em>
        </h1>
        <p className="hero-bio">
          A versatile marketing and analytics professional with experience spanning campaign strategy, CRM data
          management, dashboard reporting, and business intelligence. Combining a <strong>BS in Sales &amp; Marketing</strong>{" "}
          from Purdue University with an in-progress <strong>MBA in Marketing &amp; Information Technology</strong> from Purdue University Global.
          Mason turns data into decisions and strategy into measurable outcomes across marketing, analytics, and
          business operations.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">GitHub ↗</a>
        </div>
        <dl className="hero-stats">
          {heroStats.map((s) => (
            <div key={s.label}>
              <dt className="stat-label">{s.label}</dt>
              <dd className="stat-num">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
