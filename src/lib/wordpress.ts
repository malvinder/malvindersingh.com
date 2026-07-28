import DOMPurify from "isomorphic-dompurify";
import { siteConfig } from "@/content/site";

const WP_API_BASE = `${siteConfig.wordpressUrl.replace(/\/$/, "")}/wp-json/wp/v2`;

/** Revalidate blog content hourly; individual fetches can override this. */
const REVALIDATE_SECONDS = 3600;

interface WPRendered {
  rendered: string;
}

interface WPEmbedded {
  "wp:featuredmedia"?: Array<{ source_url?: string; alt_text?: string }>;
  author?: Array<{ name?: string }>;
  "wp:term"?: Array<Array<{ name: string; slug: string }>>;
}

export interface WPPost {
  id: number;
  slug: string;
  date: string;
  title: WPRendered;
  excerpt: WPRendered;
  content: WPRendered;
  _embedded?: WPEmbedded;
}

export interface Post {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  featuredImageUrl: string | null;
  featuredImageAlt: string;
  authorName: string | null;
  categories: string[];
}

/** Strips WP's rendered HTML down to plain text and collapses whitespace, for excerpts/descriptions. */
export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/&#8217;/g, "’")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizePost(raw: WPPost): Post {
  const media = raw._embedded?.["wp:featuredmedia"]?.[0];
  const author = raw._embedded?.author?.[0];
  const terms = raw._embedded?.["wp:term"]?.flat() ?? [];

  return {
    id: raw.id,
    slug: raw.slug,
    date: raw.date,
    title: stripHtml(raw.title.rendered),
    excerpt: stripHtml(raw.excerpt.rendered),
    contentHtml: DOMPurify.sanitize(raw.content.rendered),
    featuredImageUrl: media?.source_url ?? null,
    featuredImageAlt: media?.alt_text || "",
    authorName: author?.name ?? null,
    categories: terms.map((term) => term.name),
  };
}

export interface PostsPage {
  posts: Post[];
  totalPages: number;
}

const EMPTY_PAGE: PostsPage = { posts: [], totalPages: 0 };

/**
 * Fetches a page of posts from the headless WordPress REST API. Returns an
 * empty page (rather than throwing) if the WordPress site is unreachable,
 * so the blog index can render a graceful empty state instead of crashing
 * the whole route — useful before blog.malvindersingh.com has DNS/content.
 */
export async function getPosts({
  page = 1,
  perPage = 9,
}: { page?: number; perPage?: number } = {}): Promise<PostsPage> {
  try {
    const url = `${WP_API_BASE}/posts?_embed&page=${page}&per_page=${perPage}`;
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["posts"] },
    });

    if (!res.ok) return EMPTY_PAGE;

    const raw = (await res.json()) as WPPost[];
    const totalPages = Number(res.headers.get("X-WP-TotalPages") ?? "1");

    return { posts: raw.map(normalizePost), totalPages };
  } catch {
    return EMPTY_PAGE;
  }
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Builds an RSS 2.0 feed XML string from a list of posts. Pure and testable independent of fetch/Next. */
export function buildRssFeed({
  posts,
  siteUrl,
  siteTitle,
  siteDescription,
}: {
  posts: Post[];
  siteUrl: string;
  siteTitle: string;
  siteDescription: string;
}): string {
  const items = posts
    .map((post) => {
      const link = `${siteUrl}/blog/${post.slug}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteTitle)}</title>
    <link>${siteUrl}/blog</link>
    <description>${escapeXml(siteDescription)}</description>
${items}
  </channel>
</rss>`;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const url = `${WP_API_BASE}/posts?_embed&slug=${encodeURIComponent(slug)}`;
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["posts", `post:${slug}`] },
    });

    if (!res.ok) return null;

    const raw = (await res.json()) as WPPost[];
    return raw[0] ? normalizePost(raw[0]) : null;
  } catch {
    return null;
  }
}
