export default function SectionHeading({ eyebrow, title, subtitle }) {
  return <div className="section-heading" data-reveal>
    {eyebrow && <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>}
    <h2>{title}</h2>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </div>;
}
