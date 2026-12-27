# Household Points: native DOM API

[Source](index.html) · [Runtime](household-points.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#category` | select; no declared attributes | read fictional category on Allocate |
| `#points` | input; type=number; min=1; max=30; value=5 | read whole model points |
| `#add` | button; no declared attributes | click: validate remaining then allocate |
| `#undo` | button; no declared attributes | click: restore prior object |

- `#category`: School (`School`), Household (`Household`), Festival (`Festival`)

Declared output nodes:

- `#summary` (span)
- `#ledger` (div)
- `#balance` (p)
- `#status` (p) role=status

Fictional 30-point allocation budget, starting School5 Household5 Festival0. Add reads selected category and number whole≥1 no greater than remaining. Valid saves snapshot then increases category. Remaining 30−sum; bars per category share of total30. Undo prior object. No real household money, budget advice, transaction or resource distribution.

Blank number becomes0 invalid; no fractional or above remaining allowed. Category read on Add, selection no allocation. Rejected edits do not push history. Undo restores snapshot not native inputs, no reset except reload. Fictional arithmetic only, no purchase, money or transfer.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
