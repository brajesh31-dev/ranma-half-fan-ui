# Tabletop Score: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Use first existing scoring control once: first score1,total1. Use other once:1 each, total2. Undo removes latest second point. Reset returns both0. Fixture uses neutral positional outcome, no new dialogue or named output assertion. No actual stakes or external records.

## Exact native interaction walkthrough

1. Click `#ranma`. Expect `#summary` text = `1 POINTS`; `#a` text = `1`.
2. Click `#akane`. Expect `#summary` text = `2 POINTS`; `#b` text = `1`.
3. Click `#undo`. Expect `#summary` text = `1 POINTS`; `#b` text = `0`.
4. Click `#reset`. Expect `#summary` text = `0 POINTS`; `#a` text = `0`; `#undo` disabled = `True`.
5. Click `#ranma`. Expect `#a` text = `1`; `#summary` text = `1 POINTS`.
6. Click `#ranma`. Expect `#a` text = `2`; `#summary` text = `2 POINTS`.
7. Click `#ranma`. Expect `#a` text = `3`; `#summary` text = `3 POINTS`.
8. Click `#ranma`. Expect `#a` text = `4`; `#summary` text = `4 POINTS`.
9. Click `#ranma`. Expect `#a` text = `5`; `#summary` text = `5 POINTS`.
10. Click `#ranma`. Expect `#a` text = `6`; `#summary` text = `6 POINTS`.
11. Click `#ranma`. Expect `#a` text = `7`; `#ranma` disabled = `True`; `#akane` disabled = `True`.
12. Click `#undo`. Expect `#a` text = `6`; `#ranma` disabled = `False`; `#akane` disabled = `False`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Winner equality exactly7, not win-by-two; normal UI disabled after winner, raw point callbacks rely on disabled flags. Undo can restore prior state and clears win if below7. No independent match record, randomization or payment. Held named runtime; no actual ticket or export.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
