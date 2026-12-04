"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button, buttonStyles } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/**
 * Route-level error boundary. `retry()` re-fetches and re-renders the segment,
 * which is the recommended recovery for transient failures (Next.js 16).
 */
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Hook up your error reporter (Sentry, etc.) here.
    console.error(error);
  }, [error]);

  const digest =
    error && typeof error === "object" && "digest" in error
      ? String((error as { digest?: unknown }).digest ?? "")
      : "";

  return (
    <main id="main" className="container-page flex min-h-[70dvh] items-center py-20">
      <Card className="w-full max-w-xl">
        <CardContent className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Something broke
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            This view could not be rendered
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            The rest of the site still works. Retry this section, or head back
            home if it keeps failing.
          </p>

          {digest ? (
            <p className="mt-4 rounded-control border border-line bg-canvas-2 px-3 py-2 font-mono text-xs text-ink-subtle">
              Reference: {digest}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => retry()}>Try again</Button>
            <Link href="/" className={buttonStyles({ variant: "outline" })}>
              Back to home
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
