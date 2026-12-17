import CourseCard from '@/components/CourseCard';
import PageHero from '@/components/PageHero';
import WhatsAppLink from '@/components/WhatsAppLink';
import WhyUs from '@/components/WhyUs';
import { courses } from '@/data/courses';
import { messages } from '@/data/links';

export const metadata = {
  title: 'IT Courses in Bahawalpur',
  description: 'Practical courses in web development, cyber security, data science, machine learning and deep learning at Solnixx Solutions.',
  alternates: { canonical: '/courses/' },
};

export default function CoursesPage() {
  return (
    <>
      <PageHero title="Learn, build, grow">
        <p>Five practical courses with expert instructors, hands-on projects, a certificate and dedicated support.</p>
      </PageHero>

      <section className="section tint">
        <div className="wrap">
          <ul className="courses">
            {courses.map((c) => <CourseCard key={c.slug} course={c} />)}
            <li className="course-help">
              <h2 className="h3">Not sure which course to take?</h2>
              <p>Tell us what you already know and what you want to do. We will help you choose.</p>
              <WhatsAppLink className="btn btn-orange" message={messages.student}>Ask about courses</WhatsAppLink>
            </li>
          </ul>
        </div>
      </section>

      <WhyUs />
    </>
  );
}
