import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10.5px] font-semibold tracking-[0.06em] text-label uppercase">
      {children}
    </p>
  );
}

/** Label/value pair for a <dl> stats row. */
export function MetaItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-ink-muted">{label}</dt>
      <dd className="mt-1 text-sm font-medium text-ink">{children}</dd>
    </div>
  );
}

/** Boxed monospace code, e.g. a department or track code. */
export function CodeBox({ label, code }: { label: string; code: string }) {
  return (
    <div className="sm:text-right">
      <SectionLabel>{label}</SectionLabel>
      <p className="mt-1.5 inline-block rounded-md border border-line-strong px-3 py-1.5 font-mono text-sm font-semibold text-ink">
        {code}
      </p>
    </div>
  );
}
