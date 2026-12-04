import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhaseNote } from "@/components/layout/phase-note";

export const metadata: Metadata = {
  title: "Achievements",
};

/** Placeholder. Phase 5 adds milestone cards and badge states. */
export default function DashboardAchievementsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Dashboard"
        title="Achievements"
        description="Milestones, badges and contribution streaks, with locked and earned states."
      />
      <PhaseNote phase="Placeholder">
        No achievement data exists yet. Badge variants from the design system
        are already available for the earned and locked states.
      </PhaseNote>
    </div>
  );
}
