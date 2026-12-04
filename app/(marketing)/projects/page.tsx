import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhaseNote } from "@/components/layout/phase-note";

export const metadata: Metadata = {
  title: "Projects",
};

/** Placeholder. Phase 4 adds the typed project index and case studies. */
export default function ProjectsPage() {
  return (
    <div className="container-page py-16 sm:py-20">
      <PageHeader
        eyebrow="Work"
        title="Projects"
        description="Selected work will be listed here from typed content modules, with a filterable index and per-project case studies."
      />

      <PhaseNote phase="Placeholder">
        No project data is wired up yet. The navigation, focus order and
        responsive layout of this page are what is being tested in Phase 2.
      </PhaseNote>
    </div>
  );
}
