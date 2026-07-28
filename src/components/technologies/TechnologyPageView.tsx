import Link from "next/link";
import type { TechNode } from "@/content/technologies";
import { techNodeHref } from "@/lib/technologies";
import { getTechIcon } from "@/lib/tech-icons";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { Card, CardDescription, CardLink, CardTitle } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TechIconChip } from "./TechIconChip";

const proficiencyLabel: Record<NonNullable<TechNode["proficiency"]>, string> = {
  core: "Core skill",
  proficient: "Proficient",
  familiar: "Familiar",
};

export interface TechnologyPageViewProps {
  node: TechNode;
  /** Ancestors first, current node last. */
  trail: TechNode[];
}

export function TechnologyPageView({ node, trail }: TechnologyPageViewProps) {
  const breadcrumbItems: BreadcrumbItem[] = [
    { name: "Technologies", path: "/technologies" },
    ...trail.map((ancestor, index) => ({
      name: ancestor.name,
      path: techNodeHref(trail.slice(0, index + 1).map((n) => n.slug)),
    })),
  ];

  const parentName = trail.length > 1 ? trail[trail.length - 2].name : "this stack";
  const nodeIcon = getTechIcon(node.slug);

  return (
    <Container as="section" className="py-16">
      <Breadcrumbs items={breadcrumbItems} />

      <Reveal>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {nodeIcon && <TechIconChip slug={node.slug} size={56} />}
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {node.name}
            </h1>
            {node.proficiency && (
              <Badge variant={node.proficiency}>
                {proficiencyLabel[node.proficiency]}
              </Badge>
            )}
          </div>
        </div>

        {node.summary && (
          <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            {node.summary}
          </p>
        )}
      </Reveal>

      {node.children && node.children.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {node.children.map((child, index) => {
            const childPath = [...trail.map((n) => n.slug), child.slug];
            const childIcon = getTechIcon(child.slug);
            return (
              <Reveal key={child.slug} delay={index * 0.05}>
                <CardLink href={techNodeHref(childPath)}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      {childIcon && <TechIconChip slug={child.slug} size={36} />}
                      <CardTitle>{child.name}</CardTitle>
                    </div>
                    {child.proficiency && (
                      <Badge variant={child.proficiency}>
                        {proficiencyLabel[child.proficiency]}
                      </Badge>
                    )}
                  </div>
                  {child.summary && <CardDescription>{child.summary}</CardDescription>}
                  {child.children && (
                    <p className="mt-3 text-xs font-medium text-zinc-400 dark:text-zinc-500">
                      {child.children.length} topic
                      {child.children.length === 1 ? "" : "s"}
                    </p>
                  )}
                </CardLink>
              </Reveal>
            );
          })}
        </div>
      ) : (
        <Reveal delay={0.1}>
          <Card className="mt-10">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              This is a specific skill within {parentName}. See{" "}
              <Link href="/projects" className="font-medium underline underline-offset-4">
                projects
              </Link>{" "}
              where it was used.
            </p>
          </Card>
        </Reveal>
      )}
    </Container>
  );
}
