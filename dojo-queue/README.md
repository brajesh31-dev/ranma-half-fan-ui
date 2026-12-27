# Dojo Queue

![Existing authorized source illustration](assets/dojo-queue.webp)

Manage a first-in first-out fictional waiting line, call the next person, and undo the most recent call.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Two fixed fictional named queue entries; Join trims nonempty text and appends, duplicates allowed. Call shifts front into completion history; Undo prepends most recent called, not undo Join. Empty Call/Undo disabled appropriately; no reset except reload. Held runtime named franchise values; no actual people, waiting service or combat instruction.

Text ordered list and current next/count.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](dojo-queue.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=25 |
| `#join` | `HTMLButtonElement` |  |
| `#call` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#line` | `HTMLOListElement` |  |
| `#next` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Held source-only due fixed named franchise values in exact runtime. No new strict package coordinate; existing authorized source/gallery unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.
