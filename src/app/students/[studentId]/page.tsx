import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Card } from "@/components/ui/card";
import { SectionLabel } from "@/components/ui/labels";
import { BackLink } from "@/components/ui/links";
import { PageContainer, PageFootnote } from "@/components/ui/page-container";
import { getDepartment, getStudent, getStudents } from "@/lib/directory";
import { classStanding, formatCredits, formatDate, statusLabels, yearLabel } from "@/lib/format";
import { departmentHref } from "@/lib/routes";

type Props = PageProps<"/students/[studentId]">;

// Prerender every known profile at build time; unknown IDs render on request and hit notFound().
export function generateStaticParams() {
  return getStudents().map((student) => ({ studentId: student.id.toLowerCase() }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { studentId } = await params;
  return { title: getStudent(studentId)?.name ?? "Student not found" };
}

export default async function StudentProfilePage({ params }: Props) {
  const { studentId } = await params;
  const student = getStudent(studentId);
  const department = student && getDepartment(student.departmentSlug);
  if (!student || !department) notFound();

  return (
    <PageContainer width="narrow">
      <Breadcrumbs items={[{ label: "Students", href: "/students" }, { label: student.name }]} />
      <div className="mt-2.5">
        <BackLink href="/students">Back to students</BackLink>
      </div>

      <Card className="mt-6 p-5 sm:p-7">
        <div className="flex items-center gap-4">
          <Avatar name={student.name} tone={student.avatarTone} size="lg" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">{student.name}</h1>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <Badge tone="id">{student.id}</Badge>
              <Badge tone={student.status === "active" ? "success" : "neutral"}>
                {statusLabels[student.status]}
              </Badge>
            </div>
          </div>
        </div>

        <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-line pt-5 sm:grid-cols-2">
          <ProfileField label="Department">{department.name}</ProfileField>
          <ProfileField label="Study Year">
            {yearLabel(student.year)} ({classStanding(student.year)})
          </ProfileField>
          <ProfileField label="Email">
            <a href={`mailto:${student.email}`} className="text-brand hover:text-brand-strong">
              {student.email}
            </a>
          </ProfileField>
          <ProfileField label="Enrolled">{student.enrolled}</ProfileField>
        </dl>

        <section className="mt-6 border-t border-line pt-5">
          <h2 className="text-[15px] font-semibold text-ink">About</h2>
          <p className="mt-2 text-sm leading-6 text-ink-muted">{student.about}</p>
        </section>

        <section className="mt-6 border-t border-line pt-5">
          <h2 className="text-[15px] font-semibold text-ink">Academic Details</h2>
          <dl className="mt-3 text-sm">
            <DetailRow label="Department">
              <Link href={departmentHref(department.slug)} className="hover:text-brand">
                {department.name}
              </Link>
            </DetailRow>
            <DetailRow label="Current Academic Standing">
              {yearLabel(student.year)} Undergraduate
            </DetailRow>
          </dl>

          <div className="mt-5">
            <SectionLabel>Enrolled Subjects</SectionLabel>
            <ul className="mt-2 divide-y divide-line rounded-md border border-line bg-subtle">
              {student.subjects.map((subject) => (
                <li
                  key={subject.code}
                  className="flex items-center justify-between gap-4 px-3 py-2.5 text-[13px]"
                >
                  <span className="text-ink">
                    {subject.code}: {subject.title}
                  </span>
                  <span className="text-xs font-medium whitespace-nowrap text-brand">
                    {formatCredits(subject.credits)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Card>

      <PageFootnote
        left={`System Record ID: ${student.recordId}`}
        right={`Last validated: ${formatDate(student.lastValidated)}`}
      />
    </PageContainer>
  );
}

function ProfileField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>
        <SectionLabel>{label}</SectionLabel>
      </dt>
      <dd className="mt-1 text-sm text-ink">{children}</dd>
    </div>
  );
}

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-2.5">
      <dt className="text-label">{label}</dt>
      <dd className="text-right font-medium text-ink">{children}</dd>
    </div>
  );
}
