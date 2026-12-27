# Troubleshooting Dojo Timetable

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](dojo-timetable.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than assignment alone. |
| Unexpected state | Five fixed invented hours; 09:00 initially occupied. Reserve selected hour requires trimmed nonempty session and rejects already occupied hour, no overwrite. Release deletes selected occupied key; Clear removes all including initial sample. Status may remain stale after release/clear. No actual facility, reservation, combat training or scheduling. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Authorized source illustration separate from strict package. |

Report revision, browser, viewport, exact action and expected/observed text using benign synthetic values only. [Testing](TESTING.md)
