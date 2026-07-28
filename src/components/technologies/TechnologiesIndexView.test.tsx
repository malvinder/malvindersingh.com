import { render, screen, within } from "@testing-library/react";
import { TechnologiesIndexView } from "./TechnologiesIndexView";
import { technologyTree } from "@/content/technologies";

describe("TechnologiesIndexView", () => {
  it("renders a card linking to each top-level category", () => {
    render(<TechnologiesIndexView categories={technologyTree} />);
    for (const category of technologyTree) {
      expect(
        screen.getByRole("link", { name: new RegExp(category.name) }),
      ).toHaveAttribute("href", `/technologies/${category.slug}`);
    }
  });

  it("shows the correct child stack count for each category", () => {
    render(<TechnologiesIndexView categories={technologyTree} />);
    for (const category of technologyTree) {
      const link = screen.getByRole("link", { name: new RegExp(category.name) });
      expect(
        within(link).getByText(`${category.children?.length} stacks`),
      ).toBeInTheDocument();
    }
  });
});
