import { render, screen } from "@testing-library/react";
import { ProjectsIndexView } from "./ProjectsIndexView";
import { projects } from "@/content/projects";

describe("ProjectsIndexView", () => {
  it("renders a card linking to every project's detail page", () => {
    render(<ProjectsIndexView projects={projects} />);
    for (const project of projects) {
      expect(
        screen.getByRole("link", { name: new RegExp(project.title) }),
      ).toHaveAttribute("href", `/projects/${project.slug}`);
    }
  });

  it("renders the summary for each project", () => {
    render(<ProjectsIndexView projects={projects} />);
    expect(screen.getByText(projects[0].summary)).toBeInTheDocument();
  });
});
