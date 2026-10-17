import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Card } from "@/components/ui/card";
import { CodeBox, MetaItem } from "@/components/ui/labels";
import { ArrowLink, BackLink } from "@/components/ui/links";

interface NavTarget {
  href: string;
  label: string;
}

/** Breadcrumbs plus the back / forward link row above department and specialization pages. */
export function DetailNav({
  crumbs,
  back,
  forward,
}: {
  crumbs: Crumb[];
  back: NavTarget;
  forward: NavTarget;
}) {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <BackLink href={back.href}>{back.label}</BackLink>
        <ArrowLink href={forward.href} tone="muted">
          {forward.label}
        </ArrowLink>
      </div>
    </>
  );
}

/** Title card with a code box and a four-column stats row. */
export function DetailHeader({
  title,
  icon,
  badge,
  description,
  code,
  stats,
}: {
  title: string;
  icon?: ReactNode;
  badge: string;
  description: string;
  code: { label: string; value: string };
  stats: { label: string; value: ReactNode }[];
}) {
  return (
    <Card className="mt-6 p-5 sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            {icon}
            <h1 className="text-3xl font-semibold tracking-tight text-ink">{title}</h1>
            <Badge tone="brand">{badge}</Badge>
          </div>
          <p className="mt-3 max-w-xl text-sm leading-6 text-ink-muted">{description}</p>
        </div>
        <CodeBox label={code.label} code={code.value} />
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 md:grid-cols-4">
        {stats.map((stat) => (
          <MetaItem key={stat.label} label={stat.label}>
            {stat.value}
          </MetaItem>
        ))}
      </dl>
    </Card>
  );
}

/** Section title with a count badge and optional right-hand content. */
export function SectionHeading({
  title,
  count,
  aside,
}: {
  title: string;
  count: number;
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        <Badge tone="brand">{count}</Badge>
      </div>
      {aside}
    </div>
  );
}
