# Fabric Repeat: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Three fixed rows × selected columns 2–8, shape Diamond/Circle/Stripe and rotation update motif SVG nodes. Count is 3n independent of angle/shape, spacing derived from columns only. Explicit local fabric.svg handler reads current outerHTML; no actual download in new tests, no physical/textile specifications.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shape` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=2, max=8 |
| `#angle` | `HTMLInputElement` | type=range, min=0, max=90 |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#fabric` | `SVGSVGElement` |  |
| `#motifs` | `SVGGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](fabric-repeat.js)
