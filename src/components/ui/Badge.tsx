import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200",
        core: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
        proficient:
          "bg-accent-100 text-accent-800 dark:bg-accent-900/40 dark:text-accent-300",
        familiar: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function Badge({
  variant,
  className,
  ...props
}: VariantProps<typeof badgeVariants> & HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
