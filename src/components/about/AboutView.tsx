import type { EducationEntry } from "@/content/about";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/content/site";

export interface AboutViewProps {
  paragraphs: string[];
  education: EducationEntry[];
}

export function AboutView({ paragraphs, education }: AboutViewProps) {
  return (
    <Container as="section" className="py-16 sm:py-24">
      <Reveal>
        <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
          <Avatar
            name={siteConfig.name}
            src={siteConfig.profileImage}
            size={96}
            glow
            className="shrink-0"
          />
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="text-gradient">About</span>
            </h1>
            <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
              {siteConfig.author.location}
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="prose prose-zinc dark:prose-invert mt-10 max-w-2xl">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-zinc-700 dark:text-zinc-300">
              {paragraph}
            </p>
          ))}
        </div>

        <LinkButton
          href={siteConfig.resumeUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-6"
        >
          Download Résumé
        </LinkButton>
      </Reveal>

      <Reveal delay={0.15}>
        <h2 className="mt-14 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Education
        </h2>
      </Reveal>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {education.map((entry, index) => (
          <Reveal key={entry.institution} delay={0.2 + index * 0.06}>
            <Card>
              <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
                {entry.startYear} – {entry.endYear}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {entry.institution}
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {entry.credential}
              </p>
              <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
                {entry.location}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
