/* MiniSTEP quiz bridge: original MiniSTEP games run unchanged inside Lumvee. */
(() => {
  "use strict";
  const params = new URLSearchParams(window.location.search);
  const game = params.get("game");
  const entryMode = params.get("entry") === "1";
  const startScreens = Object.freeze({
    "sentence-builder": "language",
    "word-match": "vocab-base",
    "word-detective": "detective-language",
    ...(entryMode ? {"arithmetic-practice":"arithmetic-operation"} : {})
  });
  if (!Object.hasOwn(startScreens, game)) return;

  const channel = "lumvee-learning-house";
  const report = (payload) => {
    if (window.parent !== window) {
      window.parent.postMessage({...payload, channel}, "*");
    }
  };
  // The embed has no MiniSTEP account or Firebase: Lumvee owns all rewards.
  const oldGoTo = window.goTo;
  if (typeof oldGoTo !== "function") throw new Error("MiniSTEP goTo integration missing");
  window.goTo = function(name, ...args) {
    if (name === "welcome") {
      report({type: "close"});
      return;
    }
    return oldGoTo.call(this, name, ...args);
  };

  const rewardLine = document.createElement("p");
  rewardLine.id = "quest-reward";
  rewardLine.setAttribute("role", "status");
  rewardLine.style.cssText = "text-align:center;font-weight:800;margin:14px 8px;line-height:1.5;";
  const resultsCard = document.querySelector("#screen-results .card");
  if (!resultsCard) throw new Error("MiniSTEP results screen integration missing");
  resultsCard.appendChild(rewardLine);

  function reportRun(mode, tier, score, completed, language) {
    if (game !== mode) return;
    const validScore = typeof score === "number" && Number.isFinite(score) && score >= 0 && score <= 100;
    const qualified = completed === true && validScore && score >= 90;
    const instruction = mode === "word-match"
      ? `Match all ${VOCAB_ROUND_PAIRS} pairs in both rounds`
      : "Finish all 10 questions";
    if (entryMode) {
      rewardLine.textContent = completed === true && validScore
        ? "Check your play time in Lumvee."
        : instruction + " to earn play time in Lumvee.";
      report({type:"entry-result",tier,score:validScore ? score : null,completed:completed===true,language});
    } else if (qualified) {
      rewardLine.textContent = "Checking your Lumvee gold reward…";
      report({type:"qualified",tier,score,completed:true});
    } else {
      rewardLine.textContent = instruction + " and score at least 90/100 to earn Lumvee gold.";
    }
  }

  function wrap(name, mode, getRun) {
    const original = window[name];
    if (typeof original !== "function") throw new Error("MiniSTEP " + name + " integration missing");
    window[name] = function(...args) {
      // Capture before the native result handler switches screens.
      const run = getRun();
      const result = original.apply(this, args);
      if(run.report !== false) reportRun(mode, run.tier, run.score, run.completed, run.language);
      return result;
    };
  }
  if(game === "arithmetic-practice") {
    wrap("showArithmeticResults", "arithmetic-practice", () => ({
      report: !state.arithmeticFinished,
      tier: state.arithmeticDifficulty,
      language: "en",
      score: state.arithmeticScore,
      completed: state.arithmeticTotalQuestions === 10 && state.arithmeticIndex === 10 &&
        state.arithmeticCorrectCount + state.arithmeticWrongCount === 10
    }));
  } else {
  wrap("showResults", "sentence-builder", () => ({
    tier: String(state.level),
    language: state.lang,
    score: state.score,
    completed: state.questions.length === 10 && state.qIndex === 10
  }));
  if (entryMode) {
    // Fill in the Blank is reached through Sentence Builder's mode selector.
    // Both difficulty modes count for entry, but not learning-house gold.
    wrap("showFillBlankResults", "sentence-builder", () => ({
      tier: String(state.fillBlankCount),
      language: state.lang,
      score: state.fillBlankScore,
      completed: state.fillBlankQuestions.length === 10 && state.fillBlankIndex === 10
    }));
  }
  wrap("showVocabResults", "word-match", () => ({
    tier: "standard",
    // Word Match teaches the selected target language, not the prompt language.
    language: state.targetLang,
    score: state.vocabScore,
    completed: state.vocabPairs.length === VOCAB_ROUND_PAIRS && state.vocabBonusDone === true &&
      state.matchedCount === VOCAB_ROUND_PAIRS
  }));
  wrap("showDetectiveResults", "word-detective", () => ({
    tier: state.detectiveLang === "zh" ? "easy" : state.detectiveDifficulty,
    language: state.detectiveLang,
    score: state.detectiveScore,
    completed: state.detectiveQuestions.length === 10 && state.detectiveIndex === 10
  }));
  }
  window.addEventListener("message", (event) => {
    if (entryMode || event.source !== window.parent || event.data?.channel !== channel) return;
    const gold = event.data?.gold;
    if (!Number.isSafeInteger(gold) || gold < 0) return;
    rewardLine.textContent = gold > 0
      ? `Great score! You earned ${gold} gold in Lumvee.`
      : "Great score! You already earned the gold for this difficulty.";
  });
  window.goTo(startScreens[game]);
  report({type:"ready"});
})();
