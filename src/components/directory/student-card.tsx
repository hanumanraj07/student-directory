import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon } from "@/components/ui/icons";
import { yearLabel } from "@/lib/format";
import { studentHref } from "@/lib/routes";
import type { Department, Student } from "@/lib/types";
import { DepartmentBadge } from "./department-badge";

/** Grid card used on the students listing. */
export function StudentCard({
  student,
  department,
}: {
  student: Student;
  department: Pick<Department, "name" | "badgeTone">;
}) {
  return (
    <article className="flex flex-col rounded-lg border border-line bg-surface p-4 transition-colors hover:border-line-strong">
      <div className="flex items-start justify-between gap-3">
        <Avatar name={student.name} tone={student.avatarTone} />
        <Badge tone="id">{student.id}</Badge>
      </div>
      <h3 className="mt-3 text-[15px] font-semibold text-ink">{student.name}</h3>
      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[13px] text-ink-muted">
        <DepartmentBadge department={department} />
        <span>{yearLabel(student.year)}</span>
      </div>
      <div className="mt-4 border-t border-line pt-3">
        <Link
          href={studentHref(student)}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-brand transition-colors hover:text-brand-strong"
        >
          View profile
          <ArrowRightIcon className="size-3.5" />
          <span className="sr-only">for {student.name}</span>
        </Link>
      </div>
    </article>
  );
}
