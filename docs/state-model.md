# State Model and Persistence

## Entities
```ts
type IssueStatus = "backlog" | "todo" | "in_progress" | "done" | "cancelled";
type Priority = 0 | 1 | 2 | 3 | 4; // 0=none, 1=urgent, 4=low

type Issue = {
  id: string;
  identifier: string; // e.g. DEMO-42
  title: string;
  description: string;
  status: IssueStatus;
  priority: Priority;
  assigneeId: string | null;
  projectId: string | null;
  labels: string[];
  createdAt: string; // ISO timestamp
  updatedAt: string;
};

type Project = {
  id: string;
  name: string;
  description: string;
  status: "planned" | "started" | "completed" | "paused";
};

type User = { id: string; displayName: string; avatarInitials: string };
type IssueFilters = { status?: IssueStatus; priority?: Priority; assigneeId?: string; query: string };
type Preferences = { theme: "dark" | "light"; sidebarCollapsed: boolean };
```

## State partitions
- **Domain data:** issues, projects, users, labels.
- **UI state:** active route, selected issue, dialogs, command palette visibility.
- **View state:** filters, sort order, current project view.
- **Preferences:** theme and sidebar state.

## State transitions
```mermaid
stateDiagram-v2
  [*] --> Backlog
  Backlog --> Todo: triage
  Todo --> InProgress: start work
  InProgress --> Done: complete
  InProgress --> Todo: pause / return
  Done --> InProgress: reopen
  Backlog --> Cancelled: cancel
  Todo --> Cancelled: cancel
```
Transitions are validated in a domain action, not implemented as arbitrary view mutation.

## Persistence
- Prototype: versioned browser storage; load on boot, persist after committed mutations.
- Full build: repository abstraction backed by REST API and relational database.
- Handle storage unavailable/quota exceeded with visible warning and graceful in-memory fallback.
- Do not persist transient dialog, hover, or command-palette state.
- Future multi-user sync requires server authority, conflict strategy, and authorization.

## Undo and consistency
- MVP: undo last issue status/priority change using a bounded action history.
- Use stable IDs; never use list index as entity identity.
- Optimistic UI must roll back on repository failure.
