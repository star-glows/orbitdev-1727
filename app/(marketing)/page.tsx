import type { Metadata } from "next";

import { AboutSection } from "@/components/sections/about-section";
import { ContactCta } from "@/components/sections/contact-cta";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { GithubActivity } from "@/components/sections/github-activity";
import { Hero } from "@/components/sections/hero";
import { TechHighlights } from "@/components/sections/tech-highlights";

export const metadata: Metadata = {
  title: {
    absolute: "DevSphere — Your developer identity, all in one place",
  },
  description:
    "A developer portfolio and working dashboard: featured projects, Swift, DevOps and Web3 work, contribution activity and one place to get in touch.",
  openGraph: {
    title: "DevSphere — Your developer identity, all in one place",
    description:
      "Featured projects, stack highlights and activity in a single developer surface.",
    url: "/",
  },
};

/**
 * Landing page. Every section is a labelled landmark; the only client
 * components involved come from the shell (nav, drawer, theme toggle).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <TechHighlights />
      <GithubActivity />
      <AboutSection />
      <ContactCta />
    </>
  );
}
