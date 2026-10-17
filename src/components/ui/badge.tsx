import type { ReactNode } from "react";

export type BadgeTone = "neutral" | "brand" | "success" | "id";

const tones: Record<BadgeTone, string> = {
  neutral: "border-line-strong bg-subtle text-ink-muted",
  brand: "border-brand-line bg-brand-soft text-brand",
  success: "border-success-line bg-success-soft text-success",
  id: "border-line-strong bg-subtle font-mono text-ink-muted",
};

export function Badge({ tone = "neutral", children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-[4px] border px-1.5 py-[3px] text-[11px] leading-none font-medium whitespace-nowrap ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
