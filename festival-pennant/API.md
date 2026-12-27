# Festival Pennant: native DOM API

[Source](index.html) · [Runtime](festival-pennant.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#count` | input; type=range; min=3; max=9; value=5 | input: decorative flag count |
| `#accent` | select; no declared attributes | input: alternating palette choice |
| `#save` | button; no declared attributes | click: existing local SVG request |

- `#accent`: Red (`#a63d35`), Indigo (`#304f79`)

Declared output nodes:

- `#summary` (span)
- `#flags` (svg)
- `#pennants` (g)
- `#status` (p) role=status

Native count3–9 rebuilds n decorative path flags with alternating fill: even index selected accent, odd fixed gold. Positions and sag toy SVG geometry, no physical flag dimensions, equipment, rigging or fabrication guidance. Summary count n, existing export serializes current original SVG only, not actual event invitation or art creation.

Accent affects only alternating even indices; summary unchanged for palette edit. Count is decorative path nodes, not all SVG children. Existing download would serialize current SVG outerHTML, no new raster or source artwork delivered. Not physical design or invitation.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
