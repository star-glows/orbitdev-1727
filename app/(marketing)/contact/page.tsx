import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhaseNote } from "@/components/layout/phase-note";

export const metadata: Metadata = {
  title: "Contact",
};

/** Placeholder. The form itself (and its server action) come in a later phase. */
export default function ContactPage() {
  return (
    <div className="container-page py-16 sm:py-20">
      <PageHeader
        eyebrow="Say hello"
        title="Contact"
        description="A contact form with client and server validation will be built here. No form or endpoint exists yet."
      />

      <PhaseNote phase="Placeholder">
        Nothing is submitted or stored on this page. Form primitives are already
        available in the design system for when this is wired up.
      </PhaseNote>
    </div>
  );
}
