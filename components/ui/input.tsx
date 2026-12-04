import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";
import { controlStyles, Field, type FieldProps } from "@/components/ui/field";

export type InputProps = ComponentPropsWithRef<"input">;

/** Bare control. Prefer `TextField` unless you are wiring your own label. */
export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(controlStyles, "h-10 px-3", className)}
      {...props}
    />
  );
}

export interface TextFieldProps
  extends Omit<InputProps, "id" | "aria-describedby" | "aria-invalid">,
    Pick<FieldProps, "id" | "label" | "hint" | "error" | "required" | "hideLabel"> {
  /** Classes for the field wrapper (layout), not the input itself. */
  className?: string;
  inputClassName?: string;
}

/** Labelled text input with hint/error wiring. */
export function TextField({
  id,
  label,
  hint,
  error,
  required,
  hideLabel,
  className,
  inputClassName,
  ...props
}: TextFieldProps) {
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
      {(control) => <Input {...control} {...props} className={inputClassName} />}
    </Field>
  );
}
