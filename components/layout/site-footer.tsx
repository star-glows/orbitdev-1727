import Link from "next/link";

import { dashboardNav, primaryNav } from "@/lib/navigation";
import { Badge } from "@/components/ui/badge";
import { Brand } from "@/components/layout/brand";

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
        {title}
      </p>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="rounded-control text-sm text-ink-muted transition-colors duration-150 ease-soft hover:text-ink"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-canvas-2/40">
      <div className="container-page flex flex-col gap-10 py-12 sm:flex-row sm:flex-wrap sm:justify-between">
        <div className="max-w-sm">
          <Brand />
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            A developer portfolio and dashboard shell. Content on this site is
            sample data and is labelled as such until the real profile is wired
            up.
          </p>
          <Badge variant="warning" className="mt-4">
            Sample content
          </Badge>
        </div>

        <div className="flex flex-wrap gap-x-16 gap-y-8">
          <FooterColumn title="Site" items={primaryNav} />
          <FooterColumn
            title="Dashboard"
            items={dashboardNav.slice(0, 4).map(({ label, href }) => ({ label, href }))}
          />
          <FooterColumn
            title="More"
            items={[
              { label: "Design system", href: "/design-system" },
              { label: "Dashboard settings", href: "/dashboard/settings" },
            ]}
          />
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© DevSphere · sample project</p>
          <p>Next.js 16 · React 19 · Tailwind CSS v4</p>
        </div>
      </div>
    </footer>
  );
}
