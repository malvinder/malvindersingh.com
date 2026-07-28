import Link from "next/link";
import { findTechPathByName, techNodeHref } from "@/lib/technologies";
import { badgeVariants } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

/**
 * Renders a list of free-text stack tags. Tags that match a name in the
 * technology tree (see findTechPathByName) link through to that page;
 * everything else renders as a plain badge.
 */
export function StackTags({ stack, className }: { stack: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {stack.map((tag) => {
        const path = findTechPathByName(tag);
        return (
          <li key={tag}>
            {path ? (
              <Link
                href={techNodeHref(path)}
                className={
                  badgeVariants({ variant: "default" }) +
                  " hover:bg-zinc-200 dark:hover:bg-zinc-700"
                }
              >
                {tag}
              </Link>
            ) : (
              <span className={badgeVariants({ variant: "default" })}>{tag}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
