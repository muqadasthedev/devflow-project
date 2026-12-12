# Project memory

## Product intent & audience

- Web app for QA/testing workflows: dashboard, projects, tasks, team, QA, test runs, defects, reports, notifications, settings.
- Expected to be production-worthy and fully featured (per `.bolt/prompt`); user cares strongly about visual polish.

## Brand personality & voice

- Modern, vibrant, energetic feel; user rejects flat/muted combos in favor of gradient-rich styling.

## Visual design & UX direction

- Theme: indigo-to-sky gradient palette as the primary scheme.
- Sidebar: deep gradient (navy) background with indigo accents.
- Page background: soft radial gradient.
- Primary action buttons: glowing indigo-to-cyan gradient.
- Stat cards: colored gradient accent strips + tinted icon tiles.
- Cards and top bar: frosted-glass / translucent gradient treatment.
- Progress bars, modals, empty states, PageHeader (gradient title), ProgressBar, EmptyState all follow the same gradient tinting.
- Icons via lucide-react (logos included); no extra UI/icon packages unless requested.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, JSX, React hooks; use `@/` path alias for project imports (per `.bolt/prompt`).
- Restyle is centralized in design-system/theme files plus shared components (sidebar, top bar, primitives) so the whole app inherits the theme.
- Fixed prior session's broken DataContext import/type errors; build verified passing after refresh.

## Open questions & assumptions

- Assume user wants gradients app-wide, not just on heroes/CTAs; confirm if they want more subtlety anywhere.
- Exact indigo/sky shades not pinned down; may need tuning based on user feedback ("eww" feedback was about prior combo).
- Dark/light mode behavior with the new gradient theme not yet addressed.