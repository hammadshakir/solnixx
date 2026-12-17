import Link from 'next/link';
import Icon from './Icon';
import WhatsAppLink from './WhatsAppLink';
import { messages } from '@/data/links';

export default function CourseCard({ course }) {
  return (
    <li className="course">
      <div className="course-head">
        <Icon name={course.icon} />
        <h2 className="h3"><Link href={`/courses/${course.slug}`}>{course.name}</Link></h2>
      </div>
      <p>{course.text}</p>
      <h3 className="h4">What you will learn</h3>
      <ul className="ticks">
        {course.outcomes.map((o) => <li key={o}><Icon name="check" />{o}</li>)}
      </ul>
      <div className="course-foot">
        <WhatsAppLink
          className="btn btn-navy"
          icon={false}
          message={messages.course(course.name)}
          label={`Enroll now in ${course.name} on WhatsApp`}
        >
          Enroll Now
        </WhatsAppLink>
      </div>
    </li>
  );
}
