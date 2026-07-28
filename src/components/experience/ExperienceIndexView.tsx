import type { ExperienceEntry } from "@/content/experience";
import { CardLink, CardTitle, CardDescription } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { formatDateRange } from "@/lib/dates";
import { Reveal } from "@/components/motion/Reveal";

export function ExperienceIndexView({ experience }: { experience: ExperienceEntry[] }) {
  return (
    <Container as="section" className="py-16 sm:py-24">
      <Reveal>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-gradient">Experience</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          15+ years across startups and enterprises, building backend systems, full-stack
          products, and leading engineering teams.
        </p>
      </Reveal>

      <ol className="mt-10 space-y-4">
        {experience.map((entry, index) => (
          <li key={entry.slug}>
            <Reveal delay={index * 0.05}>
              <CardLink
                href={`/experience/${entry.slug}`}
                className="flex flex-col gap-1"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <CardTitle>
                    {entry.role} · {entry.company}
                  </CardTitle>
                  <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {formatDateRange(entry.startDate, entry.endDate)}
                  </span>
                </div>
                <CardDescription>{entry.summary}</CardDescription>
                <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
                  {entry.location}
                </p>
              </CardLink>
            </Reveal>
          </li>
        ))}
      </ol>
    </Container>
  );
}
