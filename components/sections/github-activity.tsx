import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { GithubIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import {
  sampleContributionWeeks,
  sampleGithubStats,
  sampleProfile,
} from "@/lib/content/sample-data";
import { SectionHeading } from "@/components/sections/section-heading";

const levelStyles = [
  "bg-elevated",
  "bg-accent/25",
  "bg-accent/45",
  "bg-accent/70",
  "bg-accent/90",
] as const;

/**
 * Activity preview. The data is mock: it is generated deterministically in
 * `lib/content/sample-data.ts`, nothing is fetched, and the panel is labelled
 * both visually and for assistive technology.
 */
export function GithubActivity() {
  const totalCommits = sampleGithubStats[0]?.value ?? "0";

  return (
    <section aria-labelledby="github-activity" className="border-b border-line">
      <div className="container-page py-16 sm:py-20">
        <SectionHeading
          id="github-activity"
          eyebrow="Activity"
          title="Consistency, visible"
          description="A preview of the contribution view that the dashboard reads from. This panel is illustrative — no GitHub account is connected yet."
          actions={<Badge variant="warning">Mock data</Badge>}
        />

        <Card className="mt-10">
          <CardContent className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-2">
                <GithubIcon className="size-4 shrink-0 text-ink-muted" />
                <span className="truncate font-mono text-sm text-ink">
                  @{sampleProfile.githubHandle}
                </span>
                <Badge variant="outline">Not connected</Badge>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-ink-subtle">
                <span>Less</span>
                <span aria-hidden="true" className="flex items-center gap-1">
                  {levelStyles.map((style) => (
                    <span
                      key={style}
                      className={cn("size-2.5 rounded-[3px]", style)}
                    />
                  ))}
                </span>
                <span>More</span>
              </div>
            </div>

            <div
              role="img"
              aria-label={`Mock contribution graph covering the last 20 weeks, totalling ${totalCommits} commits`}
              className="mt-6 flex gap-[3px] overflow-x-auto pb-1"
            >
              {sampleContributionWeeks.map((week, weekIndex) => (
                <div
                  key={weekIndex}
                  aria-hidden="true"
                  className="flex shrink-0 flex-col gap-[3px]"
                >
                  {week.map((level, dayIndex) => (
                    <span
                      key={dayIndex}
                      className={cn(
                        "size-2.5 rounded-[3px] sm:size-3",
                        levelStyles[level],
                      )}
                    />
                  ))}
                </div>
              ))}
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4">
              {sampleGithubStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs leading-snug text-ink-subtle">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-semibold tracking-tight text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
