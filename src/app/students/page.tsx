import type { Metadata } from "next";
import { Suspense } from "react";
import { PageContainer, PageHeading } from "@/components/ui/page-container";
import { getDepartments, getStudents } from "@/lib/directory";
import { StudentBrowser } from "./_components/student-browser";
import { StudentBrowserSkeleton } from "./_components/student-browser-skeleton";

export const metadata: Metadata = {
  title: "Students",
};

export default function StudentsPage() {
  const departments = getDepartments().map(({ slug, name, badgeTone }) => ({
    slug,
    name,
    badgeTone,
  }));

  return (
    <PageContainer>
      <PageHeading title="Students" description="Browse students and view their profiles." />
      {/* StudentBrowser reads ?department=, which is only known at request time,
          so it sits behind Suspense and the rest of the page is prerendered. */}
      <Suspense fallback={<StudentBrowserSkeleton />}>
        <StudentBrowser students={getStudents()} departments={departments} />
      </Suspense>
    </PageContainer>
  );
}
