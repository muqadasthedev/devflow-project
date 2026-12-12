# Project memory

## Product intent & audience

- Web app for QA/testing workflows: dashboard, projects, tasks, team, QA, test runs, defects, reports, notifications, settings.
- Expected to be production-worthy and fully featured (per `.bolt/prompt`); user cares strongly about visual polish.

## Brand personality & voice

- Modern, vibrant, energetic; user repeatedly rejects timid/flat styling — wants bold, striking gradient visuals.

## Visual design & UX direction

- Bold violet-indigo-to-cyan gradient scheme (user rejected the earlier indigo/sky pass as "not pretty").
- Dashboard: large hero banner in deep purple-to-blue gradient with glowing light blobs, white headline text, floating white action button.
- Page background: vibrant mesh of violet, sky-blue, and pink glows (replaces flat gray / soft radial).
- Sidebar: colorful gradient glow background with indigo accents.
- PageHeader: gradient accent bar beside titles on all pages; gradient page titles.
- Stat cards: gradient accent strips + tinted icon tiles; frosted-glass cards/top bar/modals.
- Buttons, progress bars, empty states all carry the richer violet-cyan tinting.
- Icons via lucide-react (logos included); no extra UI/icon packages unless requested.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, JSX, React hooks; `@/` path alias for imports (per `.bolt/prompt`).
- Restyle centralized in design-system/theme files + shared components (sidebar, top bar, primitives, PageHeader, hero) so the whole app inherits the theme.
- Two styling iterations so far; first pass (indigo/sky) was judged "not pretty" — second pass went bolder with mesh background and hero.

## Open questions & assumptions

- Whether the bolder pass hits the mark is unconfirmed; if not, user may point to a worst page to focus on.
- Dark/light mode behavior with gradient theme not yet addressed.
- Exact gradient shades (violet/indigo/cyan) not pinned; may need tuning.