import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhaseNote } from "@/components/layout/phase-note";

export const metadata: Metadata = {
  title: "Skills",
};

/** Placeholder. Phase 5 renders the skill matrix from a typed dataset. */
export default function DashboardSkillsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Dashboard"
        title="Skills"
        description="Languages, frameworks and tooling grouped by proficiency, driven by a typed dataset rather than hand-written markup."
      />
      <PhaseNote phase="Placeholder">
        Skill data is not defined yet. The layout below the topbar is ready for
        grouped card and bar patterns.
      </PhaseNote>
    </div>
  );
}
