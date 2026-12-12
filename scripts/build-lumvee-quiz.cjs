/* Build the Lumvee quiz view from MiniSTEP's current HTML and app, not a fork. */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const root = path.resolve(__dirname, "..");
const outputDir = path.resolve(process.argv[2] || path.join(root, "public"));
const source = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const bridge = fs.readFileSync(path.join(root, "js/lumvee-bridge.js"), "utf8");
const version = content => crypto.createHash("sha256").update(content).digest("hex").slice(0,12);
const layoutPath = "css/lumvee-quiz.css";
fs.accessSync(path.join(root, layoutPath), fs.constants.R_OK);
for (const handler of ["goTo", "showResults", "showFillBlankResults", "showVocabResults", "showDetectiveResults", "showArithmeticResults"]) {
  if (!new RegExp("function\\s+" + handler + "\\s*\\(").test(app)) {
    throw new Error("MiniSTEP changed the Lumvee quiz integration contract: " + handler);
  }
}
if (!/\bconst VOCAB_ROUND_PAIRS\s*=\s*8\b/.test(app) || !bridge.includes("state.matchedCount === VOCAB_ROUND_PAIRS")) {
  throw new Error("MiniSTEP and Lumvee must use the same eight-pair Word Match round");
}
if (!bridge.includes("lumvee-learning-house")) {
  throw new Error("Missing Lumvee message channel");
}
const scriptTag = source.match(/<script src="js\/app\.js(?:\?[^"]*)?"><\/script>/)?.[0];
if (!scriptTag) throw new Error("MiniSTEP app script location changed");
const forestTownScript = source.match(/<script src="js\/forest-town\.js(?:\?[^"]*)?"><\/script>/)?.[0];
if (!forestTownScript) throw new Error("MiniSTEP forest town script location changed");
const firebaseScript = source.match(/<script src="js\/firebase\.js(?:\?[^"]*)?"><\/script>/)?.[0];
if (!firebaseScript) throw new Error("MiniSTEP Firebase script location changed");
// Match the tags by path, so bumping a version query never breaks the embed.
const scriptTagFor = name => {
  const found = source.match(new RegExp('<script src="js/' + name.replace(/\./g, "\\.") + '(?:\\?[^"]*)?"></script>'))?.[0];
  if (!found) throw new Error("MiniSTEP script location changed: " + name);
  return found;
};
const noAccountServices = [
  scriptTagFor("village-collectibles.js"),
  scriptTagFor("village-ui.js"),
  '<script src="js/reading-samples.js"></script>',
  '<script src="js/reading.js"></script>',
  forestTownScript,
  '<script src="js/learning-houses.js"></script>',
  '<script src="js/daily.js?v=2"></script>',
  '<script src="js/family-access.js"></script>',
  firebaseScript,
  '<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"></script>',
  '<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js"></script>',
  '<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js"></script>'
];
let html = source
  .replace(/<dialog class="family-action-dialog"[\s\S]*?<\/dialog>/, "")
  .replace(/<header class="learning-header"[\s\S]*?<\/header>/, "")
  .replace(/<aside id="learning-house"[\s\S]*?<\/aside>/, "")
  .replace(/  <!-- WELCOME \/ LOGIN -->[\s\S]*?(?=  <!-- FOREST TOWN:)/, "")
  .replace(/  <section class="screen" id="screen-reading">[\s\S]*?<\/section>/, "")
  .replace(/^.*onclick="openReading\(\)".*$/gm, "");
/* Daily Practice is a MiniSTEP-only entry point; the embed must not carry it. */
const dailyScreens = /  <!-- DAILY PRACTICE: DIFFICULTY -->[\s\S]*?<!-- DAILY PRACTICE: PICTURE PAL -->[\s\S]*?<\/section>/;
if (!dailyScreens.test(html)) {
  throw new Error("MiniSTEP Daily Practice screens location changed");
}
html = html.replace(dailyScreens, "");
for (const tag of noAccountServices) {
  if (!html.includes(tag)) throw new Error("MiniSTEP embed build script contract changed: " + tag);
  html = html.replace(tag, "");
}
html = html.replace(scriptTag, `<script>
/* Lumvee manages player accounts and scores. Do not connect to MiniSTEP Firestore. */
window.WAStudent = {beginAttempt(){}, recordAttempt(){}};
</script>
<script src="js/app.js?v=${version(app)}"></script>
<script src="js/lumvee-bridge.js?v=${version(bridge)}"></script>`);
html = html.replace("<body>", '<body class="lumvee-quiz-embed">');
html = html.replace("</head>", `<link rel="stylesheet" href="${layoutPath}?v=${version(fs.readFileSync(path.join(root, layoutPath)))}">\n</head>`);
for (const id of [
  "screen-language", "screen-vocab-base", "screen-detective-language", "screen-arithmetic-operation", "screen-arithmetic-game", "screen-results"
]) {
  if (!html.includes('id="' + id + '"')) throw new Error("Missing quiz screen: " + id);
}
fs.mkdirSync(outputDir, {recursive:true});
const output = path.join(outputDir, "lumvee-quiz.html");
fs.writeFileSync(output, html);
console.log("Built MiniSTEP-backed Lumvee quizzes at " + output);
