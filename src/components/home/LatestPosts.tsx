import type { Post } from "@/lib/wordpress";
import { formatFullDate } from "@/lib/dates";
import { CardLink, CardTitle, CardDescription } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function LatestPosts({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="latest-posts-heading" className="py-16">
      <Reveal>
        <div className="flex items-baseline justify-between">
          <h2
            id="latest-posts-heading"
            className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Latest from the Blog
          </h2>
          <LinkButton href="/blog" variant="ghost" size="sm">
            View all
          </LinkButton>
        </div>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {posts.map((post, index) => (
          <Reveal key={post.id} delay={index * 0.08}>
            <CardLink href={`/blog/${post.slug}`}>
              <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
                {formatFullDate(post.date)}
              </p>
              <CardTitle className="mt-1">{post.title}</CardTitle>
              <CardDescription>{post.excerpt}</CardDescription>
            </CardLink>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
