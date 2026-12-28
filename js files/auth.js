// AUTH - Google and GitHub sign in, sign up sheet, Navigation labs rows
(function () {
  const URL_ = "https://raexbuqmbxudwmpgkleo.supabase.co";
  const KEY = "sb_publishable_gQR4G_EK5lkTf5ElUqYAKw_QDcFzEfv";

  if (typeof RELEASES !== "undefined") {
    RELEASES[0].changes.push([RELEASES[0].changes[0][0], "Account", "Sign in with Google or GitHub"]);
  }

  let db = null, loading = null;

  const GOOGLE = `<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M47 24.500c0-1.600-.100-3.100-.400-4.500H24v9h12.900c-.6 3-2.300 5.500-4.800 7.200l7.700 6c4.500-4.200 7.200-10.400 7.200-17.700z"/><path fill="#FBBC05" d="M10.500 28.600c-.5-1.400-.8-3-.8-4.600s.3-3.200.8-4.600l-8-6.200C.9 16.500 0 20.100 0 24s.9 7.500 2.600 10.800z"/><path fill="#34A853" d="M24 48c6.5 0 11.900-2.100 15.900-5.800l-7.7-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>`;
  const GITHUB = `<svg viewBox="0 0 16 16"><path fill="#fff" d="M8 0C3.580 0 0 3.580 0 8c0 3.540 2.290 6.530 5.470 7.590.4.070.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.010.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.080.58 1.230.82.72 1.210 1.870.87 2.330.66.07-.52.28-.87.51-1.070-1.780-.2-3.640-.89-3.640-3.950 0-.87.31-1.590.82-2.150-.08-.2-.36-1.020.08-2.120 0 0 .67-.21 2.200.82.64-.18 1.320-.27 2-.27s1.360.09 2 .27c1.530-1.040 2.200-.82 2.200-.82.44 1.100.16 1.920.08 2.120.51.56.82 1.270.82 2.150 0 3.070-1.870 3.750-3.650 3.950.29.25.54.73.54 1.480 0 1.070-.01 1.930-.01 2.200 0 .21.15.46.55.38A8.010 8.010 0 0 0 16 8c0-4.420-3.580-8-8-8z"/></svg>`;

  const LEGAL = {
    terms: ["Terms of Service", "Only publish code you have the right to share. No harmful, illegal or abusive labs, and no stealing people's data. Published labs are public and others can copy them. Labs or accounts that break these rules can be removed. Latrom is provided as is, so keep your own backups."],
    privacy: ["Privacy Policy", "When you sign in, your account email and basic profile from Google or GitHub are stored with Supabase. Your username, published labs, view counts and favorites can be seen by others. Projects you don't publish stay on your device. To have your account deleted, contact the owner of Latrom."]
  };

  const buttons = () => `
    <button type="button" class="au-btn au-google" data-au="google">${GOOGLE}<span>Sign in with Google</span></button>
    <button type="button" class="au-btn au-github" data-au="github">${GITHUB}<span>Sign in with Github</span></button>
    <p class="au-legal">Click “Sign In” to agree to our <a data-au="terms">Terms of Service</a> and acknowledge that our <a data-au="privacy">Privacy Policy</a> applies to you.</p>`;

  // ---------- SUPABASE ----------
  function load() {
    if (db) return Promise.resolve(db);
    if (loading) return loading;
    loading = new Promise((done, fail) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
      s.onload = () => { db = window.supabase.createClient(URL_, KEY); done(db); };
      s.onerror = () => { s.remove(); loading = null; fail(new Error("No internet connection")); };
      document.head.appendChild(s);
    });
    return loading;
  }

  async function currentUser() {
    await load();
    const { data } = await db.auth.getSession();
    return data.session ? data.session.user : null;
  }

  // ---------- SHEET ----------
  function sheet(title, html) {
    closeSheet();
    const s = document.createElement("div");
    s.id = "au-sheet";
    s.innerHTML = `<div class="au-box"><header><b>${title}</b><button type="button" data-au="close">✕</button></header><div class="au-body">${html}</div></div>`;
    document.body.appendChild(s);
    s.addEventListener("click", e => { if (e.target === s) closeSheet(); });
  }

  function closeSheet() {
    const s = document.querySelector("#au-sheet");
    if (s) s.remove();
  }

  const signUpSheet = () => sheet("Sign up. It’s easy!", buttons());

  async function signIn(provider) {
    try {
      await load();
      const { error } = await db.auth.signInWithOAuth({
        provider: provider,
        options: { redirectTo: location.origin + location.pathname }
      });
      if (error) throw error;
    } catch (err) {
      sheet("Sign in failed", `<p class="au-legal"></p>`);
      document.querySelector("#au-sheet .au-legal").textContent = err.message;
    }
  }

  // ---------- LABS ----------
  function openLabs(tab) {
    const flask = document.querySelector('#views button[aria-label="Labs"]');
    if (!flask) return;
    flask.click();
    const t = document.querySelector(`#labs .lb-tabs [data-v="${tab}"]`);
    if (t) t.click();
  }

  async function myLabs() {
    try {
      if (await currentUser()) openLabs("mine");
      else signUpSheet();
    } catch (err) {
      signUpSheet();
    }
  }

  // ---------- DRAWER ----------
  const CHEVRON = `<svg class="au-go" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>`;
  const row = (action, label, path) =>
    `<button type="button" class="au-row" data-au="${action}"><svg viewBox="0 0 24 24"><path d="${path}"/></svg><span>${label}</span>${CHEVRON}</button>`;

  function addNavRows(panel) {
    if (panel.querySelector("#au-nav")) return;
    const box = document.createElement("div");
    box.id = "au-nav";
    box.innerHTML = `<small>EXPLORE</small>
      ${row("community", "Community Labs", "M3 10l13-6 3 6-13 5zM11 13l-3 8M12 13l3 8")}
      ${row("mine", "My Labs", "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3")}`;
    const recent = [...panel.querySelectorAll("*")].find(el => !el.children.length && /^\s*recent( projects)?\s*$/i.test(el.textContent));
    if (recent) recent.parentNode.insertBefore(box, recent);
    else panel.appendChild(box);
  }

  async function addSignIn(panel) {
    if (panel.querySelector("#au-side")) return;
    panel.innerHTML = `<div id="au-side"><h3>Sign In</h3><div>${buttons()}</div></div>`;
    try {
      const user = await currentUser();
      const side = panel.querySelector("#au-side");
      if (!user || !side) return;
      side.innerHTML = `<h3>Account</h3><p class="au-legal au-who"></p>
        <button type="button" class="au-btn au-github" data-au="mine"><span>My Labs</span></button>
        <button type="button" class="au-btn au-github" data-au="signout"><span>Sign out</span></button>`;
      side.querySelector(".au-who").textContent = "Signed in as " + (user.email || "you");
    } catch (err) {
      // offline: keep the sign in buttons
    }
  }

  function watchDrawer() {
    const drawer = document.querySelector("#drawer");
    const panel = document.querySelector("#panel");
    if (!drawer || !panel) return;
    const check = () => {
      const flask = document.querySelector('#views button[aria-label="Labs"]');
      if (flask && flask.style.display !== "none") flask.style.display = "none";
      const heading = drawer.textContent.trim();
      if (/^navigation/i.test(heading)) addNavRows(panel);
      else if (/^(sign ?in|account)/i.test(heading)) addSignIn(panel);
    };
    new MutationObserver(check).observe(drawer, { childList: true, subtree: true });
    check();
  }

  // ---------- SETUP ----------
  function setup() {
    const style = document.createElement("style");
    style.textContent = `
      #au-sheet { position:fixed; inset:0; z-index:60; display:flex; align-items:flex-end; background:rgba(0,0,0,.55); }
      #au-sheet .au-box { width:100%; max-height:85%; overflow:auto; background:#1f222a; border-top:1px solid #343844; border-radius:16px 16px 0 0; animation:auUp .25s ease; }
      @keyframes auUp { from { transform:translateY(100%); } }
      #au-sheet header { display:flex; align-items:center; justify-content:space-between; padding:16px 20px; border-bottom:1px solid #343844; color:#e4e7ef; font-size:18px; }
      #au-sheet header button { background:none; border:0; color:#9aa0b0; font-size:20px; padding:4px 8px; }
      #au-sheet .au-body { padding:22px 28px 36px; }
      .au-btn { display:flex !important; align-items:center; justify-content:center; gap:14px; width:100% !important; max-width:340px; height:50px !important; margin:0 auto 18px !important; border:0 !important; border-radius:30px !important; font:inherit; font-size:16px; }
      .au-btn svg { width:22px !important; height:22px !important; stroke:none !important; }
      .au-google { background:#fff !important; color:#333 !important; }
      .au-github { background:#333 !important; color:#fff !important; }
      .au-legal { color:#9aa0b0; font-size:14px; line-height:1.7; margin:24px 0 0; }
      .au-legal a { color:#8aa4ff; }
      #au-side { padding:16px 18px; }
      #au-side h3 { margin:0 0 24px; font-size:18px; color:#e4e7ef; }
      #au-nav { padding:8px 18px; }
      #au-nav small { display:block; color:#9aa0b0; letter-spacing:1px; margin:8px 0; }
      #au-nav .au-row { display:flex; align-items:center; gap:14px; width:100%; padding:15px 0; background:none; border:0; border-bottom:1px solid #343844; color:#e4e7ef; font:inherit; text-align:left; }
      #au-nav .au-row span { flex:1; }
      #au-nav .au-row svg { width:20px; height:20px; fill:none; stroke:#9aa0b0; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
    `;
    document.head.appendChild(style);

    // capture: also replaces the old email sign up inside Labs
    window.addEventListener("click", async e => {
      const lab = e.target.closest('#labs [data-act="signup"], #labs [data-act="signin"]');
      if (lab) {
        e.stopPropagation();
        signUpSheet();
        return;
      }
      if (e.target.closest('#labs [data-act="tab"][data-v="mine"]')) {
        currentUser().then(user => { if (!user) signUpSheet(); }).catch(() => {});
        return;
      }
      const b = e.target.closest("[data-au]");
      if (!b) return;
      e.stopPropagation();
      const action = b.dataset.au;
      if (action === "close") closeSheet();
      if (action === "google" || action === "github") signIn(action);
      if (action === "terms" || action === "privacy") sheet(LEGAL[action][0], `<p class="au-legal">${LEGAL[action][1]}</p>`);
      if (action === "community") openLabs("explore");
      if (action === "mine") myLabs();
      if (action === "signout") {
        await db.auth.signOut();
        const side = document.querySelector("#au-side");
        if (side) side.outerHTML = `<div id="au-side"><h3>Sign In</h3><div>${buttons()}</div></div>`;
      }
    }, true);

    watchDrawer();
    load().catch(() => {}); // finishes sign in after coming back from Google or GitHub
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
// END OF AUTH
