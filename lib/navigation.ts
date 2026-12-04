import type { ComponentType } from "react";

import {
  CodeIcon,
  FolderIcon,
  GithubIcon,
  OverviewIcon,
  SettingsIcon,
  TrophyIcon,
  type IconProps,
} from "@/components/ui/icons";

export interface NavItem {
  label: string;
  href: string;
  /** Shown under the label in the mobile drawer. Keep it short. */
  description: string;
  icon?: ComponentType<IconProps>;
}

/** Public portfolio navigation. */
export const primaryNav: NavItem[] = [
  { label: "Home", href: "/", description: "Start here" },
  { label: "Projects", href: "/projects", description: "Selected work" },
  { label: "About", href: "/about", description: "Background and stack" },
  { label: "Contact", href: "/contact", description: "Get in touch" },
];

/** Dashboard navigation. Single source of truth for nav, title and drawer. */
export const dashboardNav: NavItem[] = [
  {
    label: "Overview",
    href: "/dashboard",
    description: "Snapshot of activity",
    icon: OverviewIcon,
  },
  {
    label: "Projects",
    href: "/dashboard/projects",
    description: "Repositories and case studies",
    icon: FolderIcon,
  },
  {
    label: "GitHub",
    href: "/dashboard/github",
    description: "Contribution stats",
    icon: GithubIcon,
  },
  {
    label: "Skills",
    href: "/dashboard/skills",
    description: "Languages and tooling",
    icon: CodeIcon,
  },
  {
    label: "Achievements",
    href: "/dashboard/achievements",
    description: "Milestones and badges",
    icon: TrophyIcon,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    description: "Preferences",
    icon: SettingsIcon,
  },
];

/**
 * The single nav item that owns `pathname`, if any.
 *
 * Exact matches win; otherwise the longest href the path is nested under wins,
 * so `/dashboard/projects/42` highlights only "Projects" — never both
 * "Overview" and "Projects".
 */
export function activeHrefFor(pathname: string, items: NavItem[]): string | null {
  const byLength = [...items].sort((a, b) => b.href.length - a.href.length);

  const exact = byLength.find((item) => item.href === pathname);
  if (exact) return exact.href;

  const section = byLength.find((item) => pathname.startsWith(`${item.href}/`));
  return section?.href ?? null;
}

/** Label for the current section, using the same match as the nav highlight. */
export function titleForPath(
  pathname: string,
  items: NavItem[],
  fallback = "Dashboard",
): string {
  const href = activeHrefFor(pathname, items);
  return items.find((item) => item.href === href)?.label ?? fallback;
}
