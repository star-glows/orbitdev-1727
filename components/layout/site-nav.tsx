"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { activeHrefFor, primaryNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * Marketing nav links. Client-side only because the current route has to be
 * read to set `aria-current` — the surrounding header stays a server
 * component.
 */
export function SiteNavLinks({
  variant = "desktop",
}: {
  variant?: "desktop" | "drawer";
}) {
  const pathname = usePathname();
  const activeHref = activeHrefFor(pathname, primaryNav);

  return (
    <ul
      className={cn(
        variant === "desktop" ? "flex items-center gap-1" : "flex flex-col gap-1",
      )}
    >
      {primaryNav.map((item) => {
        const isActive = activeHref === item.href;

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "rounded-control transition-colors duration-150 ease-soft",
                variant === "desktop"
                  ? "relative px-3 py-2 text-sm font-medium"
                  : "flex flex-col gap-0.5 px-3 py-3",
                isActive
                  ? "text-ink"
                  : "text-ink-muted hover:bg-elevated/70 hover:text-ink",
                isActive &&
                  variant === "desktop" &&
                  "after:absolute after:inset-x-3 after:-bottom-[0.6rem] after:h-0.5 after:rounded-pill after:bg-accent",
                isActive && variant === "drawer" && "bg-elevated",
              )}
            >
              <span className={variant === "desktop" ? undefined : "text-[0.95rem] font-medium"}>
                {item.label}
              </span>
              {variant === "drawer" ? (
                <span className="text-xs text-ink-subtle">{item.description}</span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
