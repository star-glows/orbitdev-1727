import type { ComponentType } from "react";

import type { IconProps } from "@/components/ui/icons";
import { CloudIcon, LayersIcon, LinkIcon } from "@/components/ui/icons";

/* ------------------------------------------------------------------ *
 * SAMPLE DATA — replace with the real profile when wiring content.
 * Everything here is illustrative and is labelled as sample data in the UI.
 * Shapes are typed so Phase 4 can swap the source without touching markup.
 * ------------------------------------------------------------------ */

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  metrics: ProjectMetric[];
}

export const sampleProfile = {
  name: "Alex Devlin",
  role: "Senior product engineer",
  location: "Remote · UTC+1",
  email: "hello@devsphere.example",
  githubHandle: "sample-developer",
  focus: ["Swift", "DevOps", "Web3"],
  intro:
    "I build developer tools and product surfaces end to end — native clients, delivery pipelines and on-chain infrastructure. DevSphere is where that work, and the numbers behind it, live in one place.",
  bio: [
    "Eight years shipping software across mobile, platform and protocol teams. I like the unglamorous parts: release pipelines, error budgets, migration paths, and interfaces that stay fast when the data gets ugly.",
    "This site doubles as the working dashboard for that work. Projects, activity and skills are the same data the dashboard reads, presented for people instead of charts.",
  ],
  stats: [
    { label: "Projects shipped", value: "24" },
    { label: "Years building", value: "8" },
    { label: "Systems owned", value: "12" },
  ],
} as const;

export const sampleProjects: Project[] = [
  {
    slug: "orbit",
    name: "Orbit",
    tagline: "Native iOS client for a realtime data platform",
    description:
      "SwiftUI app with offline-first sync, background refresh and a charting layer that keeps 60fps while streaming thousands of points.",
    stack: ["Swift", "SwiftUI", "Combine"],
    metrics: [
      { label: "Crash-free", value: "99.94%" },
      { label: "Cold launch", value: "380ms" },
    ],
  },
  {
    slug: "pipeline-forge",
    name: "Pipeline Forge",
    tagline: "Self-serve delivery pipelines for small platform teams",
    description:
      "Terraform and Kubernetes delivery with ephemeral preview environments, policy checks on every pull request and one-command rollbacks.",
    stack: ["Terraform", "Kubernetes", "Go"],
    metrics: [
      { label: "Deploy time", value: "-72%" },
      { label: "Services", value: "38" },
    ],
  },
  {
    slug: "vault-pay",
    name: "Vault Pay",
    tagline: "Non-custodial checkout for on-chain payments",
    description:
      "Wallet-agnostic payment flow with gas abstraction, signed order intents and a typed SDK so integrators ship in an afternoon.",
    stack: ["TypeScript", "Solidity", "viem"],
    metrics: [
      { label: "Tx success", value: "99.2%" },
      { label: "Chains", value: "6" },
    ],
  },
];

export interface TechHighlight {
  id: string;
  title: string;
  summary: string;
  points: string[];
  icon: ComponentType<IconProps>;
}

export const techHighlights: TechHighlight[] = [
  {
    id: "swift",
    title: "Swift",
    summary: "Native product work, from first commit to App Store release.",
    points: ["SwiftUI and UIKit", "Offline-first sync", "Performance profiling"],
    icon: LayersIcon,
  },
  {
    id: "devops",
    title: "DevOps",
    summary: "Delivery pipelines that stay boring when traffic does not.",
    points: ["Terraform and Kubernetes", "CI/CD and preview envs", "Observability and SLOs"],
    icon: CloudIcon,
  },
  {
    id: "web3",
    title: "Web3",
    summary: "On-chain primitives with the same rigour as any other backend.",
    points: ["Typed contract clients", "Wallet and gas flows", "Audit-ready Solidity"],
    icon: LinkIcon,
  },
];

export interface GithubStat {
  label: string;
  value: string;
}

export const sampleGithubStats: GithubStat[] = [
  { label: "Commits · 12 weeks", value: "412" },
  { label: "Pull requests", value: "36" },
  { label: "Current streak", value: "19 days" },
  { label: "Repositories", value: "24" },
];

/**
 * Deterministic mock contribution grid: 20 weeks, 7 days each, levels 0-4.
 * Derived from the indices rather than `Math.random()` so the prerendered
 * HTML is stable across builds and hydration.
 */
const WEEKS = 20;
const DAYS = 7;

function mockLevel(week: number, day: number): 0 | 1 | 2 | 3 | 4 {
  const seed = (week * 13 + day * 29 + ((week * day) % 11)) % 37;
  if (seed < 9) return 0;
  if (seed < 17) return 1;
  if (seed < 25) return 2;
  if (seed < 32) return 3;
  return 4;
}

export const sampleContributionWeeks: (0 | 1 | 2 | 3 | 4)[][] = Array.from(
  { length: WEEKS },
  (_, week) => Array.from({ length: DAYS }, (_, day) => mockLevel(week, day)),
);
