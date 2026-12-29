import { notFound } from 'next/navigation';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { projects } from '@/lib/projects';
import { pageMetadata } from '@/lib/site';
import Container from '@/components/ui/Container';
import Demo from '@/components/Demo';
export async function generateMetadata({ params }) {
  const { slug, view } = await params;
  const p = projects.find(x => x.slug === slug);
  return p ? pageMetadata(`${p.name} – ${view}`, `Explore the ${p.name} sample ${view}.`, `/projects/${slug}/${view}`) : {};
}
export default async function Page({ params }) {
  const { slug, view } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p || !['demo','source'].includes(view)) notFound();
  const source = view === 'source' ? await readFile(path.join(process.cwd(), 'components', 'Demo.jsx'), 'utf8') : '';
  return <Container className="content-page"><div className="page-heading"><h1>{p.name} {view === 'demo' ? 'demo' : 'source'}</h1><p>Interactive portfolio sample</p></div>
    {view === 'demo' ? <Demo project={p}/> : <pre><code>{source}</code></pre>}
    <div className="project-links"><a href={`/projects/${slug}`}>Back to case study</a></div></Container>;
}
