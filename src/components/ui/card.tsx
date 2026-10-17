import type { ReactNode } from "react";
import { SectionLabel } from "./labels";

export function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-lg border border-line bg-surface ${className}`}>{children}</div>
  );
}

/** Card with a muted header strip, used for route and suggestion lists. */
export function ListCard({
  title,
  aside,
  children,
}: {
  title: string;
  aside: string;
  children: ReactNode;
}) {
  return (
    <Card className="overflow-hidden text-left">
      <div className="flex items-center justify-between border-b border-line bg-subtle px-4 py-2.5">
        <SectionLabel>{title}</SectionLabel>
        <span className="text-[11px] text-ink-muted">{aside}</span>
      </div>
      <ul className="divide-y divide-line">{children}</ul>
    </Card>
  );
}
