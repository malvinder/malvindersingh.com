import { render, screen } from "@testing-library/react";
import { ProjectDetailView } from "./ProjectDetailView";
import { projects } from "@/content/projects";

const project = projects.find((p) => p.slug === "gmc-clinics")!;

describe("ProjectDetailView", () => {
  it("renders the project title, summary, and every description paragraph", () => {
    render(<ProjectDetailView project={project} />);
    expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
    expect(screen.getByText(project.summary)).toBeInTheDocument();
    for (const paragraph of project.description) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
  });

  it("renders a breadcrumb back to the projects index", () => {
    render(<ProjectDetailView project={project} />);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
  });

  it("renders stack tags", () => {
    render(<ProjectDetailView project={project} />);
    expect(screen.getByText("MongoDB")).toBeInTheDocument();
  });
});
