# Chore Rota: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Three fixed fictional participants and tasks, shift rotates task associations modulo three; completion Set tracks task name, not participant. Undo restores previous shift only; completion persists across rotate/undo. Clear completion resets done Set, not shift/history. Held named franchise runtime; no actual household allocation or people records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rota` | `HTMLDivElement` |  |
| `#rotate` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rota` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](chore-rota.js)
