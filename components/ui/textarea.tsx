import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";
import { controlStyles, Field, type FieldProps } from "@/components/ui/field";

export type TextareaProps = ComponentPropsWithRef<"textarea">;

/** Bare control. Prefer `TextAreaField` unless you are wiring your own label. */
export function Textarea({ className, rows = 4, ...props }: TextareaProps) {
  return (
    <textarea
      rows={rows}
      className={cn(controlStyles, "resize-y px-3 py-2 leading-relaxed", className)}
      {...props}
    />
  );
}

export interface TextAreaFieldProps
  extends Omit<TextareaProps, "id" | "aria-describedby" | "aria-invalid">,
    Pick<FieldProps, "id" | "label" | "hint" | "error" | "required" | "hideLabel"> {
  className?: string;
  textareaClassName?: string;
}

/** Labelled textarea with hint/error wiring. */
export function TextAreaField({
  id,
  label,
  hint,
  error,
  required,
  hideLabel,
  className,
  textareaClassName,
  ...props
}: TextAreaFieldProps) {
  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      required={required}
      hideLabel={hideLabel}
      className={className}
    >
      {(control) => (
        <Textarea {...control} {...props} className={textareaClassName} />
      )}
    </Field>
  );
}
