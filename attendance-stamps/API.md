# Attendance Stamps: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Five fixed fictional names each cycle Unmarked→Present→Absent→Unmarked. Counts present/absent, summary number marked; Reset clears marks. Explicit local JSON export handler exists, fixture does not activate. Held source-only due fixed named runtime. No actual school/attendance record, tracking or communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#names` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#names` | `HTMLDivElement` |  |
| `#counts` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](attendance-stamps.js)
