import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostView } from "@/components/blog/BlogPostView";
import { getPostBySlug } from "@/lib/wordpress";
import { breadcrumbJsonLd, buildMetadata, jsonLdScriptProps } from "@/lib/seo";
import { siteConfig } from "@/content/site";

// When a post has no featured image, app/blog/[slug]/opengraph-image.tsx
// generates one from the title instead of falling back to a static file.

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return buildMetadata({ path: `/blog/${slug}`, noIndex: true });

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.featuredImageUrl ?? undefined,
    article: {
      publishedTime: post.date,
      authorName: post.authorName ?? siteConfig.author.name,
    },
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.authorName ?? siteConfig.author.name },
    image: post.featuredImageUrl ?? undefined,
  };

  return (
    <>
      <script {...jsonLdScriptProps(jsonLd)} />
      <script
        {...jsonLdScriptProps(
          breadcrumbJsonLd([
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        )}
      />
      <BlogPostView post={post} />
    </>
  );
}
