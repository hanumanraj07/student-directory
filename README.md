# Campus Directory

A student directory built with the Next.js App Router. You can browse students, open a student's profile, explore departments, and drill into a department's specializations. It is project 1 of the *nextjs_projects_ui* practice set, and the UI follows the five provided screens.

All data is local dummy data, with no backend or database.

## Tech stack

- **Next.js 16.4** (App Router, Turbopack), with `cacheComponents` and `partialPrefetching` enabled
- **React 19.3**
- **TypeScript** (strict)
- **Tailwind CSS v4**, with design tokens defined in `src/app/globals.css`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000 (redirects to /students)
npm run build    # production build, prerenders every known route
npm run start    # serve the production build
npm run lint
```

## Screens → routes

| Design screen                      | Route                                                   |
| ---------------------------------- | ------------------------------------------------------- |
| `2_students_listing.png`           | `/students`                                             |
| `1_student_profile.png`            | `/students/[studentId]` (e.g. `/students/stu-1042`)     |
| `3_department_listing.png`         | `/departments`                                          |
| `4_nested_department_page.png`     | `/departments/[departmentSlug]/[specializationSlug]`    |
| `5_directory_fallback_not_found.png` | `not-found.tsx`: any unknown URL, ID or slug          |

Two routes have no design of their own:

- **`/departments/[departmentSlug]`** is the parent of the nested page. The nested design links back to it ("Return to Computer Science Department"), so it has to exist. It reuses the nested page's header card and student cards.
- **`/about`** sits in the header nav in every design. It describes the project and lists the route map.

## Routes

| Route | Segment type | Rendering |
| --- | --- | --- |
| `/` | — | Redirects to `/students` (`redirects()` in `next.config.ts`) |
| `/students` | static | Prerendered shell; the filter UI is a Client Component behind `<Suspense>` |
| `/students/[studentId]` | dynamic | Prerendered for every student via `generateStaticParams` |
| `/departments` | static | Prerendered |
| `/departments/[departmentSlug]` | dynamic | Prerendered for every department |
| `/departments/[departmentSlug]/[specializationSlug]` | nested dynamic | Prerendered for every (department, specialization) pair |
| `/about` | static | Prerendered |

### Routing decisions

- **Nested dynamic segments, not a catch-all.** The department hierarchy always has exactly two levels, and each level has its own UI. Using `[departmentSlug]/[specializationSlug]` gives each level:
  - its own typed params
  - its own `generateStaticParams`
  - its own `loading.tsx`

  A `[...slug]` route would have to parse the array and branch between two different pages inside one file.
- **No optional catch-all (`[[...slug]]`).** No screen shows the same page at several URL depths. The department filter is optional state on one page, so it is a query parameter (`/students?department=design`), not path segments. That lets the departments page link straight to a filtered list.
- **No route groups.** All pages share one shell: the header, footer and canvas background in the root layout. No subset of routes needs a different layout, and there are only three top-level sections. A `(group)` folder would add nesting without organising anything. Page-specific code is colocated with a private folder instead (`app/students/_components`).
- **One root layout.** No segment has persistent UI of its own. For example, the department and specialization pages don't share a sidebar or a header that should survive navigation. So no nested `layout.tsx` was needed.
- **Specializations are looked up by both slugs.** `/departments/design/web-development` returns 404 because Web Development belongs to Computer Science.

## Rendering strategy

Cache Components is on, so every route is prerendered to a static shell where possible:

- **Static routes** (`/students`, `/departments`, `/about`) are fully prerendered at build time.
- **Dynamic routes** export `generateStaticParams` with every known ID or slug, so each profile, department and specialization page is prerendered at build time. Unknown IDs and slugs still render on request and call `notFound()`. (`dynamicParams` isn't available with Cache Components.)
- **The students filter** reads `?department=` with `useSearchParams()`. Search params only exist at request time, so the component sits behind `<Suspense>` with a skeleton fallback, and the rest of the page stays prerendered. Changing the filter calls `window.history.replaceState`, which updates the URL and `useSearchParams` without a server round trip. Search text and pagination are local state.
- **The header nav and the footer path** use `usePathname()`, which suspends on dynamic params that weren't prerendered. Each sits behind `<Suspense>` with a static fallback, so the layout never blocks.
- **No `'use cache'`.** Data is imported from local modules, so there is no fetch to cache.

## Loading, errors and missing data

| Concern | Where | Why |
| --- | --- | --- |
| Loading | `students/[studentId]/loading.tsx`, `departments/[departmentSlug]/loading.tsx`, `…/[specializationSlug]/loading.tsx` | With Partial Prefetching, links prefetch a route's static shell. Content that depends on `params` needs a Suspense boundary, otherwise navigation isn't instant. `loading.tsx` provides that boundary and a skeleton. The nested route needs its own because the parent's boundary doesn't re-trigger when you move from a department into its specialization. |
| Loading | `<Suspense>` in `students/page.tsx` | Covers only the part that reads search params. |
| Missing records | `notFound()` in all three dynamic pages, rendered by `app/not-found.tsx` | Unknown student IDs, department slugs, specialization slugs, and specializations under the wrong department. |
| Unknown URLs | `app/not-found.tsx` | The root not-found also handles unmatched routes. |
| Runtime errors | `app/error.tsx` (one, at the root) | Data is local, so the only realistic failures are bugs or malformed records. One root boundary keeps the header and footer visible and offers *Try again* (`retry`) plus a way back. Per-route boundaries wouldn't offer a different recovery path. |

> Because a profile's content streams behind `loading.tsx`, an unknown ID that reaches `notFound()` after streaming has started is served with HTTP 200 and `<meta name="robots" content="noindex">`, not a 404 status. This is documented Next.js behaviour. Unmatched URLs return a real 404.

## Folder structure

```
src/
├── app/
│   ├── layout.tsx                 # root layout: fonts, header, footer
│   ├── globals.css                # Tailwind + design tokens
│   ├── not-found.tsx              # 404 screen (design 5)
│   ├── error.tsx                  # root error boundary
│   ├── about/page.tsx
│   ├── students/
│   │   ├── page.tsx               # listing (design 2)
│   │   ├── _components/           # page-specific: StudentBrowser + skeleton
│   │   └── [studentId]/
│   │       ├── page.tsx           # profile (design 1)
│   │       └── loading.tsx
│   └── departments/
│       ├── page.tsx               # listing (design 3)
│       └── [departmentSlug]/
│           ├── page.tsx           # department overview
│           ├── loading.tsx
│           └── [specializationSlug]/
│               ├── page.tsx       # nested page (design 4)
│               └── loading.tsx
├── components/
│   ├── ui/          # generic, data-agnostic building blocks
│   ├── layout/      # app shell: header, nav, footer, status page
│   └── directory/   # domain components that know about students/departments
├── data/            # dummy data: students, departments + specializations, site
└── lib/
    ├── types.ts     # Student, Department, Specialization, …
    ├── directory.ts # data access (getStudent, getSpecialization, …)
    ├── routes.ts    # href builders, so URLs are defined in one place
    └── format.ts    # pure formatting helpers (initials, year labels, dates)
