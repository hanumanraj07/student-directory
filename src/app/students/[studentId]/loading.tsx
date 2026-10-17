import { Card } from "@/components/ui/card";
import { PageContainer } from "@/components/ui/page-container";
import { Skeleton } from "@/components/ui/skeleton";

// The profile depends on the [studentId] param, so on navigation Next.js shows
// this skeleton instantly while the matching profile streams in.
export default function Loading() {
  return (
    <PageContainer width="narrow">
      <div aria-busy="true" aria-label="Loading student profile" className="animate-pulse">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="mt-3 h-3 w-28" />
        <Card className="mt-6 p-5 sm:p-7">
          <div className="flex items-center gap-4">
            <Skeleton className="size-11 rounded-md" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-44" />
              <Skeleton className="h-4 w-36" />
            </div>
          </div>
          <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-2.5 w-20" />
                <Skeleton className="h-4 w-40" />
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-2 border-t border-line pt-5">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-5/6" />
          </div>
          <div className="mt-6 space-y-3 border-t border-line pt-5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-24 w-full rounded-md" />
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
