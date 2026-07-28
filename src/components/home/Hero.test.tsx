import { render, screen } from "@testing-library/react";
import { Hero } from "./Hero";
import { siteConfig } from "@/content/site";

describe("Hero", () => {
  it("renders the name and role", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { name: siteConfig.name })).toBeInTheDocument();
    expect(
      screen.getByText("Solution Architect | Principal Engineer | AI Enthusiast"),
    ).toBeInTheDocument();
  });

  it("links the primary CTAs to the right pages", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "View Projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(screen.getByRole("link", { name: "Get in Touch" })).toHaveAttribute(
      "href",
      "/contact",
    );
    expect(screen.getByRole("link", { name: "Download Résumé" })).toHaveAttribute(
      "href",
      siteConfig.resumeUrl,
    );
  });
});
