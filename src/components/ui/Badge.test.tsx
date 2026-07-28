import { render, screen } from "@testing-library/react";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders its text", () => {
    render(<Badge>core</Badge>);
    expect(screen.getByText("core")).toBeInTheDocument();
  });

  it("applies the variant-specific classes", () => {
    render(<Badge variant="core">core</Badge>);
    expect(screen.getByText("core").className).toContain("emerald");
  });

  it("defaults to the default variant", () => {
    render(<Badge>familiar</Badge>);
    expect(screen.getByText("familiar").className).toContain("zinc-100");
  });
});
