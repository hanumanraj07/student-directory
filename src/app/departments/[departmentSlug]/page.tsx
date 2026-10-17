import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DepartmentIcon } from "@/components/directory/department-icon";
import { DetailHeader, DetailNav, SectionHeading } from "@/components/directory/detail-header";
import { MemberCard, MemberGrid } from "@/components/directory/member-card";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ArrowLink } from "@/components/ui/links";
import { PageContainer } from "@/components/ui/page-container";
import {
  getDepartment,
  getDepartments,
  getSpecializations,
  getStudentsInDepartment,
} from "@/lib/directory";
import { pluralize } from "@/lib/format";
import { specializationHref, studentsByDepartmentHref } from "@/lib/routes";

type Props = PageProps<"/departments/[departmentSlug]">;

export function generateStaticParams() {
  return getDepartments().map((department) => ({ departmentSlug: department.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { departmentSlug } = await params;
  return { title: getDepartment(departmentSlug)?.name ?? "Department not found" };
}

export default async function DepartmentPage({ params }: Props) {
  const { departmentSlug } = await params;
  const department = getDepartment(departmentSlug);
  if (!department) notFound();

  const specializations = getSpecializations(department.slug);
  const students = getStudentsInDepartment(department.slug);
  const specializationNames = new Map(specializations.map((spec) => [spec.slug, spec.name]));

  return (
    <PageContainer>
      <DetailNav
        crumbs={[{ label: "Departments", href: "/departments" }, { label: department.name }]}
        back={{ href: "/departments", label: "Back to departments" }}
        forward={{
          href: studentsByDepartmentHref(department.slug),
          label: "View in student directory",
        }}
      />

      <DetailHeader
        title={department.name}
        icon={<DepartmentIcon icon={department.icon} />}
        badge="Academic Department"
        description={department.description}
        code={{ label: "Department Code", value: department.code }}
        stats={[
          { label: "Department Chair", value: department.chair },
          { label: "Main Building", value: department.building },
          { label: "Total Enrollment", value: `${department.enrolledCount} Enrolled Students` },
          { label: "Specializations", value: pluralize(specializations.length, "Track") },
        ]}
      />

      <section className="mt-10">
        <SectionHeading title="Specializations" count={specializations.length} />
        <Card className="mt-4 divide-y divide-line">
          {specializations.map((spec) => {
            const enrolled = students.filter((s) => s.specializationSlug === spec.slug).length;
            return (
              <article
                key={spec.slug}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[15px] font-semibold text-ink">
                      <Link href={specializationHref(spec)} className="hover:text-brand">
                        {spec.name}
                      </Link>
                    </h3>
                    <Badge tone="id">{spec.code}</Badge>
                  </div>
                  <p className="mt-1.5 text-sm text-ink-muted">{spec.description}</p>
                  <p className="mt-1.5 text-xs text-ink-muted">
                    Led by {spec.academicLead} · {pluralize(enrolled, "listed student")}
                  </p>
                </div>
                <ArrowLink href={specializationHref(spec)}>View specialization</ArrowLink>
              </article>
            );
          })}
        </Card>
      </section>

      <section className="mt-10">
        <SectionHeading title={`Students in ${department.name}`} count={students.length} />
        {students.length > 0 ? (
          <MemberGrid>
            {students.map((student) => (
              <MemberCard
                key={student.id}
                student={student}
                detail={specializationNames.get(student.specializationSlug)}
              />
            ))}
          </MemberGrid>
        ) : (
          <div className="mt-4">
            <EmptyState title="No students are listed in this department yet." />
          </div>
        )}
      </section>
    </PageContainer>
  );
}
