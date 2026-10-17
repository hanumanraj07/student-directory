import type { Metadata } from "next";
import Link from "next/link";
import { StatusPage } from "@/components/layout/status-page";
import { ListCard } from "@/components/ui/card";
import { ArrowRightIcon, LandmarkIcon, UsersIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/links";
import { getDepartments } from "@/lib/directory";
import { departmentHref } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Not Found",
};

// Rendered for unmatched URLs and whenever a page calls notFound()
// (unknown student ID, department slug, or specialization slug).
export default function NotFound() {
  const suggestions = [
    ...getDepartments().map((department) => ({
      label: `${department.name} Department`,
      href: departmentHref(department.slug),
      Icon: LandmarkIcon,
    })),
    { label: "Student Directory", href: "/students", Icon: UsersIcon },
  ];

  return (
    <StatusPage
      crumb="Not Found"
      status="404 · Route Not Found"
      title="Student or department not found"
      description="The requested directory entry or path could not be located. It may have moved or the identifier might be invalid."
      actions={
        <>
          <Button href="/students">Return to Students Directory</Button>
          <Button href="/departments" variant="secondary">
            Browse All Departments
          </Button>
        </>
      }
    >
      <ListCard title="Suggested starting points" aside="Internal Routes">
        {suggestions.map(({ label, href, Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-ink transition-colors hover:bg-subtle"
            >
              <span className="flex items-center gap-3">
                <Icon className="size-4 text-ink-muted" />
                {label}
              </span>
              <span className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                <span className="hidden sm:inline">{href}</span>
                <ArrowRightIcon className="size-3.5" />
              </span>
            </Link>
          </li>
        ))}
      </ListCard>
    </StatusPage>
  );
}
