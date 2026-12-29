# Portfolio source code

Generated with `node scripts/export-source.mjs`. Binary assets and the dependency lockfile are stored separately in the project.

## .env.example

```text
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=
CONTACT_FROM=
CONTACT_TO=

```

## .gitignore

```text
node_modules/
.next/
.data/
.env*
!.env.example
out/
*.log

```

## app/api/contact/route.js

```javascript
import { NextResponse } from 'next/server';
import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';

export async function POST(request) {
  let data;
  try { data = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }); }
  if (!data || typeof data !== 'object') return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || message.length < 10 || message.length > 5000)
    return NextResponse.json({ error: 'Invalid fields' }, { status: 400 });
  try {
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO && process.env.CONTACT_FROM) {
      const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.CONTACT_FROM, to: [process.env.CONTACT_TO], reply_to: email, subject: 'Portfolio enquiry', text: `From: ${name} <${email}>\n\n${message}` }) });
      if (!response.ok) throw new Error('Delivery failed');
      return NextResponse.json({ ok: true });
    }
    if (process.env.NODE_ENV === 'development') {
      const dir = path.join(process.cwd(), '.data');
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, 'messages.jsonl'), JSON.stringify({ name, email, message, date: new Date().toISOString() }) + '\n');
      return NextResponse.json({ ok: true, preview: true });
    }
  } catch { /* Return a generic delivery error. */ }
  return NextResponse.json({ error: 'Delivery unavailable' }, { status: 503 });
}

```

## app/blog/[slug]/page.js

```javascript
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

```

## app/blog/page.js

```javascript
import { posts } from '@/lib/posts';
import { pageMetadata } from '@/lib/site';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
export const metadata = pageMetadata('Blog', 'Notes on software development and accessible interfaces.', '/blog');
export default function Page() {
  return <Container className="content-page"><div className="page-heading"><h1>Blog</h1><p>Notes on building reliable web applications.</p></div>
    <div className="quote-grid">{posts.map(p => <Card key={p.slug}><p className="muted">{p.date} · {p.time}</p><h2><a href={`/blog/${p.slug}`}>{p.title}</a></h2><p className="muted">{p.summary}</p></Card>)}</div></Container>;
}

```

## app/contact/page.js

```javascript
import Contact from '@/components/Contact';
import Container from '@/components/ui/Container';
import { pageMetadata, site } from '@/lib/site';
export const metadata = pageMetadata('Contact', 'Get in touch with Nahid about a project or opportunity.', '/contact');
export default function Page() {
  return <><Container className="page-heading"><h1>Contact</h1><p>{site.availability}.</p></Container><Contact standalone/></>;
}

```

## app/globals.css

