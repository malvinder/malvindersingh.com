import { getAllTechPaths } from "./technologies";
import { technologyTree } from "@/content/technologies";
import { collectIconSlugs, getTechIcon, techIconMap } from "./tech-icons";

describe("getTechIcon", () => {
  it("returns an icon and color for a known technology", () => {
    const icon = getTechIcon("reactjs");
    expect(icon?.Icon).toBeDefined();
    expect(icon?.color).toMatch(/^#/);
  });

  it("returns undefined for a slug with no logo (e.g. a concept, not a product)", () => {
    expect(getTechIcon("error-handling")).toBeUndefined();
  });

  it("only maps slugs that actually exist in the technology tree", () => {
    const validSlugs = new Set(getAllTechPaths().map((path) => path[path.length - 1]));
    const mappedSlugs = Object.keys(techIconMap);
    for (const slug of mappedSlugs) {
      expect(validSlugs.has(slug)).toBe(true);
    }
  });
});

describe("collectIconSlugs", () => {
  it("collects icon-bearing descendant slugs, excluding the root itself", () => {
    const backend = technologyTree.find((n) => n.slug === "backend")!;
    const slugs = collectIconSlugs(backend, 20);
    expect(slugs).toContain("java");
    expect(slugs).toContain("nodejs");
    expect(slugs).not.toContain("backend");
  });

  it("respects the limit", () => {
    const backend = technologyTree.find((n) => n.slug === "backend")!;
    expect(collectIconSlugs(backend, 2)).toHaveLength(2);
  });

  it("skips descendants that have no icon mapping", () => {
    const java = technologyTree
      .find((n) => n.slug === "backend")!
      .children!.find((n) => n.slug === "java")!;
    const slugs = collectIconSlugs(java, 20);
    expect(slugs).not.toContain("core");
    expect(slugs).not.toContain("advanced");
  });
});
