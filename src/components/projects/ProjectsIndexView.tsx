import type { ProjectEntry } from "@/content/projects";
import { CardLink, CardTitle, CardDescription } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { StackTags } from "@/components/shared/StackTags";
import { Reveal } from "@/components/motion/Reveal";

export function ProjectsIndexView({ projects }: { projects: ProjectEntry[] }) {
  return (
    <Container as="section" className="py-16 sm:py-24">
      <Reveal>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-gradient">Projects</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          A selection of products and platforms I&apos;ve designed, built, and shipped —
          spanning booking systems, B2B platforms, AI-powered chatbots, and large-scale
          content migrations.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={(index % 4) * 0.06}>
            <CardLink href={`/projects/${project.slug}`}>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.summary}</CardDescription>
              <StackTags stack={project.stack} className="mt-4" />
            </CardLink>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
