# Schedule Overlap: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default one toy slot intersection with Study and Tea room:2 CONFLICTS. Set start10:00 then end10:15, touching endpoints gives0. Set end09:00, invalid clears rows; summary previous0 remains. Reset restores sample2. No real scheduling.

## Exact native interaction walkthrough

1. Fill `#start` to `10:00`. Expect `#summary` text = `1 CONFLICTS`.
2. Fill `#end` to `10:15`. Expect `#summary` text = `0 CONFLICTS`; `#result` text = `No overlaps`.
3. Fill `#end` to `09:00`. Expect `#result` text = `End must follow start.`; `#summary` text = `0 CONFLICTS`; `#schedule .card` count = `0`.
4. Click `#reset`. Expect `#summary` text = `2 CONFLICTS`; `#schedule .card` count = `3`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Same-day strict interval only, no overnight or timezone. Empty/reversed/equal boundaries invalid. Touching endpoints not intersection. Actual model labels fictional; no appointment creation, conflict notifications or safety planning. No export.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
