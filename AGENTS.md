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
layers. The terrain itself must not contain houses, signs, characters or text. Future plots use a separately layered illustrated wooden sign with clean isolated painted artwork and readable DOM labels; preserve that separation.
Any new building should reuse an empty plot through the PLOTS configuration,
without rebuilding the terrain.
Use the **six fully illustrated transparent `*-complete.webp` sprites** to render the
existing houses. These independent, purpose-generated assets have complete roofs,
trees, signs, doors, steps, gardens and generous transparent margins. The original
PNGs and old `*-grounded.svg` wrappers are retained **for rollback only** and
must not be used for live display. Do not substitute CSS-drawn geometric houses.
Keep the assets optimized for phones (currently 512×336 pixels, ~47–53 KB each).
Verify visual alignment, camera framing, all destinations and on-screen joystick
movement across desktop and mobile; preserve keyboard arrow/WASD controls.
The mobile movement controller is one continuous, pointer-captured analogue
joystick with a deadzone, diagonal movement and automatic recentering; it is not
a set of four directional buttons. Preserve the Lumvee quiz independence above.
When changing Foxwood art or the forest-town script/styles, bump the `?v=` query
in `index.html` and on the WebP building URLs in `js/forest-town.js`.
HTML uses Firebase Hosting `must-revalidate` headers. The Lumvee build must
dynamically omit the versioned `forest-town.js` script to preserve quiz isolation;
leave quiz scoring and shared-bank content untouched.

## Math Quiz illustration and visual support
For every new or revised Math Quiz question across all standards, assess whether
a picture is needed. **Questions requiring visual interpretation must include
a mathematically accurate illustration displayed automatically**, not merely a
written description or optional hint. This applies to analogue clocks, shapes
and spatial relationships, shaded fractions, pictographs, tally marks, charts,
money recognition, rulers, scales, measuring containers and other diagram-based
questions whenever visual information is necessary. When a picture is helpful
but not essential, provide an optional 图片提示 (picture hint); straightforward
text-only calculations need no decorative image.

Use precise data-driven diagrams for mathematical quantities and measurements,
and clear, consistent educational illustrations for real-world objects. Verify
counts, proportions, clock hands, units, scale markings, labels, question wording,
all answer choices and the correct answer against each image. Avoid accidental
answer leakage or ambiguous visuals. Keep picture choices aligned with their
answers when shuffled. Use the existing Math Quiz visual mapping and renderer,
store optimized local assets under `assets/math-quiz/`, and supply accessible text
fallbacks. Check desktop/mobile legibility and question transitions; load optional
images only on request. Do not introduce unnecessary Firebase reads, writes or
Storage transfers. Include visual assets and their mappings in the same change
as new questions, and extend relevant regression tests before merging.

## Direct repository implementation
For every requested implementation or change, inspect the relevant repository and instructions, then make the changes directly in the repository using available authorized tools. Do not direct the user to manually edit code or upload assets when direct implementation is possible. Verify changes and report actual commits, test results and deployment status; explicitly disclose any access or tooling blockers.

Treat every fix request (including “fix it”) as authorization to implement the fix directly in the repository, including asset changes and their integration. Do not stop at a mockup, proposal, or feedback request. Seek feedback before implementation only when the user explicitly requests it. Respect repository permissions and disclose any actual blockers.

Foxwood water is non-walkable; the painted bridge deck is the only walkable crossing over the stream. Keep collision geometry in terrain-image coordinates and update it whenever terrain art changes. Preserve both joystick and keyboard movement and test a continuous bridge crossing plus shoreline collision.

Solid painted scenery (fences, benches, lamp bases, large rocks, tree trunks, logs, stumps and raised planters) must also have ground-footprint collision geometry. Keep paths, building entrances and bridge crossings open; small decorative flowers and ordinary grass remain walkable. Revalidate obstacle coordinates whenever the terrain changes.
