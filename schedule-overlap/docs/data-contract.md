# Schedule Overlap: actual DOM state and data contract

[Implementation](../schedule-overlap.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#start` | input; type=time; value=09:30 | input: fictional start time |
| `#end` | input; type=time; value=10:30 | input: fictional end time |
| `#reset` | button; no declared attributes | click: restore native sample |

No native select options.

## Declared outputs

- `#summary` (span)
- `#schedule` (div)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three fixed fictional same-day intervals. Native start/end converted to integer minutes, require nonempty finite and end>start. Strict overlap computed when intersection has positive length, touching endpoints not conflict. Shows local labels and overlap intervals, native values only. Invalid clears schedule cards, sets result error but leaves previous summary. No real calendar, bookings, meeting availability or actual time planning.

## Edge behavior

Same-day strict interval only, no overnight or timezone. Empty/reversed/equal boundaries invalid. Touching endpoints not intersection. Actual model labels fictional; no appointment creation, conflict notifications or safety planning. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
