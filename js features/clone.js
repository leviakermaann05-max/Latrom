/* Latrom - Clone Repository, Git Credentials, Providers */
(() => {
  const MATCH = "GitHub repository URL";
  const KEY = "latrom-git";
  const LIST_KEY = "latrom-git-providers";
  const HOSTS = ["GitHub", "BitBucket", "GitLab", "Azure"];
  const LINKS = {
    GitHub: "https://github.com/settings/tokens/new?scopes=repo&description=Latrom",
    BitBucket: "https://id.atlassian.com/manage-profile/security/api-tokens",
    GitLab: "https://gitlab.com/-/user_settings/personal_access_tokens",
    Azure: "https://dev.azure.com/"
  };
  let box = null;

  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (e) { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) {}
  };
  const load = () => read(KEY, {});
  const custom = () => read(LIST_KEY, ["Unlisted"]);
  const useToken = token => {
    if (typeof state === "undefined") return;
    state.token = token;
    if (typeof save === "function") save();
  };
  const safe = text => String(text).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  const icon = paths => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  const CLOUD = icon('<path d="M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.8 3.8 0 0 1-.5 7.5z"/>');
  const KEYICON = icon('<circle cx="8" cy="15" r="4.5"/><path d="M11.5 12 20 3.5M16 7.5l3 3"/>');
  const TRASH = icon('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>');
  const DOTS = icon('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>');

  const hideStyle = document.createElement("style");
  hideStyle.textContent = `
    #modal.cl-hidden{opacity:0!important;pointer-events:none!important}
    #modal.cl-hidden::backdrop{background:transparent!important}
  `;
  document.head.appendChild(hideStyle);

  const CSS = `
    *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
    .root{position:absolute;inset:0;font-family:Roboto,system-ui,sans-serif;font-size:15px;color:#e8eaf2;line-height:1.35;text-align:left}
    .layer{position:absolute;inset:0}
    .dim{position:absolute;inset:0;background:rgba(0,0,0,.55);animation:fade .2s ease}
    .sheet{position:absolute;left:0;right:0;bottom:0;margin:0 auto;width:100%;max-width:560px;max-height:94%;
      display:flex;flex-direction:column;background:#1f222a;border-top:1px solid #343844;border-radius:18px 18px 0 0;animation:up .25s ease}
    .head{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid #343844}
    .title{display:flex;align-items:center;gap:10px;min-width:0;font-size:17px;font-weight:700}
    .x{background:none;border:0;color:#c9ccd8;font-size:20px;width:34px;height:34px;flex:none}
    .body{flex:1 1 auto;min-height:0;overflow-y:auto;padding:14px 18px}
    label{display:block;font-size:13px;margin:0 0 6px}
    input,.drop{display:block;width:100%;height:44px;margin-bottom:14px;padding:0 14px;background:#18191f;
      border:1px solid #343844;border-radius:8px;color:#e8eaf2;font:inherit;outline:none}
    input:focus{border-color:#8aa4ff;box-shadow:0 0 12px rgba(138,164,255,.55)}
    .drop{display:flex;align-items:center;justify-content:space-between;text-align:left}
    .drop::after{content:"";flex:none;width:8px;height:8px;border-right:2px solid #9aa0b0;border-bottom:2px solid #9aa0b0;transform:rotate(45deg) translateY(-2px)}
    .note{font-size:13px;color:#9aa0b0;padding-bottom:14px;border-bottom:1px solid #343844}
    .plain{padding-bottom:0;border:0}
    .link{background:none;border:0;color:#e8eaf2;font:inherit;text-decoration:underline}
    .pair{display:flex;align-items:flex-start;gap:14px}
    .pair .drop{flex:1;min-width:0}
    .pair .link{flex:none;height:44px;font-size:14px}
    .row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;font-size:14px}
    .switch{position:relative;flex:none;width:50px;height:30px;border:0;border-radius:15px;background:#4a4f5e;transition:background .2s}
    .switch i{position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#e8eaf2;transition:transform .2s}
    .switch.on{background:#8fabe0}
    .switch.on i{transform:translateX(20px)}
    .depth{padding-top:16px;animation:fade .2s ease}
    .depth input{width:45%;margin:0}
    .msg{font-size:13px;color:#ffb86b;margin-top:10px}
    .foot{flex:none;display:flex;justify-content:flex-end;padding:12px 18px 16px;border-top:1px solid #343844}
    .go{display:flex;align-items:center;gap:8px;background:#4672c9;border:0;border-radius:6px;color:#fff;font:inherit;padding:11px 28px}
    .red{background:#c94f4f}
    .item{display:flex;align-items:center;gap:14px;padding:8px 0;color:#9aa0b0}
    .item div{flex:1;min-width:0;overflow-wrap:anywhere}
    .item b{display:block;font-weight:400;font-size:16px;color:#e8eaf2}
    .item small{font-size:13px}
    .more{flex:none;width:40px;height:40px;background:none;border:0;color:#9aa0b0}
    .sub{color:#9aa0b0;font-size:14px;padding-bottom:12px;overflow-wrap:anywhere}
    .action{display:flex;align-items:center;gap:14px;width:100%;padding:15px 0;background:none;border:0;border-bottom:1px solid #343844;color:#e8eaf2;font:inherit;font-size:16px;text-align:left}
    .danger{color:#f08a8a}
    .picker{display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.6);animation:fade .15s ease}
    .list{width:100%;max-width:340px;max-height:100%;overflow-y:auto;background:#272b35;border-radius:12px;padding:10px 0}
    .list h4{font-size:13px;color:#9aa0b0;padding:8px 20px}
    .opt{display:flex;align-items:center;gap:16px;width:100%;padding:13px 20px;background:none;border:0;color:#e8eaf2;font:inherit;text-align:left}
    .dot{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #9aa0b0}
    .opt.sel .dot{border:6px solid #8aa4ff}
    [hidden]{display:none!important}
    @keyframes up{from{transform:translateY(100%)}to{transform:none}}
    @keyframes fade{from{opacity:0}to{opacity:1}}
  `;

  const panel = (title, body, foot = "") => `
    <div class="dim"></div>
    <div class="sheet">
      <div class="head"><span class="title">${title}</span><button class="x">✕</button></div>
      <div class="body">${body}</div>
      ${foot ? `<div class="foot">${foot}</div>` : ""}
    </div>
  `;

  const MAIN = panel("Clone Repository", `
    <label>Remote URL</label>
    <input id="url" type="url" placeholder="https://" autocomplete="off" autocapitalize="off" spellcheck="false">
    <label>Storage</label>
    <button class="drop" id="storage">Internal</button>
    <label>Git Credentials</label>
    <button class="drop" id="host">GitHub</button>
    <div class="note"><button class="link" id="creds">Set Credentials</button> to access Private Repository.</div>
    <div class="row"><span>Shallow (No History)</span><button class="switch" id="shallow"><i></i></button></div>
    <div class="depth" hidden>
      <label>Depth</label>
      <input id="depth" type="number" min="1" value="1" inputmode="numeric">
    </div>
    <div class="msg" hidden></div>
  `, `<button class="go">Clone</button>`);

  const CREDS = panel("Enter Git Credentials", `
    <label>Provider</label>
    <div class="pair"><button class="drop" id="provider"></button><button class="link" id="manage">Manage</button></div>
    <label>Username</label>
    <input id="user" placeholder="Username" autocomplete="off" autocapitalize="off" spellcheck="false">
    <label>Author Email</label>
    <input id="email" type="email" placeholder="Author Email" autocomplete="off" autocapitalize="off" spellcheck="false">
    <label>Token</label>
    <input id="token" type="password" placeholder="Token" autocomplete="new-password">
    <div class="note plain">For <span id="name"></span>, use <a class="link" id="help" target="_blank" rel="noopener">this link</a> to create a personal access token with the correct permissions.</div>
  `, `<button class="go">Ok</button>`);

  function open(modal) {
    const original = modal.querySelector("input");
    const buttons = [...modal.querySelectorAll("button")];
    if (!original || !buttons.length) return;
    const ok = buttons.find(b => /^(ok|clone|save|create|done)$/i.test(b.textContent.trim())) || buttons[buttons.length - 1];
    const no = buttons.find(b => /cancel|✕/i.test(b.textContent)) || buttons.find(b => b !== ok);

    modal.classList.add("cl-hidden");

    box = document.createElement("dialog");
    box.style.cssText = "position:fixed!important;inset:0!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;overflow:hidden!important;transform:none!important;animation:none!important";
    const host = document.createElement("div");
    host.style.cssText = "position:absolute;inset:0";
    box.appendChild(host);
    const root = host.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${CSS}</style><div class="root">${MAIN}</div>`;
    document.body.appendChild(box);
    box.showModal();

    const q = s => root.querySelector(s);
    const message = text => {
      q(".msg").textContent = text;
      q(".msg").hidden = !text;
      if (text) q(".msg").scrollIntoView({ block: "nearest" });
    };

    function close() {
      box.close();
      box.remove();
      box = null;
      modal.classList.remove("cl-hidden");
    }

    function cancel() {
      close();
      if (no) no.click();
      if (modal.open) modal.close();
    }

    function layer(html, extra = "") {
      const el = document.createElement("div");
      el.className = "layer " + extra;
      el.innerHTML = html;
      q(".root").appendChild(el);
      const x = el.querySelector(".x");
      const dim = el.querySelector(".dim");
      if (x) x.onclick = () => el.remove();
      if (dim) dim.onclick = () => el.remove();
      return el;
    }

    function pick(button, heading, names, others, done) {
      const option = n => `<button class="opt ${n === button.textContent ? "sel" : ""}" data-name="${safe(n)}"><span class="dot"></span>${safe(n)}</button>`;
      const el = layer(`<div class="list"><h4>${heading}</h4>${names.map(option).join("")}${others.length ? "<h4>Custom</h4>" + others.map(option).join("") : ""}</div>`, "picker");
      el.onclick = e => {
        const choice = e.target.closest(".opt");
        if (choice) {
          button.textContent = choice.dataset.name;
          if (done) done();
        }
        if (choice || e.target === el) el.remove();
        message("");
      };
    }

    function credentials(initial, done) {
      const el = layer(CREDS);
      const f = s => el.querySelector(s);

      const fill = () => {
        const name = f("#provider").textContent;
        const saved = load()[name] || {};
        f("#user").value = saved.user || "";
        f("#email").value = saved.email || "";
        f("#token").value = saved.token || "";
        f("#name").textContent = name;
        f(".note").hidden = !LINKS[name];
        if (LINKS[name]) f("#help").href = LINKS[name];
      };

      f("#provider").textContent = initial;
      fill();
      f("#provider").onclick = () => pick(f("#provider"), "Host", HOSTS, custom(), fill);
      f("#manage").onclick = () => providers(() => {
        const name = f("#provider").textContent;
        if (!HOSTS.includes(name) && !custom().includes(name)) f("#provider").textContent = "GitHub";
        if (!HOSTS.includes(q("#host").textContent) && !custom().includes(q("#host").textContent)) q("#host").textContent = "GitHub";
        fill();
      });
      f(".go").onclick = () => {
        const name = f("#provider").textContent;
        const entry = {
          user: f("#user").value.trim(),
          email: f("#email").value.trim(),
          token: f("#token").value.trim()
        };
        const data = load();
        if (entry.user || entry.email || entry.token) data[name] = entry;
        else delete data[name];
        write(KEY, data);
        if (name === "GitHub") useToken(entry.token);
        el.remove();
        if (done) done(name);
      };
    }

    const status = name => {
      const saved = load()[name];
      return saved ? safe(saved.user || saved.email || "Credentials saved") : "No credentials";
    };

    function providers(changed) {
      const el = layer(panel("Providers", "", `<button class="go">＋ Add Provider</button>`));

      const render = () => {
        const names = custom();
        el.querySelector(".body").innerHTML = names.map(n => `
          <div class="item">${CLOUD}<div><b>${safe(n)}</b><small>${status(n)}</small></div>
          <button class="more" data-name="${safe(n)}">${DOTS}</button></div>`).join("") || `<div class="sub">No providers.</div>`;
        el.querySelectorAll(".more").forEach(b => b.onclick = () => details(b.dataset.name, refresh));
      };
      const refresh = () => {
        render();
        changed();
      };

      el.querySelector(".go").onclick = () => addProvider(refresh);
      render();
    }

    function details(name, refresh) {
      const el = layer(panel(CLOUD + safe(name), `
        <div class="sub">${status(name)}</div>
        <button class="action" id="edit">${KEYICON}Edit Git Credentials</button>
        <button class="action danger" id="delete">${TRASH}Delete Provider</button>
      `));
      el.querySelector("#edit").onclick = () => {
        el.remove();
        credentials(name, refresh);
      };
      el.querySelector("#delete").onclick = () => {
        el.remove();
        confirmDelete(name, refresh);
      };
    }

    function addProvider(refresh) {
      const el = layer(panel("Add Provider", `
        <label>Name</label>
        <input id="new" placeholder="Name" maxlength="30" autocomplete="off">
        <div class="msg" hidden></div>
      `, `<button class="go">Ok</button>`));
      const input = el.querySelector("#new");
      input.focus();
      el.querySelector(".go").onclick = () => {
        const name = input.value.trim();
        const taken = [...HOSTS, ...custom()].some(n => n.toLowerCase() === name.toLowerCase());
        if (!name || taken) {
          el.querySelector(".msg").textContent = name ? "That name is already used." : "Enter a name.";
          el.querySelector(".msg").hidden = false;
          return;
        }
        write(LIST_KEY, [...custom(), name]);
        el.remove();
        refresh();
      };
    }

    function confirmDelete(name, refresh) {
      const code = String(Math.floor(100 + Math.random() * 900));
      const el = layer(panel("Delete Provider", `
        <div class="sub">Type ${code} to delete ${safe(name)}.</div>
        <input id="code" inputmode="numeric" maxlength="3" autocomplete="off">
        <div class="msg" hidden>Wrong code.</div>
      `, `<button class="go red">Delete</button>`));
      el.querySelector(".go").onclick = () => {
        if (el.querySelector("#code").value !== code) {
          el.querySelector(".msg").hidden = false;
          return;
        }
        const data = load();
        delete data[name];
        write(KEY, data);
        write(LIST_KEY, custom().filter(n => n !== name));
        el.remove();
        refresh();
      };
    }

    box.addEventListener("cancel", e => {
      e.preventDefault();
      const layers = root.querySelectorAll(".layer");
      if (layers.length) layers[layers.length - 1].remove();
      else cancel();
    });
    q(".x").onclick = cancel;
    q(".dim").onclick = cancel;
    q("#storage").onclick = () => pick(q("#storage"), "Storage", ["External", "Internal"], []);
    q("#host").onclick = () => pick(q("#host"), "Host", HOSTS, custom());
    q("#creds").onclick = () => credentials(q("#host").textContent, name => { q("#host").textContent = name; });
    q("#shallow").onclick = () => {
      const on = q("#shallow").classList.toggle("on");
      q(".depth").hidden = !on;
      if (on) q(".depth").scrollIntoView({ block: "nearest" });
    };
    q("#depth").onchange = () => {
      q("#depth").value = Math.max(1, parseInt(q("#depth").value, 10) || 1);
    };

    q(".go").onclick = () => {
      const url = q("#url").value.trim();
      if (q("#storage").textContent === "External") return message("External storage does not work in a web app yet.");
      if (!/^https:\/\/(www\.)?github\.com\/[^/]+\/[^/]+/i.test(url)) return message("Enter a GitHub repository link.");
      const saved = load().GitHub;
      if (saved && saved.token) useToken(saved.token);
      close();
      original.value = url;
      original.dispatchEvent(new Event("input", { bubbles: true }));
      ok.click();
    };
  }

  function check() {
    const modal = document.getElementById("modal");
    if (box || !modal || !modal.open) return;
    const input = modal.querySelector("input");
    const text = modal.textContent + " " + (input ? input.placeholder : "");
    if (text.includes(MATCH)) open(modal);
    else modal.classList.remove("cl-hidden");
  }

  new MutationObserver(check).observe(document.body, {
    subtree: true, childList: true, attributes: true, attributeFilter: ["open"]
  });

  if (typeof RELEASES !== "undefined") {
    const type = RELEASES[0].changes[0][0];
    RELEASES[0].changes.push([type, "Git", "New Clone Repository sheet"]);
    RELEASES[0].changes.push([type, "Git", "Enter Git Credentials sheet"]);
    RELEASES[0].changes.push([type, "Git", "Manage Git providers"]);
  }
})();
// END OF CLONE
