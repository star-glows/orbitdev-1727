"use client";

import { usePathname } from "next/navigation";

import { dashboardNav, titleForPath } from "@/lib/navigation";

/**
 * Current section label for the dashboard topbar. Reads the route on the
 * client so the topbar itself can stay a server component.
 */
export function DashboardPageTitle() {
  const pathname = usePathname();
  const title = titleForPath(pathname, dashboardNav);

  return (
    <div className="flex min-w-0 items-center gap-2">
      <span className="hidden text-xs text-ink-subtle sm:inline">Dashboard</span>
      <span aria-hidden="true" className="hidden text-xs text-ink-subtle sm:inline">
        /
      </span>
      <p className="truncate text-sm font-medium text-ink">{title}</p>
    </div>
  );
}
