import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import WhatsAppLink from '@/components/WhatsAppLink';
import { courseBenefits, courses } from '@/data/courses';
import { messages } from '@/data/links';
import { site } from '@/data/site';

export const dynamicParams = false;
export const generateStaticParams = () => courses.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return {};
  return {
    title: `${course.name} Course in ${site.city}`,
    description: `${course.text} Hands-on training with a certificate at ${site.name}.`,
    alternates: { canonical: `/courses/${slug}/` },
  };
}

export default async function CoursePage({ params }) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.text,
    provider: { '@type': 'Organization', name: site.name },
  };

  return (
    <>
      <PageHero title={course.name}>
        <p>{course.text}</p>
      </PageHero>

      <section className="section">
        <div className="wrap course-page">
          <div>
            <h2>What you will learn</h2>
            <ul className="ticks ticks-large">
              {course.outcomes.map((o) => <li key={o}><Icon name="check" />{o}</li>)}
            </ul>
            <h2>What comes with the course</h2>
            <ul className="benefits">
              {courseBenefits.map((b) => <li key={b.text}><Icon name={b.icon} />{b.text}</li>)}
            </ul>
          </div>
          <aside className="enroll" aria-label="Enrollment">
            <h2>Join this course</h2>
            <p>Message us for class timings, duration and admission details.</p>
            <WhatsAppLink
              className="btn btn-orange"
              message={messages.course(course.name)}
              label={`Enroll now in ${course.name} on WhatsApp`}
            >
              Enroll Now
            </WhatsAppLink>
          </aside>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="head"><h2>Other courses</h2></div>
          <ul className="plates plates-four">
            {courses.filter((c) => c.slug !== slug).map((c) => (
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
