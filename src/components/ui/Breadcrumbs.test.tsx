import { render, screen } from "@testing-library/react";
import { Breadcrumbs } from "./Breadcrumbs";

const items = [
  { name: "Home", path: "/" },
  { name: "Technologies", path: "/technologies" },
  { name: "Backend", path: "/technologies/backend" },
];

describe("Breadcrumbs", () => {
  it("renders a link for every item except the last", () => {
    render(<Breadcrumbs items={items} />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Technologies" })).toHaveAttribute(
      "href",
      "/technologies",
    );
    expect(screen.queryByRole("link", { name: "Backend" })).not.toBeInTheDocument();
  });

  it("marks the last item as the current page", () => {
    render(<Breadcrumbs items={items} />);
    const current = screen.getByText("Backend");
    expect(current).toHaveAttribute("aria-current", "page");
  });
});
