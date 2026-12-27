# School Notices

![Existing authorized source illustration](assets/school-notices.webp)

Create fictional school notices with category filtering and actual priority pinning, removing items with undo.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

One initial local fictional notice. Post trimmed nonempty text with category, duplicate allowed, monotonic ID. Pin toggles state, sort pinned first then ID among filtered rows. Remove stores exact record, Undo restores latest removed only, including pin/category, not undo post/pin. Summary visible filtered count. No actual publication/communication/school records.

Category and notice text cards with pin and removal controls.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](school-notices.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#text` | `HTMLInputElement` | maxlength=65 |
| `#category` | `HTMLSelectElement` |  |
| `#post` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#notices` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#notices` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-school-notices@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ranma-half-fan-ui/releases/download/school-notices-v0.1.0/brajesh31-dev-ranma-school-notices-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
