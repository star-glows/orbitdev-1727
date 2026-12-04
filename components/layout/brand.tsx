import Link from "next/link";

import { cn } from "@/lib/utils";

/** DevSphere wordmark. The mark is decorative; the text carries the name. */
export function Brand({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-control",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-[0.6rem] bg-linear-to-br from-accent to-accent-hover font-mono text-sm font-bold text-accent-ink shadow-glow"
      >
        D
      </span>
      <span className="text-[0.95rem] font-semibold tracking-tight text-ink">
        DevSphere
      </span>
    </Link>
  );
}
