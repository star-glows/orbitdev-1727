import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRightIcon } from "@/components/ui/icons";

export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta">
      <div className="container-page py-16 sm:py-20">
        <Card className="relative isolate overflow-hidden border-line bg-canvas-2">
          <div
            aria-hidden="true"
            className="hero-aurora pointer-events-none absolute inset-0 -z-10 opacity-80"
          />

          <CardContent className="flex flex-col gap-7 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                Contact
              </p>
              <h2
                id="contact-cta"
                className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                Let&rsquo;s build something worth shipping.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Open to product engineering work across mobile, platform and
                protocol teams. The contact form is the fastest way to start a
                conversation.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0 lg:flex-col xl:flex-row">
              <Link
                href="/contact"
                className={buttonStyles({ size: "lg", className: "w-full sm:w-auto" })}
              >
                Get in touch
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
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
