# Foxwood Village — layered illustrated map

## Live terrain artwork

`foxwood-village-painted-terrain.webp` is one continuous **1536 × 1024**
hand-painted map, compressed to about 309 kB for mobile bandwidth. It includes
natural grass, meandering cobblestone paths, a central garden plaza,
decorative woodland, ten open clearings and a stream/bridge. It contains **no
houses, signs, player, captions or UI**, so the scene can change independently
without redrawing the underlying terrain.

The generated image is used as a `background-image` in
`css/forest-town.css`. The logical town world is 2200 × 1600 units; the
artwork is stretched slightly to match the world's layout, so the ten
clearing positions and camera interaction coordinates remain predictable.

The six individual illustrated PNG house sprites live in `buildings/`.
The four empty plots use `props/wooden-sign.png` with a separate accessible
DOM "Coming Soon" label. **Do not flatten buildings or signs into the
terrain image.** The detailed PNGs and existing fox sprite remain separate
overlays.

## Extending the village

Edit the `PLOTS` array in `js/forest-town.js` to change a future plot into
a building. Supply a transparent house sprite, the existing or new game target,
and a valid entrance point. There must currently be 10 plots (6 occupied,
4 future, with 2 future plots on each side).

The camera follows the fox and scales the scene to fill both desktop and
mobile viewports. Preserve the touchscreen movement pad and keyboard controls.

Do not build the landscape by repeating square PNG tiles inside an SVG:
the previously tiled terrain caused obvious grids, abrupt road seams and
unnatural rectangular green outlines, especially at desktop scale.

`foxwood-village.jpg` remains as an older rollback source.
`buildings/*.svg` and `characters/fox-walk.svg` are legacy source
alternatives; the live scene uses the detailed PNG overlays and fox sprite.
