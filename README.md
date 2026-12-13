# Linear Replication Blueprint
### haX.baby Clone Hackathon — Round 1 proposal

> **Status:** Round 1 engineering proposal (not a production clone).
> **Reference product:** Linear, the issue-tracking and product-management application.
> **Purpose:** Demonstrate how a small builder team would clean-room recreate a complex, stateful product under a 72-hour constraint.

## Proposal at a glance
We propose a focused, clean-room recreation of a Linear-inspired issue-tracking workspace. The scope emphasizes visual layout fidelity, core issue workflows, predictable state, persistence, keyboard-first interaction, responsive behavior, and rigorous edge-case testing.

This is an educational replication blueprint. It is not affiliated with or endorsed by Linear. We will not scrape, copy, or hotlink proprietary production bundles, CSS, or assets.

## Core scope
- Workspace shell: sidebar, navigation, issue list, detail panel
- Issues: create, read, edit, status, priority, assignee, project association
- Projects: project overview and board/list views
- Filters and search
- Keyboard shortcuts and command palette
- Local persistence for the scoped prototype; API/database boundary documented for full build
- Responsive layouts, empty/loading/error states, accessibility and QA

## Proposed stack
- **Frontend:** React + TypeScript + Vite
- **Styling:** CSS variables/design tokens, CSS Modules or scoped CSS
- **UI primitives:** self-authored components; accessible open-source primitives where helpful
- **State:** Zustand (or reducer-based state for a smaller implementation)
- **Persistence:** IndexedDB/localStorage for prototype; PostgreSQL + API for a production-like build
- **Testing:** Vitest, React Testing Library, Playwright
- **Quality:** ESLint, Prettier, type checking

## Repository map
- `docs/architecture.md` — architecture, boundaries, deployment assumptions
- `docs/component-tree.md` — component hierarchy and route map
- `docs/state-model.md` — entities, state transitions, persistence
- `docs/workflows.md` — primary user journeys
- `docs/testing.md` — edge-case matrix and test strategy
- `docs/72-hour-plan.md` — staged execution plan
- `docs/ai-disclosure.md` — transparent AI-use disclosure template
- `prototype/` — starter UI shell (illustrative; not a complete clone)

## Run the prototype
```bash
cd prototype
npm install
npm run dev
```

## Submission checklist
- [ ] Confirm the entrant mode and squad roster in the event dashboard
- [ ] Add the actual public GitHub profile(s)
- [ ] Add 1–3 real shipped-work links (do not invent or overstate)
- [ ] Review PPT against the official Round 1 guide
- [ ] Publish repository and submit the required dossier through the event dashboard

## Attribution
Linear is referenced only as a software engineering case study. This project is an independent educational blueprint.
