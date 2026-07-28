import type { Metadata } from "next";
import { TechnologiesIndexView } from "@/components/technologies/TechnologiesIndexView";
import { technologyTree } from "@/content/technologies";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Technologies",
  description:
    "Backend and frontend languages, frameworks, and tools I use, organized from broad stacks down to specific libraries and practices.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return <TechnologiesIndexView categories={technologyTree} />;
}
