import { Skeleton, SkeletonRegion, SkeletonText } from "@/components/ui/skeleton";

/**
 * Route-level loading UI. Purely visual: the live region announces once.
 *
 * Renders a `<div>`, not a `<main>`: the marketing and dashboard layouts
 * already provide the `#main` landmark, and this fallback is streamed as part
 * of the same document, so a second landmark would duplicate the id.
 */
export default function Loading() {
  return (
    <div className="container-page py-20">
      <SkeletonRegion label="Loading page">
        <div className="max-w-2xl">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="mt-6 h-12 w-full max-w-lg" />
          <SkeletonText lines={3} className="mt-6 max-w-xl" />
          <div className="mt-8 flex gap-3">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-28" />
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="rounded-panel border border-line bg-surface p-6"
            >
              <Skeleton className="h-4 w-24" />
              <SkeletonText lines={2} className="mt-4" />
            </div>
          ))}
        </div>
      </SkeletonRegion>
    </div>
  );
}
