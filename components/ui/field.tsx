import type { ReactNode } from "react";

import { cn, slugify } from "@/lib/utils";

/** Shared visual treatment for text inputs and textareas. */
export const controlStyles = cn(
  "w-full rounded-control border border-line bg-canvas-2 text-sm text-ink",
  "placeholder:text-ink-subtle",
  "transition-[border-color,box-shadow] duration-150 ease-soft",
  "outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/40",
  "disabled:cursor-not-allowed disabled:opacity-60",
  "aria-invalid:border-danger aria-invalid:focus-visible:ring-danger/30",
);

/** Props a control must spread to be described by its `Field`. */
export interface FieldControlProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  "aria-required"?: true;
}

export interface FieldProps {
  /** Base id. Defaults to a slug of `label`. */
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  /** Visually hides the label but keeps it for assistive technology. */
  hideLabel?: boolean;
  className?: string;
  /** Receives the ids/ARIA wiring so hint and error are always announced. */
  children: (control: FieldControlProps) => ReactNode;
}

/**
 * Label + hint + error shell. The render-prop gives the control the exact ids
 * it needs, which avoids `cloneElement` and keeps one source of truth for the
 * `aria-describedby` order (hint, then error).
 */
export function Field({
  id,
  label,
  hint,
  error,
  required = false,
  hideLabel = false,
  className,
  children,
}: FieldProps) {
  const baseId = id ?? slugify(label);
  const hintId = hint ? `${baseId}-hint` : undefined;
  const errorId = error ? `${baseId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={baseId}
        className={cn(
          "text-sm font-medium text-ink",
          hideLabel && "sr-only",
        )}
      >
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-danger">
            *
          </span>
        ) : null}
      </label>

      {children({
        id: baseId,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
        "aria-required": required || undefined,
      })}

      {hint ? (
        <p id={hintId} className="text-xs leading-relaxed text-ink-subtle">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} className="text-xs font-medium leading-relaxed text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
