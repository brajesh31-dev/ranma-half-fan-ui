# Troubleshooting Tea Room Layout

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](tea-room-layout.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than assignment alone. |
| Unexpected state | Six decorative slots initially two cups and one paper card. Click writes chosen token (cup/card/empty), overwrites existing without adding count. Rotate shifts last to first, preserving counts. Clear empties all. No actual food/drink serving, order or reservation. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Authorized source illustration separate from strict package. |

Report revision, browser, viewport, exact action and expected/observed text using benign synthetic values only. [Testing](TESTING.md)
