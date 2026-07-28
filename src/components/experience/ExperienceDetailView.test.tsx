import { render, screen } from "@testing-library/react";
import { ExperienceDetailView } from "./ExperienceDetailView";
import { experience } from "@/content/experience";

const entry = experience.find((e) => e.slug === "rda-labs")!;

describe("ExperienceDetailView", () => {
  it("renders the role, company, dates, and location", () => {
    render(<ExperienceDetailView entry={entry} />);
    expect(
      screen.getByRole("heading", { name: `${entry.role} · ${entry.company}` }),
    ).toBeInTheDocument();
    expect(screen.getByText(/May 2021 – Sep 2024/)).toBeInTheDocument();
    expect(screen.getByText(/Bangalore, India/)).toBeInTheDocument();
  });

  it("renders every bullet point", () => {
    render(<ExperienceDetailView entry={entry} />);
    for (const bullet of entry.bullets) {
      expect(screen.getByText(bullet)).toBeInTheDocument();
    }
  });

  it("links back to the experience index", () => {
    render(<ExperienceDetailView entry={entry} />);
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute(
      "href",
      "/experience",
    );
  });
});
