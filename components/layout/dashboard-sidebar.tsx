import Link from "next/link";

import { ArrowRightIcon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { Brand } from "@/components/layout/brand";
import { DashboardNav } from "@/components/layout/dashboard-nav";

/** Desktop sidebar. Hidden below `lg`, where the drawer takes over. */
export function DashboardSidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-canvas-2 lg:flex">
      <div className="flex h-16 shrink-0 items-center border-b border-line px-5">
        <Brand href="/dashboard" />
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <DashboardNav />
      </div>

      <div className="shrink-0 border-t border-line p-4">
        <div className="rounded-panel border border-line bg-surface p-3.5">
          <Badge variant="warning">Sample data</Badge>
          <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
            Metrics are mocked until the data layer is added in a later phase.
          </p>
          <Link
            href="/"
            className="mt-3 inline-flex items-center gap-1.5 rounded-control text-xs font-medium text-accent transition-opacity duration-150 ease-soft hover:opacity-80"
          >
            Back to site
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
