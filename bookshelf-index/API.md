# Bookshelf Index: native DOM API

[Source](index.html) · [Runtime](bookshelf-index.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#query` | input; type=search | input: title substring |
| `#order` | select; no declared attributes | change: title/pages sort |
| `#available` | input; type=checkbox | change: hide checked-out titles |
| `#reset` | button; no declared attributes | click: clear filters only |

- `#order`: Title (`title`), Pages (`pages`)

Declared output nodes:

- `#summary` (span)
- `#books` (div)
- `#status` (p) role=status

Four fixed fictional book labels/page counts. Set holds checked-out titles. Query lowercase literal substring of title, available-only hides checked-out, sort copy title localeCompare or ascending numeric pages. Check out/Return toggles label in Set. Clear filters resets query/sort/available only, not checkout Set. No actual library, books, loan, account or borrowing service.

Search untrimmed literal title substring, no pages match. Available only does not erase checkout status. Clearing filter restores default title order, not underlying model. Checkout no borrower data, due date or real tickets. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
