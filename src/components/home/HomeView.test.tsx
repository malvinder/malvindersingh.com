import { render, screen } from "@testing-library/react";
import { HomeView } from "./HomeView";
import { projects } from "@/content/projects";

const stats = [{ label: "Years Experience", value: 15, suffix: "+" }];

describe("HomeView", () => {
  it("renders the hero, stats, featured projects, and no blog section when there are no posts", () => {
    render(
      <HomeView featuredProjects={projects.slice(0, 3)} latestPosts={[]} stats={stats} />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByText("Years Experience")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Featured Projects" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Latest from the Blog" }),
    ).not.toBeInTheDocument();
  });
});
