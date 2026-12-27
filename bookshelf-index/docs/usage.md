# Bookshelf Index: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Select page sort, first Club Notebook18 pages. Check out first; with Available off rows still4, first button now Return. Enable Available only →3 rows; Clear filters →4 rows, checkout preserved. Return original title. No real loan.

## Exact native interaction walkthrough

1. Select `#order` to `pages`. Expect `#books .card:first-child h3` text = `Club Notebook`.
2. Click `#books .card:first-child button`. Expect `#books .card:first-child button` text = `Return Club Notebook`; `#summary` text = `4 BOOKS`.
3. Click `#available`. Expect `#summary` text = `3 BOOKS`.
4. Click `#reset`. Expect `#summary` text = `4 BOOKS`; `#books .card:first-child button` text = `Return Club Notebook`.
5. Click `#books .card:first-child button`. Expect `#books .card:first-child button` text = `Check out Club Notebook`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Search untrimmed literal title substring, no pages match. Available only does not erase checkout status. Clearing filter restores default title order, not underlying model. Checkout no borrower data, due date or real tickets. No export.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
