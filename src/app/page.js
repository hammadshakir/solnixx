import Link from 'next/link';
import CallToAction from '@/components/CallToAction';
import Circuit from '@/components/Circuit';
import Icon from '@/components/Icon';
import Portrait from '@/components/Portrait';
import Swoosh from '@/components/Swoosh';
import WhatWeDo from '@/components/WhatWeDo';
import { courses } from '@/data/courses';
import { services } from '@/data/services';
import { founder } from '@/data/site';

export const metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <Swoosh />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>We build software. We teach the people who will build it next.</h1>
            <p>
              Solnixx Solutions is a software house and technology institute. We develop websites, web applications and
              custom software for businesses, and run practical IT courses for students.
            </p>
            <div className="actions">
              <Link className="btn btn-orange" href="/services">Explore Our Services</Link>
              <Link className="btn btn-line" href="/courses">Explore Our Courses</Link>
            </div>
          </div>
          <div className="hero-art"><Circuit /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap about">
          <div>
            <h2>From your idea to a working digital product</h2>
            <p className="lead">
              Businesses come to Solnixx with an idea, a manual process or a website that no longer does its job. We turn
              it into software that people can use.
            </p>
            <Link className="btn btn-line" href="/about">About Solnixx</Link>
          </div>
          <WhatWeDo />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div className="split-head">
            <h2>Software services for businesses and startups</h2>
            <p className="lead">Come to us for a complete product or for one part of it.</p>
            <Link className="btn btn-navy" href="/services">See all services</Link>
          </div>
          <ul className="service-list">
            {services.map((s) => <li key={s.name}><Icon name={s.icon} />{s.name}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2>Learn, build, grow</h2>
            <p>Five practical courses with expert instructors, hands-on projects, a certificate and dedicated support.</p>
          </div>
          <ul className="plates">
            {courses.map((c) => (
              <li key={c.slug}>
                <Link href={`/courses/${c.slug}`}>
                  <Icon name={c.icon} />
                  <h3>{c.name}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap founder founder-brief">
          <Portrait />
          <div>
            <h2>Talk directly to the person in charge</h2>
            <p className="lead">
              {founder.name} is the CEO and founder of Solnixx Solutions. He has five years of experience in software
              development, and every client and student can reach him directly.
            </p>
            <div className="actions">
              <Link className="btn btn-navy" href="/contact">Contact us</Link>
              <Link className="btn btn-line" href="/about">Meet Hammad</Link>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
