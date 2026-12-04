import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhaseNote } from "@/components/layout/phase-note";

export const metadata: Metadata = {
  title: "About",
};

/** Placeholder. Phase 3 adds the real profile content. */
export default function AboutPage() {
  return (
    <div className="container-page py-16 sm:py-20">
      <PageHeader
        eyebrow="Profile"
        title="About"
        description="Background, working style and stack will live here. The layout shell is what exists today."
      />

      <PhaseNote phase="Placeholder">
        Biographical content is sample data and will be replaced with a real
        profile before launch.
      </PhaseNote>
    </div>
  );
}
