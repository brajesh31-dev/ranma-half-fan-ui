# Laundry Sort: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Place default Red scarf in Red →1/4 SORTED,1/4 correctly matched. Choose Blue basket and Place same tag →1/4 sorted but0 correct. Restore Red →1 correct. Reset →0 assigned and correct. No actual household cleaning.

## Exact native interaction walkthrough

1. Click `#sort`. Expect `#summary` text = `1/4 SORTED`; `#progress` text = `1/4 correctly matched`.
2. Select `#basket` to `Blue`. Expect `#summary` text = `1/4 SORTED`.
3. Click `#sort`. Expect `#summary` text = `1/4 SORTED`; `#progress` text = `0/4 correctly matched`.
4. Select `#basket` to `Red`. Expect `#summary` text = `1/4 SORTED`.
5. Click `#sort`. Expect `#progress` text = `1/4 correctly matched`.
6. Click `#reset`. Expect `#summary` text = `0/4 SORTED`; `#progress` text = `0/4 correctly matched`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selection changes alone do not move tag; assigning again moves to new basket, not duplicate. No per-item unassign control, reset clears all. Correct model based on exact first word, not fiber, staining, dye, quality or cleaning advice. No export.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
