import { render, screen } from "@testing-library/react";
import { BlogPostView } from "./BlogPostView";
import type { Post } from "@/lib/wordpress";

const post: Post = {
  id: 1,
  slug: "hello-world",
  date: "2026-01-15T10:00:00",
  title: "Hello World",
  excerpt: "An excerpt",
  contentHtml: "<p>Full post body</p>",
  featuredImageUrl: "https://blog.malvindersingh.com/image.jpg",
  featuredImageAlt: "Cover image",
  authorName: "Malvinder Singh Dhawan",
  categories: ["Engineering", "AI"],
};

describe("BlogPostView", () => {
  it("renders the title, date, author, and categories", () => {
    render(<BlogPostView post={post} />);
    expect(screen.getByRole("heading", { name: "Hello World" })).toBeInTheDocument();
    expect(screen.getByText("January 15, 2026")).toBeInTheDocument();
    expect(screen.getByText(/Malvinder Singh Dhawan/)).toBeInTheDocument();
    expect(screen.getByText("Engineering")).toBeInTheDocument();
    expect(screen.getByText("AI")).toBeInTheDocument();
  });

  it("renders the post content HTML", () => {
    render(<BlogPostView post={post} />);
    expect(screen.getByText("Full post body")).toBeInTheDocument();
  });

  it("renders a breadcrumb back to the blog index", () => {
    render(<BlogPostView post={post} />);
    expect(screen.getByRole("link", { name: "Blog" })).toHaveAttribute("href", "/blog");
  });

  it("omits the featured image when none is set", () => {
    render(<BlogPostView post={{ ...post, featuredImageUrl: null }} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
