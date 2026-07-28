import type { Metadata } from "next";
import { AboutView } from "@/components/about/AboutView";
import { education, profileParagraphs } from "@/content/about";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Solution Architect and Principal Engineer with 15+ years building enterprise applications, distributed systems, and cloud-native platforms.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutView paragraphs={profileParagraphs} education={education} />;
}
