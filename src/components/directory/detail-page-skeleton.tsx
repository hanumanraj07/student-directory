import { Card } from "@/components/ui/card";
import { PageContainer } from "@/components/ui/page-container";
import { Skeleton } from "@/components/ui/skeleton";

/** Loading UI shared by the department and specialization pages, which have the same shape. */
export function DetailPageSkeleton({ label }: { label: string }) {
  return (
    <PageContainer>
      <div aria-busy="true" aria-label={label} className="animate-pulse">
        <Skeleton className="h-3 w-56" />
        <div className="mt-3 border-b border-line pb-4">
          <Skeleton className="h-3 w-48" />
        </div>
        <Card className="mt-6 p-5 sm:p-7">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="mt-4 h-3 w-full max-w-lg" />
          <Skeleton className="mt-2 h-3 w-2/3 max-w-md" />
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 md:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-2.5 w-20" />
                <Skeleton className="h-4 w-28" />
              </div>
            ))}
          </div>
        </Card>
        <div className="mt-10 border-b border-line pb-3">
          <Skeleton className="h-5 w-56" />
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-[118px] rounded-lg" />
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