```css
@import "tailwindcss";
@theme inline {
  --color-background: #0b1020;
  --color-text: #ffffff;
  --color-primary: #2506ad;
  --color-accent: #ff7b00;
  --color-muted: #aab6cf;
  --color-border: #ffffff20;
  --font-sans: var(--font-manrope);
}
:root { --background:#0b1020; --text:#fff; --primary:#2506ad; --accent:#ff7b00; --muted:#aab6cf; --border:#ffffff20; --surface:#11182b; }
* { box-sizing:border-box; }
html { scroll-behavior:smooth; scroll-padding-top:88px; }
body { margin:0; background:var(--background); color:var(--text); font-family:var(--font-manrope),Arial,sans-serif; font-size:16px; line-height:1.65; }
h1,h2,h3,h4,p,blockquote { margin:0; }
h1,h2,h3,h4 { line-height:1.15; font-weight:700; letter-spacing:-.035em; }
h1 { font-size:clamp(3.25rem,6.4vw,6rem); }
h2 { font-size:clamp(2rem,3.6vw,3.2rem); }
h3 { font-size:1.35rem; }
h4 { font-size:1.1rem; }
small,.small { font-size:.875rem; }
a { color:inherit; text-decoration:none; transition:color .18s,background .18s,border-color .18s,transform .18s; }
a:hover { color:var(--accent); }
button { font:inherit; cursor:pointer; }
:focus-visible { outline:3px solid var(--accent); outline-offset:4px; }
.container { width:min(100% - 40px, 1200px); margin-inline:auto; }
.skip-link { position:fixed; z-index:100; top:8px; left:8px; padding:10px 16px; background:var(--primary); transform:translateY(-160%); }
.skip-link:focus { transform:none; }
.site-header { position:sticky; top:0; z-index:20; background:#0b1020f5; border-bottom:1px solid var(--border); }
.header-inner { min-height:76px; display:flex; align-items:center; justify-content:space-between; gap:20px; position:relative; }
.brand { display:inline-flex; align-items:center; gap:11px; font-weight:800; font-size:1.18rem; letter-spacing:-.045em; white-space:nowrap; min-height:44px; }
.brand:hover { color:white; }
.brand-mark { width:40px; height:40px; display:grid; place-items:center; border-radius:11px; color:white; background:var(--primary); border:1px solid #ffffff30; }
.desktop-nav { display:none; align-items:center; gap:clamp(10px,1.45vw,23px); }
.nav-link { min-height:44px; display:inline-flex; align-items:center; position:relative; font-size:.875rem; font-weight:650; color:var(--muted); white-space:nowrap; }
.nav-link.active { color:white; }
.nav-link.active::after { content:""; position:absolute; bottom:3px; height:2px; left:0; right:0; background:var(--accent); border-radius:2px; }
.menu-toggle { width:44px; height:44px; display:grid; place-items:center; background:var(--surface); border:1px solid var(--border); border-radius:10px; color:white; }
.mobile-nav { position:absolute; top:100%; left:0; right:0; background:var(--surface); padding:16px; border:1px solid var(--border); border-radius:0 0 16px 16px; display:flex; flex-direction:column; gap:4px; }
.button { display:inline-flex; align-items:center; justify-content:center; gap:10px; border-radius:10px; font-weight:750; border:1px solid transparent; line-height:1.2; min-height:48px; padding:0 19px; }
.button:hover { transform:translateY(-2px); color:white; }
.button-primary { color:white; background:var(--primary); border-color:#ffffff30; }
.button-primary:hover { background:#3516c5; }
.button-secondary { background:#ffffff08; border-color:#ffffff35; color:white; }
.button-secondary:hover,.button-ghost:hover { background:#ffffff12; }
.button-ghost { background:transparent; color:white; }
.button-sm { min-height:44px; padding:0 15px; font-size:.875rem; }
.button-lg { min-height:56px; padding:0 24px; }
.hero { padding:34px 0 58px; overflow:hidden; }
.hero-grid { display:grid; align-items:center; gap:31px; }
.hero-copy { order:2; }
.portrait-wrap { order:1; max-width:460px; width:100%; margin-inline:auto; }
.portrait-frame { position:relative; aspect-ratio:1 / 1.02; overflow:hidden; border-radius:18px; border:1px solid #ffffff25; background:#182034; }
.portrait-image { object-fit:cover; object-position:center 15%; }
.portrait-caption { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-top:11px; color:var(--muted); font-size:.72rem; font-weight:650; }
.portrait-caption span:first-child { display:flex; align-items:center; gap:7px; }
.portrait-caption i,.status-dot { display:inline-block; background:var(--accent); border-radius:50%; width:7px; height:7px; }
.availability { display:inline-flex; align-items:center; gap:9px; border:1px solid var(--border); border-radius:100px; padding:6px 12px; color:var(--muted); font-size:.8rem; font-weight:700; margin-bottom:20px; }
.status-dot { width:8px; height:8px; box-shadow:0 0 0 4px #ff7b001c; }
.orange { color:var(--accent); }
.hero-role { font-size:clamp(1.4rem,2.6vw,2.15rem); font-weight:650; color:#dce4f5; letter-spacing:-.04em; margin-top:8px; }
.hero-summary { color:var(--muted); max-width:570px; font-size:clamp(1rem,1.3vw,1.15rem); margin-top:20px; line-height:1.75; }
.hero-actions,.social-row,.tags,.project-links { display:flex; flex-wrap:wrap; align-items:center; gap:12px; }
.hero-actions { margin-top:26px; }
.social-row { margin-top:26px; color:var(--muted); gap:15px; font-size:.85rem; }
.social-row a,.project-links a { display:inline-flex; align-items:center; gap:6px; min-height:44px; font-weight:700; color:#dce4f5; }
.social-row a:hover,.project-links a:hover { color:var(--accent); }
.section { padding:66px 0; border-top:1px solid var(--border); }
.section-alt { background:#0e1425; }
.section-heading { margin-bottom:30px; max-width:740px; }
.eyebrow { display:flex; align-items:center; gap:9px; color:var(--accent); font-size:.75rem; font-weight:800; letter-spacing:.12em; text-transform:uppercase; margin-bottom:12px; }
.eyebrow-line { width:22px; height:2px; background:var(--accent); }
.section-subtitle,.muted { color:var(--muted); }
.section-subtitle { margin-top:10px; }
.card { border:1px solid var(--border); border-radius:16px; background:var(--surface); padding:24px; transition:border-color .2s,transform .2s; }
.card:hover { border-color:#ffffff40; }
.card:focus-within { border-color:var(--accent); }
.about-grid,.contact-grid,.quote-grid,.skills-grid,.projects-grid { display:grid; gap:18px; }
.prose { color:var(--muted); font-size:1.05rem; }
.prose p+p { margin-top:15px; }
.facts dl { margin:0; display:grid; gap:12px; }
.facts dl div { display:flex; flex-wrap:wrap; justify-content:space-between; gap:5px 12px; }
.facts dt { color:var(--muted); }
.facts dd { margin:0; font-weight:700; overflow-wrap:anywhere; }
.skills-grid h3 { margin-bottom:17px; }
.tags { gap:8px; }
.badge { display:inline-flex; align-items:center; border:1px solid var(--border); background:#ffffff08; border-radius:100px; padding:4px 10px; color:#c8d3e7; font-size:.77rem; font-weight:650; }
.project-card { padding:0; overflow:hidden; }
.project-preview { aspect-ratio:1.75; background:color-mix(in srgb,var(--preview-color) 24%,#11182b); padding:9% 10% 0; overflow:hidden; }
.preview-detail .mock-side { width:25%; }
.preview-detail .mock-chart { height:25%; }
.case-previews { display:grid; gap:16px; }
.case-previews figure { margin:0; border:1px solid var(--border); border-radius:12px; overflow:hidden; }
.case-previews figcaption { padding:8px 12px; color:var(--muted); font-size:.875rem; }
.mock-window { height:100%; background:#141a2a; border:1px solid #ffffff35; border-radius:8px 8px 0 0; overflow:hidden; box-shadow:0 8px 20px #0003; }
.mock-bar { height:20px; display:flex; align-items:center; gap:4px; border-bottom:1px solid #ffffff17; padding:0 8px; }
.mock-bar i { width:5px; height:5px; border-radius:50%; background:#ffffff55; }
.mock-bar span { margin-left:auto; color:#aab6cf; font-size:7px; }
.mock-body { display:flex; height:calc(100% - 20px); }
.mock-side { width:18%; border-right:1px solid #ffffff17; padding:10px 5px; }
.mock-side b { display:block; height:4px; margin-bottom:7px; background:#ffffff25; border-radius:3px; }
.mock-content { flex:1; padding:8px; overflow:hidden; }
.mock-content strong { font-size:clamp(8px,1vw,13px); }
.mock-stat { display:flex; flex-direction:column; margin-top:5px; color:#dce4f5; }
.mock-stat small { font-size:7px; color:var(--muted); }
.mock-stat b { font-size:15px; line-height:1; }
.mock-chart { display:flex; gap:4px; align-items:end; height:38%; margin-top:5px; }
.mock-chart i { flex:1; background:var(--preview-color); border-radius:2px 2px 0 0; }
.project-body { padding:20px; }
.project-body p { color:var(--muted); margin:8px 0 15px; }
.project-links { margin-top:10px; gap:18px; font-size:.85rem; }
.timeline { border-left:1px solid #ffffff35; margin-left:8px; padding-left:26px; }
.timeline-item { position:relative; padding-bottom:30px; }
.timeline-item:last-child { padding-bottom:0; }
.timeline-item::before { content:""; position:absolute; left:-32px; top:8px; width:11px; height:11px; border-radius:50%; background:var(--accent); box-shadow:0 0 0 4px var(--background); }
.timeline-date,.company { color:var(--muted); margin:6px 0; }
.timeline-item ul { color:var(--muted); padding-left:20px; list-style:disc; }
.quote-mark { font-size:3rem; color:var(--accent); line-height:1; }
blockquote { color:#dce4f5; margin:8px 0 18px; }
.quote-name,.footer-name { font-weight:800; }
.contact-links { display:flex; flex-direction:column; align-items:flex-start; margin-top:12px; }
.contact-links a,.site-footer a { color:var(--muted); min-height:44px; display:inline-flex; align-items:center; overflow-wrap:anywhere; }
.contact-links a:hover,.site-footer a:hover { color:var(--accent); }
.contact-form h3 { margin-bottom:18px; }
.field { margin-bottom:15px; }
.field label { display:block; font-size:.9rem; font-weight:700; margin-bottom:5px; }
.field input,.field textarea,.demo-select { width:100%; background:var(--background); border:1px solid #ffffff38; border-radius:9px; color:white; padding:11px 13px; font:inherit; }
.field textarea { resize:vertical; }
.field-error { color:#ffb7a7; font-size:.85rem; }
.form-status { color:var(--muted); margin-top:8px; }
.site-footer { border-top:1px solid var(--border); padding:35px 0; background:var(--background); }
.footer-inner,.site-footer nav { display:flex; flex-wrap:wrap; align-items:center; gap:12px 22px; }
.copyright { width:100%; color:var(--muted); font-size:.85rem; }
.page-heading { padding:48px 0 20px; }
.page-heading p { color:var(--muted); margin-top:12px; }
.content-page { padding:24px 0 64px; }
.content-page article p,.content-page li { color:var(--muted); margin:10px 0; }
.content-page h2 { font-size:1.7rem; margin:24px 0 10px; }
.content-page pre { overflow:auto; padding:20px; border:1px solid var(--border); border-radius:12px; font-size:.85rem; }
.reveal-ready { opacity:0; transform:translateY(14px); transition:opacity .45s ease,transform .45s ease; }
.reveal-ready.revealed,.reveal-ready:focus-within { opacity:1; transform:none; }
@media(min-width:768px) {
  .container { width:min(100% - 72px,1200px); }
  .hero { padding:64px 0 72px; }
  .hero-grid { grid-template-columns:1.35fr .85fr; gap:42px; }
  .hero-copy { order:0; }
  .portrait-wrap { order:0; }
  .section { padding:84px 0; }
  .about-grid,.contact-grid { grid-template-columns:1.2fr 1fr; gap:30px; }
  .skills-grid,.quote-grid,.projects-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .case-previews { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
@media(min-width:1100px) {
  .desktop-nav { display:flex; }
  .menu-toggle,.mobile-nav { display:none; }
  .hero { padding:76px 0 82px; }
  .hero-grid { grid-template-columns:1.4fr .9fr; gap:75px; }
  .skills-grid { grid-template-columns:repeat(4,minmax(0,1fr)); }
  .projects-grid { grid-template-columns:repeat(3,minmax(0,1fr)); }
}
@media(prefers-reduced-motion:reduce) {
  html { scroll-behavior:auto; }
  *,*::before,*::after { animation:none!important; transition:none!important; }
  .reveal-ready { opacity:1; transform:none; }
}

```

