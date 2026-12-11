/* Daily Practice: five different houses, mixed across the three languages,
   each a short round. Additive only: it sets the same state the picker
   screens set, then calls the existing start functions, and it catches the
   shared results screen so a run can move from house to house. Standalone
   play, the pickers and the Lumvee embed are untouched. */
(function(){
  "use strict";

  const LANGS = ["en", "ms", "zh"];
  const LANG_NAME = { en: "English", ms: "Bahasa Melayu", zh: "中文" };
  const DIFFICULTY_LABEL = { easy: "Easy", medium: "Medium", hard: "Hard" };
  /* Each line describes the card across every house, not one house's vocabulary. */
  const DIFFICULTY_COPY = [
    { key: "easy", label: "Easy", emoji: "🌱", note: "Each house at its easiest" },
    { key: "medium", label: "Medium", emoji: "🌟", note: "One step up in each house" },
    { key: "hard", label: "Hard", emoji: "🔥", note: "Each house at its hardest" }
  ];
  const SLOTS = 5;
  const SHORT_QUESTIONS = 5;
  const SHORT_STORY = 1;
  const SHORT_PAIRS = 5;

  function shuffleWith(list, rand){
    const out = list.slice();
    for(let i = out.length - 1; i > 0; i--){
      const j = Math.floor(rand() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  /* Each house knows which languages it can play in, the label it already
     shows for a difficulty, how to start itself, and how to read its score. */
  const HOUSES = {
    "sentence-builder": {
      label: "Sentence Builder",
      languages(){ return LANGS.slice(); },
      detail(lang, diff){ return diff === "easy" ? "Standard 1 · Easier" : "Standard 2 · Harder"; },
      launch(lang, diff){
        state.mode = "sentence";
        state.lang = lang;
        state.level = diff === "easy" ? 1 : 2;
        startGame();
      },
      score(){
        const attempted = state.correctCount + state.wrongCount;
        return { earned: state.score, max: Math.max(1, attempted * state.marksPerQuestion) };
      }
    },
    "arithmetic-practice": {
      label: "Arithmetic Practice",
      /* Its screens are hardcoded English, so it only plays in an English slot. */
      languages(){ return ["en"]; },
      detail(lang, diff){ return "Mixed Practice · " + DIFFICULTY_LABEL[diff]; },
      launch(lang, diff){
        state.mode = "arithmetic";
        state.arithmeticOperation = "mixed";
        state.arithmeticDifficulty = diff;
        state.arithmeticTotalQuestions = SHORT_QUESTIONS;
        startArithmeticGame();
      },
      score(){
        return { earned: state.arithmeticScore, max: Math.max(1, state.arithmeticTotalQuestions * 10) };
      }
    },
    "picture-pal": {
      label: "Picture Pal",
      /* Always plays its Mixed card, so its slot carries no single language. */
      neutral: true,
      languages(){ return LANGS.slice(); },
      detail(){ return "Year 1 · Mixed, all three languages"; },
      launch(){ showDailyEmbed(); },
      score(){ return { earned: 0, max: 100 }; }
    },
    "word-detective": {
      label: "Word Detective",
      /* Chinese has no difficulty screen and always hides one letter. */
      languages(diff){ return diff === "easy" ? LANGS.slice() : ["en", "ms"]; },
      detail(lang, diff){
        if(lang === "zh") return "Hide 1 letter";
        const hidden = { easy: 1, medium: 2, hard: 3 }[diff];
        return "Hide " + hidden + (hidden === 1 ? " letter" : " letters");
      },
      launch(lang, diff){
        state.detectiveLang = lang;
        state.detectiveCategory = "mixed";
        state.detectiveDifficulty = lang === "zh" ? "easy" : diff;
        startDetectiveGame();
      },
      score(){
        return { earned: state.detectiveScore, max: Math.max(1, state.detectiveTotalPossible) };
      }
    },
    "story-blanks": {
      label: "Story Blanks",
      languages(){ return LANGS.slice(); },
      detail(lang, diff){ return diff === "easy" ? "Standard 1 · 5 blanks" : "Standard 2 · 8 blanks"; },
      launch(lang, diff){
        state.storyLang = lang;
        state.storyLevel = diff === "easy" ? 1 : 2;
        /* The story screen loads its pack from the instructions screen, so show it first. */
        previousGoTo("story-instructions");
        startStoryGame();
      },
      score(){
        const finished = state.storyCorrectCount;
        return { earned: state.storyScore, max: Math.max(1, finished * state.storyMarksPerStory) };
      }
    },
    "math-quiz": {
      label: "Math Quiz",
      /* Chinese questions only. */
      languages(){ return ["zh"]; },
      detail(lang, diff){ return { easy: "一年级", medium: "二年级", hard: "三年级" }[diff]; },
      launch(lang, diff){
        state.mathQuizYear = { easy: "1", medium: "2", hard: "3" }[diff];
        startMathQuizGame();
      },
      score(){
        return { earned: state.mathQuizScore, max: Math.max(1, state.mathQuizTotalPossible) };
      }
    },
    "word-match": {
      label: "Word Match",
      languages(){ return LANGS.slice(); },
      detail(lang, diff){ return "Pairs · " + DIFFICULTY_LABEL[diff]; },
      launch(lang, diff, slotIndex){
        const others = LANGS.filter(code => code !== lang);
        state.baseLang = lang;
        state.targetLang = others[slotIndex % others.length];
        state.vocabCategory = "mixed";
        state.vocabDifficulty = diff;
        startVocabGame();
      },
      score(){
        return { earned: state.vocabScore, max: Math.max(1, state.vocabTotalPossible || 100) };
      }
    }
  };

  const HOUSE_IDS = Object.keys(HOUSES);

  /* Every 5-slot language pattern that uses all three languages and never
     repeats one next to itself. */
  function allPatterns(){
    const out = [];
    (function walk(prefix){
      if(prefix.length === SLOTS){
        if(new Set(prefix).size === LANGS.length) out.push(prefix.slice());
        return;
      }
      for(const lang of LANGS){
        if(prefix.length && prefix[prefix.length - 1] === lang) continue;
        prefix.push(lang);
        walk(prefix);
        prefix.pop();
      }
    })([]);
    return out;
  }

  /* A language-neutral house (Picture Pal) cannot carry its slot's language, so
     the other slots still have to cover all three. */
  function coversEveryLanguage(plan){
    const spoken = new Set(plan.filter(slot => !slot.neutral).map(slot => slot.language));
    return spoken.size === LANGS.length;
  }

  function place(pattern, slot, used, plan, diff, rand){
    if(slot === pattern.length) return coversEveryLanguage(plan);
    const lang = pattern[slot];
    const options = shuffleWith(
      HOUSE_IDS.filter(id => !used.has(id) && HOUSES[id].languages(diff).includes(lang)),
      rand
    );
    for(const id of options){
      used.add(id);
      plan.push({
        house: id,
        language: lang,
        neutral: Boolean(HOUSES[id].neutral),
        label: HOUSES[id].label,
        detail: HOUSES[id].detail(lang, diff)
      });
      if(place(pattern, slot + 1, used, plan, diff, rand)) return true;
      plan.pop();
      used.delete(id);
    }
    return false;
  }

  /* Five different houses, one per slot, each in its slot's language, with no
     two neighbouring slots in the same language. */
  function buildPlan(diff, random){
    const rand = random || Math.random;
    for(const pattern of shuffleWith(allPatterns(), rand)){
      const plan = [];
      if(place(pattern, 0, new Set(), plan, diff, rand)) return plan;
    }
    return null;
  }

  const API = {
    LANGS, LANG_NAME, DIFFICULTIES: ["easy", "medium", "hard"], DIFFICULTY_LABEL,
    HOUSES, HOUSE_IDS, SLOTS, SHORT_QUESTIONS, SHORT_STORY, SHORT_PAIRS,
    allPatterns, buildPlan, coversEveryLanguage,
    get active(){ return Boolean(run); },
    get run(){ return run; }
  };

  let run = null;
  let lastRun = null;

  if(typeof window !== "undefined"){
    window.MiniStepDaily = API;
    window.DAILY_PRACTICE = API;
  }
  if(typeof document === "undefined" || typeof window === "undefined") return;

  const params = new URLSearchParams((window.location && window.location.search) || "");
  const embedded = Boolean(params.get("game") || params.get("embed"));
  if(embedded) return;

  const previousGoTo = window.goTo;
  if(typeof previousGoTo !== "function") return;

  /* ---------------- RUN FLOW ---------------- */

  function renderDailyDifficultyGrid(){
    const grid = document.getElementById("daily-difficulty-grid");
    if(!grid) return;
    grid.replaceChildren();
    for(const item of DIFFICULTY_COPY){
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-card";
      button.dataset.difficulty = item.key;
      const emoji = document.createElement("span");
      emoji.className = "emoji";
      emoji.textContent = item.emoji;
      button.append(emoji, item.label);
      const note = document.createElement("small");
      note.textContent = item.note;
      button.append(note);
      button.onclick = () => startDailyRun(item.key);
      grid.append(button);
    }
  }

  function startDailyRun(diff){
    const plan = buildPlan(diff);
    if(!plan) return;
    run = { difficulty: diff, plan, index: 0, results: [] };
    launchSlot();
  }

  function launchSlot(){
    const slot = run.plan[run.index];
    HOUSES[slot.house].launch(slot.language, run.difficulty, run.index);
  }

  function slotDetail(slot){
    return slot.neutral ? slot.detail : LANG_NAME[slot.language] + " · " + slot.detail;
  }

  function describeSlot(slot){
    return slot.label + " · " + slotDetail(slot);
  }

  function percent(earned, max){
    if(!max) return 0;
    return Math.max(0, Math.min(100, Math.round((earned / max) * 100)));
  }

  function runningTotal(){
    return run.results.reduce((sum, item) => sum + item.percent, 0);
  }

  function finishSlot(override){
    const slot = run.plan[run.index];
    const house = HOUSES[slot.house];
    const score = override || house.score();
    run.results.push({
      house: slot.house,
      label: slot.label,
      language: slot.language,
      neutral: Boolean(slot.neutral),
      detail: slot.detail,
      percent: percent(score.earned, score.max),
      earned: score.earned,
      max: score.max,
      skipped: Boolean(override && override.skipped)
    });
    if(run.results.length >= SLOTS) showDailySummary();
    else showDailyNext();
  }

  function showDailyNext(){
    const done = run.results.length;
    const last = run.results[done - 1];
    document.getElementById("daily-next-title").textContent = "House " + done + " of " + SLOTS + " done";
    document.getElementById("daily-next-line").textContent = describeSlot(last);
    document.getElementById("daily-next-score").textContent = last.percent;
    document.getElementById("daily-next-count").textContent = done + "/" + SLOTS;
    document.getElementById("daily-next-total").textContent = runningTotal();
    const next = run.plan[done];
    const button = document.getElementById("btn-daily-next");
    button.textContent = "Next: " + next.label + (next.neutral ? "" : " (" + LANG_NAME[next.language] + ")") + " ▶";
    previousGoTo("daily-next");
  }

  function showDailySummary(){
    const total = runningTotal();
    const rows = document.getElementById("daily-results-list");
    rows.replaceChildren();
    for(const item of run.results){
      const row = document.createElement("div");
      row.className = "daily-row";
      const left = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = item.label;
      const note = document.createElement("small");
      note.textContent = slotDetail(item) + (item.skipped ? " · skipped" : "");
      left.append(title, note);
      const score = document.createElement("span");
      score.className = "daily-score";
      score.textContent = item.percent + "/100";
      row.append(left, score);
      rows.append(row);
    }
    document.getElementById("daily-total").textContent = total;
    document.getElementById("daily-difficulty-used").textContent = DIFFICULTY_LABEL[run.difficulty];
    document.getElementById("daily-houses-used").textContent = String(run.results.length);
    const ratio = total / (SLOTS * 100);
    let grade = "F";
    if(ratio >= 0.9) grade = "A+";
    else if(ratio >= 0.75) grade = "A";
    else if(ratio >= 0.6) grade = "B";
    else if(ratio >= 0.4) grade = "C";
    else if(ratio > 0) grade = "D";
    /* Same medals as every other results screen (UI_TEXT.grades). */
    const faces = { "A+": "🏆", "A": "🥇", "B": "🥈", "C": "🥉", "D": "🙂", "F": "🌱" };
    const messages = {
      "A+": "Five houses, all of them strong!",
      "A": "Five houses done, very good!",
      "B": "Five houses done. Nice work!",
      "C": "Five houses done. Keep going!",
      "D": "Five houses done. Practice makes it easier.",
      "F": "Five houses done. Tomorrow is a fresh start."
    };
    document.getElementById("daily-grade-emoji").textContent = faces[grade];
    document.getElementById("daily-grade-label").textContent = grade;
    document.getElementById("daily-grade-msg").textContent = messages[grade];
    previousGoTo("daily-results");
    /* Fire the celebration while the run is still marked active, so it is drawn
       inside this screen and behind the card rather than over the rows. */
    if(ratio >= 0.6){ playFanfare(); launchConfetti(40); }
    /* Keep the run marked active until he leaves this screen: the house's own
       results handler fires its celebration right after this returns, and that
       must land inside this screen too. */
    lastRun = run;
  }

  /* Celebration confetti belongs behind the card, never over a word. During a
     run the app's confetti is drawn inside the daily screen itself, under the
     card; outside a run nothing changes. */
  let confettiHolder = null;

  function dailyConfetti(count){
    const screen = document.querySelector(".screen.active");
    if(!screen) return;
    if(!confettiHolder || confettiHolder.parentElement !== screen){
      confettiHolder = document.createElement("div");
      confettiHolder.className = "daily-confetti";
      confettiHolder.setAttribute("aria-hidden", "true");
      screen.prepend(confettiHolder);
    }
    const colours = ["#FF6F61", "#FFD23F", "#3FCB86", "#6C7BFF", "#FF9F1C"];
    const pieces = count || 40;
    for(let i = 0; i < pieces; i++){
      const piece = document.createElement("div");
      piece.className = "confetti";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = colours[Math.floor(Math.random() * colours.length)];
      piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      const duration = 1.6 + Math.random() * 1.2;
      piece.style.transition = `transform ${duration}s ease-in, opacity ${duration}s ease-in`;
      confettiHolder.appendChild(piece);
      requestAnimationFrame(() => {
        piece.style.transform = `translateY(${window.innerHeight + 40}px) rotate(${Math.random() * 720 - 360}deg)`;
        piece.style.opacity = "0.15";
      });
      setTimeout(() => piece.remove(), duration * 1000 + 100);
    }
  }

  const appConfetti = window.launchConfetti;
  if(typeof appConfetti === "function"){
    window.launchConfetti = function(count){
      if(run){ dailyConfetti(count); return; }
      return appConfetti.apply(this, arguments);
    };
  }

  function showDailyEmbed(){
    const frame = document.getElementById("daily-frame");
    frame.src = "assets/picture-pals/index.html?embed=daily&lang=mixed";
    previousGoTo("daily-embed");
  }

  window.dailyNextHouse = function(){
    if(!run) return;
    run.index += 1;
    if(run.index >= SLOTS){ showDailySummary(); return; }
    launchSlot();
  };

  window.dailyPlayAgain = function(){
    const diff = (lastRun && lastRun.difficulty) || "medium";
    run = null;
    startDailyRun(diff);
  };

  window.dailyStopRun = function(){
    run = null;
    previousGoTo("welcome");
  };

  window.dailySkipSlot = function(){
    if(!run) return;
    finishSlot({ earned: 0, max: 100, skipped: true });
  };

  window.renderDailyDifficultyGrid = renderDailyDifficultyGrid;
  window.startDailyRun = startDailyRun;

  /* Catch the shared results screen so a run can move to the next house. */
  window.goTo = function(name){
    if(run && name === "results"){ finishSlot(); return; }
    if(run && (name === "welcome" || name === "daily")){ run = null; }
    return previousGoTo.apply(this, arguments);
  };

  /* Picture Pal reports from its own page. */
  window.addEventListener("message", function(event){
    const data = event.data;
    if(!run || !data || data.channel !== "ministep-daily") return;
    if(data.type !== "entry-result" || data.completed !== true) return;
    if(run.plan[run.index].house !== "picture-pal") return;
    finishSlot({ earned: Number(data.score) || 0, max: 100 });
  });

  document.addEventListener("DOMContentLoaded", function(){
    if(document.getElementById("screen-daily")) renderDailyDifficultyGrid();
  });
})();
