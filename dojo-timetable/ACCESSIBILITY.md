# Accessibility: Dojo Timetable

Native hour/session labels; generated Release buttons named hour, disabled open. Redraw can lose focus. Count is model reservations only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hour` | `HTMLSelectElement` |  |
| `#session` | `HTMLInputElement` | maxlength=30 |
| `#reserve` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#schedule` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary separate from status and not necessarily automatically announced. Review focus after redraw, readable label/outputs, 930/390/320 CSS pixels, zoom and reduced motion. Review criteria are not full compliance certification.

[Markup](index.html) · [CSS](dojo-timetable.css) · [Testing](TESTING.md)
