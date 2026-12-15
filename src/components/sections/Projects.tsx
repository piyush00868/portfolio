import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectDialogProvider } from '@/components/projects/ProjectDialogProvider';
import { SectionHeading, SectionLink } from '@/components/ui/SectionHeading';
import { allProjectsUrl, projects } from '@/data/projects';

/** Right-column cards reveal slightly after the left column. */
const staggerDelay = (index: number) => (index % 2) * 90;

export function Projects() {
  // Keep the project data in src/data/projects.ts, but omit this card and its modal from the portfolio.
  const visibleProjects = projects.filter((project) => project.slug !== 'research');

  return (
    <section id="projects">
      <SectionHeading title="Projects">
        <SectionLink href={allProjectsUrl}>View all</SectionLink>
      </SectionHeading>
      <ProjectDialogProvider projects={visibleProjects}>
        <div className="grid grid-cols-2 max-[720px]:grid-cols-1">
          {visibleProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} delay={staggerDelay(i)} />
          ))}
        </div>
      </ProjectDialogProvider>
    </section>
  );
}
