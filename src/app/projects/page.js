import PageHero from '@/components/PageHero';
import ProjectCard from '@/components/ProjectCard';
import WhatsAppLink from '@/components/WhatsAppLink';
import { messages } from '@/data/links';
import { projects, projectSlots } from '@/data/projects';

export const metadata = {
  title: 'Projects',
  description: 'Software projects by Solnixx Solutions: what each one does, its key features and the technologies behind it.',
  alternates: { canonical: '/projects/' },
};

export default function ProjectsPage() {
  const empty = Math.max(0, projectSlots - projects.length);
  return (
    <>
      <PageHero title="Our projects">
        <p>We have worked on more than four software projects. Ask us and we will walk you through our work.</p>
      </PageHero>

      <section className="section navy">
        <div className="wrap">
          <ul className="projects">
            {projects.map((p) => <ProjectCard key={p.name} project={p} />)}
            {Array.from({ length: empty }, (_, i) => <ProjectCard key={i} />)}
          </ul>
          <WhatsAppLink className="btn btn-orange" message={messages.portfolio}>Ask about our work</WhatsAppLink>
        </div>
      </section>
    </>
  );
}
