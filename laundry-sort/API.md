# Laundry Sort: native DOM API

[Source](index.html) · [Runtime](laundry-sort.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#tag` | select; no declared attributes | read fixed toy tag on Place |
| `#basket` | select; no declared attributes | read selected toy category |
| `#sort` | button; no declared attributes | click: assign or replace key |
| `#reset` | button; no declared attributes | click: empty object |

- `#tag`: Red scarf (`Red scarf`), Blue cloth (`Blue cloth`), Ivory towel (`Ivory towel`), Red sash (`Red sash`)
- `#basket`: Red (`Red`), Blue (`Blue`), Ivory (`Ivory`)

Declared output nodes:

- `#summary` (span)
- `#baskets` (div)
- `#progress` (p)
- `#status` (p) role=status

Four fixed fictional paper tags and three category baskets. Place assigns selected tag to native basket; repeated assignment replaces existing key. Draw three categories plus Unsorted. Summary number of assigned keys, progress number with category matching first word in fixed label. Reset clears assignments. Pure classification model, not actual cleaning, washing methods, chemical or material guidance.

Selection changes alone do not move tag; assigning again moves to new basket, not duplicate. No per-item unassign control, reset clears all. Correct model based on exact first word, not fiber, staining, dye, quality or cleaning advice. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
