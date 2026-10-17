import { Badge } from "@/components/ui/badge";
import type { Department } from "@/lib/types";

export function DepartmentBadge({
  department,
}: {
  department: Pick<Department, "name" | "badgeTone">;
}) {
  return <Badge tone={department.badgeTone}>{department.name}</Badge>;
}
