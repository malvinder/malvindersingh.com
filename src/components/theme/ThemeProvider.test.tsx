import { render, screen } from "@testing-library/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ThemeProvider } from "./ThemeProvider";

jest.mock("next-themes", () => ({
  ThemeProvider: jest.fn(({ children }) => (
    <div data-testid="mock-provider">{children}</div>
  )),
}));

const mockNextThemesProvider = NextThemesProvider as jest.Mock;

describe("ThemeProvider", () => {
  it("renders its children", () => {
    render(
      <ThemeProvider>
        <p>content</p>
      </ThemeProvider>,
    );
    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("configures next-themes for class-based, system-aware theming by default", () => {
    render(
      <ThemeProvider>
        <p>content</p>
      </ThemeProvider>,
    );
    expect(mockNextThemesProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        attribute: "class",
        defaultTheme: "system",
        enableSystem: true,
      }),
      undefined,
    );
  });

  it("lets callers override the default props", () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <p>content</p>
      </ThemeProvider>,
    );
    expect(mockNextThemesProvider).toHaveBeenCalledWith(
      expect.objectContaining({ defaultTheme: "dark" }),
      undefined,
    );
  });
});
