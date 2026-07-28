import { technologyTree, type TechNode } from "@/content/technologies";

export interface TechLookupResult {
  node: TechNode;
  /** Ancestors first, the matched node last. */
  trail: TechNode[];
}

/** Depth-first walk that finds the node matching a slug path, plus its ancestor trail. */
export function findTechNodeByPath(
  slugPath: string[],
  nodes: TechNode[] = technologyTree,
  trail: TechNode[] = [],
): TechLookupResult | null {
  if (slugPath.length === 0) return null;

  const [head, ...rest] = slugPath;
  const match = nodes.find((node) => node.slug === head);
  if (!match) return null;

  const nextTrail = [...trail, match];

  if (rest.length === 0) {
    return { node: match, trail: nextTrail };
  }

  if (!match.children) return null;

  return findTechNodeByPath(rest, match.children, nextTrail);
}

/** Every valid slug path in the tree, e.g. [["backend"], ["backend", "java"], ...]. */
export function getAllTechPaths(
  nodes: TechNode[] = technologyTree,
  prefix: string[] = [],
): string[][] {
  return nodes.flatMap((node) => {
    const path = [...prefix, node.slug];
    const childPaths = node.children ? getAllTechPaths(node.children, path) : [];
    return [path, ...childPaths];
  });
}

export function techNodeHref(slugPath: string[]): string {
  return `/technologies/${slugPath.join("/")}`;
}

/**
 * Best-effort lookup of a technology node by its display name, searching the
 * whole tree. Used to turn free-text stack tags on projects/experience into
 * links to the matching technology page when one exists.
 */
export function findTechPathByName(
  name: string,
  nodes: TechNode[] = technologyTree,
  prefix: string[] = [],
): string[] | null {
  const normalized = name.trim().toLowerCase();

  for (const node of nodes) {
    const path = [...prefix, node.slug];
    if (node.name.trim().toLowerCase() === normalized) return path;
    if (node.children) {
      const found = findTechPathByName(name, node.children, path);
      if (found) return found;
    }
  }

  return null;
}
