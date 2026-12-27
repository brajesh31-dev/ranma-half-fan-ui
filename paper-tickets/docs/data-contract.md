# Paper Tickets: actual DOM state and data contract

[Implementation](../paper-tickets.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#from` | select; no declared attributes | input: fictional starting label |
| `#to` | select; no declared attributes | input: fictional destination label |
| `#day` | input; type=date; value=2026-12-23 | input: sample date |
| `#swap` | button; no declared attributes | click: exchange labels |
| `#save` | button; no declared attributes | click: existing SVG request only |

- `#from`: Dojo (`Dojo`), School (`School`), Market (`Market`)
- `#to`: School (`School`), Dojo (`Dojo`), Market (`Market`)

## Declared outputs

- `#summary` (span)
- `#ticket` (svg)
- `#route` (text)
- `#date` (text)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native two fictional stop labels and date mirrored into existing decorative SVG. Same endpoints sets SAME STOP summary, otherwise MODEL TICKET. Download native disabled if same stop or missing date. Swap exchanges endpoints. Existing save serializes source SVG; not actual ticket, admission, travel route, entitlement, booking or currency.

## Edge behavior

Blank date does not change summary unless stops equal; disabled flag is actual download eligibility. Raw save handler assumes native disabled. Swap only alters two options, not selected date. Do not enable disabled button or interpret decorative ticket as valid credential. No export executed.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
