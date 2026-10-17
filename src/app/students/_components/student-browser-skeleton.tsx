import { Skeleton } from "@/components/ui/skeleton";

/** Fallback while StudentBrowser waits for search params on the first page load. */
export function StudentBrowserSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading students" className="animate-pulse">
      <Skeleton className="mt-6 h-[60px] rounded-lg" />
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-[154px] rounded-lg" />
        ))}
      </div>
    </div>
  );
}
