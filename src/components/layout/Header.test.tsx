import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Header } from "./Header";
import { siteConfig } from "@/content/site";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

jest.mock("next-themes", () => ({
  useTheme: jest.fn(),
}));

beforeEach(() => {
  (usePathname as jest.Mock).mockReturnValue("/");
  (useTheme as jest.Mock).mockReturnValue({
    resolvedTheme: "light",
    setTheme: jest.fn(),
  });
});

describe("Header", () => {
  it("renders every nav item from siteConfig on desktop nav", () => {
    render(<Header />);
    const primaryNav = screen.getByRole("navigation", { name: "Primary" });
    for (const item of siteConfig.nav) {
      expect(
        within(primaryNav).getByRole("link", { name: item.label }),
      ).toBeInTheDocument();
    }
  });

  it("hides the mobile menu until toggled open", () => {
    render(<Header />);
    expect(
      screen.queryByRole("navigation", { name: "Primary mobile" }),
    ).not.toBeInTheDocument();
  });

  it("opens the mobile menu when the toggle button is clicked", async () => {
    render(<Header />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(
      screen.getByRole("navigation", { name: "Primary mobile" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close menu" })).toBeInTheDocument();
  });

  it("closes the mobile menu after a nav link is clicked", async () => {
    render(<Header />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const mobileNav = screen.getByRole("navigation", { name: "Primary mobile" });
    const firstLink = within(mobileNav).getAllByRole("link")[0];
    await userEvent.click(firstLink);
    expect(
      screen.queryByRole("navigation", { name: "Primary mobile" }),
    ).not.toBeInTheDocument();
  });
});
