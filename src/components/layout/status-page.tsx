import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

/** Full-width status screen shared by not-found.tsx and error.tsx. */
export function StatusPage({
  crumb,
  status,
  title,
  description,
  actions,
  children,
}: {
  crumb: string;
  status: string;
  title: string;
  description: string;
  actions: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex-1 bg-surface">
      <div className="border-b border-line bg-subtle">
        <div className="mx-auto w-full max-w-5xl px-4 py-2.5 sm:px-6">
          <Breadcrumbs items={[{ label: "Directory", href: "/students" }, { label: crumb }]} />
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl px-4 py-16 text-center sm:py-24">
        <span className="inline-flex items-center gap-1.5 rounded border border-line-strong bg-surface px-2 py-1 text-[10.5px] font-semibold tracking-[0.06em] text-ink-muted uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-muted" />
          {status}
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">{title}</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-muted">{description}</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">{actions}</div>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </div>
  );
}
