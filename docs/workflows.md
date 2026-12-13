# Primary Workflows

## 1. Create an issue
1. User activates Create Issue (button or shortcut).
2. Dialog opens with focus moved to title input.
3. User enters title; optional description, priority, project, assignee.
4. Validation blocks blank title and displays inline error.
5. Submit creates stable ID and identifier, closes dialog, announces success.
6. Newly created issue appears in list; persisted state survives refresh.

## 2. Update issue status
1. Open issue detail.
2. Choose a status from the status picker.
3. Domain action validates transition and updates timestamp.
4. UI updates immediately; persistence commits.
5. On failure, revert state and show actionable error.

## 3. Filter/search
- Search matches identifier, title, description and labels.
- Filters compose with AND semantics.
- Clear filters returns to default list.
- Empty result state distinguishes “no issues yet” from “no matches.”

## 4. Project board
- Columns map to statuses.
- Moving a card updates status and persists.
- Drag operation has keyboard alternative (move via action menu).
- Drop target and card announce accessible names.

## 5. Command palette
- Open with Ctrl/Cmd+K.
- Arrow keys move selection; Enter executes; Escape closes.
- Unknown query shows “No commands found.”
- Palette restores focus to trigger when dismissed.

## 6. Persistence recovery
- On boot, parse versioned state.
- Invalid or incompatible state: recover to seeded demo data and show non-blocking notice.
- Storage write failure: show warning and maintain usable in-memory state.