```

## Components

- **`components/ui`:** generic, data-agnostic pieces.
  - `Badge`, `Avatar`, `Card` / `ListCard`, `Breadcrumbs`
  - `ArrowLink` / `BackLink` / `Button`
  - `PageContainer` / `PageHeading` / `PageFootnote`
  - `SectionLabel` / `MetaItem` / `CodeBox`
  - `EmptyState`, `Skeleton`, icons
- **`components/layout`:** the app shell and full-page states.
  - `SiteHeader` with `NavLinks` (Client Component for the active state)
  - `SiteFooter` with `CurrentPath`
  - `StatusPage`, shared by `not-found.tsx` and `error.tsx`
- **`components/directory`:** domain components used on more than one page.
  - `StudentCard`, `MemberCard`, `DepartmentBadge`, `DepartmentIcon`
  - `DetailNav` / `DetailHeader` / `SectionHeading`, shared by the department and specialization pages
  - `DetailPageSkeleton`
- **Page-specific components** live next to their route (`app/students/_components`) or inside the page file when only that page uses them, such as `ProfileField` and `DetailRow` in the profile page.

Server Components are the default. Only `StudentBrowser`, `NavLinks` / `CurrentPath` and `error.tsx` are Client Components, because they need state, URL hooks or an error boundary.

## Data and types

- Types live in `src/lib/types.ts`. Data lives in `src/data/*.ts` and is never inlined in components.
- `students.ts` holds 8 students, each with a department, specialization, focus, subjects and record metadata.
- `departments.ts` holds 3 departments and 10 specializations. Some specializations have no students on purpose, to exercise the empty states.
- `site.ts` holds shared values: site name, maintainer, curriculum year and records source.
- Counts are derived from the data, never hardcoded. This covers:
  - specializations per department
  - "N Active Enrollees"
  - "Showing N of M students"
  - "3 Active Academic Faculties"
- Pages read data through `src/lib/directory.ts`, so swapping in a real API later only touches that file.

## Testing checklist

Checked on the dev server and with `npm run build`:

- Every route visited directly by URL and through in-app navigation: header nav, cards, breadcrumbs, back links, and "View students" landing on a filtered list.
- Dynamic routes tested with every student ID and with several department and specialization slugs.
- Invalid input:
  - unknown student ID (`/students/stu-0000`)
  - unknown department or specialization
  - a specialization under the wrong department
  - a random URL

  All of these render the not-found screen.
- Empty states: specializations with no students, and a search that matches nothing ("Clear filters").
- The error boundary was triggered with a temporary throw: the header and footer stayed visible, and *Try again* worked.
- The shared layout's active nav state and footer path are correct on every route.
- Desktop (1280px) and mobile (375px) widths, with no horizontal overflow.

## Design notes

- The five screenshots use slightly different header logos. The app uses one consistent header: the graduation-cap icon, "Campus Directory", the nav, and the "Frontend Practice" tag.
- The 404 screenshot is cropped after its first suggestion. The list is completed with the other two departments and the student directory.
- On the departments page, the department name opens the department page, and "View students" opens `/students?department=…`.
