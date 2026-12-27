# Paper Fan: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default100° ·7 RIBS. Set angle60, summary60° ·7. Set ribs3 →60° ·3 and three line nodes. Set angle160, count stays3. No actual fan produced.

## Exact native interaction walkthrough

1. Fill `#angle` to `60`. Expect `#summary` text = `60° · 7 RIBS`.
2. Fill `#ribs-count` to `3`. Expect `#summary` text = `60° · 3 RIBS`; `#ribs line` count = `3`.
3. Fill `#angle` to `160`. Expect `#summary` text = `160° · 3 RIBS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native angle/rib constraints expected, not standalone geometry validation; count includes endpoints, not intervals. Existing outerHTML export describes current original vector only; no output in review. Not physical fan assembly or real-world airflow guidance.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
