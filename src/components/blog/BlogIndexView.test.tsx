import { render, screen } from "@testing-library/react";
import { BlogIndexView } from "./BlogIndexView";
import type { Post } from "@/lib/wordpress";

function makePost(overrides: Partial<Post> = {}): Post {
  return {
    id: 1,
    slug: "hello-world",
    date: "2026-01-15T10:00:00",
    title: "Hello World",
    excerpt: "An excerpt",
    contentHtml: "<p>content</p>",
    featuredImageUrl: null,
    featuredImageAlt: "",
    authorName: "Malvinder",
    categories: [],
    ...overrides,
  };
}

describe("BlogIndexView", () => {
  it("shows an empty state with an RSS link when there are no posts", () => {
    render(<BlogIndexView posts={[]} currentPage={1} totalPages={0} />);
    expect(screen.getByText(/No posts yet/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "RSS feed" })).toHaveAttribute(
      "href",
      "/blog/feed.xml",
    );
  });

  it("renders a card for each post linking to its detail page", () => {
    const posts = [
      makePost(),
      makePost({ id: 2, slug: "second-post", title: "Second Post" }),
    ];
    render(<BlogIndexView posts={posts} currentPage={1} totalPages={1} />);
    expect(screen.getByRole("link", { name: /Hello World/ })).toHaveAttribute(
      "href",
      "/blog/hello-world",
    );
    expect(screen.getByRole("link", { name: /Second Post/ })).toHaveAttribute(
      "href",
      "/blog/second-post",
    );
  });

  it("hides pagination when there is only one page", () => {
    render(<BlogIndexView posts={[makePost()]} currentPage={1} totalPages={1} />);
    expect(
      screen.queryByRole("navigation", { name: "Blog pagination" }),
    ).not.toBeInTheDocument();
  });

  it("shows Previous and Next links on a middle page", () => {
    render(<BlogIndexView posts={[makePost()]} currentPage={2} totalPages={3} />);
    expect(screen.getByRole("link", { name: "Previous" })).toHaveAttribute(
      "href",
      "/blog?page=1",
    );
    expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute(
      "href",
      "/blog?page=3",
    );
  });

  it("hides the Previous link on the first page and Next on the last page", () => {
    render(<BlogIndexView posts={[makePost()]} currentPage={1} totalPages={2} />);
    expect(screen.queryByRole("link", { name: "Previous" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Next" })).toBeInTheDocument();
  });
});
