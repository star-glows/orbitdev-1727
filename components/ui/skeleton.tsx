import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Loading placeholder. Always `aria-hidden` — announce loading once with
 * `SkeletonRegion` (or `aria-busy` on the container) instead of per block.
 */
export function Skeleton({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-control bg-elevated motion-safe:animate-pulse",
        className,
      )}
      {...props}
    />
  );
}

export function SkeletonText({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)} aria-hidden="true">
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={cn("h-3.5 motion-safe:animate-pulse", index === lines - 1 && "w-3/5")}
        />
      ))}
    </div>
  );
}

/**
 * Wraps a set of skeletons with a single polite live region so assistive
 * technology hears "Loading" once, not once per shimmer block.
 */
export function SkeletonRegion({
  label = "Loading content",
  children,
  className,
}: {
  label?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
