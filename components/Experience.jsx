import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Badge from './ui/Badge';

const roles = [
  { title: 'Full Stack Developer', company: 'Harbour Digital', dates: '2024 – Present', current: true, points: ['Delivered accessible Next.js features for client platforms.', 'Built typed APIs and improved automated test coverage.'] },
  { title: 'Software Developer', company: 'Civic Systems Studio', dates: '2022 – 2024', points: ['Developed reporting tools using React and PostgreSQL.', 'Collaborated with designers to simplify complex workflows.'] },
  { title: 'Junior Web Developer', company: 'Westfield Web Co.', dates: '2021 – 2022', points: ['Built responsive pages and reusable interface components.', 'Maintained documentation and resolved production bugs.'] },
];
export default function Experience() {
  return <section id="experience" className="section"><Container>
    <SectionHeading eyebrow="Career history" title="Experience" subtitle="Roles and milestones across my development journey."/>
    <div className="timeline">{roles.map(role => <article key={role.company} className="timeline-item" data-reveal>
      <p className="timeline-date">{role.dates} {role.current && <Badge>Current role</Badge>}</p>
      <h3>{role.title}</h3><p className="company">{role.company}</p>
      <ul>{role.points.map(p => <li key={p}>{p}</li>)}</ul>
    </article>)}</div>
  </Container></section>;
}
