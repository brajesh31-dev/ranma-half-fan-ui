# Tatami Allocation: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Four decorative paper tags and two room choices cap two each; one tag initially Unassigned (not selectable as destination). Moving same tag to current room no-op, full destination rejected without snapshot. Accepted move replaces tag location and snapshots map; Undo restores. No actual rooms, people, martial arts or capacity planning.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tag` | `HTMLSelectElement` |  |
| `#room` | `HTMLSelectElement` |  |
| `#move` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rooms` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](tatami-allocation.js)
