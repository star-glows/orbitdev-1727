type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | ClassValue[]
  | Record<string, boolean | null | undefined>;

/**
 * Joins class names, dropping falsy values.
 *
 * Intentionally dependency-free (no `tailwind-merge`). Consequence: this does
 * not resolve *conflicting* Tailwind utilities — the winner is whichever
 * utility appears later in the generated stylesheet, not later in the string.
 * Components in `components/ui` therefore expose `variant`/`size` props for
 * anything that conflicts, and reserve `className` for layout adjustments
 * (`mt-6`, `w-full`, `self-end`, ...).
 */
export function cn(...inputs: ClassValue[]): string {
  const output: string[] = [];

  const walk = (value: ClassValue): void => {
    if (!value) return;
    if (typeof value === "string" || typeof value === "number") {
      output.push(String(value));
      return;
    }
    if (Array.isArray(value)) {
      for (const entry of value) walk(entry);
      return;
    }
    for (const [key, enabled] of Object.entries(value)) {
      if (enabled) output.push(key);
    }
  };

  for (const input of inputs) walk(input);

  return output.join(" ");
}

/** Stable, URL-safe id fragment. Used to derive ids without client hooks. */
export function slugify(value: string): string {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug.length > 0 ? slug : "field";
}

/** `Ada Lovelace` -> `AL`. Used by `Avatar` when no image is available. */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const letters = words.slice(0, 2).map((word) => word[0] ?? "");
  return letters.join("").toUpperCase();
}
