# Tile Mosaic: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

With default Red and symmetry enabled click first tile:2 PAINTED including opposite corner. Uncheck symmetry, paint second tile:3. Erase first:2. Undo restores3. Clear0, Undo3. No physical mosaic procedure.

## Exact native interaction walkthrough

1. Click `#tiles button:first-child`. Expect `#summary` text = `2 PAINTED`; `#tiles button:last-child` attribute = `1`.
2. Click `#sym`. Expect `#summary` text = `2 PAINTED`.
3. Click `#tiles button:nth-child(2)`. Expect `#summary` text = `3 PAINTED`.
4. Select `#color` to `0`. Expect `#summary` text = `3 PAINTED`.
5. Click `#tiles button:first-child`. Expect `#summary` text = `2 PAINTED`.
6. Click `#undo`. Expect `#summary` text = `3 PAINTED`.
7. Click `#reset`. Expect `#summary` text = `0 PAINTED`.
8. Click `#undo`. Expect `#summary` text = `3 PAINTED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Changing symmetry does not retroactively transform existing cells. Each click (including same color) records history; Clear empty also creates history. Undo restores array only, not selected color/sym flag. Native disabled guards empty Undo. Decorative local board, no export.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
