import { render, screen } from "@testing-library/react";
import { FeaturedProjects } from "./FeaturedProjects";
import { projects } from "@/content/projects";

describe("FeaturedProjects", () => {
  it("renders a card for each given project", () => {
    const featured = projects.slice(0, 3);
    render(<FeaturedProjects projects={featured} />);
    for (const project of featured) {
      expect(
        screen.getByRole("link", { name: new RegExp(project.title) }),
      ).toHaveAttribute("href", `/projects/${project.slug}`);
    }
  });

  it("links to the full projects index", () => {
    render(<FeaturedProjects projects={projects.slice(0, 2)} />);
    expect(screen.getByRole("link", { name: "View all" })).toHaveAttribute(
      "href",
      "/projects",
    );
  });
});
