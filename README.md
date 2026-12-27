# Ranma ½ (2024) – Unofficial Fan UI

25 independent functional dojo life and school-life instruments. Inspired by Ranma ½ Season 3, ranked #1 on the [December 20 Anime Trending chart](https://www.animetrending.com/charts/top-anime/2026-12-20/). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not martial-arts or medical advice.

![Existing original paper dojo diary cover](art/dojo-cover.webp)

[Live source gallery](https://brajesh31-dev.github.io/ranma-half-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 independent native controls · 26 existing illustrations · fictional local models · zero runtime dependencies.** Ink-red, deep indigo and ivory paper panels pair textured illustrations with actual editable native model state. Use invented records only: no actual records, booking, martial-arts guidance, medicine, navigation or targeting.

## Contents

- [Run locally](#run-locally)
- [Components](#components)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Architecture](#architecture)
- [Strict distribution](#strict-distribution)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance](#governance)

## Run locally

Serve complete authorized source over loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. Filter and search the original chapter cards, select Try to load a standalone page in a same-origin preview, or open its independent link. Filtering changes visible cards, not the chapter model; changing preview document or reloading initializes local state. Native runtime requires no account or external service.

The actual gallery categories:

- Dojo records: 5 controls.
- Household records: 5 controls.
- Design desk: 7 controls.
- School life: 2 controls.
- Story desk: 2 controls.
- Puzzle room: 4 controls.

## Components

All source pages and 26 existing illustration references are preserved. 20 individual original-code GitHub versions and the umbrella have been verified; Attendance Stamps, Chore Rota, Dialogue Editor, Dojo Queue and Tabletop Score remain source-only due named data.

| Group | Chapter and source art | Functional model | Verified GitHub strict v0.1.0 |
|---|---|---|---|
| Dojo records | ![Existing Dojo Timetable illustration](dojo-timetable/assets/dojo-timetable.webp) [Dojo Timetable](dojo-timetable/) | Reserve fictional dojo room sessions in a day timetable, rejecting occupied time slots and allowing release. | @brajesh31-dev/ranma-dojo-timetable@0.1.0 (GitHub verified) |
| Dojo records | ![Existing Tatami Allocation illustration](tatami-allocation/assets/tatami-allocation.webp) [Tatami Allocation](tatami-allocation/) | Allocate fictional paper room tags to two rooms within their individual capacity limits; move tags reversibly. | @brajesh31-dev/ranma-tatami-allocation@0.1.0 (GitHub verified) |
| Dojo records | ![Existing Dojo Queue illustration](dojo-queue/assets/dojo-queue.webp) [Dojo Queue](dojo-queue/) | Manage a first-in first-out fictional waiting line, call the next person, and undo the most recent call. | Source-only (named runtime) |
| Dojo records | ![Existing Attendance Stamps illustration](attendance-stamps/assets/attendance-stamps.webp) [Attendance Stamps](attendance-stamps/) | Mark fictional club attendance with reversible present, absent and unmarked stamps and export the record. | Source-only (named runtime) |
| Household records | ![Existing Chore Rota illustration](chore-rota/assets/chore-rota.webp) [Chore Rota](chore-rota/) | Rotate assignments among fictional household members without duplicate tasks; undo the rotation or mark individual tasks complete. | Source-only (named runtime) |
| Design desk | ![Existing Costume Palette illustration](costume-palette/assets/costume-palette.webp) [Costume Palette](costume-palette/) | Set two garment colors on an original model, compare color values and download the actual SVG design. | @brajesh31-dev/ranma-costume-palette@0.1.0 (GitHub verified) |
| Design desk | ![Existing Fabric Repeat illustration](fabric-repeat/assets/fabric-repeat.webp) [Fabric Repeat](fabric-repeat/) | Draw a repeating fabric motif using shape, spacing and rotation, and export the precise pattern SVG. | @brajesh31-dev/ranma-fabric-repeat@0.1.0 (GitHub verified) |
| Design desk | ![Existing Avatar Switch illustration](avatar-switch/assets/avatar-switch.webp) [Avatar Switch](avatar-switch/) | Switch between two fully clothed fictional cartoon color avatars and customize their accessory tone with reversible changes. | @brajesh31-dev/ranma-avatar-switch@0.1.0 (GitHub verified) |
| Design desk | ![Existing Umbrella Canopy illustration](umbrella-canopy/assets/umbrella-canopy.webp) [Umbrella Canopy](umbrella-canopy/) | Alter a decorative umbrella diagram using canopy segments and alternating colors; export the exact design. | @brajesh31-dev/ranma-umbrella-canopy@0.1.0 (GitHub verified) |
| Household records | ![Existing Tea Room Layout illustration](tea-room-layout/assets/tea-room-layout.webp) [Tea Room Layout](tea-room-layout/) | Place decorative tea-room cups and paper tokens on a six-slot tray and rotate the full layout without losing pieces. | @brajesh31-dev/ranma-tea-room-layout@0.1.0 (GitHub verified) |
| School life | ![Existing School Notices illustration](school-notices/assets/school-notices.webp) [School Notices](school-notices/) | Create fictional school notices with category filtering and actual priority pinning, removing items with undo. | @brajesh31-dev/ranma-school-notices@0.1.0 (GitHub verified) |
| Story desk | ![Existing Dialogue Editor illustration](dialogue-editor/assets/dialogue-editor.webp) [Dialogue Editor](dialogue-editor/) | Swap text between fixed speaker slots; adjust bubble shape and preview harmless invented text (held source-only). | Source-only (named runtime) |
| Puzzle room | ![Existing Memory Cards illustration](memory-cards/assets/memory-cards.webp) [Memory Cards](memory-cards/) | Reveal pairs of fictional manga symbols, retain matched cards, and count attempts; a deterministic sample board supports reproducible play. | @brajesh31-dev/ranma-memory-cards@0.1.0 (GitHub verified) |
| Puzzle room | ![Existing Tile Mosaic illustration](tile-mosaic/assets/tile-mosaic.webp) [Tile Mosaic](tile-mosaic/) | Paint a 4×4 decorative mosaic in a selected color with rotational symmetry; undo a complete operation. | @brajesh31-dev/ranma-tile-mosaic@0.1.0 (GitHub verified) |
| Puzzle room | ![Existing Paper Noughts illustration](paper-noughts/assets/paper-noughts.webp) [Paper Noughts](paper-noughts/) | Play two-player local tic-tac-toe on a paper board with winning-line detection, draw recognition and undo. | @brajesh31-dev/ranma-paper-noughts@0.1.0 (GitHub verified) |
| Household records | ![Existing Household Points illustration](household-points/assets/household-points.webp) [Household Points](household-points/) | Allocate fictional household points to three categories, prevent overspending, and undo a whole allocation. | @brajesh31-dev/ranma-household-points@0.1.0 (GitHub verified) |
| Household records | ![Existing Recipe Card Math illustration](recipe-card-math/assets/recipe-card-math.webp) [Recipe Card Math](recipe-card-math/) | Proportional model paper-token arithmetic, not cooking or nutrition. | @brajesh31-dev/ranma-recipe-card-math@0.1.0 (GitHub verified) |
| Dojo records | ![Existing Schedule Overlap illustration](schedule-overlap/assets/schedule-overlap.webp) [Schedule Overlap](schedule-overlap/) | Check a fictional appointment range against existing activities and display genuine overlap intervals. | @brajesh31-dev/ranma-schedule-overlap@0.1.0 (GitHub verified) |
| Design desk | ![Existing Paper Tickets illustration](paper-tickets/assets/paper-tickets.webp) [Paper Tickets](paper-tickets/) | Decorative fictional label and date preview; same-stop validation, no actual travel ticket. | @brajesh31-dev/ranma-paper-tickets@0.1.0 (GitHub verified) |
| Household records | ![Existing Laundry Sort illustration](laundry-sort/assets/laundry-sort.webp) [Laundry Sort](laundry-sort/) | Sort fictional fabric tags into matching baskets, report correct placements, and restore the sample. | @brajesh31-dev/ranma-laundry-sort@0.1.0 (GitHub verified) |
| Puzzle room | ![Existing Tabletop Score illustration](tabletop-score/assets/tabletop-score.webp) [Tabletop Score](tabletop-score/) | Keep reversible score for a fictional tabletop game, with a seven-point win condition and an actual event log. | Source-only (named runtime) |
| School life | ![Existing Bookshelf Index illustration](bookshelf-index/assets/bookshelf-index.webp) [Bookshelf Index](bookshelf-index/) | Browse fictional school books with a title filter and actual page-count sorting; mark a book as checked out or returned. | @brajesh31-dev/ranma-bookshelf-index@0.1.0 (GitHub verified) |
| Design desk | ![Existing Festival Pennant illustration](festival-pennant/assets/festival-pennant.webp) [Festival Pennant](festival-pennant/) | Design a row of fictional festival pennants, vary accent color and number of flags, and download the actual vector artwork. | @brajesh31-dev/ranma-festival-pennant@0.1.0 (GitHub verified) |
| Design desk | ![Existing Paper Fan illustration](paper-fan/assets/paper-fan.webp) [Paper Fan](paper-fan/) | Open a decorative paper fan in a geometric model, changing the angle and number of ribs; export the actual SVG. | @brajesh31-dev/ranma-paper-fan@0.1.0 (GitHub verified) |
| Story desk | ![Existing Household Diary illustration](household-diary/assets/household-diary.webp) [Household Diary](household-diary/) | Create and edit fictional diary entries, remove and restore them, then export current entries as structured text. | @brajesh31-dev/ranma-household-diary@0.1.0 (GitHub verified) |

## Worked chapter recipes

Expected synthetic native actions from actual source/test logic, not a newly observed browser pass. No actual files exported, communications, bookings, personal record processing or sound generation in this audit.

### Dojo Timetable

**Try:** Reserve default mock slot twice and release occupied 08:00.

**Expected:** 2/5 RESERVED, duplicate warning, then 1/5 RESERVED.

**Model boundary:** One time slot per local reservation, no actual room booking or martial-arts instruction. See [source page](dojo-timetable/index.html), [runtime](dojo-timetable/dojo-timetable.js) and [style](dojo-timetable/dojo-timetable.css).

### Tatami Allocation

**Try:** Select Green tag, West, Move; then East, Move; Undo.

**Expected:** Full room warning; 4/4 ALLOCATED then 3/4 ALLOCATED.

**Model boundary:** Paper-tag capacity only; rejected allocation leaves model unchanged, accepted move snapshot undo. See [source page](tatami-allocation/index.html), [runtime](tatami-allocation/tatami-allocation.js) and [style](tatami-allocation/tatami-allocation.css).

### Dojo Queue

**Try:** Join initial sample, Call, Undo.

**Expected:** 3 WAITING; next item changes, then restored.

**Model boundary:** FIFO local named queue; Undo restores recent call, not actual appointment. Held named runtime. See [source page](dojo-queue/index.html), [runtime](dojo-queue/dojo-queue.js) and [style](dojo-queue/dojo-queue.css).

### Attendance Stamps

**Try:** Cycle a single sample row twice, then once more.

**Expected:** 1 present, then 1 absent, then Unmarked.

**Model boundary:** Three-state cycle rather than per-row history Undo; held named runtime. No real attendance record. See [source page](attendance-stamps/index.html), [runtime](attendance-stamps/attendance-stamps.js) and [style](attendance-stamps/attendance-stamps.css).

### Chore Rota

**Try:** Check Sweep room, Rotate then Undo.

**Expected:** Check remains on task under changed assignment, then moves back.

**Model boundary:** Completion belongs to task, not assigned key; Undo rotates back only. Held named runtime. See [source page](chore-rota/index.html), [runtime](chore-rota/chore-rota.js) and [style](chore-rota/chore-rota.css).

### Costume Palette

**Try:** Set cloth #0000ff, Swap.

**Expected:** Trim fill becomes #0000ff.

**Model boundary:** Two independent decorative fills; no actual artwork download or garment construction. See [source page](costume-palette/index.html), [runtime](costume-palette/costume-palette.js) and [style](costume-palette/costume-palette.css).

### Fabric Repeat

**Try:** Set count six, Circle, angle 45.

**Expected:** 18 circles, first transform includes rotate(45.

**Model boundary:** Three rows of decorative motifs; count controls columns, angle visual only. No manufacture or export. See [source page](fabric-repeat/index.html), [runtime](fabric-repeat/fabric-repeat.js) and [style](fabric-repeat/fabric-repeat.css).

### Avatar Switch

**Try:** Select red form, then accessory #274d82; Undo twice.

**Expected:** Hair #b04439; ribbon #e5b84f after first undo; Dark pigtail after second.

**Model boundary:** Two independent cartoon color states and snapshot history. No source art change or franchise output created. See [source page](avatar-switch/index.html), [runtime](avatar-switch/avatar-switch.js) and [style](avatar-switch/avatar-switch.css).

### Umbrella Canopy

**Try:** Set n=10 and color A #123456.

**Expected:** 10 paths, first fill #123456.

**Model boundary:** Alternating decorative canopy sectors; no engineering, protection or real manufacture. See [source page](umbrella-canopy/index.html), [runtime](umbrella-canopy/umbrella-canopy.js) and [style](umbrella-canopy/umbrella-canopy.css).

### Tea Room Layout

**Try:** Fill empty slot 2, rotate, clear.

**Expected:** 3 cups; selected cup shifts to slot 3; six empty slots after clear.

**Model boundary:** Rotate cycles last slot to first, preserving count; local paper token model. See [source page](tea-room-layout/index.html), [runtime](tea-room-layout/tea-room-layout.js) and [style](tea-room-layout/tea-room-layout.css).

### School Notices

**Try:** Post default, Pin item 2, Remove item 2, Undo; filter Club.

**Expected:** Festival at top while pinned; one visible Club card.

**Model boundary:** Pinned ordering separate from filter; undo restores removed record. No actual publication. See [source page](school-notices/index.html), [runtime](school-notices/school-notices.js) and [style](school-notices/school-notices.css).

### Dialogue Editor

**Try:** Enter Hello! in first text, choose square, Swap.

**Expected:** Square scene; second fixed speaker text contains Hello!.

**Model boundary:** Swap exchanges text between fixed labels, not identities. Held named runtime; no actual messaging or file. See [source page](dialogue-editor/index.html), [runtime](dialogue-editor/dialogue-editor.js) and [style](dialogue-editor/dialogue-editor.css).

### Memory Cards

**Try:** Reveal Card 1 and Card 4, then Card 2 and Card 3; Hide.

**Expected:** 1/4 pairs remains; mismatched cards hidden.

**Model boundary:** Matched pairs persist; mismatch requires explicit Hide; no gambling. See [source page](memory-cards/index.html), [runtime](memory-cards/memory-cards.js) and [style](memory-cards/memory-cards.css).

### Tile Mosaic

**Try:** Paint Tile 1 blank, Undo.

**Expected:** 2 colored tiles including 16, then zero.

**Model boundary:** Rotational pair symmetry and full snapshot; virtual collage only. See [source page](tile-mosaic/index.html), [runtime](tile-mosaic/tile-mosaic.js) and [style](tile-mosaic/tile-mosaic.css).

### Paper Noughts

**Try:** Play cells 1,4,2,5,3; Undo.

**Expected:** X wins, three winning cells, then X to move.

**Model boundary:** Local two-player board, legal empty cells and terminal result; no stakes. See [source page](paper-noughts/index.html), [runtime](paper-noughts/paper-noughts.js) and [style](paper-noughts/paper-noughts.css).

### Household Points

**Try:** Add default allocation, set 20 points and Add, Undo.

**Expected:** 15 left; remaining-budget warning; then 20 left.

**Model boundary:** Toy points not money or financial advice; reject excess, undo accepted entry. See [source page](household-points/index.html), [runtime](household-points/household-points.js) and [style](household-points/household-points.css).

### Recipe Card Math

**Try:** Set model serving count six then Reset.

**Expected:** 360 model units first token; 2 MODEL SERVINGS after reset.

**Model boundary:** Paper-token proportional arithmetic, not edible ingredients, cooking, nutrition or medical advice. See [source page](recipe-card-math/index.html), [runtime](recipe-card-math/recipe-card-math.js) and [style](recipe-card-math/recipe-card-math.css).

### Schedule Overlap

**Try:** Change mock end to 11:30 then start to 11:00.

**Expected:** Tea room overlap included, then No overlaps.

**Model boundary:** Exact positive intersections of sample windows; no actual calendar, travel or booking. See [source page](schedule-overlap/index.html), [runtime](schedule-overlap/schedule-overlap.js) and [style](schedule-overlap/schedule-overlap.css).

### Paper Tickets

**Try:** Swap initial labels, choose identical end label.

**Expected:** Reversed paper label pair; SAME STOP and save disabled.

**Model boundary:** Decorative paper mock only, not a valid travel ticket, payment, booking, itinerary or actual file export. See [source page](paper-tickets/index.html), [runtime](paper-tickets/paper-tickets.js) and [style](paper-tickets/paper-tickets.css).

### Laundry Sort

**Try:** Sort initial tag, select Blue basket, Sort again, Reset.

**Expected:** 1/4 correctly matched, then 0/4 correctly matched; 0/4 SORTED.

**Model boundary:** Assignment overwrites existing tag mapping; correctness separate from sorted count. Not physical laundering advice. See [source page](laundry-sort/index.html), [runtime](laundry-sort/laundry-sort.js) and [style](laundry-sort/laundry-sort.css).

### Tabletop Score

**Try:** Increment same fictional score button seven times, Undo.

**Expected:** Win status and both scoring buttons disabled; score six after Undo.

**Model boundary:** Seven-point local event history, no competition, wagers or real records. Held named runtime. See [source page](tabletop-score/index.html), [runtime](tabletop-score/tabletop-score.js) and [style](tabletop-score/tabletop-score.css).

### Bookshelf Index

**Try:** Order by pages, check out Club Notebook, filter available, unfilter and Return.

**Expected:** Club Notebook first by pages, three visible when available-filter on.

**Model boundary:** Fixed invented book list and checkout toggle; no real loan or library lookup. See [source page](bookshelf-index/index.html), [runtime](bookshelf-index/bookshelf-index.js) and [style](bookshelf-index/bookshelf-index.css).

### Festival Pennant

**Try:** Set flag count eight and accent #304f79.

**Expected:** Eight decorative paths, first fill #304f79.

**Model boundary:** Independent count and color, no actual event or artwork export. See [source page](festival-pennant/index.html), [runtime](festival-pennant/festival-pennant.js) and [style](festival-pennant/festival-pennant.css).

### Paper Fan

**Try:** Set angle 140 and nine ribs.

**Expected:** 9 SVG lines; 140° · 9 RIBS.

**Model boundary:** Decorative digital geometry, not manufacturing or protection device. See [source page](paper-fan/index.html), [runtime](paper-fan/paper-fan.js) and [style](paper-fan/paper-fan.css).

### Household Diary

**Try:** Save default, Edit 1, change body, Save, Remove 1, Undo.

**Expected:** Edited fictional record restored.

**Model boundary:** Save edits existing ID; Undo restores removal, not prior edit. Never actual private diary or file. See [source page](household-diary/index.html), [runtime](household-diary/household-diary.js) and [style](household-diary/household-diary.css).

## Architecture

The gallery selects an actual local document, rather than simulating a control. Each standalone chapter owns matching native HTML, JS IIFE, CSS and illustration. Selectors are document-local by design; do not combine multiple components with colliding IDs in one document. Each script receives genuine native input/change/click events and projects closure state into text, SVG or CSS. No shared backend, exported constructor, custom-element registration or documented custom event API.

```mermaid
flowchart TD
  A[Illustrated source gallery] --> B[Search and category]
  B --> C[Independent iframe]
  C --> D[Native labels and input handlers]
  D --> E[Fictional local state]
  E --> F[Text, CSS or decorative SVG]
  E --> G[Optional local file definition]
  H[Strict original-code archive] --> I[Actual installed JS and CSS]
  I --> J[Compatible isolated host document]
  J --> K[Exact response bytes and state evidence]
```

Strict consumers supply their own compatible labels, IDs, cleared visuals and local synthetic values before script executes. Existing authorized source markup/art can be test fixture outside archive, never package bytes. See [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md).

## Strict distribution

Baseline f1608eea940c4df55ce912cc58bdebd4fe546303. At the original baseline no releases or visible packages were observed; original manifest version is not publication. Private source guards are enabled for all 26 illustrated manifests while retaining their names and versions. Source archive verifier expects illustrated HTML/WebP, not strict original-code distribution proof.

Verified GitHub strict v0.1.0: 20 reviewed generic original JS/CSS pairs plus umbrella @brajesh31-dev/ranma-half-fan-ui; Attendance Stamps, Chore Rota, Dialogue Editor, Dojo Queue and Tabletop Score held source-only because named runtime values are coupled to model. No rewriting to force eligibility. Three destination/scope forms (organization GitHub, personal npm, organization npm) contain 21 identities each, 63 offline-verified archive variants. Public npm staging deferred.

Strict packages omit HTML, all source or neutral replacement art, examples, new source-side types, named franchise values, media/audio/tools/dependencies. Allow exact original eligible scripts/styles, approved code-focused docs/license/metadata only.

For a verified release archive, install in isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Review actual exports and independent source DOM API, supply compatible labeled neutral host markup and cleared artwork, and verify actual installed browser JS/CSS bytes, not source fallback. [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md).

## Verification and accessibility

Existing suite defines all 25 chapters at 930, 390 and 320 CSS pixels (75 cases), plus three gallery width cases. Image decode, initial horizontal overflow, native interaction assertions, console errors, small reduced-motion context. Original suite includes local file export cases; this documentation audit does not invoke them. In separately authorized test runtime:

    TEST_ONLY=tatami-allocation,paper-noughts,tea-room-layout node tools/test-components.cjs

Source and archive/browser installed proof remain independent. Existing source offline archive verifier covers 26 art-bearing manifests; it is not strict candidate verification. Separate hosted verification and actual registry/release evidence are recorded below. See [Testing](docs/TESTING.md).

Native labels and focus-visible styles, text count/validation, keyboard controls and reduced motion require actual review. Rebuilt room tags, notice rows, tray and puzzle cells may replace focused nodes; test after updates. Decorative paper geometry and model points are not measurements, money or martial-arts guidance. No certification. See [Accessibility](docs/ACCESSIBILITY.md).

## Governance

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md) | Native source and strict host |
| [Packages](docs/PACKAGES.md), [Release](docs/RELEASE.md) | Strict original-code and independent evidence |
| [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md) | Native state and remaining limits |
| [Security](SECURITY.md), [Privacy](PRIVACY.md) | Private reports and synthetic local data |
| [Design](DESIGN.md), [Notice](NOTICE.md), [License](LICENSE) | Rights and design |
| [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md), [Conduct](CODE_OF_CONDUCT.md), [Changelog](CHANGELOG.md) | Meaningful maintenance |

No real personal records, medical or martial-arts instruction, actual tickets, payments, reservations, communications, navigation, targeting, hazardous guidance, audio/music or file export performed by this audit.

## Verified distribution

The [release inventory](docs/STAGING-INVENTORY.md) records 21 public GitHub package versions and named prereleases (20 controls plus umbrella) with 63 matching release attachments; 42 npm scope-specific archives are prepared offline, not submitted.

    npm install @brajesh31-dev/ranma-half-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

### Public versioned downloads

[Umbrella v0.1.0 archive](https://github.com/brajesh31-dev/ranma-half-fan-ui/releases/download/v0.1.0/brajesh31-dev-ranma-half-fan-ui-0.1.0.tgz) · [Tea Room Layout v0.1.0 archive](https://github.com/brajesh31-dev/ranma-half-fan-ui/releases/download/tea-room-layout-v0.1.0/brajesh31-dev-ranma-tea-room-layout-0.1.0.tgz). Both downloaded without authentication, matched their recorded SHA-256, and installed independently in clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; use versioned release links rather than Latest for previews.
