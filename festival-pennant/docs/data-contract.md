# Festival Pennant: actual DOM state and data contract

[Implementation](../festival-pennant.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#count` | input; type=range; min=3; max=9; value=5 | input: decorative flag count |
| `#accent` | select; no declared attributes | input: alternating palette choice |
| `#save` | button; no declared attributes | click: existing local SVG request |

- `#accent`: Red (`#a63d35`), Indigo (`#304f79`)

## Declared outputs

- `#summary` (span)
- `#flags` (svg)
- `#pennants` (g)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native count3–9 rebuilds n decorative path flags with alternating fill: even index selected accent, odd fixed gold. Positions and sag toy SVG geometry, no physical flag dimensions, equipment, rigging or fabrication guidance. Summary count n, existing export serializes current original SVG only, not actual event invitation or art creation.

## Edge behavior

Accent affects only alternating even indices; summary unchanged for palette edit. Count is decorative path nodes, not all SVG children. Existing download would serialize current SVG outerHTML, no new raster or source artwork delivered. Not physical design or invitation.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
