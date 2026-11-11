# MiniSTEP forest town sprites (asset-only milestone)

## Buildings
Six SVG building sprites are stored under `buildings/`. Their filenames map directly to existing game modes: sentence-builder, word-match, story-blanks, ringgit-shop, word-detective, math-quiz.

## Character
`characters/fox-walk.svg` is a 4x4 sprite sheet. Frame size is 85x90 units. The grid starts at x=12,y=12. Rows are down, left, right, up. Each row has four frames. Draw with SVG viewBox cropping or rasterize to a PNG spritesheet if required by the game renderer.

These sprites are an initial vector implementation. They are not yet wired into navigation or game modes. Keep existing functionality unchanged. Check whether fox styling matches the current MiniSTEP mascot before integration.
