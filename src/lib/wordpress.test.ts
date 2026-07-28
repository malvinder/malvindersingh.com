// isomorphic-dompurify pulls in jsdom, which ships an ESM-only dependency
// Jest can't transform under next/jest's default config. The module's own
// correctness isn't what these tests verify — only that our code invokes
// it — so it's mocked with a minimal stand-in that strips <script> tags.
jest.mock("isomorphic-dompurify", () => ({
  __esModule: true,
  default: {
    sanitize: (html: string) => html.replace(/<script[\s\S]*?<\/script>/gi, ""),
  },
}));

import {
  buildRssFeed,
  getPostBySlug,
  getPosts,
  normalizePost,
  stripHtml,
  type Post,
  type WPPost,
} from "./wordpress";

function makeRawPost(overrides: Partial<WPPost> = {}): WPPost {
  return {
    id: 1,
    slug: "hello-world",
    date: "2026-01-15T10:00:00",
    title: { rendered: "Hello &amp; World" },
    excerpt: { rendered: "<p>An excerpt&hellip;</p>" },
    content: { rendered: "<p>Full content</p>" },
    _embedded: {
      "wp:featuredmedia": [
        { source_url: "https://blog.example.com/image.jpg", alt_text: "Cover" },
      ],
      author: [{ name: "Malvinder Singh Dhawan" }],
      "wp:term": [[{ name: "Engineering", slug: "engineering" }]],
    },
    ...overrides,
  };
}

describe("stripHtml", () => {
  it("removes tags and decodes common entities", () => {
    expect(stripHtml("<p>Hello &amp; World&hellip;</p>")).toBe("Hello & World…");
  });

  it("collapses repeated whitespace", () => {
    expect(stripHtml("<p>a</p>\n\n<p>b</p>")).toBe("a b");
  });
});

describe("normalizePost", () => {
  it("maps a raw WP post into the normalized shape", () => {
    const post = normalizePost(makeRawPost());
    expect(post).toMatchObject({
      slug: "hello-world",
      title: "Hello & World",
      excerpt: "An excerpt…",
      featuredImageUrl: "https://blog.example.com/image.jpg",
      featuredImageAlt: "Cover",
      authorName: "Malvinder Singh Dhawan",
      categories: ["Engineering"],
    });
    expect(post.contentHtml).toContain("Full content");
  });

  it("handles a post with no embedded data", () => {
    const post = normalizePost(makeRawPost({ _embedded: undefined }));
    expect(post.featuredImageUrl).toBeNull();
    expect(post.authorName).toBeNull();
    expect(post.categories).toEqual([]);
  });

  it("sanitizes script tags out of post content", () => {
    const post = normalizePost(
      makeRawPost({ content: { rendered: "<p>safe</p><script>alert(1)</script>" } }),
    );
    expect(post.contentHtml).not.toContain("<script>");
    expect(post.contentHtml).toContain("safe");
  });
});

describe("getPosts", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("returns normalized posts and total pages on success", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({ "X-WP-TotalPages": "3" }),
      json: async () => [makeRawPost()],
    }) as unknown as typeof fetch;

    const result = await getPosts({ page: 1 });
    expect(result.totalPages).toBe(3);
    expect(result.posts).toHaveLength(1);
    expect(result.posts[0].slug).toBe("hello-world");
  });

  it("returns an empty page when the response is not ok", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false }) as unknown as typeof fetch;
    expect(await getPosts()).toEqual({ posts: [], totalPages: 0 });
  });

  it("returns an empty page when the request throws (e.g. WordPress unreachable)", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("network error")) as unknown as typeof fetch;
    expect(await getPosts()).toEqual({ posts: [], totalPages: 0 });
  });
});

describe("getPostBySlug", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("returns the normalized post when found", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [makeRawPost()],
    }) as unknown as typeof fetch;

    const post = await getPostBySlug("hello-world");
    expect(post?.title).toBe("Hello & World");
  });

  it("returns null when no post matches the slug", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: true, json: async () => [] }) as unknown as typeof fetch;
    expect(await getPostBySlug("missing")).toBeNull();
  });

  it("returns null when the request fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("network error")) as unknown as typeof fetch;
    expect(await getPostBySlug("hello-world")).toBeNull();
  });
});

describe("buildRssFeed", () => {
  const post: Post = {
    id: 1,
    slug: "hello-world",
    date: "2026-01-15T10:00:00Z",
    title: "Hello & World",
    excerpt: "An <b>excerpt</b>",
    contentHtml: "<p>content</p>",
    featuredImageUrl: null,
    featuredImageAlt: "",
    authorName: "Malvinder",
    categories: [],
  };

  it("includes an escaped item for each post with an absolute link", () => {
    const xml = buildRssFeed({
      posts: [post],
      siteUrl: "https://malvindersingh.com",
      siteTitle: "Malvinder Singh Dhawan",
      siteDescription: "Blog description",
    });

    expect(xml).toContain("<link>https://malvindersingh.com/blog/hello-world</link>");
    expect(xml).toContain("Hello &amp; World");
    expect(xml).not.toContain("<b>excerpt</b>");
  });

  it("produces valid channel metadata even with no posts", () => {
    const xml = buildRssFeed({
      posts: [],
      siteUrl: "https://malvindersingh.com",
      siteTitle: "Title",
      siteDescription: "Description",
    });
    expect(xml).toContain("<title>Title</title>");
    expect(xml).toContain("<link>https://malvindersingh.com/blog</link>");
  });
});
