# Foxwood 3D assets

The six building meshes and scenery are the untouched self-contained GLBs used in
[Lumvee: Epochs at 1d6cc9e](https://github.com/tanjbmath/lumvee2/tree/1d6cc9ebcfceb0599134b45267dc0229927b157a/src/assets).
Models are by Kay Lousberg and public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
See Alderbrook's [settlement attribution](https://github.com/tanjbmath/lumvee2/blob/1d6cc9ebcfceb0599134b45267dc0229927b157a/src/assets/settlement/ATTRIBUTION.md)
and [forest attribution](https://github.com/tanjbmath/lumvee2/blob/1d6cc9ebcfceb0599134b45267dc0229927b157a/src/assets/forest/ATTRIBUTION.md)
for the original model names and GLB repackaging notes.

- [KayKit Medieval Hexagon Pack 1.0](https://github.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0/tree/84fa4e91af6a88989be7c99e0891cede11f2ca38): schoolhouse, cottageRed, forge, hearthHall, owlArchive, mill, bridge, fence, lily, greenWell, flagYellow.
- [KayKit Forest Nature 1.0 FREE](https://kaylousberg.itch.io/kaykit-forest): treeLarge, pine, bush, flowers (a flowering grass model), rock.
- [KayKit Dungeon Remastered 1.0](https://github.com/KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0/tree/b0ca9bd96a8072ab36a3a5464f00ed1e06a16d07): bench (decorated table model reused as seating).

Terrain, clearings, water, lamps and plot markers are MiniSTEP scene
geometry. The original MiniSTEP fox sprite remains available for the painted
view and if the 3D fox cannot be loaded. Nothing in the model pack changes
movement, collisions, destination URLs or any quiz data.

## Fox mascot

`../characters/fox-mascot.glb` is based on Quaternius’s Fox from the
[Ultimate Animated Animal Pack](https://quaternius.com/packs/ultimateanimatedanimals.html),
released July 2021 under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
Its starting point is the public [FBX-to-GLB conversion](
https://github.com/trebeljahr/quaternius-showcase/blob/0128ca510d653bb04d6d1e4885bd8890b5050b4f/public/glb/animals_pack/Fox.glb)
(Git blob `4b9e53701955206f394e3ebfd12831d74e0e3d31`). MiniSTEP kept the mesh,
skeleton, idle, walk and gallop animation data, removed unused animation
clips, and adapted the flat material palette to its orange-and-cream mascot.
The runtime mesh is 1,848 triangles, uses no texture downloads, and faces +Z
in its own model space.

## Previous upright Foxwood adventurer (archived)

`../characters/fox-adventurer.glb` is **Fox Adventurer with Backpack** by
**Nikola**, downloaded with the original creator's [VoxiGen Animated GLB export](https://voxigen.io/en/community/243).
The release is [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).
MiniSTEP retained the idle and humanoid walk animations, omitted the other
clips, and repacked the GLB using Meshopt. The original design, colors, mesh,
and rig are Nikola's. The Quaternius fox above remains a compatibility fallback. This earlier upright model is kept for rollback and is no longer loaded by the village.

## Original MiniSTEP fox

`../characters/fox-ministep.glb` is MiniSTEP's original 3D mascot, modeled
from the existing MiniSTEP fox illustration (orange fur, cream cheeks and
tail tip, and blue scarf). Meshes, materials, and the Idle and Walk animation
loops were made for MiniSTEP. The GLB is self-contained; it needs no external
model or texture files.
