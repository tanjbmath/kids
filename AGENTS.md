# MiniSTEP development rules

## Lumvee uses MiniSTEP as the live source for three quizzes
Lumvee embeds MiniSTEP's published `https://ministep.web.app/lumvee-quiz.html` for
**Sentence Builder**, **Word Match**, and **Word Detective**. The embedded view
is generated from the actual MiniSTEP `index.html`, `style.css`,
`js/app.js` and related assets at deployment time by
`scripts/build-lumvee-quiz.cjs`. Changes to these quizzes (question banks,
translations, layout, scoring/feedback and gameplay) should therefore reach
Lumvee when MiniSTEP deploys successfully; do not separately edit copied
Lumvee quiz data as the primary source.

Keep the `js/lumvee-bridge.js` integration working whenever refactoring
`goTo`, `showResults`, `showVocabResults` or `showDetectiveResults`, their
state variables or completion rules. If these APIs change, update the bridge,
build contract, and `tests/lumvee-embed.test.cjs` together. The MiniSTEP
deployment workflow must fail rather than publish a broken embed.

The Lumvee embed is intentionally **not logged into MiniSTEP**, does not load
MiniSTEP Firebase scripts, and must not read/write MiniSTEP student accounts
or progress. Entry quiz results also report the selected learning language;
Lumvee derives difficulty from the existing game/tier identifier and applies its
50/100 playtime threshold. Learning-house gold messages keep the original
score/tier/completion contract.
Lumvee alone validates and awards its own gold; the threshold remains a
completed 10-question run scoring at least 90/100. Preserve Lumvee's
once-per-difficulty awards and app-entry gate. The separate MiniSTEP
standalone game, its Google sign-in and ordinary player progress must
continue functioning.

The deployed MiniSTEP site is a runtime dependency for Lumvee quizzes.
Lumvee retains a local previous-version fallback if the embedded game does
not report ready. Never silently remove that fallback or imply the two
repositories are automatically synchronized through Git.

## Foxwood Village map art and expansion
Use one cohesive, hand-painted terrain image for Foxwood Village rather than
repeated square tiles, thick geometric plot borders or programmatic filler.
Keep all six existing illustrated building PNGs, the four independent
"Coming Soon" signs (two on each side), the fox character and UI as separate
layers. The terrain itself must not contain houses, signs, characters or text. Future plots use a separately layered illustrated wooden sign with hand-painted flower-bush detail and readable DOM labels; preserve that separation.
Any new building should reuse an empty plot through the PLOTS configuration,
without rebuilding the terrain.
Keep illustrated building assets fully visible with transparent margins and
natural ground transitions; the current displayed `*-grounded.svg` assets
wrap original PNGs with a soft base and existing illustrated flowers to hide
flat cropped edges. Do not replace detailed buildings with CSS rectangles. Verify visual alignment, camera framing,
keyboard/touch movement and all existing game destinations across desktop and
mobile. Preserve the Lumvee embedded quiz independence described above.
When changing Foxwood art or the forest-town script/styles, bump the `?v=` query in `index.html` and on the grounded building image URLs in `js/forest-town.js`. HTML uses Firebase Hosting `must-revalidate` headers so repeat visits receive new versioned references. The Lumvee build must dynamically omit the versioned `forest-town.js` script to preserve embed isolation; leave quiz scoring and shared-bank content untouched.
