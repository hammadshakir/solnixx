import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { founder, site } from '@/data/site';

const lexend = localFont({ src: './fonts/lexend-latin-wght-normal.woff2', weight: '100 900', variable: '--font-lexend' });
const figtree = localFont({ src: './fonts/figtree-latin-wght-normal.woff2', weight: '300 900', variable: '--font-figtree' });

const description =
  'Solnixx Solutions builds websites, web apps and custom software for businesses, and teaches web development, cyber security, data science, ML and deep learning.';

export const metadata = {
  metadataBase: new URL(site.url || 'http://localhost:3000'),
  title: {
    default: 'Solnixx Solutions | Software Development and IT Courses in Bahawalpur',
    template: '%s | Solnixx Solutions',
  },
  description,
  openGraph: { type: 'website', siteName: site.name, images: [{ url: '/images/share.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#00204c' };

const organization = {
  '@context': 'https://schema.org',
  '@type': ['ProfessionalService', 'EducationalOrganization'],
  name: site.name,
  description,
  email: site.email,
  telephone: `+${site.whatsapp}`,
  ...(site.url && { url: site.url }),
  address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: site.city, addressCountry: 'PK' },
  founder: { '@type': 'Person', name: founder.name, jobTitle: 'CEO & Founder', sameAs: founder.github },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lexend.variable} ${figtree.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{'.site-header nav { display: flex !important; position: static !important; } .menu-btn { display: none !important; }'}</style>
        </noscript>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
