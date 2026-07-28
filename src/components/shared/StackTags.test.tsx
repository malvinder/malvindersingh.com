import { render, screen } from "@testing-library/react";
import { StackTags } from "./StackTags";

describe("StackTags", () => {
  it("links tags that match a technology page", () => {
    render(<StackTags stack={["React", "Node.js"]} />);
    expect(screen.getByRole("link", { name: "React" })).toHaveAttribute(
      "href",
      "/technologies/frontend/reactjs",
    );
    expect(screen.getByRole("link", { name: "Node.js" })).toHaveAttribute(
      "href",
      "/technologies/backend/nodejs",
    );
  });

  it("renders unmatched tags as plain text, not links", () => {
    render(<StackTags stack={["LLM Integration"]} />);
    expect(screen.getByText("LLM Integration")).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "LLM Integration" }),
    ).not.toBeInTheDocument();
  });
});
