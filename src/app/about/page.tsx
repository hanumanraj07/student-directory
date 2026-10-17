import type { Metadata } from "next";
import Link from "next/link";
import { Card, ListCard } from "@/components/ui/card";
import { PageContainer, PageHeading } from "@/components/ui/page-container";

export const metadata: Metadata = {
  title: "About",
};

const routes = [
  {
    pattern: "/students",
    description: "Student listing with search and a department filter (?department=).",
    example: "/students",
  },
  {
    pattern: "/students/[studentId]",
    description: "Individual student profile with academic details.",
    example: "/students/stu-1042",
  },
  {
    pattern: "/departments",
    description: "All academic faculties.",
    example: "/departments",
  },
  {
    pattern: "/departments/[departmentSlug]",
    description: "Department overview with its specializations and students.",
    example: "/departments/computer-science",
  },
  {
    pattern: "/departments/[departmentSlug]/[specializationSlug]",
    description: "Nested specialization page.",
    example: "/departments/computer-science/web-development",
  },
  {
    pattern: "not-found",
    description: "Fallback for unknown students, departments, and URLs.",
    example: "/students/stu-0000",
  },
];

export default function AboutPage() {
  return (
    <PageContainer width="medium">
      <PageHeading title="About" description="A practice project for the Next.js App Router." />

      <Card className="mt-6 p-5 text-sm leading-6 text-ink-muted sm:p-7">
        <p>
          Campus Directory is a frontend exercise covering routing, layouts, reusable components,
          dynamic and nested routes, and TypeScript. All students, departments, and
          specializations come from local dummy data in{" "}
          <code className="font-mono text-ink">src/data</code>, so there is no backend or
          database.
        </p>
      </Card>

      <div className="mt-6">
        <ListCard title="Route map" aside="App Router">
          {routes.map((route) => (
            <li
              key={route.pattern}
              className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div>
                <p className="font-mono text-[13px] text-ink">{route.pattern}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{route.description}</p>
              </div>
              <Link
                href={route.example}
                className="font-mono text-xs break-all text-brand hover:text-brand-strong sm:whitespace-nowrap"
              >
                {route.example}
              </Link>
            </li>
          ))}
        </ListCard>
      </div>
    </PageContainer>
  );
}
