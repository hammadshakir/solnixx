import Link from 'next/link';
import PageHero from '@/components/PageHero';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageHero title="This page does not exist">
      <p>The link may be old or mistyped.</p>
      <div className="actions">
        <Link className="btn btn-orange" href="/">Go to the home page</Link>
        <Link className="btn btn-line" href="/courses">See courses</Link>
      </div>
    </PageHero>
  );
}
