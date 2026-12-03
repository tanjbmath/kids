# MiniSTEP's 3D Foxwood Village

Use `Wander Around` on the MiniSTEP homepage. The original painted map stays
available immediately while the optional renderer starts; it is also the fallback
if WebGL 2 or a scene resource is unavailable. The same six activities, four
future plots, entrances, obstruction map, arrow/WASD keys, analogue joystick and
Interact button are used in both views. The fox remains MiniSTEP's existing mascot. On a portrait phone, the camera
frames one side at a time so each house and its large sign stay visible. Use
Left side / Right side to switch instantly, or move the fox between sides.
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
