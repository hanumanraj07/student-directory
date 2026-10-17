import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

export function ArrowLink({
  href,
  children,
  tone = "brand",
}: {
  href: string;
  children: ReactNode;
  tone?: "brand" | "muted";
}) {
  const color =
    tone === "brand" ? "text-brand hover:text-brand-strong" : "text-ink-muted hover:text-ink";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1 text-[13px] font-medium whitespace-nowrap transition-colors ${color}`}
    >
      {children}
      <ArrowRightIcon className="size-3.5" />
    </Link>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-brand transition-colors hover:text-brand-strong"
    >
      <ArrowLeftIcon className="size-3.5" />
      {children}
    </Link>
  );
}

const buttonStyles = {
  primary: "bg-brand text-white hover:bg-brand-strong",
  secondary: "border border-line-strong bg-surface text-ink hover:bg-subtle",
};

/** Link or button styled as a button. Renders a <button> when no href is given. */
export function Button({
  href,
  onClick,
  variant = "primary",
  children,
}: {
  href?: string;
  onClick?: () => void;
  variant?: keyof typeof buttonStyles;
  children: ReactNode;
}) {
  const className = `inline-flex h-9 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors ${buttonStyles[variant]}`;
  return href ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}
