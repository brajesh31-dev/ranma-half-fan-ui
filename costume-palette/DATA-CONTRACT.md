# Data contract: Costume Palette

Two native colors set garment and trim SVG fill, displayed uppercase hex pair. Swap exchanges current colors; same colors allowed. Explicit download costume.svg handler exports current authored generic SVG markup; no actual file generated here, no tailoring or official costume copy.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#garment` | `SVGSVGElement` |  |
| `#shirt` | `SVGPathElement` |  |
| `#trim` | `SVGPathElement` |  |
| `#colors` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State belongs to ephemeral closure/input/DOM. No actual contacts, real records, storage, payment or external service. Common helper definition does not imply wired export; only explicit local Download can produce a file. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
