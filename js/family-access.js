/* Standalone MiniSTEP parent tools. The Functions verify identity and access. */
(() => {
  const endpoint = "https://asia-southeast1-word-adventure-123.cloudfunctions.net/";
  const $ = id => document.getElementById("wa-access-" + id);
  const adminEmail = "junbin89@gmail.com";
  let session = 0, query = 0, next = null, activeUser = null, expiry;
  const canManage = user => user?.emailVerified && user.email?.toLowerCase() === adminEmail &&
    user.providerData.some(provider => provider.providerId === "google.com");

  async function call(name, user, data = {}){
    const token = await user.getIdToken();
    const response = await fetch(endpoint + name, {method:"POST", headers:{
      "Content-Type":"application/json", Authorization:"Bearer " + token}, body:JSON.stringify({data})});
    const body = await response.json();
    if(!response.ok){
      const error = new Error(body.error?.message || "Could not reach MiniSTEP. Please try again.");
      error.code = body.error?.status;
      throw error;
    }
    return body.result ?? body.data;
  }

  function clear(){
    session++; query++; activeUser = null; next = null;
    clearTimeout(expiry);
    $("rows").replaceChildren();
    $("email").value = "";
    $("message").textContent = "";
    $("more").hidden = true;
  }

  function render(row){
    const card = document.createElement("div");
    card.className = "wa-access-card";
    const email = document.createElement("strong");
    email.textContent = row.email;
    const detail = document.createElement("p");
    const select = document.createElement("select");
    select.setAttribute("aria-label", "Access setting for " + row.email);
    for(const [value, label] of [["auto","Follow purchase"],["full","Full access"],["trial","Trial only"]]){
      select.add(new Option(label, value));
    }
    const save = document.createElement("button");
    save.type = "button"; save.className = "wa-action secondary"; save.textContent = "Save";
    function update(){
      detail.textContent = (row.full ? "Full" : "Trial") + " · " + (row.paid ? "Purchased" : "No active purchase") +
        " · Last signed in " + new Date(row.lastSignIn).toLocaleDateString();
      select.value = row.mode;
      save.disabled = true;
    }
    update();
    select.onchange = () => { save.disabled = select.value === row.mode; };
    save.onclick = async () => {
      const mode = select.value;
      const current = session;
      if(mode === "trial" && row.paid){
        const confirmed = await window.requestFamilyAction({
          title:"Set this family to trial?", description:"Their purchase record will be kept.",
          accept:"Set to trial", danger:true
        });
        if(confirmed === null || current !== session || !card.isConnected) return;
      }
      select.disabled = save.disabled = true;
      try {
        const state = await call("familyAccessSet", activeUser, {uid:row.uid, mode, revision:row.revision});
        if(current !== session || !card.isConnected) return;
        Object.assign(row, state);
        update();
        $("message").textContent = "Saved access for " + row.email + ".";
      } catch(error){
        if(current === session && card.isConnected) $("message").textContent = error.message;
      } finally {
        select.disabled = false; save.disabled = select.value === row.mode;
      }
    };
    card.append(email, detail, select, save);
    return card;
  }

  async function load(more = false){
    if(!activeUser) return;
    const id = ++query;
    const params = more ? {pageToken:next} : {};
    if(!more && $("email").value.trim()) params.email = $("email").value.trim();
    $("more").hidden = true;
    if(!more) $("rows").replaceChildren();
    $("message").textContent = "Loading parent accounts…";
    try {
      const page = await call("familyAccessList", activeUser, params);
      if(id !== query) return;
      $("rows").append(...page.parents.map(render));
      next = page.next;
      $("more").hidden = !next;
      $("message").textContent = page.parents.length ? "" :
        (next ? "No parent accounts on this page." : "No matching parent accounts.");
    } catch(error){
      if(id === query){
        $("message").textContent = error.message;
        $("more").hidden = !more;
      }
    }
  }

  async function open(user){
    clear();
    if(!canManage(user)) return;
    const id = session;
    $("message").textContent = "Verify your Google account to view family access.";
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({login_hint:user.email, prompt:"select_account"});
      await user.reauthenticateWithPopup(provider);
      if(id !== session || firebase.auth().currentUser?.uid !== user.uid) return;
      activeUser = user;
      expiry = setTimeout(() => {
        clear();
        $("message").textContent = "Session ended. Reopen Manage family access to continue.";
      }, 15 * 60 * 1000);
      await load();
    } catch(error){
      if(id === session) $("message").textContent = "Could not verify this Google account. Go back and reopen Manage family access.";
    }
  }

  $("form").onsubmit = event => { event.preventDefault(); load(); };
  $("all").onclick = () => { $("email").value = ""; load(); };
  $("more").onclick = () => load(true);
  window.MiniSTEPAccess = {call, canManage, open, clear};
})();
