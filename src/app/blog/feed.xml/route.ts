import { getPosts, buildRssFeed } from "@/lib/wordpress";
import { siteConfig } from "@/content/site";

export async function GET() {
  const { posts } = await getPosts({ page: 1, perPage: 20 });

  const xml = buildRssFeed({
    posts,
    siteUrl: siteConfig.url,
    siteTitle: siteConfig.title,
    siteDescription: siteConfig.description,
  });

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
