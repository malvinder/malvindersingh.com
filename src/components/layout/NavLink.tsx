"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function NavLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative text-sm font-medium transition-colors hover:text-zinc-900 dark:hover:text-zinc-50",
        "after:from-brand-500 after:to-accent-400 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-gradient-to-r after:transition-transform after:duration-300 hover:after:scale-x-100",
        isActive
          ? "text-zinc-900 after:scale-x-100 dark:text-zinc-50"
          : "text-zinc-500 dark:text-zinc-400",
        className,
      )}
    >
      {children}
    </Link>
  );
}
