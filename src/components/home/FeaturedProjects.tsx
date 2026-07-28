import type { ProjectEntry } from "@/content/projects";
import { CardLink, CardTitle, CardDescription } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function FeaturedProjects({ projects }: { projects: ProjectEntry[] }) {
  return (
    <section aria-labelledby="featured-projects-heading" className="py-16">
      <Reveal>
        <div className="flex items-baseline justify-between">
          <h2
            id="featured-projects-heading"
            className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Featured Projects
          </h2>
          <LinkButton href="/projects" variant="ghost" size="sm">
            View all
          </LinkButton>
        </div>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.08}>
            <CardLink href={`/projects/${project.slug}`}>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.summary}</CardDescription>
            </CardLink>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
