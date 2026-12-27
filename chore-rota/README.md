# Chore Rota

![Existing authorized source illustration](assets/chore-rota.webp)

Rotate assignments among fictional household members without duplicate tasks; undo the rotation or mark individual tasks complete.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Three fixed fictional participants and tasks, shift rotates task associations modulo three; completion Set tracks task name, not participant. Undo restores previous shift only; completion persists across rotate/undo. Clear completion resets done Set, not shift/history. Held named franchise runtime; no actual household allocation or people records.

Three text task association cards and global completion.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](chore-rota.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rota` | `HTMLDivElement` |  |
| `#rotate` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rota` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Held source-only due fixed named franchise values in exact runtime. No new strict package coordinate; existing authorized source/gallery unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.