## app/icon.svg

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <rect width="48" height="48" rx="12" fill="#2506ad"/>
  <path d="m17 16-8 8 8 8m14-16 8 8-8 8m-5-21-5 26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

```

## app/layout.js

```javascript
import localFont from 'next/font/local';
import './globals.css';
import NavbarWithThe from '@/components/NavbarWithThe';
import FooterWithQuick from '@/components/FooterWithQuick';
import Motion from '@/components/Motion';
import { site, pageMetadata } from '@/lib/site';

const manrope = localFont({ src: './Manrope-Variable.ttf', variable: '--font-manrope', weight: '200 800', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  description: site.description,
  ...pageMetadata('Full Stack Developer', site.description, '/'),
  title: { default: `${site.name} | Full Stack Developer`, template: `%s | ${site.name}` },
};

export default function RootLayout({ children }) {
  return <html lang="en" className={manrope.variable}>
    <body>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <NavbarWithThe />
      <main id="main-content">{children}</main>
      <FooterWithQuick />
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: site.name, description: site.description, url: site.url }).replace(/</g, '\\u003c') }}/>
    </body>
  </html>;
}

```

## app/opengraph-image.js

```javascript
import { socialImage } from '@/lib/social-image';
export const alt = 'Nahid Ahmed, Full Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() { return socialImage(); }

