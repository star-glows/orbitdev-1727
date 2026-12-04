import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { sampleProfile } from "@/lib/content/sample-data";

/**
 * Landing hero. The aurora and entrance animation are pure CSS and sit behind
 * `prefers-reduced-motion` via the `motion-safe` variant.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="hero-aurora pointer-events-none absolute inset-0 -z-10 motion-safe:animate-drift"
      />

      <div className="container-page relative py-20 sm:py-24 lg:py-32">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 motion-safe:animate-fade-up">
            <Badge variant="accent">Available for work</Badge>
            <Badge variant="neutral">Sample content</Badge>
          </div>

          <h1 className="mt-6 text-display text-ink motion-safe:animate-fade-up [animation-delay:80ms]">
            Your Developer Identity.{" "}
            <span className="bg-linear-to-r from-accent to-accent-hover bg-clip-text text-transparent">
              All in One Place.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg motion-safe:animate-fade-up [animation-delay:160ms]">
            {sampleProfile.intro}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center motion-safe:animate-fade-up [animation-delay:240ms]">
            <Link
              href="/projects"
              className={buttonStyles({ size: "lg", className: "w-full sm:w-auto" })}
            >
              Explore projects
              <ArrowRightIcon className="size-4" />
            </Link>
            <Link
              href="/dashboard"
              className={buttonStyles({
                variant: "outline",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              View dashboard
            </Link>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-8">
            {sampleProfile.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs leading-snug text-ink-subtle">{stat.label}</dt>
                <dd className="mt-1 font-mono text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
