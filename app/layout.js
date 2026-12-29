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
