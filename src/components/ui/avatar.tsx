import { initials } from "@/lib/format";
import type { AvatarTone } from "@/lib/types";

const tones: Record<AvatarTone, string> = {
  blue: "bg-[#e3eaff] text-brand",
  indigo: "bg-[#e7e8fb] text-[#4349a6]",
  orange: "bg-[#fde6d8] text-[#b0532b]",
  rose: "bg-[#fde1e1] text-[#b83a3a]",
};

const sizes = {
  md: "size-9 text-xs",
  lg: "size-11 text-sm",
};

/** Initials avatar; decorative because the name is always shown next to it. */
export function Avatar({
  name,
  tone,
  size = "md",
}: {
  name: string;
  tone: AvatarTone;
  size?: keyof typeof sizes;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-md font-semibold ${tones[tone]} ${sizes[size]}`}
    >
      {initials(name)}
    </span>
  );
}
