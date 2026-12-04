import Image from "next/image";

import { cn, initialsOf } from "@/lib/utils";

export type AvatarSize = "xs" | "sm" | "md" | "lg";

const sizeStyles: Record<AvatarSize, { box: string; pixels: number; text: string }> = {
  xs: { box: "size-6", pixels: 24, text: "text-[0.6rem]" },
  sm: { box: "size-8", pixels: 32, text: "text-xs" },
  md: { box: "size-10", pixels: 40, text: "text-sm" },
  lg: { box: "size-14", pixels: 56, text: "text-base" },
};

export interface AvatarProps {
  /** Full name. Used for the accessible name and the initials fallback. */
  name: string;
  /**
   * Image URL. Remote hosts must be allowed in `next.config.ts` under
   * `images.remotePatterns`; local files under `/public` work as-is.
   */
  src?: string | null;
  size?: AvatarSize;
  className?: string;
}

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const styles = sizeStyles[size];

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-pill",
        "border border-line bg-elevated font-semibold text-ink-muted",
        styles.box,
        styles.text,
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={name}
          width={styles.pixels}
          height={styles.pixels}
          sizes={`${styles.pixels}px`}
          className="size-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{initialsOf(name)}</span>
      )}
    </span>
  );
}
