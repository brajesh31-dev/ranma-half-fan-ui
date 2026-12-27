# Tabletop Score: native DOM API

[Source](index.html) · [Runtime](tabletop-score.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#ranma` | button; no declared attributes | click: first legacy source score button |
| `#akane` | button; no declared attributes | click: second legacy source score button |
| `#undo` | button; no declared attributes | click: remove latest local point |
| `#reset` | button; no declared attributes | click: empty score history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#a` (strong)
- `#b` (strong)
- `#winner` (p)
- `#history` (ol)
- `#status` (p) role=status

Private history of point entries for two fixed named franchise labels embedded in original runtime. Each native score button adds one to respective label; counts computed from history, first score exactly7 determines winner and disables both scoring controls. Undo pops latest point, can reopen game. Reset empties history. Summary total POINTS. This held source-gallery-only; no wagering, real competitors, betting or scoring service.

Winner equality exactly7, not win-by-two; normal UI disabled after winner, raw point callbacks rely on disabled flags. Undo can restore prior state and clears win if below7. No independent match record, randomization or payment. Held named runtime; no actual ticket or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
