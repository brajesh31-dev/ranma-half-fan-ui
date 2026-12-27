# Festival Pennant: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default5 flags. Set count8 →8 FLAGS, eight path elements. Choose Indigo accent; first path fill changes, second remains gold. Set count3. No file exported or actual banner created.

## Exact native interaction walkthrough

1. Fill `#count` to `8`. Expect `#summary` text = `8 FLAGS`; `#pennants path` count = `8`.
2. Select `#accent` to `#304f79`. Expect `#pennants path:first-child` attribute = `#304f79`; `#pennants path:nth-child(2)` attribute = `#d4b16e`.
3. Fill `#count` to `3`. Expect `#summary` text = `3 FLAGS`; `#pennants path` count = `3`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Accent affects only alternating even indices; summary unchanged for palette edit. Count is decorative path nodes, not all SVG children. Existing download would serialize current SVG outerHTML, no new raster or source artwork delivered. Not physical design or invitation.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