```

## app/page.js

```javascript
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import FeaturedProjects from '@/components/FeaturedProjects';
import Experience from '@/components/Experience';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';

export const metadata = { alternates: { canonical: '/' } };
export default function Home() {
  return <><Hero/><About/><Skills/><FeaturedProjects/><Experience/><Testimonials/><Contact/></>;
}

```

## app/projects/[slug]/[view]/page.js

```javascript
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

```

## app/projects/[slug]/page.js

```javascript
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

```

## app/projects/page.js

```javascript
import FeaturedProjects from '@/components/FeaturedProjects';
import Container from '@/components/ui/Container';
import { pageMetadata } from '@/lib/site';
export const metadata = pageMetadata('Case studies', 'Explore full stack development projects and case studies.', '/projects');
export default function Page() {
  return <><Container className="page-heading"><h1>Case studies</h1><p>Explore the applications, decisions and results behind the work.</p></Container><FeaturedProjects/></>;
}

```

## app/robots.js

```javascript
import { site } from '@/lib/site';
export default function robots() { return { rules: { userAgent: '*', allow: '/' }, sitemap: new URL('/sitemap.xml', site.url).href }; }

```

## app/sitemap.js

```javascript
import { site } from '@/lib/site';
import { projects } from '@/lib/projects';
import { posts } from '@/lib/posts';
export default function sitemap() {
  return ['/', '/projects', '/blog', '/contact', ...projects.map(p => `/projects/${p.slug}`), ...posts.map(p => `/blog/${p.slug}`)].map(p => ({ url: new URL(p, site.url).href }));
}

```

## app/twitter-image.js

```javascript
import { socialImage } from '@/lib/social-image';
export const alt = 'Nahid Ahmed, Full Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() { return socialImage(); }

```

## components/About.jsx

```jsx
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

```

## components/Contact.jsx

```jsx
import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
import ContactForm from './ContactForm';
import { site } from '@/lib/site';
export default function Contact({ standalone = false }) {
  const content = <div className="contact-grid"><Card><h3>Direct contact</h3><p className="muted">{site.availability}.</p>
    <div className="contact-links"><a href={`mailto:${site.email}`}>{site.email}</a><a href={`tel:${site.phoneHref}`}>{site.phone}</a><a href={`https://wa.me/${site.phoneHref.replace('+','')}`}>WhatsApp</a>
    {standalone && site.socials.map(s => <a key={s.label} href={s.href}>{s.label}</a>)}</div></Card><Card><ContactForm/></Card></div>;
  return <section id="contact" className="section"><Container>
    {standalone ? <div className="page-heading"><h2>Contact details</h2></div> : <SectionHeading eyebrow="Get in touch" title="Contact" subtitle="Have a project or opportunity in mind? Send me a message."/>}{content}
  </Container></section>;
}

```

## components/ContactForm.jsx

```jsx
'use client';
import { useState } from 'react';
import Button from './ui/Button';
export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const next = {};
    if (!data.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) next.email = 'Enter a valid email address.';
    if (data.message.trim().length < 10) next.message = 'Please enter at least 10 characters.';
    setErrors(next); setStatus('');
    if (Object.keys(next).length) { form.elements[Object.keys(next)[0]].focus(); return; }
    setBusy(true);
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error('Unable to send your message. Please try again or use the direct email link.');
      setStatus(result.preview ? 'Saved locally for testing. Email delivery is not configured.' : 'Your message has been sent. Thank you.');
      form.reset();
    } catch (error) { setStatus(error.message || 'Unable to send your message.'); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} noValidate className="contact-form">
    <h3>Send a message</h3>
    {[['name','Name','text'],['email','Email','email'],['message','Message','textarea']].map(([name,label,type]) => <div className="field" key={name}>
      <label htmlFor={`contact-${name}`}>{label}</label>
      {type === 'textarea' ? <textarea id={`contact-${name}`} name={name} rows={5} required maxLength={5000} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `error-${name}` : undefined}/> :
      <input id={`contact-${name}`} name={name} type={type} autoComplete={name} required maxLength={name === 'name' ? 120 : 254} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `error-${name}` : undefined}/>}
      {errors[name] && <p className="field-error" id={`error-${name}`} role="alert">{errors[name]}</p>}
    </div>)}
    <Button type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</Button>
    <p role="status" className="form-status">{status}</p>
  </form>;
}

