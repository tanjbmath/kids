# Lumvee Arithmetic Practice entry quiz

Lumvee tries the live MiniSTEP arithmetic game at
`https://ministep.web.app/lumvee-quiz.html?game=arithmetic-practice&entry=1`.
It uses all four operations or Mixed Practice, all three difficulties, ten
randomly generated questions, the number pad, and the existing 10/5/0 scoring.
It has no authored question bank or MiniSTEP account connection in the embed.

Multiplication balances the occurrence of every allowed factor across both
positions. Division balances every allowed divisor and whole-number answer
separately. Each new fact favours the least-practised numbers, with random tie
selection and no repeated equation within the round. Zero and one receive the
same coverage as other allowed numbers; larger ranges may span more numbers
than fit in one ten-question round. Mixed Practice tracks coverage per operation.

The bridge reports `entry-result`, the selected `easy`/`medium`/`hard` tier,
the raw score out of 100, `completed`, and `language: "en"`. Completion requires
all ten questions to be resolved and the final Next/See Results action. Early
quits, invalid scores, and duplicate result calls cannot qualify. Arithmetic is
an entry option only; it does not add a gold-reward learning house.

Lumvee validates the iframe source, sandbox origin and message channel, then
applies its existing completed-run threshold of 50/100. Arithmetic uses English
base minutes, with its existing difficulty bonuses: full-score Easy 10 minutes,
Medium 13 minutes, Hard 16 minutes, scaled proportionally by score. Arithmetic
cannot claim the Malay/Chinese language bonus. Existing language quizzes and
learning-house gold remain unchanged. No new backend calls or save operations
are introduced.

## Outage fallback and release order

MiniSTEP remains the primary source. Generate Lumvee's local outage snapshot
directly from this repository, without maintaining a separate arithmetic bank:

```text
node scripts/build-arithmetic-fallback.cjs <Lumvee>/src/learning-houses
```

The exporter copies the actual arithmetic screens, generator, gameplay and
bridge into `arithmetic.html`, `arithmetic-runtime.js`, and
`arithmetic-snapshot.css`; `arithmetic-source.json` records source checksums.
The snapshot reuses Lumvee's existing local fox UI assets and has no account,
Firebase or runtime service dependency. Refresh it from MiniSTEP when changing
the arithmetic contract. The older local word quizzes stay in place.

Deploy MiniSTEP first, then Lumvee. MiniSTEP's build verifies arithmetic screen
and result-handler availability. Both repositories test completion, threshold,
difficulty, message validation, replay, early exit and fallback gameplay.
Browser appearance and physical device interaction require separate visual QA.
