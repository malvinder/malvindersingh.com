import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, LinkButton } from "./Button";

describe("Button", () => {
  it("renders its children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  it("fires onClick when clicked", async () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("is disabled when the disabled prop is set", () => {
    render(<Button disabled>Click me</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("applies variant and size classes", () => {
    render(
      <Button variant="outline" size="lg">
        Click me
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button.className).toContain("border");
    expect(button.className).toContain("h-12");
  });
});

describe("LinkButton", () => {
  it("renders as an anchor with the button styling", () => {
    render(<LinkButton href="/contact">Get in touch</LinkButton>);
    const link = screen.getByRole("link", { name: "Get in touch" });
    expect(link).toHaveAttribute("href", "/contact");
    expect(link.className).toContain("inline-flex");
  });
});
