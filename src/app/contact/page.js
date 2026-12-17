import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import WhatsAppLink from '@/components/WhatsAppLink';
import { mailto, messages } from '@/data/links';
import { site } from '@/data/site';

export const metadata = {
  title: 'Contact',
  description: `Contact Solnixx Solutions in Bahawalpur about a software project or a course. WhatsApp ${site.phone} or email ${site.email}.`,
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Talk to us directly">
        <p>Have a project to build or a course to join? WhatsApp is the quickest way to reach us.</p>
      </PageHero>

      <section className="section tint">
        <div className="wrap contact">
          <div className="contact-info">
            <h2>Choose how to reach us</h2>
            <ul>
              <li>
                <WhatsAppLink message={messages.client}>
                  <span><strong>Start a project</strong>Message us on WhatsApp</span>
                </WhatsAppLink>
              </li>
              <li>
                <WhatsAppLink message={messages.student} icon={false}>
                  <Icon name="graduation-cap" /><span><strong>Join a course</strong>Message us on WhatsApp</span>
                </WhatsAppLink>
              </li>
              <li>
                <a href={mailto('Inquiry from the Solnixx website')}>
                  <Icon name="mail" /><span><strong>Send an email</strong>{site.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:+${site.whatsapp}`}>
                  <Icon name="phone" /><span><strong>Call</strong>{site.phone}</span>
                </a>
              </li>
            </ul>
            <address><Icon name="map-pin" /><span>{site.street}, {site.city}</span></address>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
