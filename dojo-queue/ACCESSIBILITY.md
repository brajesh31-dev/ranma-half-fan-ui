# Accessibility: Dojo Queue

Native name, Join/Call/Undo; track count and order without repeating source names. Newly entered sample name is neutral.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=25 |
| `#join` | `HTMLButtonElement` |  |
| `#call` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from status and not necessarily automatically announced. Review focus after redraw, readable label/outputs, 930/390/320 CSS pixels, zoom and reduced motion. Review criteria are not full compliance certification.

[Markup](index.html) · [CSS](dojo-queue.css) · [Testing](TESTING.md)
