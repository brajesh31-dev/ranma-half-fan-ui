# Accessibility: Dialogue Editor

Textarea labels and preview; shape not communication status. Avoid copying fixed names to new source docs; use input and summary for verification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLTextAreaElement` | maxlength=100 |
| `#b` | `HTMLTextAreaElement` | maxlength=100 |
| `#shape` | `HTMLSelectElement` |  |
| `#swap` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from status and not necessarily automatically announced. Review focus after redraw, readable label/outputs, 930/390/320 CSS pixels, zoom and reduced motion. Review criteria are not full compliance certification.

[Markup](index.html) · [CSS](dialogue-editor.css) · [Testing](TESTING.md)
