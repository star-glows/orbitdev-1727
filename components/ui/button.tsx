import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { SpinnerIcon } from "@/components/ui/icons";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "link";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-ink shadow-glow hover:bg-accent-hover active:translate-y-px",
  secondary:
    "bg-elevated text-ink border border-line hover:border-line-strong hover:bg-canvas-2 active:translate-y-px",
  outline:
    "border border-line-strong text-ink hover:bg-elevated active:translate-y-px",
  ghost: "text-ink-muted hover:bg-elevated hover:text-ink",
  danger:
    "bg-danger text-danger-ink hover:brightness-110 active:translate-y-px",
  link: "text-accent underline-offset-4 hover:underline",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2.5",
  icon: "size-10 justify-center",
};

/**
 * Shared button classes. Exported so non-`<button>` elements (a `next/link`,
 * a native submit input) can adopt the same look without a wrapper element:
 *
 *   <Link href="/work" className={buttonStyles({ variant: "primary" })}>
 */
export function buttonStyles(options?: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}): string {
  const { variant = "primary", size = "md", className } = options ?? {};

  return cn(
    "inline-flex items-center justify-center rounded-control font-medium whitespace-nowrap",
    "transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-soft",
    "disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );
}

export interface ButtonProps extends ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner, sets `aria-busy` and blocks interaction. */
  isLoading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  leadingIcon,
  trailingIcon,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {isLoading ? (
        <SpinnerIcon className="size-4 shrink-0" />
      ) : (
        leadingIcon
      )}
      {children}
      {!isLoading && trailingIcon}
    </button>
  );
}
