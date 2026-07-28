import Image from "next/image";
import type { Post } from "@/lib/wordpress";
import { formatFullDate } from "@/lib/dates";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

export function BlogPostView({ post }: { post: Post }) {
  return (
    <Container as="article" className="py-16">
      <Breadcrumbs
        items={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <Reveal>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {post.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
          <time dateTime={post.date}>{formatFullDate(post.date)}</time>
          {post.authorName && <span>· {post.authorName}</span>}
          {post.categories.map((category) => (
            <Badge key={category}>{category}</Badge>
          ))}
        </div>

        {post.featuredImageUrl && (
          <Image
            src={post.featuredImageUrl}
            alt={post.featuredImageAlt || post.title}
            width={1200}
            height={630}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="mt-8 w-full rounded-2xl object-cover"
            priority
          />
        )}
      </Reveal>

      <Reveal delay={0.1}>
        <div
          className="prose prose-zinc dark:prose-invert mt-10 max-w-2xl"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </Reveal>
    </Container>
  );
}
