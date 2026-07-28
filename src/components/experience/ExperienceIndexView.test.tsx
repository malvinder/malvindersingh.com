import { render, screen } from "@testing-library/react";
import { ExperienceIndexView } from "./ExperienceIndexView";
import { experience } from "@/content/experience";

describe("ExperienceIndexView", () => {
  it("renders a card linking to every company's detail page", () => {
    render(<ExperienceIndexView experience={experience} />);
    for (const entry of experience) {
      expect(
        screen.getByRole("link", { name: new RegExp(entry.company) }),
      ).toHaveAttribute("href", `/experience/${entry.slug}`);
    }
  });

  it("renders the formatted date range for each role", () => {
    render(<ExperienceIndexView experience={experience} />);
    expect(screen.getByText("Oct 2024 – Mar 2026")).toBeInTheDocument();
  });
});
