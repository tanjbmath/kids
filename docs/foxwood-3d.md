# MiniSTEP's 3D Foxwood Village

Use `Wander Around` on the MiniSTEP homepage. The original painted map stays
available immediately while the optional renderer starts; it is also the fallback
if WebGL 2 or a scene resource is unavailable. The same six activities, four
future plots, entrances, obstruction map, arrow/WASD keys, analogue joystick and
Interact button are used in both views. The 3D camera follows the fox continuously as players walk, using the Alderbrook
angle from Lumvee: Epochs. Nearby houses show their tappable signs as they come
into view. Approach any side of a quiz house and the Interact button names
what will open. You can also tap the house or its sign directly. MiniSTEP’s original upright 3D fox, modeled after its orange-and-cream mascot with a blue scarf, walks and idles. If its model cannot load, the renderer
tries the quadruped fox, then MiniSTEP’s existing sprite. The painted fallback uses the original sprite
and controls.
The 3D village uses open, grassy clearings instead of paved paths. The pond,
bridge, and central planter remain. Six staggered building lots and their
collision footprints stay fixed between visits, with small groves around the
clearings. The 3D view uses signs and nearby hints instead of a standing banner.

Build the static site from this checkout:

```sh
mkdir -p public
cp index.html style.css public/
cp -R js css assets public/
bash scripts/build-foxwood-3d.sh public
node scripts/build-lumvee-quiz.cjs public
python -m http.server --directory public 8000
```

The renderer runs only when the standalone village is opened. No 3D code or
assets are requested by the generated Lumvee quiz view. For troubleshooting,
`/?foxwood=2d` uses the original village and does not load the 3D renderer.

See [art credits](../assets/forest-town/3d/ATTRIBUTION.md).
