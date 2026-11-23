# Foxwood Village layered town assets

The live village uses one **illustrated, house-free** terrain image:
`foxwood-village-terrain.svg` (2200 × 1600 logical map units). It embeds the
existing original hand-painted PNG terrain/prop artwork as SVG image definitions,
so the background is self-contained and does not require SVG external-image loads.

The six detailed transparent buildings in `buildings/*.png` are independent
overlays; `props/wooden-sign.png` represents four vacant lots. The visible
"Coming Soon" lettering is an accessible DOM overlay on each sign.

`js/forest-town.js` owns the plot records (the exact IDs, positions, entry
screens and interaction targets). The background contains matching clearings,
roads and decorative terrain but **never** contains occupied buildings.
There are five lots on each side: three current games and two future lots.
To add a new game later, update the appropriate `kind:'future'` plot to
`kind:'building'`, attach a new transparent building sprite and target.
Do not alter the background just to change a building.

The scene scales to **cover** the full desktop/mobile viewport and tracks the
player with a clamped camera. Keep the existing fox walk sprite and navigation
integration intact. For Lumvee the standalone embedded quiz still starts at
its own entry screen and never loads the Foxwood town script.

## Earlier assets

The old `foxwood-village.jpg` is retained for historical compatibility and
rollback but is no longer the live town background. `buildings/*.svg` and
`characters/fox-walk.svg` are legacy alternatives; the live game uses the
illustrated PNGs and the existing 4-column fox sprite.
