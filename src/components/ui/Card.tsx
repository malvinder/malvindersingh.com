import type { HTMLAttributes } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900",
        className,
      )}
      {...props}
    />
  );
}

export function CardLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group hover:border-brand-300 hover:shadow-brand-500/10 dark:hover:border-brand-600 dark:hover:shadow-brand-500/10 block rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "group-hover:text-brand-600 dark:group-hover:text-brand-400 text-lg font-semibold text-zinc-900 transition-colors duration-300 dark:text-zinc-50",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("mt-2 text-sm text-zinc-600 dark:text-zinc-400", className)}
      {...props}
    />
  );
}
