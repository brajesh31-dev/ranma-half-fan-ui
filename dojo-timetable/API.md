# Dojo Timetable: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Five fixed invented hours; 09:00 initially occupied. Reserve selected hour requires trimmed nonempty session and rejects already occupied hour, no overwrite. Release deletes selected occupied key; Clear removes all including initial sample. Status may remain stale after release/clear. No actual facility, reservation, combat training or scheduling.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hour` | `HTMLSelectElement` |  |
| `#session` | `HTMLInputElement` | maxlength=30 |
| `#reserve` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#schedule` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#schedule` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](dojo-timetable.js)
