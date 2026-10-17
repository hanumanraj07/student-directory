import type { Specialization, Student } from "./types";

export const studentHref = (student: Pick<Student, "id">) =>
  `/students/${student.id.toLowerCase()}`;

export const studentsByDepartmentHref = (departmentSlug: string) =>
  `/students?department=${departmentSlug}`;

export const departmentHref = (slug: string) => `/departments/${slug}`;

export const specializationHref = (spec: Pick<Specialization, "departmentSlug" | "slug">) =>
  `/departments/${spec.departmentSlug}/${spec.slug}`;
