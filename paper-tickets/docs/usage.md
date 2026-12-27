# Paper Tickets: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Choose same fictional destination as initial from: SAME STOP and Save disabled. Choose different destination: MODEL TICKET, Save enabled when date present. Clear date: summary still MODEL TICKET but Save disabled. Swap endpoints leaves disabled until date restored. No file created.

## Exact native interaction walkthrough

1. Select `#to` to `Dojo`. Expect `#summary` text = `SAME STOP`; `#save` disabled = `True`.
2. Select `#to` to `Market`. Expect `#summary` text = `MODEL TICKET`; `#save` disabled = `False`.
3. Fill `#day` to ``. Expect `#summary` text = `MODEL TICKET`; `#save` disabled = `True`.
4. Click `#swap`. Expect `#route` text = `Market → Dojo`; `#save` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank date does not change summary unless stops equal; disabled flag is actual download eligibility. Raw save handler assumes native disabled. Swap only alters two options, not selected date. Do not enable disabled button or interpret decorative ticket as valid credential. No export executed.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
