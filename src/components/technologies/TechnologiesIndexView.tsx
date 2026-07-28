import type { TechNode } from "@/content/technologies";
import { techNodeHref } from "@/lib/technologies";
import { collectIconSlugs } from "@/lib/tech-icons";
import { Card, CardDescription, CardLink, CardTitle } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TechIconChip } from "./TechIconChip";

export function TechnologiesIndexView({ categories }: { categories: TechNode[] }) {
  return (
    <Container as="section" className="py-16 sm:py-24">
      <Reveal>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          <span className="text-gradient">Technologies</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          A breakdown of the languages, frameworks, and tools I work with, organized the
          way I think about them: broad stacks first, drilling down into specific
          libraries and practices.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {categories.map((category, index) => {
          const iconSlugs = collectIconSlugs(category, 6);
          return (
            <Reveal key={category.slug} delay={index * 0.08}>
              <CardLink href={techNodeHref([category.slug])}>
                <CardTitle className="text-xl">{category.name}</CardTitle>
                {category.summary && (
                  <CardDescription>{category.summary}</CardDescription>
                )}

                {iconSlugs.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {iconSlugs.map((slug) => (
                      <TechIconChip key={slug} slug={slug} size={32} />
                    ))}
                  </div>
                )}

                {category.children && (
                  <p className="mt-4 text-xs font-medium text-zinc-400 dark:text-zinc-500">
                    {category.children.length} stacks
                  </p>
                )}
              </CardLink>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.15}>
        <Card className="mt-10">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Badges throughout indicate depth of experience:{" "}
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              core skill
            </span>
            ,{" "}
            <span className="text-accent-600 dark:text-accent-400 font-medium">
              proficient
            </span>
            , or{" "}
            <span className="font-medium text-amber-600 dark:text-amber-400">
              familiar
            </span>
            .
          </p>
        </Card>
      </Reveal>
    </Container>
  );
}
