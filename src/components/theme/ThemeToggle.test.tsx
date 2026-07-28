import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useTheme } from "next-themes";
import { ThemeToggle } from "./ThemeToggle";

jest.mock("next-themes", () => ({
  useTheme: jest.fn(),
}));

const mockUseTheme = useTheme as jest.Mock;

describe("ThemeToggle", () => {
  it("shows a moon icon and switch-to-dark label when resolved theme is light", () => {
    const setTheme = jest.fn();
    mockUseTheme.mockReturnValue({ resolvedTheme: "light", setTheme });

    render(<ThemeToggle />);
    expect(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    ).toBeInTheDocument();
  });

  it("shows a sun icon and switch-to-light label when resolved theme is dark", () => {
    const setTheme = jest.fn();
    mockUseTheme.mockReturnValue({ resolvedTheme: "dark", setTheme });

    render(<ThemeToggle />);
    expect(
      screen.getByRole("button", { name: "Switch to light theme" }),
    ).toBeInTheDocument();
  });

  it("toggles the theme when clicked", async () => {
    const setTheme = jest.fn();
    mockUseTheme.mockReturnValue({ resolvedTheme: "light", setTheme });

    render(<ThemeToggle />);
    await userEvent.click(screen.getByRole("button"));
    expect(setTheme).toHaveBeenCalledWith("dark");
  });
});
