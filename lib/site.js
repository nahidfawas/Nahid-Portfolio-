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
