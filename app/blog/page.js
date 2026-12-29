import { posts } from '@/lib/posts';
import { pageMetadata } from '@/lib/site';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
export const metadata = pageMetadata('Blog', 'Notes on software development and accessible interfaces.', '/blog');
export default function Page() {
  return <Container className="content-page"><div className="page-heading"><h1>Blog</h1><p>Notes on building reliable web applications.</p></div>
    <div className="quote-grid">{posts.map(p => <Card key={p.slug}><p className="muted">{p.date} · {p.time}</p><h2><a href={`/blog/${p.slug}`}>{p.title}</a></h2><p className="muted">{p.summary}</p></Card>)}</div></Container>;
}
