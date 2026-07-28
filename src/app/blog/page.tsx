import type { Metadata } from "next";
import { BlogIndexView } from "@/components/blog/BlogIndexView";
import { getPosts } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Notes on backend architecture, frontend engineering, and AI-enabled products.",
  path: "/blog",
});

interface Props {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogPage({ searchParams }: Props) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  const { posts, totalPages } = await getPosts({ page: currentPage });

  return (
    <BlogIndexView posts={posts} currentPage={currentPage} totalPages={totalPages} />
  );
}
