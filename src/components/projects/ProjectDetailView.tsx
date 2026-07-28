import type { ProjectEntry } from "@/content/projects";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { StackTags } from "@/components/shared/StackTags";
import { Reveal } from "@/components/motion/Reveal";

export function ProjectDetailView({ project }: { project: ProjectEntry }) {
  return (
    <Container as="article" className="py-16">
      <Breadcrumbs
        items={[
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />

      <Reveal>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{project.summary}</p>

        <StackTags stack={project.stack} className="mt-6" />
      </Reveal>

      <Reveal delay={0.1}>
        <div className="prose prose-zinc dark:prose-invert mt-10 max-w-2xl">
          {project.description.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-zinc-700 dark:text-zinc-300">
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>
    </Container>
  );
}
