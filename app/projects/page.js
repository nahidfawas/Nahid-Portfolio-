import FeaturedProjects from '@/components/FeaturedProjects';
import Container from '@/components/ui/Container';
import { pageMetadata } from '@/lib/site';
export const metadata = pageMetadata('Case studies', 'Explore full stack development projects and case studies.', '/projects');
export default function Page() {
  return <><Container className="page-heading"><h1>Case studies</h1><p>Explore the applications, decisions and results behind the work.</p></Container><FeaturedProjects/></>;
}
