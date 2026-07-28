import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/wordpress";
import { formatFullDate } from "@/lib/dates";
import { Card, CardDescription, CardLink, CardTitle } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export interface BlogIndexViewProps {
  posts: Post[];
  currentPage: number;
  totalPages: number;
}

export function BlogIndexView({ posts, currentPage, totalPages }: BlogIndexViewProps) {
  return (
    <Container as="section" className="py-16 sm:py-24">
      <Reveal>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-gradient">Blog</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Notes on backend architecture, frontend engineering, and building AI-enabled
          products.
        </p>
      </Reveal>

      {posts.length === 0 ? (
        <Reveal delay={0.1}>
          <Card className="mt-10">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              No posts yet — check back soon, or subscribe via the{" "}
              <Link
                href="/blog/feed.xml"
                className="font-medium underline underline-offset-4"
              >
                RSS feed
              </Link>
              .
            </p>
          </Card>
        </Reveal>
      ) : (
        <>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.id} delay={(index % 3) * 0.08}>
                <CardLink
                  href={`/blog/${post.slug}`}
                  className="flex flex-col overflow-hidden p-0"
                >
                  {post.featuredImageUrl && (
                    <Image
                      src={post.featuredImageUrl}
                      alt={post.featuredImageAlt || post.title}
                      width={640}
                      height={360}
                      sizes="(min-width: 1024px) 340px, (min-width: 768px) 50vw, 100vw"
                      className="h-40 w-full object-cover"
                    />
                  )}
                  <div className="p-6">
                    <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
                      {formatFullDate(post.date)}
                    </p>
                    <CardTitle className="mt-1">{post.title}</CardTitle>
                    <CardDescription>{post.excerpt}</CardDescription>
                  </div>
                </CardLink>
              </Reveal>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Blog pagination"
              className="mt-10 flex items-center justify-between"
            >
              {currentPage > 1 ? (
                <LinkButton
                  variant="outline"
                  size="sm"
                  href={`/blog?page=${currentPage - 1}`}
                >
                  Previous
                </LinkButton>
              ) : (
                <span />
              )}
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Page {currentPage} of {totalPages}
              </p>
              {currentPage < totalPages ? (
                <LinkButton
                  variant="outline"
                  size="sm"
                  href={`/blog?page=${currentPage + 1}`}
                >
                  Next
                </LinkButton>
              ) : (
                <span />
              )}
            </nav>
          )}
        </>
      )}
    </Container>
  );
}
