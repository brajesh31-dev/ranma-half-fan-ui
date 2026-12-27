# Costume Palette: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Two native colors set garment and trim SVG fill, displayed uppercase hex pair. Swap exchanges current colors; same colors allowed. Explicit download costume.svg handler exports current authored generic SVG markup; no actual file generated here, no tailoring or official costume copy.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#cloth` | `HTMLInputElement` | type=color |
| `#edge` | `HTMLInputElement` | type=color |
| `#swap` | `HTMLButtonElement` |  |
| `#export` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#garment` | `SVGSVGElement` |  |
| `#shirt` | `SVGPathElement` |  |
| `#trim` | `SVGPathElement` |  |
| `#colors` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](costume-palette.js)
