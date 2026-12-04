"use client";

import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface TooltipProps {
  /** Short, non-interactive label. Keep it supplementary. */
  content: ReactNode;
  /** A single element that can receive `aria-describedby`. */
  children: ReactElement<{ "aria-describedby"?: string }>;
  side?: "top" | "bottom";
  className?: string;
}

/**
 * CSS-driven tooltip: visibility comes from `:hover` / `:focus-within`, so it
 * works without JavaScript state and respects reduced motion. The only client
 * work is attaching a stable `aria-describedby` id to the trigger.
 *
 * The label must be supplementary — the trigger still needs its own accessible
 * name (`aria-label` or visible text), because tooltips are not announced
 * consistently across screen readers.
 */
export function Tooltip({ content, children, side = "top", className }: TooltipProps) {
  const id = useId();

  if (!isValidElement(children)) return children;

  const existing = children.props["aria-describedby"];
  const describedBy = existing ? `${existing} ${id}` : id;

  return (
    <span className="group/tooltip relative inline-flex">
      {cloneElement(children, { "aria-describedby": describedBy })}
      <span
        role="tooltip"
        id={id}
        className={cn(
          "pointer-events-none absolute left-1/2 z-50 w-max max-w-[16rem] -translate-x-1/2",
          "rounded-control border border-line bg-elevated px-2.5 py-1.5",
          "text-xs font-medium leading-snug text-ink shadow-elevated",
          "opacity-0 transition-opacity duration-150 ease-soft",
          "group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100",
          side === "top" ? "bottom-full mb-2" : "top-full mt-2",
          className,
        )}
      >
        {content}
      </span>
    </span>
  );
}
