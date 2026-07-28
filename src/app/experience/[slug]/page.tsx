import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExperienceDetailView } from "@/components/experience/ExperienceDetailView";
import { experience } from "@/content/experience";
import { breadcrumbJsonLd, buildMetadata, jsonLdScriptProps } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return experience.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = experience.find((e) => e.slug === slug);
  if (!entry) return buildMetadata({ path: `/experience/${slug}`, noIndex: true });

  return buildMetadata({
    title: `${entry.role} at ${entry.company}`,
    description: entry.summary,
    path: `/experience/${entry.slug}`,
  });
}

export default async function ExperienceDetailPage({ params }: Props) {
  const { slug } = await params;
  const entry = experience.find((e) => e.slug === slug);
  if (!entry) notFound();

  return (
    <>
      <script
        {...jsonLdScriptProps(
          breadcrumbJsonLd([
            { name: "Experience", path: "/experience" },
            { name: entry.company, path: `/experience/${entry.slug}` },
          ]),
        )}
      />
      <ExperienceDetailView entry={entry} />
    </>
  );
}
