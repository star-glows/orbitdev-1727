import Link from "next/link";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { buttonStyles } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { DashboardNav } from "@/components/layout/dashboard-nav";
import { DashboardPageTitle } from "@/components/layout/dashboard-page-title";
import { MobileDrawer } from "@/components/layout/mobile-drawer";

/** Sticky dashboard topbar: mobile drawer trigger, current section, theme. */
export function DashboardTopbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-line bg-canvas/85 px-5 backdrop-blur-md sm:px-8">
      <MobileDrawer
        title="Dashboard"
        label="Open dashboard navigation"
        side="left"
        className="lg:hidden"
        footer={
          <Link
            href="/"
            className={buttonStyles({ variant: "secondary", size: "sm", className: "w-full" })}
          >
            Back to site
            <ArrowRightIcon className="size-3.5" />
          </Link>
        }
      >
        <DashboardNav variant="drawer" />
      </MobileDrawer>

      <DashboardPageTitle />

      <div className="ml-auto flex items-center gap-2">
        <Link
          href="/"
          className={buttonStyles({
            variant: "ghost",
            size: "sm",
            className: "hidden gap-1.5 sm:inline-flex",
          })}
        >
          View site
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
