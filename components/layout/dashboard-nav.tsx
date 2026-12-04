"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { activeHrefFor, dashboardNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * Dashboard navigation, shared by the desktop sidebar and the mobile drawer so
 * both stay in sync with `lib/navigation.ts`.
 */
export function DashboardNav({ variant = "sidebar" }: { variant?: "sidebar" | "drawer" }) {
  const pathname = usePathname();
  const activeHref = activeHrefFor(pathname, dashboardNav);

  return (
    <nav aria-label="Dashboard">
      <ul className={cn("flex flex-col", variant === "sidebar" ? "gap-1" : "gap-1")}>
        {dashboardNav.map((item) => {
          const isActive = activeHref === item.href;
          const Icon = item.icon;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium",
                  "transition-colors duration-150 ease-soft",
                  isActive
                    ? "bg-elevated text-ink"
                    : "text-ink-muted hover:bg-elevated/60 hover:text-ink",
                  variant === "drawer" && "py-3",
                )}
              >
                {Icon ? (
                  <Icon
                    className={cn(
                      "size-4 shrink-0 transition-colors duration-150 ease-soft",
                      isActive
                        ? "text-accent"
                        : "text-ink-subtle group-hover:text-ink-muted",
                    )}
                  />
                ) : null}
                <span className="truncate">{item.label}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="ml-auto size-1.5 shrink-0 rounded-pill bg-accent"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
