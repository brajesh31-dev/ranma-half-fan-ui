# Paper Fan: actual DOM state and data contract

[Implementation](../paper-fan.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#angle` | input; type=range; min=20; max=160; step=10; value=100 | input: toy opening parameter |
| `#ribs-count` | input; type=range; min=3; max=11; value=7 | input: decorative line count |
| `#save` | button; no declared attributes | click: existing local SVG request |

No native select options.

## Declared outputs

- `#summary` (span)
- `#fan` (svg)
- `#paper` (path)
- `#ribs` (g)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native angle20–160 step10 and ribs-count3–11. Original abstract SVG fan outline arc and radial lines updated; n evenly spaced model lines including endpoints. Summary chosen angle and rib count. Toy decorative geometry only, not folding procedure, material construction, physical angles or fabrication. Existing local SVG download not executed.

## Edge behavior

Native angle/rib constraints expected, not standalone geometry validation; count includes endpoints, not intervals. Existing outerHTML export describes current original vector only; no output in review. Not physical fan assembly or real-world airflow guidance.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
