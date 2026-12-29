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
