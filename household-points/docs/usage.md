# Household Points: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default Add5 →15/30 ALLOCATED and15 points left. Set request16, reject; summary unchanged and validation text. Undo restores10/30 and20 left. No real spending.

## Exact native interaction walkthrough

1. Click `#add`. Expect `#summary` text = `15/30 ALLOCATED`; `#balance` text = `15 points left`.
2. Fill `#points` to `16`. Expect `#summary` text = `15/30 ALLOCATED`.
3. Click `#add`. Expect `#summary` text = `15/30 ALLOCATED`; `#status` text = `Choose whole points within the remaining budget.`.
4. Click `#undo`. Expect `#summary` text = `10/30 ALLOCATED`; `#balance` text = `20 points left`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank number becomes0 invalid; no fractional or above remaining allowed. Category read on Add, selection no allocation. Rejected edits do not push history. Undo restores snapshot not native inputs, no reset except reload. Fictional arithmetic only, no purchase, money or transfer.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
