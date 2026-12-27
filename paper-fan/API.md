# Paper Fan: native DOM API

[Source](index.html) · [Runtime](paper-fan.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#angle` | input; type=range; min=20; max=160; step=10; value=100 | input: toy opening parameter |
| `#ribs-count` | input; type=range; min=3; max=11; value=7 | input: decorative line count |
| `#save` | button; no declared attributes | click: existing local SVG request |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#fan` (svg)
- `#paper` (path)
- `#ribs` (g)
- `#status` (p) role=status

Native angle20–160 step10 and ribs-count3–11. Original abstract SVG fan outline arc and radial lines updated; n evenly spaced model lines including endpoints. Summary chosen angle and rib count. Toy decorative geometry only, not folding procedure, material construction, physical angles or fabrication. Existing local SVG download not executed.

Native angle/rib constraints expected, not standalone geometry validation; count includes endpoints, not intervals. Existing outerHTML export describes current original vector only; no output in review. Not physical fan assembly or real-world airflow guidance.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
