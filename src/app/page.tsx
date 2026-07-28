import { HomeView } from "@/components/home/HomeView";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { getAllTechPaths } from "@/lib/technologies";
import { getPosts } from "@/lib/wordpress";

const FEATURED_PROJECT_SLUGS = ["bigrock", "withdrawl", "rank-and-style"];

export default async function Home() {
  const featuredProjects = projects.filter((project) =>
    FEATURED_PROJECT_SLUGS.includes(project.slug),
  );
  const { posts: latestPosts } = await getPosts({ page: 1, perPage: 3 });

  const stats = [
    { label: "Years Experience", value: 15, suffix: "+" },
    { label: "Projects Shipped", value: 200, suffix: "+" },
    { label: "Companies", value: experience.length },
    { label: "Technologies", value: getAllTechPaths().length, suffix: "+" },
  ];

  return (
    <HomeView
      featuredProjects={featuredProjects}
      latestPosts={latestPosts}
      stats={stats}
    />
  );
}
