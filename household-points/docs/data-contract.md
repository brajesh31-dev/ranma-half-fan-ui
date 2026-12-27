# Household Points: actual DOM state and data contract

[Implementation](../household-points.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#category` | select; no declared attributes | read fictional category on Allocate |
| `#points` | input; type=number; min=1; max=30; value=5 | read whole model points |
| `#add` | button; no declared attributes | click: validate remaining then allocate |
| `#undo` | button; no declared attributes | click: restore prior object |

- `#category`: School (`School`), Household (`Household`), Festival (`Festival`)

## Declared outputs

- `#summary` (span)
- `#ledger` (div)
- `#balance` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fictional 30-point allocation budget, starting School5 Household5 Festival0. Add reads selected category and number whole≥1 no greater than remaining. Valid saves snapshot then increases category. Remaining 30−sum; bars per category share of total30. Undo prior object. No real household money, budget advice, transaction or resource distribution.

## Edge behavior

Blank number becomes0 invalid; no fractional or above remaining allowed. Category read on Add, selection no allocation. Rejected edits do not push history. Undo restores snapshot not native inputs, no reset except reload. Fictional arithmetic only, no purchase, money or transfer.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
