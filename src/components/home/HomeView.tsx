import type { ProjectEntry } from "@/content/projects";
import type { Post } from "@/lib/wordpress";
import { Container } from "@/components/ui/Container";
import { Hero } from "./Hero";
import { StatsStrip, type Stat } from "./StatsStrip";
import { FeaturedProjects } from "./FeaturedProjects";
import { LatestPosts } from "./LatestPosts";

export interface HomeViewProps {
  featuredProjects: ProjectEntry[];
  latestPosts: Post[];
  stats: Stat[];
}

export function HomeView({ featuredProjects, latestPosts, stats }: HomeViewProps) {
  return (
    <>
      <Hero />
      <Container>
        <StatsStrip stats={stats} />
        <FeaturedProjects projects={featuredProjects} />
        <LatestPosts posts={latestPosts} />
      </Container>
    </>
  );
}