```

## components/Demo.jsx

```jsx
'use client';
import { useState } from 'react';
export default function Demo({ project }) {
  const [period, setPeriod] = useState('Month');
  const values = { Week: Math.round(Number(project.value.replaceAll(',', '')) / 4), Month: Number(project.value.replaceAll(',', '')), Year: Number(project.value.replaceAll(',', '')) * 12 };
  return <div className="card"><label htmlFor="period">Reporting period</label>
    <select className="demo-select" id="period" value={period} onChange={e => setPeriod(e.target.value)}>{Object.keys(values).map(k => <option key={k}>{k}</option>)}</select>
    <h2>{project.metric}</h2><p aria-live="polite">{values[period].toLocaleString('en-GB')}</p>
  </div>;
}

```

## components/Experience.jsx

```jsx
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

```

## components/FeaturedProjects.jsx

```jsx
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

```

## components/FooterWithQuick.jsx

```jsx
import Container from './ui/Container';
import Link from 'next/link';
import { navigation, site } from '@/lib/site';
export default function FooterWithQuick() {
  return <footer className="site-footer"><Container className="footer-inner">
    <div><p className="footer-name">{site.name}</p><p className="muted">{site.role}</p></div>
    <nav aria-label="Footer quick links">{navigation.map(n => <a key={n.id} href={`/#${n.id}`}>{n.label}</a>)}<Link href="/blog">Blog</Link><Link href="/contact">Contact</Link></nav>
    <p className="copyright">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
  </Container></footer>;
}

```

## components/Hero.jsx

```jsx
import Image from 'next/image';
import { site } from '@/lib/site';
import Container from './ui/Container';
import Button from './ui/Button';
import Icon from './Icon';

export default function Hero() {
  return <section id="home" className="hero"><Container className="hero-grid">
    <div className="hero-copy">
      <p className="availability"><span className="status-dot"/> Available for work</p>
      <h1>Hi, I’m {site.firstName}<span className="orange">.</span></h1>
      <p className="hero-role">{site.role}</p>
      <p className="hero-summary">I build accessible, high-performing web applications that solve real problems. From polished interfaces to reliable backend systems, I turn ideas into production-ready products.</p>
      <div className="hero-actions">
        <Button href="/#projects">View my work <Icon name="arrow" size={19}/></Button>
        <Button href="/nahid-resume.pdf" variant="secondary" download>Download resume <Icon name="download" size={18}/></Button>
      </div>
      <div className="social-row"><span>Find me on</span>{site.socials.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer"><Icon name={label.toLowerCase()} size={18}/>{label}<Icon name="external" size={13}/></a>)}</div>
    </div>
    <div className="portrait-wrap">
      <div className="portrait-frame"><Image src="/images/nahid-portrait.jpeg" alt="Nahid Ahmed, full stack developer" fill priority sizes="(max-width: 767px) 90vw, (max-width: 1100px) 40vw, 420px" className="portrait-image"/></div>
      <div className="portrait-caption"><span><i/> Developer profile</span><span>Plymouth, UK</span></div>
    </div>
  </Container></section>;
}

```

## components/Icon.jsx

```jsx
// Small inline icons inherit the surrounding text colour.
const paths = {
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  external: <><path d="M13 5h6v6"/><path d="m19 5-9 9"/><path d="M19 13v6H5V5h6"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v4h16v-4"/></>,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"/></>,
  github: <path d="M9 19c-4 1-4-2-6-2m12 5v-4a4 4 0 0 0-1-3c4-.5 7-2 7-7a5 5 0 0 0-1.5-3.5A5 5 0 0 0 19.5 1S18 1 15 3a12 12 0 0 0-6 0C6 1 4.5 1 4.5 1a5 5 0 0 0 0 3.5A5 5 0 0 0 3 8c0 5 3 6.5 7 7a4 4 0 0 0-1 3v4"/>,
  linkedin: <><path d="M5 9v11M5 4v.2M10 20V9m0 5c0-7 9-7 9 0v6"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  menu: <><path d="M3 7h18M3 12h18M3 17h18"/></>,
  close: <><path d="m5 5 14 14M19 5 5 19"/></>,
};
export default function Icon({ name, size = 20 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

```

## components/Motion.jsx

```jsx
'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    elements.forEach((el) => { el.classList.add('reveal-ready'); observer.observe(el); });
    const reset = () => { if (preference.matches) { observer.disconnect(); elements.forEach((el) => el.classList.add('revealed')); } };
    preference.addEventListener('change', reset);
    return () => { observer.disconnect(); preference.removeEventListener('change', reset); };
  }, [pathname]);
  return null;
}

