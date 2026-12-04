import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhaseNote } from "@/components/layout/phase-note";

export const metadata: Metadata = {
  title: "Settings",
};

/** Placeholder. Preferences are not persisted in this phase. */
export default function DashboardSettingsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Dashboard"
        title="Settings"
        description="Profile details, default theme and notification preferences will be configured here."
      />
      <PhaseNote phase="Placeholder">
        Nothing on this page is saved. Theme selection lives in the header
        control and persists in local storage; everything else is display only.
      </PhaseNote>
    </div>
  );
}
