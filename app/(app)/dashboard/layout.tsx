import type { ReactNode } from "react";

import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { DashboardTopbar } from "@/components/layout/dashboard-topbar";

/**
 * Dashboard shell: persistent sidebar on `lg` and above, drawer below.
 *
 * Lives under the `(app)` route group so future authenticated routes can share
 * this chrome without inheriting the marketing header and footer.
 */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-canvas">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar />
        <main id="main" className="flex-1 px-5 py-8 sm:px-8 lg:py-10">
          <div className="mx-auto w-full max-w-[80rem]">{children}</div>
        </main>
      </div>
    </div>
  );
}