```

## components/NavbarWithThe.jsx

```jsx
'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { navigation, site } from '@/lib/site';
import Icon from './Icon';
import Container from './ui/Container';

export default function NavbarWithThe() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const pathname = usePathname();
  useEffect(() => {
    if (pathname !== '/') return;
    const update = () => {
      let current = 'home';
      for (const item of navigation) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 150) current = item.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (event) => { if (event.key === 'Escape') { setOpen(false); document.getElementById('menu-toggle')?.focus(); } };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  const links = <>{navigation.map(({ label, id }) => <a key={id} href={`/#${id}`} onClick={() => setOpen(false)} className={pathname === '/' && active === id ? 'nav-link active' : 'nav-link'} aria-current={pathname === '/' && active === id ? 'location' : undefined}>{label}</a>)}
    <Link href="/projects" onClick={() => setOpen(false)} className={pathname.startsWith('/projects') ? 'nav-link active' : 'nav-link'} aria-current={pathname.startsWith('/projects') ? 'page' : undefined}>Case studies</Link>
    <Link href="/blog" onClick={() => setOpen(false)} className={pathname.startsWith('/blog') ? 'nav-link active' : 'nav-link'} aria-current={pathname.startsWith('/blog') ? 'page' : undefined}>Blog</Link>
    <Link className="button button-primary button-sm nav-cta" href="/contact" onClick={() => setOpen(false)}>Hire me <Icon name="arrow" size={17}/></Link></>;
  return <header className="site-header"><Container className="header-inner">
    <Link className="brand" href="/#home" onClick={() => setOpen(false)} aria-label={`${site.name}, home`}><span className="brand-mark"><Icon name="code" size={23}/></span><span>{site.name}</span></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
    <button id="menu-toggle" type="button" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button>
    {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{links}</nav>}
  </Container></header>;
}

```

## components/ProjectPreview.jsx

```jsx
// Decorative, original interface mockup used as a screenshot placeholder.
export default function ProjectPreview({ project, detail = false }) {
  return <div className={`project-preview ${detail ? 'preview-detail' : ''}`} style={{ '--preview-color': project.color }} aria-hidden="true">
    <div className="mock-window"><div className="mock-bar"><i/><i/><i/><span>workspace</span></div>
      <div className="mock-body"><div className="mock-side"><b/><b/><b/><b/></div>
        <div className="mock-content"><strong>{detail ? 'Activity detail' : project.name}</strong><div className="mock-stat"><small>{project.metric}</small><b>{project.value}</b></div>
          <div className="mock-chart">{[35,55,43,70,59,82,66,91,77,100].map((height, i) => <i key={i} style={{height: `${height}%`}}/>)}</div>
        </div>
      </div>
    </div>
  </div>;
}

```

## components/Skills.jsx

```jsx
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

```

## components/Testimonials.jsx

```jsx
import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
const quotes = [
  ['Nahid brings clarity to complex technical problems and consistently delivers thoughtful, accessible interfaces.', 'Sarah Mitchell', 'Product Lead, Harbour Digital'],
  ['A dependable collaborator who connects frontend details with strong backend engineering.', 'Daniel Foster', 'Engineering Manager, Civic Systems Studio'],
];
export default function Testimonials() {
  return <section id="testimonials" className="section section-alt"><Container>
    <SectionHeading eyebrow="Colleague feedback" title="Testimonials"/>
    <div className="quote-grid">{quotes.map(([quote, name, title]) => <Card key={name} data-reveal><span className="quote-mark" aria-hidden="true">“</span><blockquote>{quote}</blockquote><p className="quote-name">{name}</p><p className="muted">{title}</p></Card>)}</div>
  </Container></section>;
}

```

## components/ui/Badge.jsx

```jsx
export default function Badge({ children, className = '' }) {
  return <span className={`badge ${className}`}>{children}</span>;
}

```

## components/ui/Button.jsx

```jsx
export default function Button({ children, href, variant = 'primary', size = 'md', className = '', ...props }) {
  const classes = `button button-${variant} button-${size} ${className}`;
  return href ? <a href={href} className={classes} {...props}>{children}</a> : <button className={classes} {...props}>{children}</button>;
}

```

## components/ui/Card.jsx

```jsx
export default function Card({ children, className = '', ...props }) {
  return <div className={`card ${className}`} {...props}>{children}</div>;
}

```

## components/ui/Container.jsx

```jsx
export default function Container({ children, className = '' }) {
  return <div className={`container ${className}`}>{children}</div>;
}

```

## components/ui/SectionHeading.jsx

```jsx
export default function SectionHeading({ eyebrow, title, subtitle }) {
  return <div className="section-heading" data-reveal>
    {eyebrow && <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>}
    <h2>{title}</h2>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </div>;
}

```

## eslint.config.mjs

```javascript
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
export default defineConfig([...nextVitals, globalIgnores(['.next/**','node_modules/**','out/**','.data/**'])]);

```

## jsconfig.json

```json
{"compilerOptions":{"baseUrl":".","paths":{"@/*":["./*"]}}}

```

## lib/posts.js

```javascript
export const posts = [
  { slug: 'accessible-react-components', title: 'Building accessible React components', date: '2026-10-12', time: '3 min read', summary: 'Practical habits for accessible interfaces.', paragraphs: ['Start with semantic HTML. Native buttons and inputs provide keyboard behavior and accessible names that custom elements must recreate.', 'Test every interaction with a keyboard, check focus indicators and associate error messages with their fields.'] },
  { slug: 'reliable-api-design', title: 'Designing reliable APIs', date: '2026-09-18', time: '4 min read', summary: 'A practical approach to predictable services.', paragraphs: ['Define clear contracts for requests and responses. Validate incoming data at the boundary and return consistent errors.', 'Add tests for failure states alongside successful requests. Document the behavior clients can depend on.'] },
];

```

## lib/projects.js

```javascript
export const projects = [
  { slug: 'atlas-analytics', name: 'Atlas Analytics', description: 'A real-time analytics dashboard for product teams.', tech: ['Next.js','TypeScript','PostgreSQL'], metric: 'Active users', value: '24,680', color: '#7663d9', problem: 'Product teams needed one place to understand usage across their applications.', role: 'Full stack development and dashboard architecture.', process: 'Mapped reporting workflows, designed a typed API and built accessible charts with clear filters.', result: 'A unified reporting view with responsive filters and faster access to key metrics.' },
  { slug: 'northstar-commerce', name: 'Northstar Commerce', description: 'A streamlined storefront and inventory platform.', tech: ['React','Node.js','MongoDB'], metric: 'Orders this month', value: '1,284', color: '#418c9d', problem: 'A growing retailer needed a simple storefront and reliable stock visibility.', role: 'Storefront engineering and API integration.', process: 'Prototyped the shopping flow, implemented product APIs and tested checkout states.', result: 'A responsive shopping experience with clear inventory and order views.' },
  { slug: 'workspace-hub', name: 'Workspace Hub', description: 'A collaborative workspace for distributed teams.', tech: ['Next.js','Prisma','PostgreSQL'], metric: 'Open tasks', value: '48', color: '#aa7654', problem: 'Distributed teams needed a shared view of work and ownership.', role: 'Application design and full stack implementation.', process: 'Defined task states, built role-aware endpoints and refined the keyboard workflow.', result: 'A shared workspace with searchable tasks and clear ownership.' },
  { slug: 'care-scheduler', name: 'Care Scheduler', description: 'An appointment scheduling tool for small clinics.', tech: ['React','Express','Redis'], metric: 'Appointments', value: '326', color: '#5c9684', problem: 'Clinics needed to reduce scheduling conflicts and manage availability.', role: 'Backend scheduling logic and frontend forms.', process: 'Modelled availability, added conflict checks and tested calendar interactions.', result: 'A clear booking flow with consistent availability checks.' },
  { slug: 'deploy-monitor', name: 'Deploy Monitor', description: 'A deployment health dashboard for engineering teams.', tech: ['TypeScript','AWS','Docker'], metric: 'Deployments', value: '184', color: '#607ba8', problem: 'Engineers needed a concise view of deployment status.', role: 'Dashboard and service integration.', process: 'Defined event schemas, created status views and added failure states.', result: 'A single dashboard for tracking recent releases and service health.' },
  { slug: 'learning-path', name: 'Learning Path', description: 'A personalised learning tracker for students.', tech: ['Next.js','Node.js','MongoDB'], metric: 'Lessons completed', value: '72', color: '#97719e', problem: 'Learners needed a way to see progress across courses.', role: 'Full stack development and accessibility.', process: 'Designed progress states, built course APIs and tested mobile layouts.', result: 'A responsive learning dashboard with visible milestones.' },
];

```

## lib/site.js

```javascript
export const site = {
  name: 'Nahid Ahmed',
  firstName: 'Nahid',
  role: 'Full Stack Developer',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  description: 'Nahid Ahmed is a full stack developer building accessible, reliable web experiences with a focus on thoughtful interfaces and scalable services.',
  email: 'hello@nahid.example',
  phone: '+44 7700 900123',
  phoneHref: '+447700900123',
  location: 'Plymouth, United Kingdom',
  availability: 'Available for freelance and full-time roles',
  socials: [
    { label: 'GitHub', href: 'https://github.com/nahid-dev' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nahid-dev/' },
  ],
};

export const navigation = [
  { label: 'Home', id: 'home' }, { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' }, { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' }, { label: 'Testimonials', id: 'testimonials' },
  { label: 'Contact', id: 'contact' },
];

export function pageMetadata(title, description, path) {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: 'website', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: site.name }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image'] },
  };
}

