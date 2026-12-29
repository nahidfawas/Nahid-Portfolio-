import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';
import { pageMetadata } from '@/lib/site';
import Container from '@/components/ui/Container';
import ProjectPreview from '@/components/ProjectPreview';
import Badge from '@/components/ui/Badge';
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  return p ? pageMetadata(p.name, p.description, `/projects/${slug}`) : {};
}
export default async function Page({ params }) {
  const { slug } = await params;
  const i = projects.findIndex(x => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i], prev = projects[(i + projects.length - 1) % projects.length], next = projects[(i + 1) % projects.length];
  return <Container className="content-page"><div className="page-heading"><h1>{p.name}</h1><p>{p.description}</p></div>
    <ProjectPreview project={p}/><article>
    {[['Problem',p.problem],['My role',p.role],['Process',p.process],['Results',p.result]].map(([h,t]) => <section key={h}><h2>{h}</h2><p>{t}</p></section>)}
    <h2>Interface previews</h2><div className="case-previews">
      <figure><ProjectPreview project={p}/><figcaption>Dashboard overview</figcaption></figure>
      <figure><ProjectPreview project={p} detail/><figcaption>Activity detail</figcaption></figure>
    </div>
    <h2>Technology</h2><div className="tags">{p.tech.map(t => <Badge key={t}>{t}</Badge>)}</div>
    <div className="project-links"><a href={`/projects/${slug}/demo`}>Live demo</a><a href={`/projects/${slug}/source`}>Source code</a></div>
    <div className="project-links"><a href={`/projects/${prev.slug}`}>Previous: {prev.name}</a><a href={`/projects/${next.slug}`}>Next: {next.name}</a></div></article>
  </Container>;
}
