import { projects } from '@/lib/projects';
import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
import Badge from './ui/Badge';
import ProjectPreview from './ProjectPreview';
import Icon from './Icon';

export default function FeaturedProjects() {
  return <section id="projects" className="section section-alt"><Container>
    <SectionHeading eyebrow="Selected work" title="Featured projects" subtitle="A selection of applications spanning product design, engineering and delivery."/>
    <div className="projects-grid">{projects.map(project => <Card key={project.slug} className="project-card" data-reveal>
      <a href={`/projects/${project.slug}`} className="preview-link" aria-label={`Read the ${project.name} case study`}><ProjectPreview project={project}/></a>
      <div className="project-body"><h3><a href={`/projects/${project.slug}`}>{project.name}</a></h3><p>{project.description}</p>
        <div className="tags">{project.tech.map(t => <Badge key={t}>{t}</Badge>)}</div>
        <div className="project-links"><a href={`/projects/${project.slug}/demo`}>Live demo <Icon name="external" size={15}/></a><a href={`/projects/${project.slug}/source`}>Source code <Icon name="code" size={17}/></a></div>
      </div>
    </Card>)}</div>
  </Container></section>;
}
