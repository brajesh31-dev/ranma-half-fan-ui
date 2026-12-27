# Troubleshooting Avatar Switch

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](avatar-switch.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than assignment alone. |
| Unexpected state | Two fictional fully clothed color states, native form values dark/red and accessory actual hex options. Change snapshots state even repeated dispatch, draw synchronizes both selects and color fills. Undo restores both state fields; reset defaults dark/gold and clears history. No real identity or transformation. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Authorized source illustration separate from strict package. |

Report revision, browser, viewport, exact action and expected/observed text using benign synthetic values only. [Testing](TESTING.md)
