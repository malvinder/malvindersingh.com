import type { ButtonHTMLAttributes } from "react";
import Link, { type LinkProps } from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-200 ease-out hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50 disabled:hover:scale-100 dark:focus-visible:ring-offset-zinc-950",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-brand-600 to-accent-500 text-white shadow-md shadow-brand-600/20 hover:shadow-lg hover:shadow-brand-500/40 focus-visible:ring-brand-500 dark:shadow-brand-900/40",
        secondary:
          "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 focus-visible:ring-zinc-400 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-700",
        outline:
          "border border-zinc-300 text-zinc-900 hover:border-brand-400 hover:text-brand-700 focus-visible:ring-zinc-400 dark:border-zinc-700 dark:text-zinc-50 dark:hover:border-brand-500 dark:hover:text-brand-300",
        ghost:
          "text-zinc-700 hover:bg-zinc-100 focus-visible:ring-zinc-400 dark:text-zinc-300 dark:hover:bg-zinc-800",
      },
      size: {
        sm: "h-8 px-3.5",
        md: "h-10 px-5",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonOwnProps = VariantProps<typeof buttonVariants> & {
  className?: string;
};

export function Button({
  variant,
  size,
  className,
  ...props
}: ButtonOwnProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export function LinkButton({
  variant,
  size,
  className,
  ...props
}: ButtonOwnProps &
  LinkProps & { children?: React.ReactNode; target?: string; rel?: string }) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
