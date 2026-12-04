import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main id="main" className="container-page flex min-h-[70dvh] items-center py-20">
      <Card className="w-full max-w-xl">
        <CardContent className="p-6 sm:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            404
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            The page you are looking for does not exist or has moved.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className={buttonStyles({ variant: "primary" })}>
              Back to home
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
