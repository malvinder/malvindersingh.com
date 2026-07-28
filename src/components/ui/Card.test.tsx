import { render, screen } from "@testing-library/react";
import { Card, CardDescription, CardLink, CardTitle } from "./Card";

describe("Card", () => {
  it("renders children", () => {
    render(<Card>content</Card>);
    expect(screen.getByText("content")).toBeInTheDocument();
  });
});

describe("CardLink", () => {
  it("links to the given href", () => {
    render(<CardLink href="/projects/gmc-clinics">GMC Clinics</CardLink>);
    const link = screen.getByRole("link", { name: "GMC Clinics" });
    expect(link).toHaveAttribute("href", "/projects/gmc-clinics");
  });
});

describe("CardTitle and CardDescription", () => {
  it("render as heading and paragraph text", () => {
    render(
      <Card>
        <CardTitle>Title</CardTitle>
        <CardDescription>Description</CardDescription>
      </Card>,
    );
    expect(screen.getByRole("heading", { name: "Title" })).toBeInTheDocument();
    expect(screen.getByText("Description").tagName).toBe("P");
  });
});
