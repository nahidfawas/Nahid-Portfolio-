import Contact from '@/components/Contact';
import Container from '@/components/ui/Container';
import { pageMetadata, site } from '@/lib/site';
export const metadata = pageMetadata('Contact', 'Get in touch with Nahid about a project or opportunity.', '/contact');
export default function Page() {
  return <><Container className="page-heading"><h1>Contact</h1><p>{site.availability}.</p></Container><Contact standalone/></>;
}
