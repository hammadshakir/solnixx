import CallToAction from '@/components/CallToAction';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import Portrait from '@/components/Portrait';
import WhatsAppLink from '@/components/WhatsAppLink';
import WhatWeDo from '@/components/WhatWeDo';
import WhyUs from '@/components/WhyUs';
import { messages } from '@/data/links';
import { founder } from '@/data/site';

export const metadata = {
  title: 'About',
  description: 'Solnixx Solutions is a software house and technology institute in Bahawalpur, led by CEO and founder Hammad Shakir.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="A software house that also teaches">
        <p>We develop software for businesses and train students in the same technical skills.</p>
      </PageHero>

      <section className="section">
        <div className="wrap about">
          <div>
            <h2>What we do</h2>
            <p className="lead">
              Businesses come to Solnixx with an idea, a manual process or a website that no longer does its job. We turn
              it into software that people can use.
            </p>
            <p>
              The same team runs our training. Students learn the methods we use on client work, by building things
              themselves.
            </p>
          </div>
          <WhatWeDo />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap founder">
          <Portrait />
          <div>
            <h2>{founder.name}</h2>
            <p className="role">{founder.role}</p>
            <p className="lead">
              Hammad leads both sides of Solnixx: delivering software for clients and teaching practical technical skills
              to students.
            </p>
            <p>
              He has five years of experience in software development and has worked on more than four software projects.
              He cares about technology that solves a real problem, and about teaching it in a way that students can put
              to use. Every client and student can reach him directly.
            </p>
            <ul className="facts">
              {founder.facts.map((f) => <li key={f.value}><strong>{f.value}</strong> {f.label}</li>)}
            </ul>
            <div className="actions">
              <WhatsAppLink className="btn btn-navy" message={messages.general}>Message Hammad</WhatsAppLink>
              <a className="btn btn-line" href={founder.github} target="_blank" rel="noopener"><Icon name="github" />View GitHub</a>
            </div>
          </div>
        </div>
      </section>

      <WhyUs />
      <CallToAction />
    </>
  );
}
