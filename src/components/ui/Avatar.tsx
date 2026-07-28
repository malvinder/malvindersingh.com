import Image from "next/image";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

export interface AvatarProps {
  name: string;
  src?: string | null;
  size?: number;
  className?: string;
  /** Adds a soft brand-colored glow ring around the avatar. */
  glow?: boolean;
}

/**
 * Renders the profile photo when `src` is set, otherwise falls back to a
 * gradient initials placeholder so the layout never looks broken while a
 * real photo hasn't been added to /public yet.
 */
export function Avatar({ name, src, size = 128, className, glow = false }: AvatarProps) {
  const ringClass = glow ? "glow-ring" : "";

  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={size}
        height={size}
        priority
        className={cn("rounded-full object-cover", ringClass, className)}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={name}
      className={cn(
        "from-brand-500 to-accent-400 flex items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white",
        ringClass,
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {getInitials(name)}
    </div>
  );
}
