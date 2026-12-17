import Link from 'next/link';
import Brand from './Brand';
import WhatsAppLink from './WhatsAppLink';
import { nav, site } from '@/data/site';
import { services } from '@/data/services';
import { courses } from '@/data/courses';
import { mailto, messages } from '@/data/links';

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div className="foot-brand">
          <Brand light />
          <p>Software development for businesses and practical technology training for students. Where ideas evolve.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Pages</h2>
          <ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>{services.map((s) => <li key={s.name}><Link href="/services">{s.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Courses">
          <h2>Courses</h2>
          <ul>{courses.map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`}>{c.name}</Link></li>)}</ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><WhatsAppLink message={messages.general} icon={false}>WhatsApp: {site.phone}</WhatsAppLink></li>
            <li><a href={mailto('Inquiry from the Solnixx website')}>{site.email}</a></li>
          </ul>
        </div>
        <p className="copy">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
