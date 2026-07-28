import { render, screen } from "@testing-library/react";
import { Footer } from "./Footer";
import { siteConfig } from "@/content/site";

describe("Footer", () => {
  it("renders the current year in the copyright line", () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });

  it("renders social links pointing at siteConfig values", () => {
    render(<Footer />);
    expect(screen.getByLabelText("GitHub")).toHaveAttribute(
      "href",
      siteConfig.social.github,
    );
    expect(screen.getByLabelText("LinkedIn")).toHaveAttribute(
      "href",
      siteConfig.social.linkedin,
    );
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "href",
      `mailto:${siteConfig.author.email}`,
    );
  });

  it("renders every nav item", () => {
    render(<Footer />);
    for (const item of siteConfig.nav) {
      expect(screen.getByRole("link", { name: item.label })).toBeInTheDocument();
    }
  });
});
