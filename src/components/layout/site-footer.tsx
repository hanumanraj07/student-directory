import { Suspense } from "react";
import { site } from "@/data/site";
import { CurrentPath } from "./nav-links";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          {site.name} © {site.maintainer}
        </p>
        <p className="flex min-w-0 items-center gap-1.5">
          Path:
          <Suspense fallback={<span className="font-mono text-ink">…</span>}>
            <CurrentPath />
          </Suspense>
          <span aria-hidden="true" className="ml-1 size-1.5 shrink-0 rounded-full bg-success" />
        </p>
      </div>
    </footer>
  );
}
