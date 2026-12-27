# Paper Noughts: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

From blank click cells1,4,2,5,3 sequentially. X wins at fifth turn; all cells disabled. Undo restores four turns with X to move and nonwinning empties available. Restart returns0 TURNS.

## Exact native interaction walkthrough

1. Click `#board button:nth-child(1)`. Expect `#result` text = `O to move`.
2. Click `#board button:nth-child(4)`. Expect `#result` text = `X to move`.
3. Click `#board button:nth-child(2)`. Expect `#summary` text = `3 TURNS`.
4. Click `#board button:nth-child(5)`. Expect `#summary` text = `4 TURNS`.
5. Click `#board button:nth-child(3)`. Expect `#result` text = `X wins`; `#summary` text = `5 TURNS`; `#board button:disabled` count = `9`.
6. Click `#undo`. Expect `#result` text = `X to move`; `#summary` text = `4 TURNS`.
7. Click `#reset`. Expect `#summary` text = `0 TURNS`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Raw click handler relies on native disabled for occupied/won states; do not bypass. Winning line choice uses first array match; Undo after win can reopen game. Reset no history. Turn count is accepted moves not all clicks. No download.

This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
