# Recipe Card Math: actual DOM state and data contract

[Implementation](../recipe-card-math.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#servings` | input; type=range; min=1; max=12; value=4 | input: scale toy paper tokens |
| `#reset` | button; no declared attributes | click: set native range to2 |
| `#save` | button; no declared attributes | click: existing local JSON request |

No native select options.

## Declared outputs

- `#summary` (span)
- `#ingredients` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed fictional paper token quantities with sample denominator2:120,30,80. Native servings1–12 scales each category q*n/2, renders three labeled cards and model servings summary. Default4, reset explicitly sets2 rather than initial4. Existing save serializes paper-name/units rows only. This is toy paper-token arithmetic, not actual cooking, quantities of food, nutrition or ingredients guidance.

## Edge behavior

Reset differs from reload: reset2 versus initial4. Each native input update replaces rows; no aggregate total or rounding beyond displayed toy arithmetic. Export calls draw and requests current local JSON, never executed. No portion guidance or recipe for real food.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
