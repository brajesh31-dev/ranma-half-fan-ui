# Household Diary: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Enter Paper note and neutral body Small card. Add entry, count1. Edit it, title Revised card then Save edit keeps count1. Remove count0, Undo restores1 with revised text. No personal diary or file export.

## Exact native interaction walkthrough

1. Fill `#title` to `Paper note`. Expect `#summary` text = `0 ENTRIES`.
2. Fill `#body` to `Small card.`. Expect `#summary` text = `0 ENTRIES`.
3. Click `#save`. Expect `#summary` text = `1 ENTRIES`; `#entries .card h3` text = `Paper note`.
4. Click `#entries .card button:first-of-type`. Expect `#save` text = `Save edit`.
5. Fill `#title` to `Revised card`. Expect `#save` text = `Save edit`.
6. Click `#save`. Expect `#summary` text = `1 ENTRIES`; `#entries .card h3` text = `Revised card`; `#save` text = `Add entry`.
7. Click `#entries .card button:nth-of-type(2)`. Expect `#summary` text = `0 ENTRIES`.
8. Click `#undo`. Expect `#summary` text = `1 ENTRIES`; `#entries .card h3` text = `Revised card`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Title/body trim and both required. Add fields remain after save. Remove editing entry clears mode, fields remain. Undo restores removed object at end without changing edit selection, ID not reused. Existing optional JSON export contains local entered text, no actual output created; keep only neutral examples.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
