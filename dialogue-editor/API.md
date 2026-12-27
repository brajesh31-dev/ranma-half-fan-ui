# Dialogue Editor: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Two fixed fictional speaker labels in exact runtime. Native lines rendered literal text, shape applied to scene dataset; swap exchanges line texts, labels remain. Summary combined JS string length, spaces included; empty allowed. Explicit local dialogue.txt handler uses fixed labels, not invoked. Held named runtime; no actual conversation/message or real records. New tests use neutral synthetic lines only.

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

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](dialogue-editor.js)
