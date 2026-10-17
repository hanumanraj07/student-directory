import type { Metadata } from "next";
import Link from "next/link";
import { DepartmentIcon } from "@/components/directory/department-icon";
import { Card } from "@/components/ui/card";
import { NetworkIcon, UsersIcon } from "@/components/ui/icons";
import { ArrowLink } from "@/components/ui/links";
import { PageContainer, PageFootnote, PageHeading } from "@/components/ui/page-container";
import { site } from "@/data/site";
import { getDepartments, getSpecializations } from "@/lib/directory";
import { pluralize } from "@/lib/format";
import { departmentHref, studentsByDepartmentHref } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Departments",
};

export default function DepartmentsPage() {
  const departments = getDepartments();

  return (
    <PageContainer width="medium">
      <PageHeading
        title="Departments"
        description="Explore academic faculties, programs, and enrolled students."
        aside={
          <p className="flex items-center gap-2 text-xs font-medium text-ink-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
            {departments.length} Active Academic Faculties
          </p>
        }
      />

      <div className="mt-6 border-t border-line pt-6">
        <Card className="divide-y divide-line">
          {departments.map((department) => (
            <article
              key={department.slug}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <DepartmentIcon icon={department.icon} />
                  <h2 className="text-[15px] font-semibold text-ink">
                    <Link
                      href={departmentHref(department.slug)}
                      className="transition-colors hover:text-brand"
                    >
                      {department.name}
                    </Link>
                  </h2>
                </div>
                <p className="mt-2.5 text-sm text-ink-muted">{department.description}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <NetworkIcon className="size-3.5" />
                    {pluralize(getSpecializations(department.slug).length, "Specialization")}
                  </span>
                  <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
                  <span className="inline-flex items-center gap-1.5">
                    <UsersIcon className="size-3.5" />
                    {department.enrolledCount} Enrolled Students
                  </span>
                </div>
              </div>
              <ArrowLink href={studentsByDepartmentHref(department.slug)}>View students</ArrowLink>
            </article>
          ))}
        </Card>
      </div>

      <PageFootnote
        left={`Curriculum Year ${site.curriculumYear}`}
        right={`Updated daily via ${site.recordsSource}`}
      />
    </PageContainer>
  );
}
