import { departments, specializations } from "@/data/departments";
import { students } from "@/data/students";
import type { Department, Specialization, Student } from "./types";

export function getStudents(): Student[] {
  return students;
}

export function getStudent(id: string): Student | undefined {
  const normalized = decodeURIComponent(id).toUpperCase();
  return students.find((student) => student.id === normalized);
}

export function getDepartments(): Department[] {
  return departments;
}

export function getDepartment(slug: string): Department | undefined {
  return departments.find((department) => department.slug === slug);
}

export function getAllSpecializations(): Specialization[] {
  return specializations;
}

export function getSpecializations(departmentSlug: string): Specialization[] {
  return specializations.filter((spec) => spec.departmentSlug === departmentSlug);
}

export function getSpecialization(
  departmentSlug: string,
  slug: string,
): Specialization | undefined {
  return specializations.find(
    (spec) => spec.departmentSlug === departmentSlug && spec.slug === slug,
  );
}

export function getStudentsInDepartment(departmentSlug: string): Student[] {
  return students.filter((student) => student.departmentSlug === departmentSlug);
}

export function getStudentsInSpecialization(
  departmentSlug: string,
  slug: string,
): Student[] {
  return students.filter(
    (student) =>
      student.departmentSlug === departmentSlug && student.specializationSlug === slug,
  );
}
