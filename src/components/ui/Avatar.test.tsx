import { render, screen } from "@testing-library/react";
import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("renders initials when no src is given", () => {
    render(<Avatar name="Malvinder Singh Dhawan" />);
    expect(screen.getByRole("img", { name: "Malvinder Singh Dhawan" })).toHaveTextContent(
      "MS",
    );
  });

  it("renders an actual image when src is provided", () => {
    render(<Avatar name="Malvinder Singh Dhawan" src="/profile.jpg" />);
    const img = screen.getByRole("img", { name: "Malvinder Singh Dhawan" });
    expect(img.tagName).toBe("IMG");
  });

  it("derives initials from a single-word name", () => {
    render(<Avatar name="Cher" />);
    expect(screen.getByRole("img")).toHaveTextContent("C");
  });
});
