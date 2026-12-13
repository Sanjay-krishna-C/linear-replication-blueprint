# Edge Cases and Test Strategy

## High-value edge-case matrix
| Area | Scenario | Expected behavior |
|---|---|---|
| Issue form | Empty/whitespace title | Inline validation; no record created |
| Issue form | Double click submit | Exactly one issue created |
| Issue detail | Invalid/deleted issue ID | Not-found panel; app remains usable |
| Search | No matches | Dedicated empty-results state |
| Filters | Conflicting filters | Empty result, clear-filters affordance |
| Persistence | Corrupt stored JSON | Safe recovery; user notice |
| Persistence | Quota/write failure | In-memory fallback and warning |
| Keyboard | Escape in dialog | Close dialog; focus returns to trigger |
| Keyboard | Command palette no results | No-results state; arrows do not crash |
| Responsive | 360px width | No horizontal overflow; navigation drawer |
| Accessibility | Keyboard-only flow | Every action reachable and focus visible |
| Network (API phase) | Request failure | Error feedback, retry, rollback optimistic mutation |
| Board | Drag disabled / touch input | Menu-based status change alternative |

## Test layers
- Unit: domain validation, transitions, filters, search, reducers.
- Component: dialog validation, picker behavior, empty/error states.
- E2E: create issue → update status → filter → refresh → verify persisted state.
- Visual: screenshot checkpoints at 1440×900 and 390×844; compare layout geometry, not only color.
- Accessibility: semantic roles, labels, focus restoration, keyboard traversal.

## Definition of done
- Core workflow passes end-to-end.
- No console errors in happy path.
- Responsive checkpoints inspected.
- Error and empty states implemented.
- README setup steps work from a clean checkout.
