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
