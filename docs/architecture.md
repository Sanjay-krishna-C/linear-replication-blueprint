# Architecture Blueprint

## Goals
1. Recreate a coherent, high-fidelity workspace shell with responsive geometry.
2. Make the core issue lifecycle fully interactive and deterministic.
3. Separate presentation, domain logic, and persistence so implementation can evolve.
4. Make keyboard accessibility and failure states first-class requirements.

## Proposed architecture
```mermaid
flowchart TD
  UI[React Views and Components] --> Hooks[Feature Hooks / View Models]
  Hooks --> Domain[Domain Actions and Validation]
  Domain --> Store[Client State Store]
  Store --> Repo[Repository Interface]
  Repo --> Local[IndexedDB Adapter for prototype]
  Repo --> API[REST API Adapter for expanded build]
  API --> DB[(PostgreSQL)]
```

## Layer responsibilities
- **Views:** layout, display, event dispatch; no direct storage access.
- **Feature hooks:** select state, compose commands, expose view-ready data.
- **Domain:** issue validation, status transitions, filter semantics, command behavior.
- **Store:** in-memory state, optimistic updates, undoable action boundary.
- **Repository interface:** `listIssues`, `getIssue`, `saveIssue`, `deleteIssue`, `listProjects`.
- **Persistence adapters:** browser storage for prototype; API/database for extended scope.

## Routes
- `/` → workspace issue inbox
- `/issues/:issueId` → issue detail (panel or route)
- `/projects/:projectId` → project overview
- `/settings` → preferences and keyboard shortcuts

## Responsive strategy
- Desktop ≥ 1200px: full sidebar + content + optional detail panel.
- Tablet 768–1199px: compact sidebar, single main content region.
- Mobile < 768px: sidebar becomes drawer; issue detail takes full screen.
- Use CSS Grid/Flexbox and tokens; test at 1440, 1024, 768, 390, and 360 CSS px.

## Quality and security
- No credentials or secrets in repository.
- No deceptive authentication flows.
- Keyboard focus visible; semantic labels; contrast checked.
- User-generated issue text rendered safely.
- Clearly label the project as an educational hackathon replica.
