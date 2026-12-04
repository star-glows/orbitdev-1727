import Link from "next/link";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRightIcon } from "@/components/ui/icons";
import { sampleProfile } from "@/lib/content/sample-data";
import { SectionHeading } from "@/components/sections/section-heading";

export function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="border-b border-line">
      <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-16">
        <div>
          <SectionHeading
            id="about-heading"
            eyebrow="About"
            title="Engineering that holds up after launch"
            description="I work where product, platform and protocol meet — and I care most about the parts that keep working once the launch thread goes quiet."
          />

          <div className="mt-6 flex max-w-xl flex-col gap-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {sampleProfile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <Link
            href="/about"
            className={buttonStyles({
              variant: "ghost",
              size: "sm",
              className: "mt-6 gap-1.5",
            })}
          >
            More about me
            <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>

        <Card>
          <CardContent className="p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <Avatar name={sampleProfile.name} size="lg" />
              <div className="min-w-0">
                <p className="truncate text-base font-semibold tracking-tight text-ink">
                  {sampleProfile.name}
                </p>
                <p className="text-sm text-ink-muted">{sampleProfile.role}</p>
              </div>
            </div>

            <dl className="mt-6 flex flex-col gap-3 border-t border-line pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-subtle">Location</dt>
                <dd className="text-ink">{sampleProfile.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-subtle">Focus</dt>
                <dd className="flex flex-wrap justify-end gap-1.5">
                  {sampleProfile.focus.map((area) => (
                    <Badge key={area} variant="accent">
                      {area}
                    </Badge>
                  ))}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-subtle">Email</dt>
                <dd className="min-w-0">
                  <a
                    href={`mailto:${sampleProfile.email}`}
                    className="block truncate rounded-control text-accent hover:underline"
                  >
                    {sampleProfile.email}
                  </a>
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-xs text-ink-subtle">
              <Badge variant="warning">Sample profile</Badge>{" "}
              <span className="align-middle">Placeholder identity and contact details.</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
