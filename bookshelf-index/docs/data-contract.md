# Bookshelf Index: actual DOM state and data contract

[Implementation](../bookshelf-index.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#query` | input; type=search | input: title substring |
| `#order` | select; no declared attributes | change: title/pages sort |
| `#available` | input; type=checkbox | change: hide checked-out titles |
| `#reset` | button; no declared attributes | click: clear filters only |

- `#order`: Title (`title`), Pages (`pages`)

## Declared outputs

- `#summary` (span)
- `#books` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed fictional book labels/page counts. Set holds checked-out titles. Query lowercase literal substring of title, available-only hides checked-out, sort copy title localeCompare or ascending numeric pages. Check out/Return toggles label in Set. Clear filters resets query/sort/available only, not checkout Set. No actual library, books, loan, account or borrowing service.

## Edge behavior

Search untrimmed literal title substring, no pages match. Available only does not erase checkout status. Clearing filter restores default title order, not underlying model. Checkout no borrower data, due date or real tickets. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
