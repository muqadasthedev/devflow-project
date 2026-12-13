# Project memory

## Product intent & audience

- Web app for QA/testing workflows: dashboard, projects, tasks, team, QA, test runs, defects, reports, notifications, settings.
- Auth-gated app with sign-in/sign-up; three roles: QA engineer, developer, project manager (accounts table with roles is live).
- Expected to be production-worthy and fully featured (per `.bolt/prompt`); user cares strongly about visual polish.

## Brand personality & voice

- Modern, vibrant, energetic; user repeatedly rejects timid/flat styling — wants bold, striking gradient visuals, and wants palette changes when colors disappoint.

## Visual design & UX direction

- Current palette: emerald-teal-to-cyan with warm amber accents (user rejected the prior violet/indigo scheme).
  - Buttons/highlights: deep emerald → cyan gradient with glow.
  - Dashboard hero: rich green-to-teal banner with warm amber light accents, white headline, floating action button; hero greeting and primary CTA vary by role.
  - Page background: soft mesh of emerald, cyan, amber glows.
  - Sidebar: dark forest-green gradient with teal active states.
  - PageHeader: gradient accent bar + gradient page titles.
  - Stat cards: gradient accent strips + tinted icon tiles; frosted-glass cards/top bar/modals.
  - Charts/badges: teal for in-review, cyan accents, emerald for pass rates; avatars in teal family.
- Icons via lucide-react (logos included); no extra UI/icon packages unless requested.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, JSX, React hooks; `@/` path alias for imports (per `.bolt/prompt`).
- Theming centralized in design-system/theme files + shared components (sidebar, top bar, primitives, PageHeader, hero), so palette changes propagate app-wide from few edits.
- Dashboard is role-adaptive (per signed-in role):
  - QA engineer: stats for assigned test cases (ready-to-run, failures, blocked, defects to verify, pass rate), horizontal bar chart of test queue, "My test queue" list (failing first), quick actions (execute tests, start run, report defect).
  - Developer: stats for their tasks (open, overdue, in-review, completed) plus assigned defects, combined "My work queue" (tasks + defects, urgent first), quick actions to task board and defects.
  - Project manager: stats for owned/active projects, open tasks, team-wide overdue work, active defects; "Projects I own" panel with progress bars, "Delivery risks" panel (overdue tasks, critical/high defects), team workload grid.
- Hero greeting + main button are role-specific; shared sections (recent projects, upcoming deadlines, recent test activity) render only where relevant to the role.
- Palette history: violet/indigo (rejected) → bolder violet/cyan mesh pass → emerald-teal-cyan with amber accents (current).

## Open questions & assumptions

- Whether the emerald-teal palette satisfies the user is unconfirmed; further color iterations possible.
- Dashboard demo data isn't yet tied to the signed-in account — task/test assignments come from sample data, so "my" stats reflect the demo user; connecting assignments to the signed-in profile is the offered next step.
- Dark/light mode behavior with the gradient theme not yet addressed.
- Exact gradient shades not pinned; may need tuning.
- Auth flow (role selection, account creation) works in principle but hasn't been user-verified end-to-end.