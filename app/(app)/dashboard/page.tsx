import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhaseNote } from "@/components/layout/phase-note";

export const metadata: Metadata = {
  title: "Overview",
};

/** Placeholder. Phase 5 composes the real dashboard widgets here. */
export default function DashboardOverviewPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Dashboard"
        title="Overview"
        description="Activity snapshot, repository health and recent work will be composed from cached data and streamed into this shell."
      />
      <PhaseNote phase="Placeholder">
        No metrics are loaded yet. The sidebar, topbar, mobile drawer and theme
        control are what Phase 2 delivers.
      </PhaseNote>
    </div>
  );
}
