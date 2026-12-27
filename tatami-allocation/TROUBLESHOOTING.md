# Troubleshooting Tatami Allocation

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](tatami-allocation.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than assignment alone. |
| Unexpected state | Four decorative paper tags and two room choices cap two each; one tag initially Unassigned (not selectable as destination). Moving same tag to current room no-op, full destination rejected without snapshot. Accepted move replaces tag location and snapshots map; Undo restores. No actual rooms, people, martial arts or capacity planning. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Authorized source illustration separate from strict package. |

Report revision, browser, viewport, exact action and expected/observed text using benign synthetic values only. [Testing](TESTING.md)
