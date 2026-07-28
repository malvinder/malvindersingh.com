import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { NavLink } from "./NavLink";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

const mockUsePathname = usePathname as jest.Mock;

describe("NavLink", () => {
  it("marks itself as the current page when the pathname matches exactly", () => {
    mockUsePathname.mockReturnValue("/");
    render(<NavLink href="/">Home</NavLink>);
    expect(screen.getByRole("link")).toHaveAttribute("aria-current", "page");
  });

  it("marks itself as current for nested routes under its href", () => {
    mockUsePathname.mockReturnValue("/technologies/backend/java");
    render(<NavLink href="/technologies">Technologies</NavLink>);
    expect(screen.getByRole("link")).toHaveAttribute("aria-current", "page");
  });

  it("is not current when the pathname does not match", () => {
    mockUsePathname.mockReturnValue("/contact");
    render(<NavLink href="/projects">Projects</NavLink>);
    expect(screen.getByRole("link")).not.toHaveAttribute("aria-current");
  });

  it("does not treat every route as matching the home link", () => {
    mockUsePathname.mockReturnValue("/about");
    render(<NavLink href="/">Home</NavLink>);
    expect(screen.getByRole("link")).not.toHaveAttribute("aria-current");
  });
});
