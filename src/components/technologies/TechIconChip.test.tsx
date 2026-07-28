import { render, screen } from "@testing-library/react";
import { TechIconChip } from "./TechIconChip";

describe("TechIconChip", () => {
  it("renders an icon for a technology with a known logo", () => {
    const { container } = render(<TechIconChip slug="reactjs" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders nothing for a slug with no logo mapping", () => {
    const { container } = render(<TechIconChip slug="error-handling" />);
    expect(container).toBeEmptyDOMElement();
  });

  it("does not crash and stays invisible to assistive tech", () => {
    render(<TechIconChip slug="reactjs" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