```

## lib/social-image.jsx

```jsx
import { ImageResponse } from 'next/og';

export function socialImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0b1020', color: '#ffffff', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 26, color: '#aab6cf' }}>
        <div style={{ display: 'flex', background: '#2506ad', padding: '10px 16px', borderRadius: 12, color: 'white' }}> &lt;/&gt; </div>
        Developer portfolio
      </div>
      <div style={{ display: 'flex', fontSize: 78, fontWeight: 700, marginTop: 34 }}>Nahid Ahmed</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 36, color: '#aab6cf', marginTop: 12 }}>
        <div style={{ width: 12, height: 12, borderRadius: 20, background: '#ff7b00' }}/> Full Stack Developer
      </div>
    </div>,
    { width: 1200, height: 630 }
  );
}

```

## package.json

```json
{
  "name": "nahid-portfolio",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint ."
  },
  "dependencies": {
    "next": "^16.5.3",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.3.5",
    "eslint": "^9.39.5",
    "eslint-config-next": "^16.5.3",
    "tailwindcss": "^4.3.5"
  }
}

```

## postcss.config.mjs

```javascript
const config = { plugins: { '@tailwindcss/postcss': {} } };
export default config;

```

## scripts/check-responsive.mjs

```javascript
// Run after npm run build. Requires Microsoft Edge on Windows.
import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const edge = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const profile = await mkdtemp(path.join(os.tmpdir(), 'portfolio-edge-'));
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', '3187'], { windowsHide: true, stdio: 'ignore' });
const browser = spawn(edge, ['--headless', '--disable-gpu', '--no-first-run', '--remote-debugging-port=9387', `--user-data-dir=${profile}`, 'about:blank'], { windowsHide: true, stdio: 'ignore' });
let ws;
async function waitFor(url) {
  for (let i = 0; i < 100; i++) {
    try { const response = await fetch(url); if (response.ok) return response; } catch {}
    await delay(200);
  }
  throw new Error(`Timed out waiting for ${url}`);
}
try {
  await waitFor('http://localhost:3187');
  const tabs = await (await waitFor('http://localhost:9387/json/list')).json();
  ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = event => {
    const message = JSON.parse(event.data);
    if (pending.has(message.id)) { const { resolve, reject } = pending.get(message.id); pending.delete(message.id); message.error ? reject(message.error) : resolve(message.result); }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => { const n = ++id; pending.set(n, { resolve, reject }); ws.send(JSON.stringify({ id: n, method, params })); });
  await send('Page.enable');
  for (const width of [360, 375, 768, 1024, 1200, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: 'http://localhost:3187/' });
    await delay(850);
    const result = await send('Runtime.evaluate', { expression: `JSON.stringify({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,images:[...document.images].map(i=>({loaded:i.complete&&i.naturalWidth>0,alt:i.alt})),landmarks:['header','nav','main','footer'].map(s=>[s,!!document.querySelector(s)])})`, returnByValue: true });
    console.log(result.result.value);
    if (width === 1440) {
      await mkdir('.data', { recursive: true });
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      await writeFile('.data/desktop-review.png', Buffer.from(shot.data, 'base64'));
    }
  }
} finally {
  ws?.close(); browser.kill(); server.kill();
}

