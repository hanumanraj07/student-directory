"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { StudentCard } from "@/components/directory/student-card";
import { EmptyState } from "@/components/ui/empty-state";
import { ChevronDownIcon, SearchIcon } from "@/components/ui/icons";
import { pluralize } from "@/lib/format";
import type { Department, Student } from "@/lib/types";

const PAGE_SIZE = 9;

export type DepartmentOption = Pick<Department, "slug" | "name" | "badgeTone">;

export function StudentBrowser({
  students,
  departments,
}: {
  students: Student[];
  departments: DepartmentOption[];
}) {
  const searchParams = useSearchParams();
  // The department filter lives in the URL so other pages can link to it
  // (e.g. /students?department=design). Search text and page are local UI state.
  const requested = searchParams.get("department") ?? "";
  const department = departments.some((d) => d.slug === requested) ? requested : "";
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const departmentsBySlug = new Map(departments.map((d) => [d.slug, d]));
  const needle = query.trim().toLowerCase();
  const filtered = students.filter(
    (student) =>
      (!department || student.departmentSlug === department) &&
      (!needle ||
        student.name.toLowerCase().includes(needle) ||
        student.id.toLowerCase().includes(needle) ||
        student.email.toLowerCase().includes(needle)),
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function changeDepartment(slug: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) params.set("department", slug);
    else params.delete("department");
    const search = params.toString();
    // Native history updates sync with useSearchParams without a server round trip.
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
    setPage(1);
  }

  function clearFilters() {
    setQuery("");
    changeDepartment("");
  }

  return (
    <>
      <div className="mt-6 flex flex-col gap-3 rounded-lg border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative w-full sm:max-w-sm">
          <span className="sr-only">Search students</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-soft" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search students"
            className="h-9 w-full rounded-md border border-line-strong bg-surface pr-3 pl-9 text-sm text-ink placeholder:text-ink-soft focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none"
          />
        </label>
        <div className="flex items-center gap-2">
          <label htmlFor="department-filter" className="text-xs whitespace-nowrap text-ink-muted">
            Department:
          </label>
          <div className="relative w-full sm:w-auto">
            <select
              id="department-filter"
              value={department}
              onChange={(event) => changeDepartment(event.target.value)}
              className="h-9 w-full appearance-none rounded-md border border-line-strong bg-surface pr-9 pl-3 text-sm text-ink focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none sm:w-48"
            >
              <option value="">All departments</option>
              {departments.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-ink-muted" />
          </div>
        </div>
      </div>

      <div className="mt-5">
        {visible.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((student) => {
              const studentDepartment = departmentsBySlug.get(student.departmentSlug);
              return (
                studentDepartment && (
                  <StudentCard
                    key={student.id}
                    student={student}
                    department={studentDepartment}
                  />
                )
              );
            })}
          </div>
        ) : (
          <EmptyState title="No students match your filters">
            <button
              type="button"
              onClick={clearFilters}
              className="font-medium text-brand hover:text-brand-strong"
            >
              Clear filters
            </button>
          </EmptyState>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
        <p className="text-xs text-ink-muted">
          Showing <span className="font-semibold text-ink">{visible.length}</span> of{" "}
          {pluralize(filtered.length, "student")}
        </p>
        <div className="flex gap-2">
          <PageButton disabled={currentPage <= 1} onClick={() => setPage(currentPage - 1)}>
            Previous
          </PageButton>
          <PageButton disabled={currentPage >= pageCount} onClick={() => setPage(currentPage + 1)}>
            Next
          </PageButton>
        </div>
      </div>
    </>
  );
}

function PageButton({
  disabled,
  onClick,
  children,
}: {
  disabled: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="h-7 rounded-md border border-line-strong bg-surface px-3 text-xs font-medium text-ink transition-colors hover:bg-subtle disabled:cursor-not-allowed disabled:text-ink-soft disabled:hover:bg-surface"
    >
      {children}
    </button>
  );
}
