"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { StatusPage } from "@/components/layout/status-page";
import { Button } from "@/components/ui/links";

// One boundary at the root covers every route. The data is local, so the only
// expected failures are bugs or malformed records; a per-route boundary would
// add files without adding a different recovery path. The root layout (header
// and footer) stays visible because error.tsx renders inside it.
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error ? String(error.digest) : undefined;

  return (
    <StatusPage
      crumb="Error"
      status="Unexpected error"
      title="Something went wrong"
      description="This page couldn't be displayed. Try again, or head back to the directory."
      actions={
        <>
          <Button onClick={retry}>Try again</Button>
          <Button href="/students" variant="secondary">
            Return to Students Directory
          </Button>
        </>
      }
    >
      {digest && <p className="font-mono text-xs text-ink-soft">Reference: {digest}</p>}
    </StatusPage>
  );
}
