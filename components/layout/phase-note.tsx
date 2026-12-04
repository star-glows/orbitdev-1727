import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

/**
 * Marks a page as a Phase 2 shell. Keeps the placeholder copy in one place so
 * it is obvious, and easy to delete, once real content lands.
 */
export function PhaseNote({ phase, children }: { phase: string; children: ReactNode }) {
  return (
    <Card className="mt-10 max-w-2xl">
      <CardContent className="flex items-start gap-3 p-5 sm:p-6">
        <Badge variant="warning">{phase}</Badge>
        <p className="text-sm leading-relaxed text-ink-muted">{children}</p>
      </CardContent>
    </Card>
  );
}
