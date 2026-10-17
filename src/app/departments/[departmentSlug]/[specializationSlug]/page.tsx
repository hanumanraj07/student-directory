import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailHeader, DetailNav, SectionHeading } from "@/components/directory/detail-header";
import { MemberCard, MemberGrid } from "@/components/directory/member-card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { PageContainer } from "@/components/ui/page-container";
import {
  getAllSpecializations,
  getDepartment,
  getSpecialization,
  getStudentsInSpecialization,
} from "@/lib/directory";
import { pluralize } from "@/lib/format";
import { departmentHref } from "@/lib/routes";

type Props = PageProps<"/departments/[departmentSlug]/[specializationSlug]">;

// Both segments are prerendered together: one entry per (department, specialization) pair.
export function generateStaticParams() {
  return getAllSpecializations().map((spec) => ({
    departmentSlug: spec.departmentSlug,
    specializationSlug: spec.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { departmentSlug, specializationSlug } = await params;
  const specialization = getSpecialization(departmentSlug, specializationSlug);
  return { title: specialization?.name ?? "Specialization not found" };
}

export default async function SpecializationPage({ params }: Props) {
  const { departmentSlug, specializationSlug } = await params;
  const department = getDepartment(departmentSlug);
  // Looked up by both slugs, so a specialization under the wrong department is a 404.
  const specialization = getSpecialization(departmentSlug, specializationSlug);
  if (!department || !specialization) notFound();

  const students = getStudentsInSpecialization(department.slug, specialization.slug);

  return (
    <PageContainer>
      <DetailNav
        crumbs={[
          { label: "Departments", href: "/departments" },
          { label: department.name, href: departmentHref(department.slug) },
          { label: specialization.name },
        ]}
        back={{
          href: departmentHref(department.slug),
          label: `Return to ${department.name} Department`,
        }}
        forward={{ href: "/students", label: "View all students" }}
      />

      <DetailHeader
        title={specialization.name}
        badge={`Specialization under ${department.name}`}
        description={specialization.description}
        code={{ label: "Department Track", value: specialization.code }}
        stats={[
          { label: "Academic Lead", value: specialization.academicLead },
          { label: "Primary Core Lab", value: specialization.coreLab },
          { label: "Total Enrollment", value: pluralize(students.length, "Active Enrollee") },
          { label: "Curriculum Cycle", value: specialization.curriculumCycle },
        ]}
      />

      <section className="mt-10">
        <SectionHeading
          title="Students in this Specialization"
          count={students.length}
          aside={
            <p className="flex items-center gap-2 text-xs text-ink-muted">
              Filtered by Track: <Badge tone="brand">{specialization.name}</Badge>
            </p>
          }
        />
        {students.length > 0 ? (
          <MemberGrid>
            {students.map((student) => (
              <MemberCard key={student.id} student={student} detail={student.focus} />
            ))}
          </MemberGrid>
        ) : (
          <div className="mt-4">
            <EmptyState title="No students are enrolled in this specialization yet.">
              Check back after the next enrollment cycle.
            </EmptyState>
          </div>
        )}
      </section>
    </PageContainer>
  );
}
