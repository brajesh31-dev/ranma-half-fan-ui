# Memory Cards

![Existing authorized source illustration](assets/memory-cards.webp)

Reveal pairs of fictional manga symbols, retain matched cards, and count attempts; a deterministic sample board supports reproducible play.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Eight fixed symbol-word cards, second distinct reveal counts attempt. Matched pair visible disabled; mismatch locks all until Hide. Single reveal cannot be hidden; Restart resets attempts/open/matched while keeping fixed deck. Benign local puzzle.

Text cards and matched/attempt summary.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](memory-cards.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#hide` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Proposed strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; actual publication pending, public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ranma-memory-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.
