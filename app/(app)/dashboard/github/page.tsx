import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhaseNote } from "@/components/layout/phase-note";

export const metadata: Metadata = {
  title: "GitHub",
};

/** Placeholder. No GitHub API integration is implemented in this phase. */
export default function DashboardGithubPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Dashboard"
        title="GitHub"
        description="Contribution graph, streaks and language mix will appear here."
      />
      <PhaseNote phase="Not connected">
        There is no GitHub integration yet: no API token, no fetch and no
        caching. This route only proves the shell navigation works.
      </PhaseNote>
    </div>
  );
}
