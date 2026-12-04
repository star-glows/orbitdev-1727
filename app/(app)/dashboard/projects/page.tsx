import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhaseNote } from "@/components/layout/phase-note";

export const metadata: Metadata = {
  title: "Projects",
};

/** Placeholder. Phase 5 adds the project table with sorting and empty states. */
export default function DashboardProjectsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Dashboard"
        title="Projects"
        description="A sortable table of repositories and case studies, with status, stack and last-updated columns."
      />
      <PhaseNote phase="Placeholder">
        Sample rows arrive with the mock data layer. Nothing is fetched or
        persisted yet.
      </PhaseNote>
    </div>
  );
}
