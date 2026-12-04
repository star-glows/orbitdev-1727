import Link from "next/link";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { buttonStyles } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Brand } from "@/components/layout/brand";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { SiteNavLinks } from "@/components/layout/site-nav";

/**
 * Sticky marketing header. Server component: the only client parts are the
 * nav links (active state), the theme toggle and the mobile drawer.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center gap-3">
        <Brand />

        <nav aria-label="Main" className="ml-5 hidden md:block">
          <SiteNavLinks variant="desktop" />
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/dashboard"
            className={buttonStyles({
              variant: "secondary",
              size: "sm",
              className: "hidden gap-1.5 sm:inline-flex",
            })}
          >
            Dashboard
            <ArrowRightIcon className="size-3.5" />
          </Link>

          <ThemeToggle />

          <MobileDrawer
            title="Menu"
            label="Open navigation menu"
            className="md:hidden"
            footer={
              <Link
                href="/dashboard"
                className={buttonStyles({ variant: "secondary", size: "sm", className: "w-full" })}
              >
                Open dashboard
                <ArrowRightIcon className="size-3.5" />
              </Link>
            }
          >
            <SiteNavLinks variant="drawer" />
          </MobileDrawer>
        </div>
      </div>
    </header>
  );
}
