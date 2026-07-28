import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { getAllTechPaths, techNodeHref } from "@/lib/technologies";
import { getPosts } from "@/lib/wordpress";

function url(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    { url: url("/about"), changeFrequency: "yearly", priority: 0.8 },
    { url: url("/experience"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/projects"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/technologies"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/blog"), changeFrequency: "daily", priority: 0.8 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.5 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: url(`/projects/${project.slug}`),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const experienceRoutes: MetadataRoute.Sitemap = experience.map((entry) => ({
    url: url(`/experience/${entry.slug}`),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const technologyRoutes: MetadataRoute.Sitemap = getAllTechPaths().map((path) => ({
    url: url(techNodeHref(path)),
    changeFrequency: "yearly",
    priority: 0.4,
  }));

  // Best-effort: if WordPress is unreachable, getPosts already returns an
  // empty page rather than throwing, so the sitemap still builds.
  const { posts } = await getPosts({ page: 1, perPage: 100 });
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...experienceRoutes,
    ...technologyRoutes,
    ...blogRoutes,
  ];
}
