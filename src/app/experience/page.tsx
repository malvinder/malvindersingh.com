import type { Metadata } from "next";
import { ExperienceIndexView } from "@/components/experience/ExperienceIndexView";
import { experience } from "@/content/experience";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Experience",
  description:
    "15+ years across startups and enterprises — Newfold Digital, RDA Labs, Duck Creek Technologies, and more.",
  path: "/experience",
});

export default function ExperiencePage() {
  return <ExperienceIndexView experience={experience} />;
}
