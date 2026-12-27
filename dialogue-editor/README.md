# Dialogue Editor

![Existing authorized source illustration](assets/dialogue-editor.webp)

Write two lines of harmless fictional dialogue, swap the speakers, adjust bubble shape, and export the exact screenplay.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Two fixed fictional speaker labels in exact runtime. Native lines rendered literal text, shape applied to scene dataset; swap exchanges line texts, labels remain. Summary combined JS string length, spaces included; empty allowed. Explicit local dialogue.txt handler uses fixed labels, not invoked. Held named runtime; no actual conversation/message or real records. New tests use neutral synthetic lines only.

Two decorative speech bubbles and total character text.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](dialogue-editor.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLTextAreaElement` | maxlength=100 |
| `#b` | `HTMLTextAreaElement` | maxlength=100 |
| `#shape` | `HTMLSelectElement` |  |
| `#swap` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#one` | `HTMLParagraphElement` |  |
| `#two` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Held source-only due fixed named franchise values in exact runtime. No new strict package coordinate; existing authorized source/gallery unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.
