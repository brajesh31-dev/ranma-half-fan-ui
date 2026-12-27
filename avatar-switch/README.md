# Avatar Switch

![Existing authorized source illustration](assets/avatar-switch.webp)

Switch between two fully clothed fictional cartoon color avatars and customize their accessory tone with reversible changes.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Two fictional fully clothed color states, native form values dark/red and accessory actual hex options. Change snapshots state even repeated dispatch, draw synchronizes both selects and color fills. Undo restores both state fields; reset defaults dark/gold and clears history. No real identity or transformation.

Generic illustrated hair/ribbon color layers, caption separate.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](avatar-switch.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#form` | `HTMLSelectElement` |  |
| `#accessory` | `HTMLSelectElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hair` | `SVGPathElement` |  |
| `#ribbon` | `SVGRectElement` |  |
| `#caption` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Proposed strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; actual publication pending, public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ranma-avatar-switch@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.
