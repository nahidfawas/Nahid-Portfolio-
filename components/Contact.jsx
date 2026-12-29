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
