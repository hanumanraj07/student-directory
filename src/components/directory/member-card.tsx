import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ArrowLink } from "@/components/ui/links";
import { studentHref } from "@/lib/routes";
import type { Student } from "@/lib/types";

/** Compact student card used on department and specialization pages. */
export function MemberCard({ student, detail }: { student: Student; detail: ReactNode }) {
  return (
    <article className="rounded-lg border border-line bg-surface transition-colors hover:border-line-strong">
      <div className="flex items-start justify-between gap-3 p-4">
        <div className="flex items-center gap-3">
          <Avatar name={student.name} tone={student.avatarTone} />
          <div>
            <h3 className="text-sm font-semibold text-ink">{student.name}</h3>
            <p className="mt-0.5 font-mono text-[11px] text-ink-muted">{student.id}</p>
          </div>
        </div>
        <Badge>Year {student.year}</Badge>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
        <p className="text-xs text-ink-muted">{detail}</p>
        <ArrowLink href={studentHref(student)}>View profile</ArrowLink>
      </div>
    </article>
  );
}

export function MemberGrid({ children }: { children: ReactNode }) {
  return <div className="mt-4 grid gap-4 md:grid-cols-2">{children}</div>;
}
