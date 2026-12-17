import { nav, site } from '@/data/site';
import { courses } from '@/data/courses';

export const dynamic = 'force-static';

// Stays empty until site.url is set in src/data/site.js.
export default function sitemap() {
  if (!site.url) return [];
  const paths = [...nav.map((n) => n.href), ...courses.map((c) => `/courses/${c.slug}`)];
  return paths.map((path) => ({ url: site.url + (path === '/' ? '/' : `${path}/`) }));
}
