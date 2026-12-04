import type { Metadata } from "next";

import { ArrowRightIcon } from "@/components/ui/icons";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  Skeleton,
  SkeletonText,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
  TextAreaField,
  TextField,
  Tooltip,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Design system",
};

/**
 * Design system reference: tokens, typography and every primitive in both
 * themes. Kept as living documentation, not part of the public journey.
 */
export default function DesignSystemPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <header className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            DevSphere
          </p>
          <h1 className="mt-3 text-display text-ink">Design system</h1>
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-ink-muted sm:text-base">
            Colour, spacing, typography, focus and motion tokens are live below,
            in whatever theme you have selected. Primitive components render in
            both themes without changes.
          </p>
        </div>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Badge variant="accent">Phase 0-1</Badge>
        <Badge variant="neutral">Sample content</Badge>
        <Badge variant="success">Build passing</Badge>
        <Badge variant="warning">Placeholder</Badge>
        <Badge variant="danger">Danger</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>

      <div className="mt-14 grid gap-10">
        {/* Buttons ------------------------------------------------- */}
        <section aria-labelledby="buttons-heading">
          <h2 id="buttons-heading" className="text-lg font-semibold tracking-tight">
            Buttons
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md" trailingIcon={<ArrowRightIcon className="size-4" />}>
              With icon
            </Button>
            <Button size="lg">Large</Button>
            <Button isLoading>Working</Button>
            <Button disabled>Disabled</Button>
            <Tooltip content="Icon-only controls still need a name">
              <Button variant="outline" size="icon" aria-label="Continue">
                <ArrowRightIcon className="size-4" />
              </Button>
            </Tooltip>
          </div>
        </section>

        {/* Cards --------------------------------------------------- */}
        <section aria-labelledby="cards-heading">
          <h2 id="cards-heading" className="text-lg font-semibold tracking-tight">
            Cards
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle>Static card</CardTitle>
                  <Avatar name="Ada Lovelace" size="sm" />
                </div>
                <CardDescription>
                  Default surface with border, radius and a soft shadow token.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SkeletonText lines={2} />
              </CardContent>
            </Card>

            <Card interactive>
              <CardHeader>
                <CardTitle>Interactive card</CardTitle>
                <CardDescription>
                  Lifts on hover and highlights its border when focus moves
                  inside.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="outline" size="sm">
                  Open
                </Button>
                <span className="text-xs text-ink-subtle">Hover me</span>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dialog + tooltip</CardTitle>
                <CardDescription>
                  Native modal dialog: focus trap and Escape come for free.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Dialog>
                  <DialogTrigger size="sm">Open dialog</DialogTrigger>
                  <DialogContent
                    title="Native dialog"
                    description="Backdrop click, Escape and the close button all resolve to the same state."
                    footer={
                      <>
                        <DialogClose>Cancel</DialogClose>
                        <DialogClose variant="primary">Confirm</DialogClose>
                      </>
                    }
                  >
                    <p>
                      Content inside the dialog. Tab focus stays inside while it
                      is modal, and returns to the trigger on close.
                    </p>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Tabs ---------------------------------------------------- */}
        <section aria-labelledby="tabs-heading">
          <h2 id="tabs-heading" className="text-lg font-semibold tracking-tight">
            Tabs
          </h2>
          <Tabs defaultValue="overview" className="mt-4">
            <TabsList label="Preview sections">
              <Tab value="overview">Overview</Tab>
              <Tab value="accessibility">Accessibility</Tab>
              <Tab value="tokens">Tokens</Tab>
            </TabsList>
            <TabPanel value="overview">
              <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
                Arrow keys, Home and End move between tabs; only the selected
                tab is in the tab order.
              </p>
            </TabPanel>
            <TabPanel value="accessibility">
              <ul className="list-inside list-disc text-sm leading-relaxed text-ink-muted">
                <li>Visible focus ring on every interactive element</li>
                <li>Text meets AA contrast in both themes</li>
                <li>Reduced-motion preference disables animation</li>
              </ul>
            </TabPanel>
            <TabPanel value="tokens">
              <p className="font-mono text-sm text-ink-muted">
                --ds-canvas · --ds-surface · --ds-ink · --ds-accent · --ds-ring
              </p>
            </TabPanel>
          </Tabs>
        </section>

        {/* Form controls ------------------------------------------- */}
        <section aria-labelledby="form-heading">
          <h2 id="form-heading" className="text-lg font-semibold tracking-tight">
            Form controls
          </h2>
          <Card className="mt-4 max-w-xl">
            <CardContent className="flex flex-col gap-5 p-5 sm:p-6">
              <TextField
                label="Email"
                name="email"
                type="email"
                placeholder="you@example.com"
                hint="Used for the contact form in a later phase."
                required
              />
              <TextField
                label="Project slug"
                name="slug"
                placeholder="devsphere-dashboard"
                error="Slugs may only contain lowercase letters, numbers and dashes."
              />
              <TextAreaField
                label="Message"
                name="message"
                placeholder="Tell me about the project"
                hint="Plain text, up to 500 characters."
              />
            </CardContent>
          </Card>
        </section>

        {/* Loading states ------------------------------------------ */}
        <section aria-labelledby="loading-heading">
          <h2 id="loading-heading" className="text-lg font-semibold tracking-tight">
            Loading states
          </h2>
          <div
            className="mt-4 grid gap-5 sm:grid-cols-2"
            role="presentation"
            aria-hidden="true"
          >
            <Card className="p-5">
              <Skeleton className="h-4 w-28" />
              <SkeletonText lines={3} className="mt-4" />
            </Card>
            <Card className="p-5">
              <div className="flex items-center gap-3">
                <Skeleton className="size-10 rounded-pill" />
                <Skeleton className="h-3.5 w-32" />
              </div>
              <SkeletonText lines={2} className="mt-4" />
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
