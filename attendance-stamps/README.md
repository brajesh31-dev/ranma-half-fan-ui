# Attendance Stamps

![Existing authorized source illustration](assets/attendance-stamps.webp)

Mark fictional club attendance with reversible present, absent and unmarked stamps and export the record.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Five fixed fictional names each cycle Unmarked→Present→Absent→Unmarked. Counts present/absent, summary number marked; Reset clears marks. Explicit local JSON export handler exists, fixture does not activate. Held source-only due fixed named runtime. No actual school/attendance record, tracking or communication.

Five stamp buttons and count summary.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](attendance-stamps.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#names` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#names` | `HTMLDivElement` |  |
| `#counts` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Held source-only due fixed named franchise values in exact runtime. No new strict package coordinate; existing authorized source/gallery unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.
