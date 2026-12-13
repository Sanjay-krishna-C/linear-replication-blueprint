# Component Tree and UI Breakdown

## App hierarchy
```text
App
├── AppRouter
│   ├── WorkspaceLayout
│   │   ├── Sidebar
│   │   │   ├── WorkspaceSwitcher
│   │   │   ├── PrimaryNavigation
│   │   │   ├── TeamNavigation
│   │   │   └── ProjectNavigation
│   │   ├── Topbar
│   │   │   ├── Breadcrumbs
│   │   │   ├── SearchTrigger
│   │   │   └── CreateIssueButton
│   │   └── MainContent
│   │       ├── IssueInboxPage
│   │       │   ├── PageHeader
│   │       │   ├── FilterToolbar
│   │       │   ├── IssueList
│   │       │   │   └── IssueRow
│   │       │   └── EmptyState
│   │       ├── ProjectPage
│   │       │   ├── ProjectHeader
│   │       │   └── BoardView / ListView
│   │       └── IssueDetailPanel
│   │           ├── IssueTitleEditor
│   │           ├── StatusPicker
│   │           ├── PriorityPicker
│   │           ├── AssigneePicker
│   │           └── ActivitySection
│   ├── CommandPalette
│   ├── CreateIssueDialog
│   ├── ToastRegion
│   └── ConfirmDialog
```

## Component contracts
- `IssueRow`: accepts issue data, selected state, and `onOpen`.
- `FilterToolbar`: controlled filters and clear action.
- `IssueDetailPanel`: selected issue ID and domain commands; handles not-found state.
- `CommandPalette`: searchable actions, arrow-key navigation, Enter to execute, Escape to dismiss.
- `CreateIssueDialog`: validated form; prevents duplicate submit; returns created entity.
- `ToastRegion`: success/error announcements with accessible live region.

## Design tokens (initial proposal)
- Spacing: 4, 8, 12, 16, 24, 32 px
- Radius: 6, 8, 12 px
- Typography: compact UI scale (12, 14, 16, 20, 24 px)
- Surfaces: app background, panel, elevated panel, subtle border
- Focus ring: high-contrast, visible on keyboard navigation
