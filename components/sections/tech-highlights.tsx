import { Card, CardContent } from "@/components/ui/card";
import { CheckIcon } from "@/components/ui/icons";
import { techHighlights } from "@/lib/content/sample-data";
import { SectionHeading } from "@/components/sections/section-heading";

export function TechHighlights() {
  return (
    <section aria-labelledby="tech-highlights" className="border-b border-line">
      <div className="container-page py-16 sm:py-20">
        <SectionHeading
          id="tech-highlights"
          eyebrow="Stack"
          title="Where I do the work"
          description="Three disciplines that cover most of the surface area: native clients, delivery platforms and on-chain infrastructure."
        />

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {techHighlights.map(({ id, title, summary, points, icon: Icon }) => (
            <li key={id}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col p-5 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-control bg-accent-soft text-accent"
                  >
                    <Icon className="size-5" />
                  </span>

                  <h3 className="mt-4 text-base font-semibold tracking-tight text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {summary}
                  </p>

                  <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-4">
                    {points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm leading-snug text-ink-muted"
                      >
                        <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
