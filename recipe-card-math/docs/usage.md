# Recipe Card Math: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default4 MODEL SERVINGS and three paper-token rows. Set1, first row60 model units. Set3, first row180 model units. Restore two servings:2 and first row120 model units. No practical recipe or export executed.

## Exact native interaction walkthrough

1. Fill `#servings` to `1`. Expect `#summary` text = `1 MODEL SERVINGS`; `#ingredients .card:first-child` text = `Paper flour tokens · 60 model units`.
2. Fill `#servings` to `3`. Expect `#summary` text = `3 MODEL SERVINGS`; `#ingredients .card:first-child` text = `Paper flour tokens · 180 model units`.
3. Click `#reset`. Expect `#summary` text = `2 MODEL SERVINGS`; `#servings` value = `2`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Reset differs from reload: reset2 versus initial4. Each native input update replaces rows; no aggregate total or rounding beyond displayed toy arithmetic. Export calls draw and requests current local JSON, never executed. No portion guidance or recipe for real food.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
