/* Standalone MiniSTEP only. Enable the backend after the three functions are deployed. */
(() => {
  const backendEnabled = false;
  const endpoint = "https://asia-southeast1-word-adventure-123.cloudfunctions.net/";
  const $ = id => document.getElementById("reading-" + id);
  let pack = [], story = null, index = 0, correct = 0, answered = false, revision = 0;
  let buyer = null, busy = false;
  const account = () => window.firebase?.apps?.length ? firebase.auth().currentUser : null;

  function shelf(){
    story = null;
    $("exercise").hidden = true;
    $("library").hidden = false;
    const list = $("stories");
    list.replaceChildren();
    const year = Number($("year").value);
    for(const passage of [...READING_SAMPLES, ...pack].filter(item => item.year === year)){
      const button = document.createElement("button");
      button.className = "btn secondary";
      button.textContent = (READING_SAMPLES.includes(passage) ? "免费试读 · " : "") + passage.title;
      button.onclick = () => begin(passage);
      list.append(button);
    }
  }

  function begin(passage){
    story = passage; index = 0; correct = 0;
    window.WAStudent?.beginAttempt();
    $("exercise").hidden = false;
    $("library").hidden = true;
    $("title").textContent = story.title;
    $("text").textContent = story.text;
    question();
  }

  function question(){
    answered = false;
    const q = story.questions[index];
    $("prompt").textContent = (index + 1) + " / " + story.questions.length + "　" + q.prompt;
    $("feedback").textContent = "";
    $("next").hidden = true;
    $("answers").replaceChildren();
    for(const choice of shuffle([q.answer, ...q.others])){
      const button = document.createElement("button");
      button.className = "btn secondary";
      button.textContent = choice;
      button.onclick = () => {
        if(answered) return;
        answered = true;
        const right = choice === q.answer;
        if(right) correct++;
        for(const el of $("answers").children) el.disabled = true;
        const finished = index + 1 === story.questions.length;
        $("feedback").textContent = (right ? "答对了！" : "答案是：" + q.answer) + " " + q.evidence +
          (finished ? "　本篇答对 " + correct + " / " + story.questions.length + " 题。" : "");
        $("next").hidden = finished;
        if(finished) window.WAStudent?.recordAttempt({gameMode:"chinese-reading", score:correct,
          maxScore:story.questions.length, correct, incorrect:story.questions.length-correct, hintsUsed:0});
      };
      $("answers").append(button);
    }
  }

  async function call(name, user){
    const token = await user.getIdToken();
    const response = await fetch(endpoint + name, {method:"POST", headers:{
      "Content-Type":"application/json", Authorization:"Bearer " + token}, body:JSON.stringify({data:{}})});
    const data = await response.json();
    if(!response.ok) throw new Error(data.error?.message || "Please try again.");
    return data.result ?? data.data;
  }

  function resetAccount(){
    revision++; pack = []; buyer = null; busy = false;
    $("buy").hidden = true;
    $("buy").disabled = false;
    $("restore").disabled = false;
    $("status").textContent = backendEnabled ? "" : "Free samples are available. Sales have not opened.";
    shelf();
  }

  async function parentAction(checkout){
    const user = account();
    if(!backendEnabled){ $("status").textContent = "Free samples are available. Sales have not opened."; return; }
    if(!user){ $("status").textContent = "Sign in, then select Restore purchase."; window.openStudentPanel(); return; }
    if(busy) return;
    busy = true;
    const request = revision;
    $("restore").disabled = $("buy").disabled = true;
    $("status").textContent = checkout ? "Opening checkout…" : "Checking your purchase…";
    try {
      const data = await call(checkout ? "readingCheckout" : "readingLibrary", user);
      if(request !== revision || account()?.uid !== user.uid) return;
      if(checkout){
        const url = new URL(data.url);
        if(url.origin !== "https://checkout.stripe.com") throw new Error("Checkout is unavailable.");
        window.location.assign(url.href);
      } else {
        pack = data.owned ? data.passages : [];
        buyer = data.owned ? null : user.uid;
        $("buy").hidden = data.owned || !data.salesOpen;
        $("status").textContent = data.owned ? "Unlocked. Choose a story above." :
          (data.salesOpen ? "No purchase found for this account. If you just paid, use Restore purchase again in a moment." : "Sales have not opened.");
        shelf();
      }
    } catch(error){
      if(request === revision) $("status").textContent = error.message || "Could not connect. Please try again.";
    } finally {
      if(request === revision){
        busy = false; $("restore").disabled = $("buy").disabled = false;
      }
    }
  }

  window.openReading = () => { window.goTo("reading"); shelf(); };
  $("year").onchange = shelf;
  $("back").onclick = shelf;
  $("next").onclick = () => { if(answered && story && index+1 < story.questions.length){ index++; question(); } };
  $("restore").onclick = () => parentAction(false);
  $("buy").onclick = () => { if(buyer && buyer === account()?.uid) parentAction(true); };
  $("restore").hidden = !backendEnabled;
  resetAccount();
  let lastUid = account()?.uid || null;
  if(window.firebase?.apps?.length) firebase.auth().onAuthStateChanged(user => {
    const uid = user?.uid || null;
    if(uid !== lastUid) resetAccount();
    lastUid = uid;
  });
  const returning = new URLSearchParams(location.search).get("reading");
  if(returning === "return" || returning === "cancel"){
    window.openReading();
    $("parent").open = true;
    $("status").textContent = returning === "cancel" ? "Checkout cancelled." :
      "Select Restore purchase with the Google account you used at checkout.";
  }
})();
