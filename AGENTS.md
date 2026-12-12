# MiniSTEP development rules

## Mandatory question and data bank preservation (all changes)
Before implementing any feature, bug fix, refactor, UI change, optimization,
migration or access-control change, identify all existing learning data banks
and establish a baseline from the current repository: file paths, counts by
bank, language, standard, difficulty and category (where applicable), and
stable question/entry IDs or complete canonical entry content where IDs do
not exist. Include shared/generated banks and Lumvee quiz consumers.

Never remove, truncate, replace, deduplicate away, or silently reduce any
existing question, word, sentence, exercise, answer, translation, hint,
illustration reference or other learning data unless the user explicitly
authorizes that specific content change. Preserve complete entries, required
fields, associated assets and their mappings. Trial access, random sampling,
round length and difficulty filters must restrict selection/access only, not
delete source content or inadvertently exclude eligible entries from full access.

Before commit, merge or deployment, compare the proposed state against the
baseline and verify that all existing entries remain intact and accessible
under their intended access rules. Equal or increased total counts alone
are insufficient: check entry identity/content and per-category counts to
catch replacements and omissions. For changes unrelated to learning content,
verify that bank files and generated data are unchanged or equivalent and
that loading/selection behavior is preserved. Use automated regression
checks where feasible, and check generated/embedded quiz output if affected.
Stop implementation if the baseline cannot be established; do not publish
changes if preservation cannot be verified or any unauthorized loss is found.
Report the baseline and comparison results (including authorized exceptions
and unverified areas) in the change summary. This rule applies to every change,
even when learning data is not the stated target.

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
completed run scoring at least 90/100. Word Match uses eight pairs in each of
its two rounds, in both standalone MiniSTEP and Lumvee. Its completion check
requires both rounds; its 50 + 50 scoring and no-hint bonus are unchanged.
Other legacy 10-question reward rounds keep their original lengths. Preserve Lumvee's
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

## Story Blanks authoring and review
- Keep each story's stable ID, language, standard, difficulty, and learning
  objective unless the user specifically approves a change. Standard 1 stories should be very short, with five numbered blanks and eight tiles.
  Standard 2 has eight numbered blanks and eleven tiles. Every blank needs a key
  and explanation. Use two stories per round, not a fixed truncation of the bank.
  Supply enough physical copies for words intentionally used more than once.
  Keep all eligible content accessible in each language pack under
  `assets/story-blanks/`. Retain 200 or more stories per language and standard.
  Existing former Standard 1 stories were moved into Standard 2 on request;
  preserve those IDs, original five keys, grammar metadata and the original plot.
- Check each tile immediately when placed. Each blank starts at ten marks.
  A wrong tile returns to the bank and costs two marks on the selected blank
  only. At zero, reveal only that blank, reserve its answer tile and keep the
  other blanks playable. Lock correct and revealed answers, preserve unused
  copies for repeated words, and never penalize an unanswered blank.
  Round maxima are 100 marks for Standard 1 and 160 for Standard 2.
- Read the complete story with the answers filled in. Check natural, age-
  appropriate English, Bahasa Melayu, or Chinese, including punctuation,
  capitalization and the grade's grammar focus. Keep hints useful without
  simply listing the answers. Explain why the answer fits the actual sentence.
- Try **every other tile** in each blank, including tiles keyed to a different
  blank. Check swaps and alternate full solutions, especially with synonyms,
  spelling variants, pronouns, interjections and particles. Add a concrete
  clue or replace the competing distractor if both readings are reasonable.
  Store deliberately accepted equivalents in each story's optional
  `alternatives` map by blank number, using the exact visible tile text.
  Keep the original answer as the primary key. Test both accepted reads
  and swapped placements, preserving enough physical copies. Every declared
  variant should be usable in at least one complete arrangement. If a valid
  placement would leave no tile for another blank after previous answers,
  return it with a no-penalty message. A reveal must use a tile from a
  complete remaining arrangement. Never infer equivalents from a blanket
  synonym rule.
- Run `node --test tests/story-blanks.test.cjs` and the full MiniSTEP test suite.
  The tests verify structure, original IDs, tile counts, round selection,
  per-blank scoring, retries, single-blank reveal and the zero floor. Automated checks do not replace a language
  review of every revised or added story.

## Story Blanks storybook illustrations
- Give each story its own original, child-friendly storybook illustration.
  Read the complete passage with its answers filled in first. Depict a
  specific action or meaningful object from that passage, not a generic
  scene or recycled artwork. Reject pictures that contradict story details
  such as quantities, who did what, or the order of events.
- Keep the story easy to follow on a small phone. Use one clear moment by
  default; use two left-to-right moments only when they clarify the action,
  with recognizably consistent characters and objects. Let visible objects
  provide context, but do not print answers or turn the picture into an
  answer sheet. Give each illustration short, localized alt text.
- Map optimized, lazy-loaded WebP artwork by stable story ID and keep the
  picture readable without making it harder to answer the blanks. Do not
  change passages, answer keys, alternatives, scoring or round behavior as
  part of an art update. Verify all six story-bank JSON files are unchanged,
  visually inspect each new illustration, and test it in mobile gameplay.

## Direct repository implementation
For every requested implementation or change, inspect the relevant repository and instructions, then make the changes directly in the repository using available authorized tools. Do not direct the user to manually edit code or upload assets when direct implementation is possible. Verify changes and report actual commits, test results and deployment status; explicitly disclose any access or tooling blockers.

Treat every fix request (including “fix it”) as authorization to implement the fix directly in the repository, including asset changes and their integration. Do not stop at a mockup, proposal, or feedback request. Seek feedback before implementation only when the user explicitly requests it. Respect repository permissions and disclose any actual blockers.

