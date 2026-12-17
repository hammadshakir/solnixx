import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import WhatsAppLink from '@/components/WhatsAppLink';
import { messages } from '@/data/links';
import { services } from '@/data/services';

export const metadata = {
  title: 'Software Development Services',
  description: 'Custom software, websites, frontend, backend, full-stack web applications, databases and business automation from Solnixx Solutions.',
  alternates: { canonical: '/services/' },
};

const brief = [
  ['What you want to build', 'A new website, an app, or a fix for something you already have.'],
  ['Who will use it', 'Your customers, your staff, or both.'],
  ['What you use today', 'A spreadsheet, a paper process, or an existing system.'],
  ['When you need it', 'Any date or budget we should plan around.'],
];

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Software services for businesses and startups">
        <p>Come to us for a complete product or for one part of it.</p>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <ul className="services">
            {services.map((s, i) => (
              <li key={s.name} className={i === 0 ? 'service service-lead' : 'service'}>
                <Icon name={s.icon} />
                <h2 className="h3">{s.name}</h2>
                <p>{s.text}</p>
                {i === 0 && (
                  <WhatsAppLink className="btn btn-orange" message={messages.client}>Discuss your project</WhatsAppLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div className="split-head">
            <h2>What to tell us in your first message</h2>
            <p className="lead">You do not need a technical document. A few plain sentences are enough to start.</p>
            <WhatsAppLink className="btn btn-navy" message={messages.client}>Send your requirements</WhatsAppLink>
          </div>
          <dl className="brief">
            {brief.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
