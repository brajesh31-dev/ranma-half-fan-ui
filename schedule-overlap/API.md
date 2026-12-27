# Schedule Overlap: native DOM API

[Source](index.html) · [Runtime](schedule-overlap.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#start` | input; type=time; value=09:30 | input: fictional start time |
| `#end` | input; type=time; value=10:30 | input: fictional end time |
| `#reset` | button; no declared attributes | click: restore native sample |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#schedule` (div)
- `#result` (p)
- `#status` (p) role=status

Three fixed fictional same-day intervals. Native start/end converted to integer minutes, require nonempty finite and end>start. Strict overlap computed when intersection has positive length, touching endpoints not conflict. Shows local labels and overlap intervals, native values only. Invalid clears schedule cards, sets result error but leaves previous summary. No real calendar, bookings, meeting availability or actual time planning.

Same-day strict interval only, no overnight or timezone. Empty/reversed/equal boundaries invalid. Touching endpoints not intersection. Actual model labels fictional; no appointment creation, conflict notifications or safety planning. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
