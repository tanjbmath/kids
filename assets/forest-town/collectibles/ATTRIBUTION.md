# Foxwood Village collectibles

The pieces a child can earn and place in the village. Every model below is a
CC0 release copied byte-for-byte from the MiniSTEP/Lumvee artwork already
attributed in `../3d/ATTRIBUTION.md`, [Lumvee: Epochs `src/assets/forest`](https://github.com/tanjbmath/lumvee2/blob/main/src/assets/forest/ATTRIBUTION.md),
[`src/assets/settlement`](https://github.com/tanjbmath/lumvee2/blob/main/src/assets/settlement/ATTRIBUTION.md)
and [`src/assets/upgrades`](https://github.com/tanjbmath/lumvee2/blob/main/src/assets/upgrades/ATTRIBUTION.md).
No model, texture or material was modified.

| Source pack | Licence | Pieces |
| --- | --- | --- |
| [KayKit Forest Nature 1.0 FREE](https://kaylousberg.itch.io/kaykit-forest) | CC0 1.0 | `wd-grass`, `wd-rock`, `wd-deadtree`, `wm-crate`, `wm-wood`, `wm-flint`, `wm-tree`, `wm-chest`, `wm-waystone`, `wm-beacon`, `wm-pillar`, `wm-mountain`, `ap-barricade`, `sb-inn`, `sn-banner` |
| [KayKit Medieval Hexagon Pack 1.0](https://github.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0) | CC0 1.0 | `starter-home` (the fox cottage the village starts with), `wd-crop`, `wd-soil`, `wd-stump`, `wd-gate`, `wm-barrel`, `wm-sack`, `ap-shovel`, `ap-bucket`, `ap-wheelbarrow`, `ap-weigh`, `sb-tent`, `sb-flagred`, `sb-flagblue`, `sb-flaggreen`, `sb-market`, `sb-guesthouse`, `sn-pointy`, `sn-square`, `sn-wall`, `sn-flaggold`, `sn-well`, `sn-mapmaker`, `sn-study`, `sn-sawmill`, `sn-granary` |
| [KayKit Dungeon Remastered 1.0](https://github.com/KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0) | CC0 1.0 | `sb-bench` |
| [KayKit Adventurers 1.0](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0) | CC0 1.0 | `ap-mug` |
| [KayKit RPG Tools Bits 1.0 archive](https://github.com/GeorgeQLe/assets-kaykit-3d-props) | CC0 1.0 | `ap-mallet` |
| [Quaternius Medieval Village MegaKit, free edition](https://quaternius.com/packs/medievalvillagemegakit.html) | CC0 1.0 | `sb-wagon` |
| [Quaternius Ultimate Animated Animal Pack](https://quaternius.com/packs/ultimateanimatedanimals.html) | CC0 1.0 | `mq-chicken`, `mq-fish`, `mq-sheep`, `mq-dog`, `mq-cow`, `mq-horse`, `wd-carrot`, `ap-bell`, `ap-bonfire`, `ap-path`, `ap-cauldron`, `mq-gazebo` |
| Original Lumvee: Epochs geometry (`store-expansion/`) | authored for this project | `wd-herb`, `wm-mooncap`, `sb-lanternhall`, `sn-kite`, `sn-vault`, `mq-ducks`, `mq-carousel` |

The models already shipped for the village itself (`flowers`, `lily`, `bush`,
`bridge`, `fence`, `greenWell`, `bench`) are loaded from `../3d/` and are
covered by that attribution file.

## Thumbnails

`thumbs/<id>.png` are offline renders of the same GLB files, made with three.js
in headless Chrome, trimmed to their visible pixels and scaled to 150 px. The
reward card and the collection sheet show these pictures instead of starting a
second live 3D scene.

## Style

Buildings, tools and props are KayKit; animals are Quaternius. Both use the same
low-poly, flat-shaded look the existing village already mixes, so a placed piece
sits in the same world as the six quiz houses. No Kenney models were needed:
the KayKit and Quaternius sets already cover every house's theme, and adding a
third family would have made one village look like three games.