Foxwood water is non-walkable; the painted bridge deck is the only walkable crossing over the stream. Keep collision geometry in terrain-image coordinates and update it whenever terrain art changes. Preserve both joystick and keyboard movement and test a continuous bridge crossing plus shoreline collision.

Solid painted scenery (fences, benches, lamp bases, large rocks, tree trunks, logs, stumps and raised planters) must also have ground-footprint collision geometry. Keep paths, building entrances and bridge crossings open; small decorative flowers and ordinary grass remain walkable. Revalidate obstacle coordinates whenever the terrain changes.

## Picture Pal Year 1 bank
Picture Pal has an illustrated tile in the Home game directory under Words;
it is not a Foxwood map plot or a Lumvee quiz.
Keep all three 100-question banks and their 100 distinct illustrations intact.
Each language uses every illustration once per deck; use scene families to
keep nearby questions varied.
Write short, age-appropriate prompts and choices in the language children
selected. Check each question, explanation, and alternative against the
**actual visible artwork** after generation, especially counts, location,
colour and visible actions. Include accurate, localized image descriptions.
Keep short no-penalty rounds and preserve the other MiniSTEP games. Avoid new
Firebase reads or writes for this guest practice activity.

## Word Match and Word Detective category filters
Mixed must retain the original full eligible pool. Filter by the target language
in Word Match and by the selected language in Word Detective. Classify each
form by its meaning on that card; Malay word-formation tags can overlap with
part-of-speech tags. Keep runtime tags aligned to the audit and test every
entry. A category and difficulty must have at least ten distinct playable
items; never fill a short category with unrelated words. Keep existing
scoring, round lengths, quiz access, and the Lumvee reward contract.

### Shared compact vocabulary
Word Match and Word Detective use one shared playable trilingual bank. Preserve
the original source cards and do not change Sentence Builder or unrelated banks.
Each card has accurate English, Bahasa Melayu and Simplified Chinese forms
for the same sense, with word-type tags for each language. Do not expose legacy
glosses through Mixed, an empty-category fallback, or a less restrictive query.
Mixed difficulty means the full eligible compact pool, not an unfiltered archive.
- Review 1,000 cards per tier. Easy is familiar first-learner vocabulary and
  all three forms must be single lexical words. Prioritize the first-word
  subset in the default Easy pool and keep other valid Easy cards accessible.
- Medium is familiar vocabulary beyond those basics; Hard is richer vocabulary
  and useful technical terms. Preserve the 886 reviewed checkpoint cards.
  Keep no more than 100 recognized multiword cards per 1,000 in each of
  Medium and Hard, counting existing exceptions. No visible form may exceed
  three lexical words; reject descriptions, commands, and invented spellings.
  Keep correct existing single words rather than unnecessarily rewriting them.
  Multi-character Chinese terms may be single words: document reviewed
  exceptions to automated segmentation, and reject duplicate display forms.
- Keep Word Match at eight pairs in each round; keep Detective's existing tile
  eligibility, hidden-letter difficulty and round length. Do not offer a round
  with fewer than ten distinct eligible cards after language/category/tier
  filtering; never fill it with unrelated or harder entries.
- Verify both modes' hint/scoring behavior, category filters, each supported
  language, and the Lumvee integration before requesting shipment approval.

## Foxwood Village collectibles
The village is the reward loop for the six quiz houses, not a seventh game and
not a place to walk around.
- The village opens as empty grass with one modest cottage (`STARTER`, the
  fox's home) and the fox already roaming. There is no player-driven avatar, no
  joystick, no Interact button and no walking collision: the fox and the village
  animals move on their own. Quizzes are entered from the home screen only, so
  never route a quiz through the village again.
- Each house owns a bank of twelve pieces in `js/village-collectibles.js`
  (`BANKS`). Every `ROUNDS_PER_AWARD` (8) finished rounds of one house awards one
  random piece from that house's bank, so finishing a village means playing every
  house. Higher difficulty raises the chance of a rarer piece.
- A house's building is its capstone and is never in the bank: `BUILDINGS` names
  one model per house and `capstoneFor()` raises it when all twelve pieces are
  owned, after the set rather than instead of it. The capstone is derived from
  ownership, so there is no second flag that can drift.
- No duplicates until that house's set is complete; after that a duplicate pays
  `DUPLICATE_XP` bonus XP instead. `DAILY_CAP` (2) pieces can be earned per local
  day; a finished milestone waits for tomorrow rather than being spent.
- The award is decided inside the same Firestore transaction that records the
  round (`js/firebase.js`), and the village lives on the child's own profile
  document, so the existing family rules already cover it. Never move the award
  outside that transaction: two tabs must not hand out the same piece twice.
- The reward card is queued and shown at the end of the round or the next screen
  change (`js/village-ui.js`). It must never open over a question screen.
- The collection sheet is storage. Taking a piece out puts it on the map; putting
  it back returns it to storage and keeps ownership, so it can go out again.
  Dragging the ghost and letting go is the placement, the way Lumvee does it.
- `js/foxwood-3d.mjs` owns the legal-spot rules (meadow only, off the river,
  clear of the cottage, the raised buildings, other pieces and the fox) and draws
  the ghost, the placed pieces and the roaming animals.
- Models live in `assets/forest-town/collectibles/` with their attribution, and
  the reward card and collection sheet use the offline PNG renders in `thumbs/`
  rather than starting a second 3D scene. Thumbnails are rendered from four sides
  and the fullest silhouette wins, so animals read side-on.
- Bump the `?v=` tag in `index.html` (and `ASSET_TAG` in `js/forest-town.js`) when
  village art or behaviour changes, and keep `tests/village-collectibles.test.cjs`
  and `tests/forest-town.test.cjs` green.
