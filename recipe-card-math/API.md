# Recipe Card Math: native DOM API

[Source](index.html) · [Runtime](recipe-card-math.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#servings` | input; type=range; min=1; max=12; value=4 | input: scale toy paper tokens |
| `#reset` | button; no declared attributes | click: set native range to2 |
| `#save` | button; no declared attributes | click: existing local JSON request |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#ingredients` (div)
- `#status` (p) role=status

Fixed fictional paper token quantities with sample denominator2:120,30,80. Native servings1–12 scales each category q*n/2, renders three labeled cards and model servings summary. Default4, reset explicitly sets2 rather than initial4. Existing save serializes paper-name/units rows only. This is toy paper-token arithmetic, not actual cooking, quantities of food, nutrition or ingredients guidance.

Reset differs from reload: reset2 versus initial4. Each native input update replaces rows; no aggregate total or rounding beyond displayed toy arithmetic. Export calls draw and requests current local JSON, never executed. No portion guidance or recipe for real food.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
