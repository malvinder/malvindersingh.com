import { render, screen } from "@testing-library/react";
import { TechnologyPageView } from "./TechnologyPageView";
import type { TechNode } from "@/content/technologies";

const backend: TechNode = {
  slug: "backend",
  name: "Backend",
  summary: "Server-side stacks.",
  children: [
    {
      slug: "java",
      name: "Java",
      summary: "JVM systems.",
      children: [{ slug: "core", name: "Core Java" }],
    },
  ],
};

const java = backend.children![0];
const core = java.children![0];

describe("TechnologyPageView", () => {
  it("renders the node name, summary, and a breadcrumb trail", () => {
    render(<TechnologyPageView node={backend} trail={[backend]} />);
    expect(screen.getByRole("heading", { name: "Backend" })).toBeInTheDocument();
    expect(screen.getByText("Server-side stacks.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Technologies" })).toHaveAttribute(
      "href",
      "/technologies",
    );
  });

  it("links every child to its nested technologies URL", () => {
    render(<TechnologyPageView node={backend} trail={[backend]} />);
    expect(screen.getByRole("link", { name: /Java/ })).toHaveAttribute(
      "href",
      "/technologies/backend/java",
    );
  });

  it("shows a proficiency badge on children that declare one", () => {
    const node: TechNode = {
      slug: "java",
      name: "Java",
      children: [{ slug: "core", name: "Core Java", proficiency: "core" }],
    };
    render(<TechnologyPageView node={node} trail={[backend, node]} />);
    expect(screen.getByText("Core skill")).toBeInTheDocument();
  });

  it("shows a leaf-node fallback message when there are no children", () => {
    render(<TechnologyPageView node={core} trail={[backend, java, core]} />);
    expect(screen.getByText(/specific skill within Java/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
  });

  it("builds a breadcrumb entry for every ancestor in the trail", () => {
    render(<TechnologyPageView node={core} trail={[backend, java, core]} />);
    expect(screen.getByRole("link", { name: "Backend" })).toHaveAttribute(
      "href",
      "/technologies/backend",
    );
    expect(screen.getByRole("link", { name: "Java" })).toHaveAttribute(
      "href",
      "/technologies/backend/java",
    );
    const current = screen.getAllByText("Core Java").find((el) => el.tagName === "SPAN");
    expect(current).toHaveAttribute("aria-current", "page");
  });
});
