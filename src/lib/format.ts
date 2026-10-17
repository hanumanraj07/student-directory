import type { StudentStatus, StudyYear } from "./types";

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const ordinals: Record<StudyYear, string> = { 1: "1st", 2: "2nd", 3: "3rd", 4: "4th" };

const standings: Record<StudyYear, string> = {
  1: "Freshman",
  2: "Sophomore",
  3: "Junior",
  4: "Senior",
};

export const yearLabel = (year: StudyYear) => `${ordinals[year]} Year`;

export const classStanding = (year: StudyYear) => standings[year];

export const statusLabels: Record<StudentStatus, string> = {
  active: "Active Student",
  "on-leave": "On Leave",
};

export const formatCredits =(credits: number) => `${credits.toFixed(1)} Credits`;

export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}
