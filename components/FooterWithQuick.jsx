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
