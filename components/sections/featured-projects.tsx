import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRightIcon } from "@/components/ui/icons";
import { sampleProjects } from "@/lib/content/sample-data";
import { SectionHeading } from "@/components/sections/section-heading";

export function FeaturedProjects() {
  return (
    <section aria-labelledby="featured-projects" className="border-b border-line">
      <div className="container-page py-16 sm:py-20">
        <SectionHeading
          id="featured-projects"
          eyebrow="Selected work"
          title="Featured projects"
          description="Three recent builds across native, platform and protocol work. Full case studies arrive with the project index."
          actions={
            <Link
              href="/projects"
              className={buttonStyles({ variant: "ghost", size: "sm", className: "gap-1.5" })}
            >
              All projects
              <ArrowRightIcon className="size-3.5" />
            </Link>
          }
        />

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sampleProjects.map((project) => (
            <li key={project.slug} className="flex">
              <Card interactive className="flex w-full flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle>{project.name}</CardTitle>
                    <Badge variant="outline">Sample</Badge>
                  </div>
                  <CardDescription>{project.tagline}</CardDescription>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-5">
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <Badge variant="neutral">{tech}</Badge>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-line pt-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-xs text-ink-subtle">{metric.label}</dt>
                        <dd className="font-mono text-sm font-semibold text-ink">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>

                <CardFooter>
                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-1.5 rounded-control text-sm font-medium text-accent hover:underline"
                  >
                    Case study
                    <ArrowRightIcon className="size-3.5 transition-transform duration-150 ease-soft group-hover:translate-x-0.5" />
                    <span className="sr-only">: {project.name}</span>
                  </Link>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
