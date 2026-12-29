import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
import { site } from '@/lib/site';

export default function About() {
  const facts = [['Location', site.location], ['Experience', '4+ years'], ['Availability', 'Open to opportunities'], ['Email', site.email]];
  return <section id="about" className="section section-alt"><Container>
    <SectionHeading eyebrow="Introduction" title="About me" subtitle="A little background on how I work and what I care about."/>
    <div className="about-grid"><div className="prose" data-reveal>
      <p>I’m a full stack developer based in Plymouth, building web products with a focus on accessibility, maintainability and clear user experiences. I enjoy working across the stack, from interface design to APIs and databases.</p>
      <p>I collaborate closely with designers and product teams, breaking complex problems into practical solutions. My approach combines thoughtful engineering, testing and continuous learning.</p>
    </div><Card className="facts" data-reveal><dl>{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{label === 'Email' ? <a href={`mailto:${site.email}`}>{value}</a> : value}</dd></div>)}</dl></Card></div>
  </Container></section>;
}
