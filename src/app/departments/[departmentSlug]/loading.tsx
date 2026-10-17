import { DetailPageSkeleton } from "@/components/directory/detail-page-skeleton";

// Shown instantly while a department page (keyed by [departmentSlug]) streams in.
export default function Loading() {
  return <DetailPageSkeleton label="Loading department" />;
}
