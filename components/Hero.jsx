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
