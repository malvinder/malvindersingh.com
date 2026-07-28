import { render, screen } from "@testing-library/react";
import { Reveal } from "./Reveal";

describe("Reveal", () => {
  it("renders its children", () => {
    render(
      <Reveal>
        <p>content</p>
      </Reveal>,
    );
    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("passes through a className to the wrapper", () => {
    render(
      <Reveal className="custom-class">
        <p>content</p>
      </Reveal>,
    );
    expect(screen.getByText("content").parentElement).toHaveClass("custom-class");
  });

  it("accepts a stagger delay", () => {
    render(
      <Reveal delay={0.2}>
        <p>content</p>
      </Reveal>,
    );
    expect(screen.getByText("content")).toBeInTheDocument();
  });
});
