import type { ReactNode } from "react";

const widths = {
  narrow: "max-w-3xl",
  medium: "max-w-4xl",
  wide: "max-w-5xl",
};

export function PageContainer({
  width = "wide",
  children,
}: {
  width?: keyof typeof widths;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full px-4 py-8 sm:px-6 sm:py-10 ${widths[width]}`}>{children}</div>
  );
}

export function PageHeading({
  title,
  description,
  aside,
}: {
  title: string;
  description: string;
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-[28px] font-semibold tracking-tight text-ink">{title}</h1>
        <p className="mt-1 text-sm text-ink-muted">{description}</p>
      </div>
      {aside}
    </div>
  );
}

/** Small print row shown under a page's main card. */
export function PageFootnote({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="mt-4 flex flex-wrap justify-between gap-2 px-1 text-[11px] font-medium text-ink-muted">
      <p>{left}</p>
      <p>{right}</p>
    </div>
  );
}
