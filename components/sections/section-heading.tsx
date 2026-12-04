import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Section-level heading. `id` is required so the parent `<section>` can point
 * `aria-labelledby` at it — every landing section is a labelled landmark.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={id}
          className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </div>
  );
}
