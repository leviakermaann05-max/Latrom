// LABS - community labs with accounts (Supabase)
(function () {
  const URL_ = "https://raexbuqmbxudwmpgkleo.supabase.co";
  const KEY = "sb_publishable_gQR4G_EK5lkTf5ElUqYAKw_QDcFzEfv";

  if (typeof RELEASES !== "undefined") {
    RELEASES[0].changes.push([RELEASES[0].changes[0][0], "Labs", "Community Labs with accounts, leaderboard and favorites"]);
  }

  let db = null, user = null, me = null;
  let tab = "explore", board = "views", order = "created_at", search = "", turn = 0;
  let root, body;

  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const FLASK = "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9";

  function avatar(name, size) {
    let h = 0;
    for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    let cells = "";
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 3; x++) {
        if ((h >> (y * 3 + x)) & 1) {
          cells += `<rect x="${x}" y="${y}" width="1" height="1"/><rect x="${4 - x}" y="${y}" width="1" height="1"/>`;
        }
      }
    }
    return `<svg class="lb-av" style="width:${size}px;height:${size}px;background:hsl(${h % 360},55%,35%);fill:hsl(${(h + 140) % 360},60%,65%)" viewBox="-.5 -.5 6 6">${cells}</svg>`;
  }

  // ---------- SUPABASE ----------
  function load() {
    if (db) return Promise.resolve();
    return new Promise((done, fail) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
      s.onload = () => { db = window.supabase.createClient(URL_, KEY); done(); };
      s.onerror = () => { s.remove(); fail(new Error("No internet connection")); };
      document.head.appendChild(s);
    });
  }

  function check(result) {
    if (result.error) throw result.error;
    return result.data;
  }

  async function who() {
    const { data } = await db.auth.getSession();
    user = data.session ? data.session.user : null;
    me = user ? check(await db.from("profiles").select("*").eq("id", user.id).maybeSingle()) : null;
  }

  // ---------- POPUP ----------
  function dialog(title, html, okText, action) {
    const d = document.createElement("div");
    d.className = "lb-pop";
    d.innerHTML = `<form><h3>${esc(title)}</h3>${html}<p class="lb-err"></p>
      <div><button type="button" class="lb-no">Cancel</button><button type="submit" class="lb-yes">${esc(okText)}</button></div></form>`;
    root.appendChild(d);
    d.querySelector(".lb-no").onclick = () => d.remove();
    d.querySelector("form").onsubmit = async e => {
      e.preventDefault();
      const yes = d.querySelector(".lb-yes");
      yes.disabled = true;
      try {
        await action(d);
        d.remove();
      } catch (err) {
        d.querySelector(".lb-err").textContent = err.message;
        yes.disabled = false;
      }
    };
  }

  // ---------- ACCOUNT ----------
  function checkName(name) {
    if (!/^[a-z0-9-]{3,24}$/.test(name)) throw new Error("Username: 3-24 small letters, numbers or -");
  }

  function signUp() {
    dialog("Create account",
      `<input name="n" placeholder="Username" maxlength="24" autocapitalize="off">
       <input name="e" type="email" placeholder="Email" required>
       <input name="p" type="password" placeholder="Password (6+ characters)" minlength="6" required>`,
      "Create", async d => {
        const name = d.querySelector("[name=n]").value.trim();
        checkName(name);
        const taken = check(await db.from("profiles").select("id").eq("username", name).maybeSingle());
        if (taken) throw new Error("Username is taken");
        const made = check(await db.auth.signUp({
          email: d.querySelector("[name=e]").value.trim(),
          password: d.querySelector("[name=p]").value
        }));
        if (!made.session) throw new Error("Check your email, then sign in");
        check(await db.from("profiles").insert({ id: made.user.id, username: name }));
        render();
      });
  }

  function signIn() {
    dialog("Sign in",
      `<input name="e" type="email" placeholder="Email" required>
       <input name="p" type="password" placeholder="Password" required>`,
      "Sign in", async d => {
        check(await db.auth.signInWithPassword({
          email: d.querySelector("[name=e]").value.trim(),
          password: d.querySelector("[name=p]").value
        }));
        render();
      });
  }

  function nameDialog() {
    dialog("Username", `<input name="n" maxlength="24" autocapitalize="off" value="${me ? esc(me.username) : ""}">`, "Save", async d => {
      const name = d.querySelector("[name=n]").value.trim();
      checkName(name);
      if (me) check(await db.from("profiles").update({ username: name }).eq("id", user.id));
      else check(await db.from("profiles").insert({ id: user.id, username: name }));
      render();
    });
  }

  function gate(text) {
    body.innerHTML = `<div class="lb-empty"><b>Account needed</b><span>${text}</span>
      <button class="lb-btn" data-act="signup">Create account</button>
      <button class="lb-link" data-act="signin">I already have one</button></div>`;
  }

  // ---------- LISTS ----------
  const LIST = "id,title,views,owner,created_at,profiles!labs_owner_fkey(username)";

  function cards(labs) {
    return `<div class="lb-grid">${labs.map(l => {
      const name = l.profiles.username;
      return `<div class="lb-card" data-act="open" data-id="${l.id}">
        <div class="lb-thumb">${esc(l.title[0].toUpperCase())}</div>
        <b>${esc(l.title)}</b>
        <span>${avatar(name, 18)}<em>${esc(name)}</em>👁 ${l.views}</span></div>`;
    }).join("")}</div>`;
  }

  const empty = (title, text) => `<div class="lb-empty"><b>${title}</b><span>${text}</span></div>`;

  async function explore(mine) {
    body.innerHTML = `<input class="lb-search" placeholder="Search Labs" value="${esc(search)}">
      <div class="lb-chips">
        <button data-act="order" data-v="created_at" class="${order === "created_at" ? "on" : ""}">Latest Additions</button>
        <button data-act="order" data-v="views" class="${order === "views" ? "on" : ""}">Most viewed</button>
      </div><div class="lb-list"></div>`;
    const list = body.querySelector(".lb-list");
    const run = async () => {
      let q = db.from("labs").select(LIST).order(order, { ascending: false }).limit(40);
      if (search) q = q.ilike("title", "%" + search + "%");
      const labs = check(await q);
      if (mine !== turn) return;
      list.innerHTML = labs.length ? cards(labs) : empty("No labs yet", "Publish one from My Labs.");
    };
    body.querySelector(".lb-search").onchange = e => { search = e.target.value.trim(); run().catch(fail); };
    await run();
  }

  async function leaderboard(mine) {
    const labs = check(await db.from("labs").select("owner,views,profiles!labs_owner_fkey(username),favorites(count)").limit(1000));
    if (mine !== turn) return;
    const totals = {};
    labs.forEach(l => {
      const t = totals[l.owner] || (totals[l.owner] = { name: l.profiles.username, views: 0, favs: 0 });
      t.views += l.views;
      t.favs += l.favorites[0] ? l.favorites[0].count : 0;
    });
    const rows = Object.values(totals).sort((a, b) => b[board] - a[board]).slice(0, 50);
    body.innerHTML = `<div class="lb-chips">
        <button data-act="board" data-v="views" class="${board === "views" ? "on" : ""}">Most previews</button>
        <button data-act="board" data-v="favs" class="${board === "favs" ? "on" : ""}">Most favorites</button>
      </div>` + (rows.length ? rows.map((r, i) =>
        `<div class="lb-row"><i>${i + 1}</i>${avatar(r.name, 44)}<div><b>${esc(r.name)}</b><span>${rank(r.views)[0]}</span></div><strong>${r[board]}</strong></div>`
      ).join("") : empty("Nobody yet", "Publish a lab to get on the board."));
  }

  async function favorites(mine) {
    if (!user) return gate("Sign in to keep your favorite labs.");
    const rows = check(await db.from("favorites").select(`labs(${LIST})`).eq("user_id", user.id));
    if (mine !== turn) return;
    body.innerHTML = rows.length ? cards(rows.map(r => r.labs)) : empty("Save something that inspires you", "Favorite a lab to keep it here for later.");
  }

  function rank(views) {
    const steps = [["Rookie", 0], ["Rookie 2", 10], ["Bro Block", 50], ["Pro", 200], ["Legend", 1000]];
    let i = 0;
    while (i + 1 < steps.length && views >= steps[i + 1][1]) i++;
    return [steps[i][0], steps[i + 1]];
  }

  async function myLabs(mine) {
    if (!user) return gate("Create an account to access My Labs.");
    if (!me) {
      body.innerHTML = `<div class="lb-empty"><b>Pick a username</b><button class="lb-btn" data-act="name">Choose</button></div>`;
      return;
    }
    const labs = check(await db.from("labs").select(LIST).eq("owner", user.id).order("created_at", { ascending: false }));
    if (mine !== turn) return;
    const views = labs.reduce((n, l) => n + l.views, 0);
    const [title, next] = rank(views);
    const days = Math.floor((Date.now() - new Date(me.created_at)) / 86400000);
    body.innerHTML = `<h2>${esc(me.username)} <button class="lb-link" data-act="name">✎</button></h2>
      <p class="lb-muted">Joined ${days ? days + " days ago" : "today"} · ${labs.length} labs</p>
      <div class="lb-rank"><b>${title}</b><span>${next ? views + " / " + next[1] + " views" : views + " views"}</span>
        <progress max="${next ? next[1] : 1}" value="${next ? views : 1}"></progress>
        <span>${next ? "Next: " + next[0] : "Top rank"}</span></div>
      <button class="lb-btn" data-act="publish">Publish current project</button>
      <h4>PUBLISHED LABS ${labs.length}</h4>
      ${labs.length ? cards(labs) : empty("Share your first lab", "Publish a project to share it with the community. Your published labs will appear here.")}
      <button class="lb-link" data-act="signout">Sign out</button>`;
  }

  function fail(err) {
    body.innerHTML = empty("Something went wrong", esc(err.message));
  }

  async function render() {
    const mine = ++turn;
    root.querySelectorAll(".lb-tabs button").forEach(b => b.classList.toggle("on", b.dataset.v === tab));
    body.innerHTML = `<p class="lb-muted">Loading...</p>`;
    try {
      await load();
      await who();
      if (mine !== turn) return;
      await ({ explore, leaderboard, favorites, mine: myLabs })[tab](mine);
    } catch (err) {
      if (mine === turn) fail(err);
    }
  }

  // ---------- PUBLISH ----------
  function publish() {
    const p = project();
    dialog("Publish lab",
      `<input name="t" maxlength="60" value="${esc(p.name)}" required>
       <small>Everyone can see these files. Remove passwords and tokens first. Images are not included.</small>`,
      "Publish", async d => {
        const files = {};
        Object.entries(p.files).forEach(([path, value]) => {
          if (typeof value === "string") files[path] = value;
        });
        check(await db.from("labs").insert({ owner: user.id, title: d.querySelector("[name=t]").value.trim(), files }));
        render();
      });
  }

  // ---------- VIEW A LAB ----------
  function buildPage(files) {
    const names = Object.keys(files);
    const main = files["index.html"] !== undefined ? "index.html" : names.find(n => n.endsWith(".html"));
    if (!main) return "<p>No HTML file in this lab.</p>";
    const find = path => files[path.replace(/^\.?\//, "")];
    return files[main]
      .replace(/<link\b[^>]*href=["']([^"']+\.css)["'][^>]*>/gi, (all, path) =>
        find(path) === undefined ? all : "<style>" + find(path) + "</style>")
      .replace(/<script\b[^>]*src=["']([^"']+)["'][^>]*><\/script>/gi, (all, path) =>
        find(path) === undefined ? all : "<script>" + find(path).replace(/<\/script/gi, "<\\/script") + "<\/script>");
  }

  async function openLab(id) {
    const lab = check(await db.from("labs").select("*").eq("id", id).single());
    db.rpc("add_view", { lab: id }).then(() => {});
    let fav = user ? !!check(await db.from("favorites").select("lab_id").eq("lab_id", id).eq("user_id", user.id).maybeSingle()) : false;

    const v = document.createElement("div");
    v.className = "lb-view";
    v.innerHTML = `<header><button data-x="back">←</button><b>${esc(lab.title)}</b>
      <button data-x="fav">${fav ? "★" : "☆"}</button><button data-x="copy">Copy</button>
      ${user && lab.owner === user.id ? '<button data-x="del">Delete</button>' : ""}</header>
      <iframe sandbox="allow-scripts allow-modals"></iframe>`;
    v.querySelector("iframe").srcdoc = buildPage(lab.files);
    root.appendChild(v);

    v.querySelector("header").onclick = async e => {
      const b = e.target.closest("button");
      if (!b) return;
      try {
        if (b.dataset.x === "back") { v.remove(); render(); }
        if (b.dataset.x === "fav") {
          if (!me) { v.remove(); tab = "mine"; render(); return; }
          if (fav) check(await db.from("favorites").delete().eq("lab_id", id).eq("user_id", user.id));
          else check(await db.from("favorites").insert({ user_id: user.id, lab_id: id }));
          fav = !fav;
          b.textContent = fav ? "★" : "☆";
        }
        if (b.dataset.x === "copy") {
          const names = Object.keys(lab.files);
          const first = names.includes("index.html") ? "index.html" : names[0];
          state.projects.push({
            id: "lab" + Date.now().toString(36), name: lab.title, files: { ...lab.files },
            folders: [], lab: false, current: first, tabs: [first], updated: Date.now()
          });
          await saveNow();
          b.textContent = "Added ✓";
          b.disabled = true;
        }
        if (b.dataset.x === "del") {
          const code = String(Math.floor(100 + Math.random() * 900));
          dialog("Delete lab", `<small>Type ${code} to delete.</small><input name="c" inputmode="numeric">`, "Delete", async d => {
            if (d.querySelector("[name=c]").value !== code) throw new Error("Wrong code");
            check(await db.from("labs").delete().eq("id", id));
            v.remove();
            render();
          });
        }
      } catch (err) {
        b.textContent = "Failed";
      }
    };
  }

  // ---------- SCREEN ----------
  function open() {
    root.classList.add("open");
    render();
  }

  function setup() {
    const style = document.createElement("style");
    style.textContent = `
      #labs { position:fixed; inset:0; z-index:40; display:none; flex-direction:column; background:#18191f; color:#d8dbe4; }
      #labs.open { display:flex; animation:lbIn .2s ease; }
      @keyframes lbIn { from { opacity:0; transform:translateY(12px); } }
      #labs button { font:inherit; color:inherit; background:none; border:0; padding:8px; }
      #labs svg { width:22px; height:22px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
      #labs svg.lb-av { stroke:none; fill:inherit; border-radius:50%; flex:none; }
      #labs .lb-av rect { stroke:none; }
      #labs > header, #labs .lb-view header { display:flex; align-items:center; gap:10px; padding:10px 12px; background:#1f222a; border-bottom:1px solid #343844; }
      #labs > header b, #labs .lb-view header b { flex:1; font-size:18px; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
      .lb-tabs { display:flex; margin:0 14px; border-bottom:1px solid #343844; }
      #labs .lb-tabs button { flex:1; padding:14px 2px; color:#9aa0b0; border-bottom:2px solid transparent; }
      #labs .lb-tabs button.on { color:#fff; border-color:#8aa4ff; }
      .lb-body { flex:1; overflow:auto; padding:14px; }
      .lb-muted, .lb-row span, .lb-rank span { color:#9aa0b0; }
      .lb-search, .lb-pop input { box-sizing:border-box; width:100%; padding:12px; margin-bottom:10px; font:inherit; color:#fff; background:#18191f; border:1px solid #343844; border-radius:8px; outline:0; }
      .lb-search:focus, .lb-pop input:focus { border-color:#8aa4ff; box-shadow:0 0 10px rgba(138,164,255,.6); }
      .lb-chips { display:flex; gap:8px; margin-bottom:14px; }
      #labs .lb-chips button { background:#23262f; border-radius:20px; padding:9px 14px; color:#9aa0b0; }
      #labs .lb-chips button.on { color:#fff; }
      .lb-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
      .lb-card { min-width:0; }
      .lb-thumb { aspect-ratio:4/3; display:flex; align-items:center; justify-content:center; font-size:40px; background:#23262f; border:1px solid #343844; border-radius:10px; margin-bottom:6px; }
      .lb-card b { display:block; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
      .lb-card span { display:flex; align-items:center; gap:6px; color:#9aa0b0; font-size:13px; margin-top:4px; }
      .lb-card em { flex:1; font-style:normal; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
      .lb-empty { display:flex; flex-direction:column; align-items:center; gap:12px; text-align:center; padding:48px 20px; border:1px solid #343844; border-radius:12px; color:#9aa0b0; }
      .lb-empty b { color:#d8dbe4; }
      #labs .lb-btn { background:#8aa4ff; color:#10131c; border-radius:8px; padding:11px 18px; }
      #labs .lb-link { color:#8aa4ff; }
      .lb-row { display:flex; align-items:center; gap:12px; padding:10px 0; border-bottom:1px solid #343844; }
      .lb-row i { width:24px; font-style:normal; text-align:center; }
      .lb-row div { flex:1; min-width:0; display:flex; flex-direction:column; }
      .lb-rank { display:grid; grid-template-columns:1fr auto; gap:8px; padding:14px; margin:14px 0; background:#23262f; border-radius:10px; }
      .lb-rank progress { grid-column:1/-1; width:100%; height:6px; }
      .lb-view { position:absolute; inset:0; display:flex; flex-direction:column; background:#18191f; }
      .lb-view iframe { flex:1; border:0; background:#fff; }
      .lb-pop { position:absolute; inset:0; z-index:2; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,.6); padding:20px; }
      .lb-pop form { width:100%; max-width:340px; background:#1f222a; border:1px solid #8aa4ff; border-radius:12px; padding:16px; box-shadow:0 0 22px rgba(138,164,255,.35); }
      .lb-pop h3 { margin:0 0 12px; }
      .lb-pop small { display:block; color:#9aa0b0; margin-bottom:10px; }
      .lb-pop div { display:flex; justify-content:flex-end; gap:8px; }
      .lb-err { color:#ff7b7b; margin:4px 0; }
    `;
    document.head.appendChild(style);

    root = document.createElement("div");
    root.id = "labs";
    root.innerHTML = `<header><button data-act="menu">☰</button><b>Labs</b><button data-act="close">✕</button></header>
      <div class="lb-tabs">
        <button data-act="tab" data-v="explore">Explore</button>
        <button data-act="tab" data-v="leaderboard">Leaderboard</button>
        <button data-act="tab" data-v="favorites">Favorites</button>
        <button data-act="tab" data-v="mine">My Labs</button>
      </div><div class="lb-body"></div>`;
    document.body.appendChild(root);
    body = root.querySelector(".lb-body");

    root.addEventListener("click", async e => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act, v = b.dataset.v;
      if (act === "close") root.classList.remove("open");
      if (act === "menu") { root.classList.remove("open"); document.querySelector("#menu").click(); }
      if (act === "tab") { tab = v; render(); }
      if (act === "order") { order = v; render(); }
      if (act === "board") { board = v; render(); }
      if (act === "signup") signUp();
      if (act === "signin") signIn();
      if (act === "name") nameDialog();
      if (act === "publish") publish();
      if (act === "signout") { await db.auth.signOut(); render(); }
      if (act === "open") openLab(b.dataset.id).catch(fail);
    });

    // Labs button in the drawer
    const nav = document.querySelector("#views");
    const button = document.createElement("button");
    const other = nav.querySelector("button");
    button.type = "button";
    button.className = other ? other.className.replace(/\b(active|on|selected)\b/g, "") : "";
    button.setAttribute("aria-label", "Labs");
    button.innerHTML = icon(FLASK);
    button.addEventListener("click", e => {
      e.stopPropagation();
      const shade = document.querySelector("#shade");
      if (shade) shade.click();
      open();
    });
    nav.appendChild(button);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
// END OF LABS
