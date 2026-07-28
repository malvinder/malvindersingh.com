import type { Metadata } from "next";
import { ProjectsIndexView } from "@/components/projects/ProjectsIndexView";
import { projects } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Products and platforms I've designed and built — booking systems, B2B platforms, AI-powered chatbots, and large-scale content migrations.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsIndexView projects={projects} />;
}
