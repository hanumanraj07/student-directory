import { DetailPageSkeleton } from "@/components/directory/detail-page-skeleton";

// The parent segment's loading.tsx doesn't re-trigger when moving from a
// department into one of its specializations, so this segment needs its own.
export default function Loading() {
  return <DetailPageSkeleton label="Loading specialization" />;
}
