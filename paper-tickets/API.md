# Paper Tickets: native DOM API

[Source](index.html) · [Runtime](paper-tickets.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#from` | select; no declared attributes | input: fictional starting label |
| `#to` | select; no declared attributes | input: fictional destination label |
| `#day` | input; type=date; value=2026-12-23 | input: sample date |
| `#swap` | button; no declared attributes | click: exchange labels |
| `#save` | button; no declared attributes | click: existing SVG request only |

- `#from`: Dojo (`Dojo`), School (`School`), Market (`Market`)
- `#to`: School (`School`), Dojo (`Dojo`), Market (`Market`)

Declared output nodes:

- `#summary` (span)
- `#ticket` (svg)
- `#route` (text)
- `#date` (text)
- `#status` (p) role=status

Native two fictional stop labels and date mirrored into existing decorative SVG. Same endpoints sets SAME STOP summary, otherwise MODEL TICKET. Download native disabled if same stop or missing date. Swap exchanges endpoints. Existing save serializes source SVG; not actual ticket, admission, travel route, entitlement, booking or currency.

Blank date does not change summary unless stops equal; disabled flag is actual download eligibility. Raw save handler assumes native disabled. Swap only alters two options, not selected date. Do not enable disabled button or interpret decorative ticket as valid credential. No export executed.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
