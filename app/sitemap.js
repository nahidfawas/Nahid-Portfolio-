import { site } from '@/lib/site';
import { projects } from '@/lib/projects';
import { posts } from '@/lib/posts';
export default function sitemap() {
  return ['/', '/projects', '/blog', '/contact', ...projects.map(p => `/projects/${p.slug}`), ...posts.map(p => `/blog/${p.slug}`)].map(p => ({ url: new URL(p, site.url).href }));
}
