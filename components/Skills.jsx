import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
import Badge from './ui/Badge';

const skills = [
  ['Frontend', ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS']],
  ['Backend', ['Node.js', 'Express', 'Python', 'REST APIs', 'GraphQL']],
  ['Databases & Cloud', ['PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Docker']],
  ['Mobile & Tools', ['React Native', 'Git', 'GitHub Actions', 'Figma', 'Jest']],
];
export default function Skills() {
  return <section id="skills" className="section"><Container>
    <SectionHeading eyebrow="Technical toolkit" title="Skills & technologies" subtitle="The tools I use to deliver complete, maintainable applications."/>
    <div className="skills-grid">{skills.map(([title, tags]) => <Card key={title} data-reveal><h3>{title}</h3><div className="tags">{tags.map(tag => <Badge key={tag}>{tag}</Badge>)}</div></Card>)}</div>
  </Container></section>;
}
