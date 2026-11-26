# Foxwood Village — layered illustrated map

## Arithmetic Practice replacement

Arithmetic Practice occupies the former Ringgit Shop plot and opens
`arithmetic-operation`. The live artwork is the independently illustrated,
transparent `buildings/arithmetic-practice-complete.webp` (512 × 336); its PNG
master is retained alongside it. The original shop assets remain for rollback.
Plot dimensions, entrance coordinates, terrain, camera and movement are preserved.
See `docs/arithmetic-practice-art.md` for the generation prompt and asset details.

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

The six original illustrated PNG house sprites remain in `buildings/` as
editable masters. Their corresponding `*-grounded.svg` display assets embed
those exact illustrated sprites with transparent outer padding, a short soft
foundation fade, and two illustrated foreground flower-bush overlays. This
avoids conspicuous straight image cutoffs without replacing the original
drawings with CSS geometry or altering their labels. Future buildings should
supply a complete transparent sprite and an equivalent grounded display
asset; their illustrations remain independent of the terrain image.
The four empty plots use `props/wooden-sign.png` with separate DOM
labels: "Coming" on the upper plank and "Soon" on the lower plank. Both labels
are positioned relative to the sign wrapper, never the full plot. The plot
button retains the accessible "Coming Soon" name. **Do not flatten buildings
or signs into the terrain image.** The detailed PNGs and existing fox sprite
remain separate overlays.

## Extending the village

Edit the `PLOTS` array in `js/forest-town.js` to change a future plot into
a building. Supply a transparent house sprite, the existing or new game target,
and a valid entrance point. There must currently be 10 plots (6 occupied,
4 future, with 2 future plots on each side).

The camera follows the fox and scales the scene to fill the desktop viewport.
On short wide screens it favors vertical framing between complete building rows
instead of cutting roofs at viewport borders; portrait devices reserve breathing
room for the fixed toolbar and touchscreen controls. Preserve the movement pad,
keyboard controls, plot positions and existing game destinations.

Do not build the landscape by repeating square PNG tiles inside an SVG:
the previously tiled terrain caused obvious grids, abrupt road seams and
unnatural rectangular green outlines, especially at desktop scale.

`foxwood-village.jpg` remains as an older rollback source.
`buildings/*.svg` and `characters/fox-walk.svg` are legacy source
alternatives; the live scene uses the detailed PNG overlays and fox sprite.
