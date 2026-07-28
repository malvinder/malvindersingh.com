import { render, screen } from "@testing-library/react";
import { LatestPosts } from "./LatestPosts";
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

describe("LatestPosts", () => {
  it("renders nothing when there are no posts", () => {
    const { container } = render(<LatestPosts posts={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders a card for each post", () => {
    render(<LatestPosts posts={[makePost()]} />);
    expect(screen.getByRole("link", { name: /Hello World/ })).toHaveAttribute(
      "href",
      "/blog/hello-world",
    );
  });

  it("links to the full blog index", () => {
    render(<LatestPosts posts={[makePost()]} />);
    expect(screen.getByRole("link", { name: "View all" })).toHaveAttribute(
      "href",
      "/blog",
    );
  });
});
