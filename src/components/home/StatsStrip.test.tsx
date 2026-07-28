import { render, screen } from "@testing-library/react";
import { StatsStrip } from "./StatsStrip";

const stats = [
  { label: "Years Experience", value: 15, suffix: "+" },
  { label: "Projects Shipped", value: 11 },
];

describe("StatsStrip", () => {
  it("renders a label for every stat", () => {
    render(<StatsStrip stats={stats} />);
    expect(screen.getByText("Years Experience")).toBeInTheDocument();
    expect(screen.getByText("Projects Shipped")).toBeInTheDocument();
  });

  it("renders the definition list semantics", () => {
    const { container } = render(<StatsStrip stats={stats} />);
    expect(container.querySelector("dl")).toBeInTheDocument();
    expect(container.querySelectorAll("dt")).toHaveLength(2);
    expect(container.querySelectorAll("dd")).toHaveLength(2);
  });
});
