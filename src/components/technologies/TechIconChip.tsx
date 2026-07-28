import { getTechIcon } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

export function TechIconChip({
  slug,
  size = 40,
  className,
}: {
  slug: string;
  size?: number;
  className?: string;
}) {
  const icon = getTechIcon(slug);
  if (!icon) return null;

  const { Icon, color } = icon;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-zinc-200 dark:ring-zinc-800",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Icon style={{ color, width: size * 0.55, height: size * 0.55 }} aria-hidden />
    </span>
  );
}
