# Avatar Switch: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Two fictional fully clothed color states, native form values dark/red and accessory actual hex options. Change snapshots state even repeated dispatch, draw synchronizes both selects and color fills. Undo restores both state fields; reset defaults dark/gold and clears history. No real identity or transformation.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#form` | `HTMLSelectElement` |  |
| `#accessory` | `HTMLSelectElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hair` | `SVGPathElement` |  |
| `#ribbon` | `SVGRectElement` |  |
| `#caption` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](avatar-switch.js)
