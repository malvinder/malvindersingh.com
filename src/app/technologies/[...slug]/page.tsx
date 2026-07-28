import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TechnologyPageView } from "@/components/technologies/TechnologyPageView";
import { findTechNodeByPath, getAllTechPaths, techNodeHref } from "@/lib/technologies";
import { breadcrumbJsonLd, buildMetadata, jsonLdScriptProps } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string[] }>;
}

export function generateStaticParams() {
  return getAllTechPaths().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = findTechNodeByPath(slug);
  if (!result) return buildMetadata({ path: techNodeHref(slug), noIndex: true });

  return buildMetadata({
    title: result.node.name,
    description:
      result.node.summary ??
      `${result.node.name} — part of my technology stack. See related projects and skills.`,
    path: techNodeHref(slug),
  });
}

export default async function TechnologyDetailPage({ params }: Props) {
  const { slug } = await params;
  const result = findTechNodeByPath(slug);
  if (!result) notFound();

  const { node, trail } = result;

  return (
    <>
      <script
        {...jsonLdScriptProps(
          breadcrumbJsonLd([
            { name: "Technologies", path: "/technologies" },
            ...trail.map((ancestor, index) => ({
              name: ancestor.name,
              path: techNodeHref(trail.slice(0, index + 1).map((n) => n.slug)),
            })),
          ]),
        )}
      />
      <TechnologyPageView node={node} trail={trail} />
    </>
  );
}
