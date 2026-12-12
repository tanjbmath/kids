
(function(){
  const firebaseConfig = {
    apiKey: "AIzaSyD--M6etSSgCCXInbNmifuP3VwfPe2y2g8",
    authDomain: "word-adventure-123.firebaseapp.com",
    projectId: "word-adventure-123",
    storageBucket: "word-adventure-123.firebasestorage.app",
    messagingSenderId: "229129841190",
    appId: "1:229129841190:web:6936c4171514749683d4e7",
    measurementId: "G-BXMV8H6ZS3"
  };
  // The owner's account and the testing account both hold the admin powers.
  const ADMIN_EMAILS = ["jansencastella2@gmail.com", "junbin89@gmail.com"];
  let auth, db, user=null, profile=null;
  const $=id=>document.getElementById(id);
  const status=(message,error=false)=>{const el=$("wa-profile-status");el.textContent=message||"";el.classList.toggle("error",!!error);};
  const isAdmin=()=>user&&ADMIN_EMAILS.includes(String(user.email||"").toLowerCase());
  const prettyMode=k=>String(k||"").replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase());
  const escapeHtml=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const levelForXp=xp=>Math.floor(Math.max(0,Number(xp)||0)/100)+1;
  const MODE_FAVOURITE_BADGES={
    "sentence-builder":"📝 Sentence Star",
    "word-match":"🔤 Word Matcher",
    "story-blanks":"📖 Story Solver",
    "ringgit-shop":"💰 Ringgit Ranger",
    "arithmetic-practice":"🧮 Arithmetic Ace",
    "word-detective":"🕵️ Word Detective",
    "fill-in-the-blank":"🧩 Blank Builder",
    "math-quiz":"🧮 Quiz Whiz"
  };
  function addModeAchievements(badges,stats){
    const attemptsByMode=Object.fromEntries(Object.keys(MODE_FAVOURITE_BADGES).map(mode=>[mode,Math.max(0,Number(stats[mode]?.attempts)||0)]));
    const playedModes=Object.values(attemptsByMode).filter(attempts=>attempts>0).length;
    if(playedModes>=3)badges.push("🧭 Game Explorer");
    const activeModes=Object.keys(MODE_FAVOURITE_BADGES).filter(mode=>mode!=="ringgit-shop");
    if(activeModes.every(mode=>attemptsByMode[mode]>0))badges.push("🌈 All-Round Adventurer");
    const ranked=Object.entries(attemptsByMode).sort(([,a],[,b])=>b-a),[favouriteMode,favouriteAttempts]=ranked[0];
    if(favouriteAttempts>=3&&favouriteAttempts>ranked[1][1])badges.push(MODE_FAVOURITE_BADGES[favouriteMode]);
  }
  const slots = ["1", "2", "3", "4"];
  let roster = new Map(), slot = null, revision = 0, attempt = null, creationId = null;
  const picturePalResumeKey = "ministep.picture-pal.resume";
  function rememberPicturePalChild(event){
    if(event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    try{
      if(user && profile && slots.includes(slot)){
        sessionStorage.setItem(picturePalResumeKey, JSON.stringify({uid:user.uid, slot, creationId:profile.creationId ?? null}));
      }else sessionStorage.removeItem(picturePalResumeKey);
    }catch{} // Storage may be disabled; the regular family picker still works.
  }
  function takePicturePalReturn(){
    const url = new URL(location.href);
    const marked = url.searchParams.get("picture-pal") === "return";
    const back = performance.getEntriesByType("navigation")[0]?.type === "back_forward";
    if(marked){
      url.searchParams.delete("picture-pal");
      history.replaceState(history.state, "", url);
    }
    try{
      const saved = sessionStorage.getItem(picturePalResumeKey);
      sessionStorage.removeItem(picturePalResumeKey);
      return marked || back ? JSON.parse(saved) : null;
    }catch{ return null; }
  }
  function picturePalChild(resume, uid, family){
    if(!resume || resume.uid !== uid || !slots.includes(resume.slot)) return null;
    const saved = family.get(resume.slot);
    return saved && (saved.creationId ?? null) === resume.creationId ? resume.slot : null;
  }
  document.querySelector('a[data-house="picture-pal"]')?.addEventListener("click", rememberPicturePalChild);
  function childRef(uid, number){
    const first = db.collection("students").doc(uid);
    return number === "1" ? first : first.collection("children").doc(number);
  }
  function scoreRef(uid, number){
    return db.collection("leaderboard").doc(number === "1" ? uid : uid + "~" + number);
  }
  // The houses a usage counter may record. Kept in step with usageShape() in
  // firestore.rules; anything else is skipped rather than written and refused.
  const USAGE_MODES = ["sentence-builder","fill-in-the-blank","word-detective","word-match","story-blanks","arithmetic-practice","math-quiz","chinese-reading"];
  // Fill-in-the-Blank is a mode inside Sentence Builder: its rounds feed that
  // house, so no quiz type is a dead end for collectibles.
  const VILLAGE_HOUSE = {
    "fill-in-the-blank":"sentence-builder"
  };
  // Usage counters live beside the profile, one document per day, holding how many
  // rounds that profile finished in each house. No name, no new identifier: the
  // document is keyed by the profile that already exists and the date.
  function usageRef(uid, number, dayKey){
    return childRef(uid, number).collection("usage").doc(dayKey);
  }
  // Deliberately outside the attempt transaction and deliberately silent: a counter
  // that fails must never cost a child the round they just finished.
  async function bumpUsage(uid, number, dayKey, mode){
    if(!USAGE_MODES.includes(mode)) return;
    try{
      await usageRef(uid, number, dayKey).set({
        date: dayKey,
        houses: {[mode]: firebase.firestore.FieldValue.increment(1)},
        total: firebase.firestore.FieldValue.increment(1),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, {merge:true});
    }catch(e){ /* usage counters are best-effort only */ }
  }
  const panelTitles = {
    signin:"Parent login", leaderboard:"Village leaderboard", family:"Family profiles",
    nickname:"Create a child profile", dashboard:"My backpack", access:"Family access", admin:"Profile administration"
  };
  // The native dialog keeps the profile behind it inert and restores the triggering control.
  window.requestFamilyAction = function({title, description, accept, nickname = false, danger = false}){
    const dialog = $("family-action-dialog");
    if(dialog.open) return Promise.resolve(null);
    const input = $("family-action-input"), button = $("family-action-accept");
    $("family-action-title").textContent = title;
    $("family-action-description").textContent = description;
    $("family-action-field").hidden = !nickname;
    input.value = "";
    input.required = nickname;
    button.textContent = accept;
    button.classList.toggle("danger", danger);
    dialog.returnValue = "cancel";
    return new Promise(resolve => {
      dialog.addEventListener("close", () => {
        const result = dialog.returnValue === "accept" ? input.value : null;
        input.value = "";
        resolve(result);
      }, {once:true});
      dialog.showModal();
      if(nickname) input.focus();
    });
  };
  function openPanel(){
    const dialog = $("wa-profile-modal");
    dialog.classList.add("open");
    if(!dialog.open) dialog.showModal();
  }
  function show(view){
    $("wa-profile-title").textContent = panelTitles[view];
    if(view !== "access") window.MiniSTEPAccess.clear();
    for(const id of ["signin","leaderboard","nickname","dashboard","admin","family","access"]){
      $("wa-"+id+"-view").style.display = id === view ? "" : "none";
    }
  }
  function updateProfileButton(){
    const name = profile?.displayName;
    $("wa-home-account").textContent = name ? name : (user ? "Choose child" : "👤 Parent login");
    $("wa-town-account").textContent = name ? name : (user ? "Choose child" : "👤 Account");
  }
  function renderFamily(){
    show("family");
    $("wa-children").replaceChildren();
    for(const [number, data] of roster){
      const button=document.createElement("button");
      button.type="button";
      button.className="wa-action";
      button.textContent=data.displayName;
      button.onclick=()=>selectChild(number);
      $("wa-children").append(button);
    }
    $("wa-child-count").textContent=roster.size+" of 4 child profiles";
    $("wa-add-child").disabled=roster.size>=slots.length;
    $("wa-open-admin").hidden=!isAdmin();
  }
  function selectChild(number){
    if(!roster.has(number)) return;
    ++revision;
    slot=number; profile=roster.get(number);
    updateProfileButton();
    status("");
    window.WAVillageUI?.stateChanged();
    window.closeStudentPanel();
  }
  function openDashboard(){
    $("wa-welcome-name").textContent="Progress for "+profile.displayName;
    for(const id of ["wa-level","wa-xp","wa-attempts"]) $(id).textContent="…";
    for(const id of ["wa-badges","wa-game-stats","wa-recent-attempts"]) $(id).replaceChildren();
    show("dashboard");
    refreshDashboard(profile);
  }
  async function loadFamily(initial=false, picturePalReturn=null){
    if(!user) return;
    const uid=user.uid, request=++revision;
    const root=childRef(uid,"1");
    show("family");
    $("wa-children").replaceChildren();
    $("wa-child-count").textContent="Loading child profiles…";
    $("wa-add-child").disabled=true;
    $("wa-open-admin").hidden=!isAdmin();
    status("");
    try{
      const [first,extra]=await Promise.all([root.get(),root.collection("children").get()]);
      if(request!==revision) return;
      roster=new Map();
      if(first.exists) roster.set("1",first.data());
      for(const child of extra.docs){
        if(slots.includes(child.id) && child.id!=="1") roster.set(child.id,child.data());
      }
      if(initial){
        slot = picturePalChild(picturePalReturn, uid, roster);
        if(!slot && roster.size===1) slot=roster.keys().next().value;
      }
      if(!roster.has(slot)) slot=null;
      profile=roster.get(slot)||null;
      updateProfileButton();
      window.WAVillageUI?.stateChanged();
      renderFamily();
      if(initial){
        if(profile) window.closeStudentPanel();
        else openPanel();
      }
    }catch(e){
      if(request===revision){
        status("Could not load this family: "+e.message,true);
        $("wa-child-count").textContent="Use Refresh profiles to try again.";
      }
    }
  }
  function addChild(){
    creationId=uuid();
    ++revision;
    status("");
    $("wa-nickname").value="";
    $("wa-save-nickname").disabled=false;
    show("nickname");
    $("wa-nickname").focus();
  }
  async function saveNickname(){
    const name=$("wa-nickname").value.normalize("NFKC").trim().replace(/\s+/g," ").slice(0,30);
    if(!user || !creationId || $("wa-save-nickname").disabled) return;
    if(name.length<2){status("Choose a nickname with at least 2 characters.",true);return;}
    const uid=user.uid, id=creationId, request=revision;
    $("wa-save-nickname").disabled=true;
    try{
      const created=await db.runTransaction(async tx=>{
        // A fixed document per slot makes concurrent additions contend on the same empty slot.
        for(const number of slots){
          const ref=childRef(uid,number), old=await tx.get(ref);
          if(old.exists){
            if(old.get("creationId")===id) return number;
            continue;
          }
          const updatedAt=firebase.firestore.FieldValue.serverTimestamp();
          const score={displayName:name,totalXp:0,totalAttempts:0,updatedAt};
          tx.set(ref,{...score,creationId:id,active:true,dailyXp:0,dailyXpDate:"",gameStats:{},createdAt:updatedAt});
          tx.set(scoreRef(uid,number),score);
          return number;
        }
        return null;
      });
      if(request!==revision) return;
      creationId=null;
      await loadFamily();
      if(user?.uid!==uid || revision!==request+1) return;
      if(created && roster.has(created)) selectChild(created);
      else if(!created) status("This family already has four child profiles.");
    }catch(e){
      if(request===revision) status("Could not create this child profile: "+e.message,true);
    }finally{
      if(user?.uid===uid) $("wa-save-nickname").disabled=false;
    }
  }
  async function googleSignIn(){try{const provider=new firebase.auth.GoogleAuthProvider();provider.setCustomParameters({prompt:"select_account"});await auth.signInWithPopup(provider);}catch(e){status(e.message||"Google sign-in did not finish.",true);}}
  async function refreshDashboard(loaded){
    if(!profile||!user)return;
    const request=++revision;
    try{
      const ref=childRef(user.uid,slot);
      const d=loaded || (await ref.get()).data();
      if(request!==revision) return;
      if(!d){status("Your saved profile could not be found.",true);return;}
      const xp=Number(d.totalXp);
      if(!Number.isFinite(xp)||xp<0){status("Your saved XP is invalid.",true);return;}
      const stats=d.gameStats||{};
      profile={...d,totalXp:xp};
      roster.set(slot,profile);
      $("wa-welcome-name").textContent="Welcome back, "+d.displayName+"!";$("wa-level").textContent=String(levelForXp(xp));$("wa-xp").textContent=String(xp);$("wa-attempts").textContent=String(d.totalAttempts||0);
      const badges=[];if((d.totalAttempts||0)>=1)badges.push("🌱 First Steps");if((d.totalAttempts||0)>=10)badges.push("🎯 10 Attempts");if(xp>=100)badges.push("⭐ 100 XP");if(xp>=500)badges.push("💎 500 XP");addModeAchievements(badges,stats);
      $("wa-badges").innerHTML=badges.length?badges.map(b=>'<span class="wa-badge">'+escapeHtml(b)+"</span>").join(""):'<span class="wa-muted">Play a game to earn your first achievement.</span>';
      $("wa-game-stats").innerHTML=Object.entries(stats).length?Object.entries(stats).map(([k,v])=>'<div class="wa-attempt-row"><span>'+escapeHtml(prettyMode(k))+'</span><span><b>'+(Number(v.attempts)||0)+"</b> plays · best "+(Number(v.bestScore)||0)+"</span></div>").join(""):'<p class="wa-muted">No games completed yet.</p>';
      const attempts=await ref.collection("attempts").orderBy("completedAt","desc").limit(10).get();if(request!==revision)return;$("wa-recent-attempts").innerHTML=attempts.empty?'<p class="wa-muted">Your completed games will appear here.</p>':attempts.docs.map(doc=>{const a=doc.data(),date=a.completedAt?.toDate?a.completedAt.toDate().toLocaleDateString():"";return '<div class="wa-attempt-row"><span>'+escapeHtml(prettyMode(a.gameMode))+'<br><span class="wa-muted">'+date+"</span></span><span><b>"+(Number(a.score)||0)+"/"+(Number(a.maxScore)||0)+'</b><br><span class="wa-muted">+'+(Number(a.xpAwarded)||0)+" XP</span></span></div>";}).join("");
      updateProfileButton();await refreshLeaderboard();
    }catch(e){if(request===revision)status("Could not load progress: "+(e.message||"try again"),true);}
  }
  async function refreshLeaderboard(){try{const snap=await db.collection("leaderboard").orderBy("totalXp","desc").limit(10).get(),players=snap.docs.map(doc=>{const d=doc.data(),totalXp=Math.max(0,Number(d.totalXp)||0);return {displayName:d.displayName||"Player",totalXp,level:levelForXp(totalXp)};}).sort((a,b)=>b.level-a.level||b.totalXp-a.totalXp||a.displayName.localeCompare(b.displayName)).slice(0,10),box=$("wa-leaderboard"),full=$("wa-leaderboard-full");const markup=players.length?players.map((player,i)=>'<div class="wa-leaderboard-row"><span class="wa-leaderboard-rank">'+(i+1)+'</span><span class="wa-leaderboard-name">'+escapeHtml(player.displayName)+'</span><span>Level '+player.level+" · "+player.totalXp+' XP</span></div>').join(""):'<p class="wa-muted">Be the first to play!</p>';if(box)box.innerHTML=markup;if(full)full.innerHTML=markup;}catch(e){const fallback='<p class="wa-muted">Leaderboard is unavailable right now.</p>';const box=$("wa-leaderboard"),full=$("wa-leaderboard-full");if(box)box.innerHTML=fallback;if(full)full.innerHTML=fallback;}}
  function localDayKey(date){
    const d = date || new Date();
    const pad = n => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function lastDays(count){
    const now = new Date(), out = [];
    for(let i = 0; i < count; i++) out.push(localDayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)));
    return out;
  }
  // Folds per-profile usage maps into one row per day: total rounds, how many
  // profiles played, and the count per house. Also counts the week's distinct
  // children and how many of them came back on a second day, which a per-day
  // maximum cannot tell you. Pure, so it can be tested.
  function summariseUsageWeek(days, profileUsages){
    const rows = days.map(day => ({day, total:0, profiles:0, houses:{}}));
    const byDay = new Map(rows.map(row => [row.day, row]));
    let children = 0, returned = 0;
    (profileUsages || []).forEach(map => {
      if(!map || !map.forEach) return;
      let activeDays = 0;
      map.forEach((usage, day) => {
        const row = byDay.get(day);
        if(!row || !usage) return;
        const total = Number(usage.total) || 0;
        if(total <= 0) return;
        activeDays += 1;
        row.total += total;
        row.profiles += 1;
        Object.keys(usage.houses || {}).forEach(house => {
          const count = Number(usage.houses[house]) || 0;
          if(count > 0) row.houses[house] = (row.houses[house] || 0) + count;
        });
      });
      if(activeDays > 0) children += 1;
      if(activeDays >= 2) returned += 1;
    });
    return {rows, children, returned};
  }
  function usageWeekHtml(days, profileUsages, readFailures){
    const {rows, children, returned} = summariseUsageWeek(days, profileUsages);
    const failures = Number(readFailures) || 0;
    const today = localDayKey();
    const weekRounds = rows.reduce((sum, row) => sum + row.total, 0);
    const head = '<div class="wa-usage-head"><b>This week</b><span class="wa-muted">last 7 days, your time</span></div>';
    const summary = weekRounds
      ? '<p class="wa-usage-summary">' + weekRounds + (weekRounds === 1 ? ' round' : ' rounds') + ' · ' + children + (children === 1 ? ' child played' : ' children played') + '</p>'
        + '<p class="wa-usage-returned">' + (returned
            ? returned + (returned === 1 ? ' child came back on two or more days' : ' children came back on two or more days')
            : 'no child has come back on a second day yet') + '</p>'
      : '<p class="wa-usage-summary">' + (failures ? 'No rounds in the counters that could be read.' : 'No rounds recorded yet.') + '</p>';
    const warn = failures
      ? '<p class="wa-usage-warn">Could not read ' + failures + (failures === 1 ? ' daily counter' : ' daily counters') + ', so these numbers are incomplete.</p>'
      : '';
    const body = rows.map(row => {
      const date = new Date(row.day + 'T00:00:00');
      const label = row.day === today ? 'Today' : date.toLocaleDateString(undefined, {weekday:'short', day:'numeric', month:'short'});
      const right = row.total
        ? row.total + (row.total === 1 ? ' round' : ' rounds') + ' · ' + row.profiles + (row.profiles === 1 ? ' child' : ' children')
        : 'no rounds';
      const houses = Object.keys(row.houses)
        .sort((a, b) => row.houses[b] - row.houses[a] || prettyMode(a).localeCompare(prettyMode(b)))
        .map(house => prettyMode(house) + ' ' + row.houses[house])
        .join(' · ');
      return '<div class="wa-usage-row"><span class="wa-usage-day">' + escapeHtml(label) + '</span><span class="wa-usage-count">' + escapeHtml(right) + '</span>' + (houses ? '<span class="wa-usage-houses">' + escapeHtml(houses) + '</span>' : '') + '</div>';
    }).join('');
    const empty = (weekRounds || failures) ? '' : '<p class="wa-muted">Nothing recorded in the last 7 days. Each finished round adds to its house and day, so this fills in as the children play.</p>';
    return head + summary + warn + '<div class="wa-usage-days">' + body + '</div>' + empty;
  }
  // Reads one profile's daily counters. A read that fails is counted, never
  // turned into a quiet zero, so a broken read cannot read as no activity.
  async function readUsageDays(target, days){
    const map = new Map();
    let failed = 0;
    const snaps = await Promise.all(days.map(day => usageDocRef(target, day).get().then(snap => snap, () => null)));
    snaps.forEach((snap, i) => {
      if(snap === null){ failed += 1; return; }
      if(snap.exists) map.set(days[i], snap.data() || {});
    });
    return {map, failed};
  }
  function usageProfileTarget(leaderboardId){
    const parts = String(leaderboardId || "").split("~");
    const uid = parts[0];
    if(!uid) return null;
    return {uid, slot: parts[1] || "1"};
  }
  function usageDocRef(target, day){
    const base = db.collection("students").doc(target.uid);
    const profile = target.slot === "1" ? base : base.collection("children").doc(target.slot);
    return profile.collection("usage").doc(day);
  }
  async function renderUsageWeek(){
    const box = $("wa-admin-usage");
    if(!box) return;
    box.innerHTML = '<p class="wa-muted">Reading this week…</p>';
    const days = lastDays(7);
    try{
      const profiles = await db.collection("leaderboard").limit(500).get();
      const perProfile = [];
      let failures = 0;
      for(const doc of profiles.docs){
        const target = usageProfileTarget(doc.id);
        if(!target) continue;
        const read = await readUsageDays(target, days);
        failures += read.failed;
        perProfile.push(read.map);
      }
      box.innerHTML = usageWeekHtml(days, perProfile, failures);
    }catch(e){
      box.innerHTML = '<p class="wa-muted">Could not read usage: ' + escapeHtml(e.message || "try again") + '</p>';
    }
  }
  async function refreshAdmin(){
    if(!isAdmin()) return;
    const box = $("wa-admin-profiles");
    if(box) box.hidden = false;
    try{
      const snap = await db.collection("students").orderBy("displayName").limit(500).get();
      if(!isAdmin()) return;
      box.innerHTML = snap.empty ? '<p class="wa-muted">No student profiles yet.</p>' : snap.docs.map(doc=>{const s=doc.data();return '<div class="wa-admin-row"><span><b>'+escapeHtml(s.displayName)+"</b><br><small>"+(Number(s.totalAttempts)||0)+" plays · "+(Number(s.totalXp)||0)+' XP</small></span><span><button type="button" data-rename="'+escapeHtml(doc.id)+'">Rename</button><button type="button" data-delete="'+escapeHtml(doc.id)+'">Remove</button></span></div>';}).join("");
    }catch(e){ status("Could not load profiles: "+(e.message||"try again"),true); }
    renderUsageWeek();
  }
  async function adminRename(id){
    if(!isAdmin()) return;
    const actor = user, request = revision;
    const displayName = await window.requestFamilyAction({
      title:"Rename child profile", description:"Choose the nickname shown on the leaderboard.",
      accept:"Save nickname", nickname:true
    });
    if(displayName === null || actor !== user || request !== revision || !isAdmin()) return;
    const name = displayName.normalize("NFKC").trim().replace(/\s+/g," ").slice(0,30);
    if(name.length < 2){status("Nickname must have at least 2 characters.",true);return;}
    try{
      await db.collection("students").doc(id).update({displayName:name,updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
      await refreshAdmin();
    }catch(e){status(e.message || "Could not rename profile.",true);}
  }
  async function adminRemove(uid){
    if(!isAdmin()) return;
    const actor = user, request = revision;
    const confirmed = await window.requestFamilyAction({
      title:"Remove family profiles?",
      description:"This removes all child profiles and saved results for this Google account and blocks new profiles.",
      accept:"Remove profiles", danger:true
    });
    if(confirmed === null || actor !== user || request !== revision || !isAdmin()) return;
    try{
      await db.collection("blockedStudents").doc(uid).set({blockedAt:firebase.firestore.FieldValue.serverTimestamp(),blockedBy:user.uid});
      // Keep the family root until last so an interrupted removal can be retried from the admin list.
      for(const number of ["2","3","4","1"]){
        const ref=childRef(uid,number);
        for(;;){
          const page=await ref.collection("attempts").limit(400).get();
          if(page.empty) break;
          const batch=db.batch();
          for(const doc of page.docs) batch.delete(doc.ref);
          await batch.commit();
        }
        const batch=db.batch();
        batch.delete(ref);batch.delete(scoreRef(uid,number));await batch.commit();
      }
      status("Family profiles removed.");await refreshAdmin();
    }catch(e){status("Could not finish removing the family: "+e.message,true);}
  }
  function logout(){auth.signOut();}
  function uuid(){return crypto.randomUUID?crypto.randomUUID().replace(/-/g,""):(Date.now().toString(36)+Math.random().toString(36).slice(2)).slice(0,32);}
  function beginAttempt(){
    attempt=user && profile ? {uid:user.uid,number:slot,id:uuid(),started:Date.now(),saving:null} : null;
  }
  async function recordAttempt(data){
    const run=attempt;
    if(!run || run.uid!==user?.uid) return {saved:false,reason:"no-child-at-start"};
    if(run.saving) return run.saving;
    const maxScore=Number.isFinite(data.maxScore)&&data.maxScore>0 ? data.maxScore : 100;
    const score=Math.max(0,Math.min(maxScore,Number(data.score)||0));
    const ref=childRef(run.uid,run.number), resultRef=ref.collection("attempts").doc(run.id);
    const utcDate=new Date().toISOString().slice(0,10);
    const safe=n=>Number.isInteger(n)&&n>=0 ? Math.min(n,10000) : 0;
    run.saving=db.runTransaction(async tx=>{
      const [student,existing]=await Promise.all([tx.get(ref),tx.get(resultRef)]);
      if(!student.exists) throw new Error("Child profile not found.");
      if(existing.exists) return {duplicate:true,xpAwarded:existing.get("xpAwarded")||0};
      const d=student.data(), daily=d.dailyXpDate===utcDate ? (d.dailyXp||0) : 0;
      const xp=Math.max(5,Math.min(50,Math.round(score/maxScore*50)));
      const stats=d.gameStats||{}, mode=data.gameMode||"other", old=stats[mode]||{};
      const stamp=firebase.firestore.FieldValue.serverTimestamp();
      // Foxwood Village: a finished round also counts toward that house's next
      // collectible. Deciding it inside this transaction means two open tabs can
      // never hand out the same piece twice, and a refused village write can
      // never cost the child the round they just finished.
      const village=window.WAVillage;
      const house=VILLAGE_HOUSE[mode]||mode;
      const earned=village && village.BANKS[house]
        ? village.applyRound(village.normalise(d.village),house,{tier:data.difficulty,day:localDayKey(),random:Math.random})
        : null;
      const award=earned ? earned.award : {kind:"round"};
      const bonusXp=award.kind==="duplicate" ? Math.max(0,Number(award.xp)||0) : 0;
      const totals={totalAttempts:(d.totalAttempts||0)+1,totalXp:(d.totalXp||0)+xp+bonusXp,updatedAt:stamp};
      tx.set(resultRef,{attemptId:run.id,gameMode:mode,score,maxScore,correct:safe(data.correct),
        incorrect:safe(data.incorrect),hintsUsed:safe(data.hintsUsed),
        durationSeconds:Math.max(0,Math.round((Date.now()-run.started)/1000)),xpAwarded:xp+bonusXp,completedAt:stamp});
      tx.update(ref,{...totals,dailyXpDate:utcDate,dailyXp:daily+Math.min(xp+bonusXp,Math.max(0,100-daily)),
        gameStats:{...stats,[mode]:{attempts:(old.attempts||0)+1,bestScore:Math.max(old.bestScore||0,score),lastScore:score,lastPlayedAt:stamp}},
        ...(earned?{village:earned.state}:{})});
      tx.set(scoreRef(run.uid,run.number),{displayName:d.displayName,...totals});
      return {duplicate:false,xpAwarded:xp+bonusXp,award,village:earned?earned.state:null};
    }).then(async result=>{
      // Fire and forget: the round is already saved, and a slow counter must not
      // hold up the "Progress saved" message.
      if(!result.duplicate) bumpUsage(run.uid, run.number, localDayKey(), mode);
      // The round just wrote the village too. Keep the loaded profile in step so
      // the collection badge and the sheet show the piece the child just earned.
      if(!result.duplicate && result.village && user?.uid===run.uid && slot===run.number && profile){
        profile={...profile,village:result.village};
        roster.set(slot,profile);
      }
      // The reward is queued, never thrown over a question: the panel waits for
      // the end of the round or the next screen change.
      if(!result.duplicate && result.award && result.award.kind!=="round"){
        window.WAVillageUI?.announce(result.award,{uid:run.uid,number:run.number});
        window.WAVillageUI?.stateChanged();
      }
      if(user?.uid===run.uid && slot===run.number){
        status("Progress saved for "+profile.displayName+".");
        if($("wa-profile-modal").classList.contains("open") && $("wa-dashboard-view").style.display!=="none") await refreshDashboard();
      }
      return {saved:true,...result};
    }).catch(e=>{
      run.saving=null;
      if(user?.uid===run.uid && slot===run.number) status("Could not save this result: "+e.message,true);
      return {saved:false,error:e.message};
    });
    return run.saving;
  }
  // ---- Foxwood Village state, read and saved beside the child's own profile ----
  function villageOwner(){
    if(!user || !profile || !slots.includes(slot)) return null;
    return {uid:user.uid, number:slot, name:profile.displayName||""};
  }
  // Collision checks ask for this every frame, so the cleaned copy is cached
  // until the saved profile actually changes.
  let villageCache={raw:undefined,state:null};
  function villageState(){
    if(!window.WAVillage) return null;
    const raw=profile ? profile.village : null;
    if(villageCache.raw===raw && villageCache.state) return villageCache.state;
    const state=window.WAVillage.normalise(raw);
    villageCache={raw,state};
    return state;
  }
  // One writer for placements: read the saved village, apply the change, write it
  // back. The rules keep it with the family that owns the profile.
  async function saveVillage(mutator){
    const owner=villageOwner();
    if(!owner || typeof mutator!=="function" || !window.WAVillage) return null;
    const ref=childRef(owner.uid,owner.number);
    const next=await db.runTransaction(async tx=>{
      const snap=await tx.get(ref);
      if(!snap.exists) throw new Error("Child profile not found.");
      const current=window.WAVillage.normalise(snap.get("village"));
      const updated=window.WAVillage.normalise(mutator(current)||current);
      tx.update(ref,{village:updated,updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
      return updated;
    });
    if(user?.uid===owner.uid && slot===owner.number && profile){
      profile={...profile,village:next};
      roster.set(slot,profile);
    }
    window.WAVillageUI?.stateChanged(next);
    return next;
  }
  window.WAStudent={beginAttempt,recordAttempt,village:villageState,villageOwner,saveVillage};
  window.openStudentPanel=()=>{
    openPanel();
    if(profile) return openDashboard();
    if(user) return loadFamily();
    show("signin");
  };
  window.openLeaderboardPanel=async()=>{
    ++revision;
    openPanel();
    show("leaderboard");
    await refreshLeaderboard();
  };
  window.closeStudentPanel=()=>{
    if(user && !profile){
      status("Choose a child to save progress, or sign out to play as a guest.");
      return;
    }
    if($("wa-access-view").style.display !== "none") show("family");
    $("wa-profile-modal").close();
    $("wa-profile-modal").classList.remove("open");
  };
  $("wa-leaderboard-back").onclick=window.openStudentPanel;
  $("wa-google-signin").onclick=googleSignIn;
  $("wa-family-refresh").onclick=()=>loadFamily();
  $("wa-switch-child").onclick=()=>loadFamily();
  $("wa-add-child").onclick=addChild;
  $("wa-save-nickname").onclick=saveNickname;
  $("wa-cancel-add").onclick=()=>loadFamily();
  $("wa-family-logout").onclick=logout;
  $("wa-google-logout").onclick=logout;
  $("wa-play-child").onclick=window.closeStudentPanel;
  $("wa-refresh-dashboard").onclick=()=>refreshDashboard();
  function manageAccess(){
    if(!window.MiniSTEPAccess.canManage(user)) return;
    ++revision;
    status("");
    show("access");
    window.MiniSTEPAccess.open(user);
  }
  $("wa-family-access").onclick=manageAccess;
  $("wa-dashboard-access").onclick=manageAccess;
  $("wa-access-back").onclick=()=>loadFamily();
  $("wa-open-admin").onclick=()=>{if(isAdmin()){++revision;show("admin");refreshAdmin();}};
  $("wa-admin-family").onclick=()=>loadFamily();
  $("wa-admin-refresh").onclick=refreshAdmin;
  $("wa-admin-logout").onclick=logout;
  $("wa-admin-profiles").onclick=e=>{
    const b=e.target.closest("button");
    if(b?.dataset.rename) adminRename(b.dataset.rename);
    if(b?.dataset.delete) adminRemove(b.dataset.delete);
  };
  try{
    firebase.initializeApp(firebaseConfig);
    auth=firebase.auth(); db=firebase.firestore();
    auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(()=>{});
    auth.onAuthStateChanged(next=>{
      const picturePalReturn = takePicturePalReturn();
      if($("family-action-dialog").open) $("family-action-dialog").close("cancel");
      ++revision;
      $("wa-admin-profiles").replaceChildren();
      for(const id of ["wa-family-access","wa-dashboard-access"])
        $(id).hidden=!window.MiniSTEPAccess.canManage(next);
      user=next; slot=null; profile=null; attempt=null; creationId=null; roster=new Map();
      status(""); updateProfileButton(); show("signin");
      if(user) loadFamily(true, picturePalReturn);
    });
  }catch(e){status("Firebase could not initialise: "+e.message,true);}
})();
