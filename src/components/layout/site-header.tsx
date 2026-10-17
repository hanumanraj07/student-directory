import Link from "next/link";
import { Suspense } from "react";
import { GraduationCapIcon } from "@/components/ui/icons";
import { site } from "@/data/site";
import { NavLinks } from "./nav-links";
import { NavList } from "./nav-list";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex h-full items-center gap-5 sm:gap-8">
          <Link
            href="/students"
            className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-ink"
          >
            <GraduationCapIcon className="size-5 text-brand" />
            <span className="hidden min-[400px]:inline">{site.name}</span>
          </Link>
          {/* usePathname suspends on dynamic params that weren't prerendered,
              so the active-state nav falls back to a plain nav. */}
          <Suspense fallback={<NavList />}>
            <NavLinks />
          </Suspense>
        </div>
        <span className="hidden rounded border border-line-strong bg-subtle px-2 py-1 text-[11px] font-medium text-label sm:inline-flex">
          Frontend Practice
        </span>
      </div>
    </header>
  );
}
