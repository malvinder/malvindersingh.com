import { render, screen } from "@testing-library/react";
import { Container } from "./Container";

describe("Container", () => {
  it("renders children inside a div by default", () => {
    render(<Container>content</Container>);
    const el = screen.getByText("content");
    expect(el.tagName).toBe("DIV");
  });

  it("renders as a custom element when `as` is provided", () => {
    render(<Container as="section">content</Container>);
    expect(screen.getByText("content").tagName).toBe("SECTION");
  });

  it("merges custom className with the base styles", () => {
    render(<Container className="bg-red-500">content</Container>);
    expect(screen.getByText("content")).toHaveClass("bg-red-500", "mx-auto");
  });
});
