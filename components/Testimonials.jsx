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
