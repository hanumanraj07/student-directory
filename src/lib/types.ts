export type DepartmentIcon = "terminal" | "pen" | "trending";

export type AvatarTone = "blue" | "indigo" | "orange" | "rose";

export type StudyYear = 1 | 2 | 3 | 4;

export type StudentStatus = "active" | "on-leave";

export interface Department {
  slug: string;
  name: string;
  code: string;
  description: string;
  /** Faculty-wide headcount, larger than the sample students listed here. */
  enrolledCount: number;
  chair: string;
  building: string;
  icon: DepartmentIcon;
  /** Colour of the department badge on student cards. */
  badgeTone: "brand" | "neutral";
}

export interface Specialization {
  slug: string;
  departmentSlug: string;
  name: string;
  code: string;
  description: string;
  academicLead: string;
  coreLab: string;
  curriculumCycle: string;
}

export interface Subject {
  code: string;
  title: string;
  credits: number;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  departmentSlug: string;
  specializationSlug: string;
  /** Short research or project focus shown on specialization pages. */
  focus: string;
  year: StudyYear;
  status: StudentStatus;
  enrolled: string;
  about: string;
  subjects: Subject[];
  recordId: string;
  lastValidated: string;
  avatarTone: AvatarTone;
}
