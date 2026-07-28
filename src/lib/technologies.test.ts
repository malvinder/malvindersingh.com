import {
  findTechNodeByPath,
  findTechPathByName,
  getAllTechPaths,
  techNodeHref,
} from "./technologies";
import { technologyTree } from "@/content/technologies";

describe("findTechNodeByPath", () => {
  it("finds a top-level category", () => {
    const result = findTechNodeByPath(["backend"]);
    expect(result?.node.name).toBe("Backend");
    expect(result?.trail).toHaveLength(1);
  });

  it("finds a deeply nested leaf and builds the full ancestor trail", () => {
    const result = findTechNodeByPath(["backend", "java", "springboot"]);
    expect(result?.node.name).toBe("Spring / Spring Boot");
    expect(result?.trail.map((n) => n.slug)).toEqual(["backend", "java", "springboot"]);
  });

  it("returns null for an unknown top-level segment", () => {
    expect(findTechNodeByPath(["desktop"])).toBeNull();
  });

  it("returns null when a path continues past a leaf with no children", () => {
    expect(findTechNodeByPath(["backend", "golang", "extra"])).toBeNull();
  });

  it("returns null for an empty path", () => {
    expect(findTechNodeByPath([])).toBeNull();
  });

  it("distinguishes same-named siblings under different parents", () => {
    const backendJs = findTechNodeByPath(["backend", "javascript"]);
    const frontendJs = findTechNodeByPath(["frontend", "javascript"]);
    expect(backendJs?.node.name).toBe("JavaScript");
    expect(frontendJs?.node.name).toBe("JavaScript");
    expect(backendJs?.node.children?.map((c) => c.slug)).toEqual(["typescript"]);
    expect(frontendJs?.node.children?.map((c) => c.slug)).not.toEqual(["typescript"]);
  });
});

describe("getAllTechPaths", () => {
  it("includes an entry for every node in the tree, parents and leaves alike", () => {
    const paths = getAllTechPaths();
    expect(paths).toContainEqual(["backend"]);
    expect(paths).toContainEqual(["backend", "java"]);
    expect(paths).toContainEqual(["backend", "java", "springboot"]);
    expect(paths).toContainEqual(["frontend", "design-frameworks", "radix-ui"]);
  });

  it("produces a count consistent with a manual tree walk", () => {
    function countNodes(nodes = technologyTree): number {
      return nodes.reduce(
        (sum, node) => sum + 1 + (node.children ? countNodes(node.children) : 0),
        0,
      );
    }
    expect(getAllTechPaths()).toHaveLength(countNodes());
  });
});

describe("techNodeHref", () => {
  it("joins a slug path into a technologies URL", () => {
    expect(techNodeHref(["backend", "java", "core"])).toBe(
      "/technologies/backend/java/core",
    );
  });
});

describe("findTechPathByName", () => {
  it("finds a node case-insensitively by its display name", () => {
    expect(findTechPathByName("react")).toEqual(["frontend", "reactjs"]);
    expect(findTechPathByName("Node.js")).toEqual(["backend", "nodejs"]);
  });

  it("finds nested leaf nodes by name", () => {
    expect(findTechPathByName("NestJS")).toEqual(["backend", "nodejs", "nestjs"]);
  });

  it("returns null when there is no matching node", () => {
    expect(findTechPathByName("COBOL")).toBeNull();
  });
});