```

## scripts/create-resume.py

```python
"""Create the small, dependency-free sample PDF offered by the hero."""
from pathlib import Path

stream = b"""BT /F1 22 Tf 50 750 Td (Nahid Ahmed) Tj
0 -32 Td /F1 13 Tf (Full Stack Developer) Tj
0 -25 Td (Plymouth, United Kingdom) Tj
0 -40 Td /F1 11 Tf (Sample resume - replace with your own before publishing.) Tj
0 -25 Td (Skills: React, Next.js, Node.js, PostgreSQL, TypeScript) Tj
0 -25 Td (Experience: Full stack web development and accessible interfaces.) Tj ET"""
objects = [
    b'<< /Type /Catalog /Pages 2 0 R >>',
    b'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    b'<< /Length ' + str(len(stream)).encode() + b' >>\nstream\n' + stream + b'\nendstream',
]
output = b'%PDF-1.4\n'
offsets = []
for number, obj in enumerate(objects, 1):
    offsets.append(len(output))
    output += str(number).encode() + b' 0 obj\n' + obj + b'\nendobj\n'
start = len(output)
output += b'xref\n0 6\n0000000000 65535 f \n'
output += b''.join(f'{offset:010d} 00000 n \n'.encode() for offset in offsets)
output += b'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + str(start).encode() + b'\n%%EOF\n'
Path('public/nahid-resume.pdf').write_bytes(output)

```

## scripts/export-source.mjs

```javascript
// Keep a readable copy of the project source for the step-by-step brief.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const files = ['package.json', 'jsconfig.json', 'postcss.config.mjs', 'eslint.config.mjs', '.env.example', '.gitignore'];
async function collect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await collect(file);
    else if (/\.(js|jsx|mjs|py|css|svg|json)$/.test(file)) files.push(file);
  }
}
for (const dir of ['app', 'components', 'lib', 'scripts']) await collect(dir);
let output = '# Portfolio source code\n\nGenerated with `node scripts/export-source.mjs`. Binary assets and the dependency lockfile are stored separately in the project.\n';
for (const file of files.sort()) {
  const ext = path.extname(file).slice(1);
  const language = ({ js: 'javascript', jsx: 'jsx', mjs: 'javascript', py: 'python', css: 'css', json: 'json', svg: 'xml' })[ext] || 'text';
  output += `\n## ${file.replaceAll('\\', '/')}\n\n\`\`\`${language}\n${await readFile(file, 'utf8')}\n\`\`\`\n`;
}
await writeFile('SOURCE.md', output);

```
