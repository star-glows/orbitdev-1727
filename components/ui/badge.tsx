import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "neutral"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "outline";

const variantStyles: Record<BadgeVariant, string> = {
  neutral: "bg-elevated text-ink-muted border border-line",
  accent: "bg-accent-soft text-accent border border-accent/30",
  success: "bg-success/12 text-success border border-success/30",
  warning: "bg-warning/12 text-warning border border-warning/30",
  danger: "bg-danger/12 text-danger border border-danger/30",
  outline: "border border-line-strong text-ink-muted",
};

export interface BadgeProps extends ComponentPropsWithRef<"span"> {
  variant?: BadgeVariant;
}

/**
 * Status / category label. Colour is decorative here: the text always carries
 * the meaning, so the badge stays legible without colour perception.
 */
export function Badge({ variant = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-2.5 py-0.5",
        "text-xs font-medium tracking-wide",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
