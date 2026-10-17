import { PenIcon, TerminalIcon, TrendingUpIcon } from "@/components/ui/icons";
import type { DepartmentIcon as DepartmentIconName } from "@/lib/types";

const icons = {
  terminal: TerminalIcon,
  pen: PenIcon,
  trending: TrendingUpIcon,
} satisfies Record<DepartmentIconName, unknown>;

export function DepartmentIcon({ icon }: { icon: DepartmentIconName }) {
  const Icon = icons[icon];
  return (
    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand">
      <Icon className="size-4" />
    </span>
  );
}
