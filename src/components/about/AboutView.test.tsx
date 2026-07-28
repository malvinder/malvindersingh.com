import { render, screen } from "@testing-library/react";
import { AboutView } from "./AboutView";
import { education, profileParagraphs } from "@/content/about";
import { siteConfig } from "@/content/site";

describe("AboutView", () => {
  it("renders every profile paragraph", () => {
    render(<AboutView paragraphs={profileParagraphs} education={education} />);
    for (const paragraph of profileParagraphs) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
  });

  it("renders a resume download link", () => {
    render(<AboutView paragraphs={profileParagraphs} education={education} />);
    expect(screen.getByRole("link", { name: "Download Résumé" })).toHaveAttribute(
      "href",
      siteConfig.resumeUrl,
    );
  });

  it("renders every education entry", () => {
    render(<AboutView paragraphs={profileParagraphs} education={education} />);
    for (const entry of education) {
      expect(
        screen.getByRole("heading", { name: entry.institution }),
      ).toBeInTheDocument();
      expect(screen.getByText(entry.credential)).toBeInTheDocument();
    }
  });
});
