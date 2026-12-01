type Props = { label: string; title: string; sub?: string };

export default function SectionHeading({ label, title, sub }: Props) {
  return (
    <header>
      <p className="section-label">{label}</p>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </header>
  );
}
