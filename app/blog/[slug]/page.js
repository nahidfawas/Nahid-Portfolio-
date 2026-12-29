import { notFound } from 'next/navigation';
import Link from 'next/link';
import { posts } from '@/lib/posts';
import { pageMetadata } from '@/lib/site';
import Container from '@/components/ui/Container';
export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = posts.find(x => x.slug === slug);
  return p ? pageMetadata(p.title, p.summary, `/blog/${slug}`) : {};
}
export default async function Page({ params }) {
  const { slug } = await params;
  const p = posts.find(x => x.slug === slug);
  if (!p) notFound();
  return <Container className="content-page"><article><div className="page-heading"><p>{p.date} · {p.time}</p><h1>{p.title}</h1></div>
    {p.paragraphs.map(t => <p key={t}>{t}</p>)}<div className="project-links"><Link href="/blog">Back to blog</Link></div></article></Container>;
}
