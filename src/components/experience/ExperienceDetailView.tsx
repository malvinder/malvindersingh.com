import type { ExperienceEntry } from "@/content/experience";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { StackTags } from "@/components/shared/StackTags";
import { formatDateRange } from "@/lib/dates";
import { Reveal } from "@/components/motion/Reveal";

export function ExperienceDetailView({ entry }: { entry: ExperienceEntry }) {
  return (
    <Container as="article" className="py-16">
      <Breadcrumbs
        items={[
          { name: "Experience", path: "/experience" },
          { name: entry.company, path: `/experience/${entry.slug}` },
        ]}
      />

      <Reveal>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {entry.role} · {entry.company}
        </h1>
        <p className="mt-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {formatDateRange(entry.startDate, entry.endDate)} — {entry.location}
        </p>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{entry.summary}</p>

        <StackTags stack={entry.stack} className="mt-6" />
      </Reveal>

      <Reveal delay={0.1}>
        <ul className="mt-10 max-w-2xl list-disc space-y-3 pl-5 text-zinc-700 dark:text-zinc-300">
          {entry.bullets.map((bullet) => (
            <li key={bullet.slice(0, 40)}>{bullet}</li>
          ))}
        </ul>
      </Reveal>
    </Container>
  );
}
