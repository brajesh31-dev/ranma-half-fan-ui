# Ranma ½ (2024) – Unofficial Fan UI

25 independent functional dojo life and school-life instruments. Inspired by Ranma ½ Season 2, ranked #1 on the [December 20 Anime Trending chart](https://www.animetrending.com/charts/top-anime/2026-12-20/). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not martial-arts or medical advice.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Dojo Timetable](dojo-timetable/): Reserve fictional dojo room sessions in a day timetable, rejecting occupied time slots and allowing release.
- [Tatami Allocation](tatami-allocation/): Allocate fictional paper room tags to two rooms within their individual capacity limits; move tags reversibly.
- [Dojo Queue](dojo-queue/): Manage a first-in first-out fictional waiting line, call the next person, and undo the most recent call.
- [Attendance Stamps](attendance-stamps/): Mark fictional club attendance with reversible present, absent and unmarked stamps and export the record.
- [Chore Rota](chore-rota/): Rotate assignments among fictional household members without duplicate tasks; undo the rotation or mark individual tasks complete.
- [Costume Palette](costume-palette/): Set two garment colors on an original model, compare color values and download the actual SVG design.
- [Fabric Repeat](fabric-repeat/): Draw a repeating fabric motif using shape, spacing and rotation, and export the precise pattern SVG.
- [Avatar Switch](avatar-switch/): Switch between two fully clothed fictional cartoon color avatars and customize their accessory tone with reversible changes.
- [Umbrella Canopy](umbrella-canopy/): Alter a decorative umbrella diagram using canopy segments and alternating colors; export the exact design.
- [Tea Room Layout](tea-room-layout/): Place decorative tea-room cups and paper tokens on a six-slot tray and rotate the full layout without losing pieces.
- [School Notices](school-notices/): Create fictional school notices with category filtering and actual priority pinning, removing items with undo.
- [Dialogue Editor](dialogue-editor/): Write two lines of harmless fictional dialogue, swap the speakers, adjust bubble shape, and export the exact screenplay.
- [Memory Cards](memory-cards/): Reveal pairs of fictional manga symbols, retain matched cards, and count attempts; a deterministic sample board supports reproducible play.
- [Tile Mosaic](tile-mosaic/): Paint a 4×4 decorative mosaic in a selected color with rotational symmetry; undo a complete operation.
- [Paper Noughts](paper-noughts/): Play two-player local tic-tac-toe on a paper board with winning-line detection, draw recognition and undo.
- [Household Points](household-points/): Allocate fictional household points to three categories, prevent overspending, and undo a whole allocation.
- [Recipe Card Math](recipe-card-math/): Scale fictional paper recipe ingredient quantities proportionally by serving count and export the calculated model.
- [Schedule Overlap](schedule-overlap/): Check a fictional appointment range against existing activities and display genuine overlap intervals.
- [Paper Tickets](paper-tickets/): Generate a personalized fictional train souvenir ticket from selected departure, destination and date; export the actual SVG.
- [Laundry Sort](laundry-sort/): Sort fictional fabric tags into matching baskets, report correct placements, and restore the sample.
- [Tabletop Score](tabletop-score/): Keep reversible score for a fictional tabletop game, with a seven-point win condition and an actual event log.
- [Bookshelf Index](bookshelf-index/): Browse fictional school books with a title filter and actual page-count sorting; mark a book as checked out or returned.
- [Festival Pennant](festival-pennant/): Design a row of fictional festival pennants, vary accent color and number of flags, and download the actual vector artwork.
- [Paper Fan](paper-fan/): Open a decorative paper fan in a geometric model, changing the angle and number of ribs; export the actual SVG.
- [Household Diary](household-diary/): Create and edit fictional diary entries, remove and restore them, then export current entries as structured text.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.
