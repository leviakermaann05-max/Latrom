// ---------- Change Log (only you edit this, newest release first) ----------
// Each change is [type, section, text]. Types: "new", "improved", "fixed"
const RELEASES = [
  { name: "Release 0.5", changes: [
    ["new", "PROJECTS", "Add the New Project sheet"],
    ["new", "PROJECTS", "Add projects, tabs and preview"],
    ["new", "EDITOR", "Add Swipe Cursor"],
    ["new", "EDITOR", "Add a smart key bar for HTML, CSS and JS"],
    ["new", "EDITOR", "Add autocomplete and auto-closing tags"],
    ["new", "PREVIEW", "Add a console with errors and line numbers"],
    ["new", "PREVIEW", "Add live split view"],
    ["new", "FILES", "Add folders"],
    ["new", "FILES", "Add Time Machine file history"],
    ["new", "FILES", "Add View options to sort by name, type or date modified, list folders first, show hidden and Git-ignored files, compact folders, and reveal the active file"],
    ["new", "SEARCH", "Add a preview of matched files to the file filter"],
    ["new", "GIT", "Add commits, branches, push and pull with GitHub"],
    ["new", "GIT", "Add line-by-line diffs for changes and commits"],
    ["new", "GIT", "Add Git file history"],
    ["new", "GIT", "Add pull requests"],
    ["improved", "GIT", "Redesigned branch and remote dialogs"],
    ["improved", "GIT", "Leave Git-ignored files out of commits"],
    ["new", "UI", "Add new Files, Search, Repository and Sign In screens"],
    ["new", "UI", "Add a new Change Log design"]
  ] }
];

// ---------- Basics ----------
const $ = (id) => document.getElementById(id);

const ICONS = {
  menu: "M4 6h16M4 12h16M4 18h16",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4",
  play: "M8 5l11 7-11 7z",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  nav: "M3 11l18-8-8 18-2-8z",
  folder: "M3 6h6l2 3h10v10H3z",
  git: "M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 8v8M18 10c0 4-6 3-12 6",
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 4-6 8-6s8 2 8 6",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  list: "M3 6l2 2 3-4M3 16l2 2 3-4M12 6h9M12 12h9M12 18h9",
  chevron: "M9 5l7 7-7 7",
  chevronDown: "M5 9l7 7 7-7",
  plus: "M12 5v14M5 12h14",
  swap: "M4 8h15l-4-4M20 16H5l4 4",
  flask: "M9 3h6M10 3v6l-5 11h14L14 9V3",
  telescope: "M3 11l13-6 3 6-13 5zM10 15l-3 6M11 14l4 7",
  file: "M6 3h8l4 4v14H6zM14 3v4h4",
  newFile: "M6 3h8l4 4v14H6zM14 3v4h4M12 11v6M9 14h6",
  folderPlus: "M3 6h6l2 3h10v10H3zM12 12v5M9.5 14.5h5",
  refresh: "M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5",
  target: "M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 11v2M12 2v4M12 18v4M2 12h4M18 12h4",
  collapse: "M12 3v6M9 6l3 3 3-3M12 21v-6M9 18l3-3 3 3M4 12h3M10 12h4M17 12h3",
  sliders: "M7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM10 7h10M17 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM4 17h10",
  replace: "M4 14h7v7H4zM14 3h1M19 3h1v1M20 9v1h-1M8 10V4h3M5 8l3 3 3-3",
  filter: "M4 6h16M7 12h10M10 18h4",
  commit: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2 12h7M15 12h7",
  updown: "M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4",
  tab: "M4 12h13M13 8l4 4-4 4M20 6v12",
  up: "M12 19V5M6 11l6-6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  left: "M19 12H5M11 6l-6 6 6 6",
  right: "M5 12h14M13 6l6 6-6 6",
  star: "M12 3l3 6 6 1-4.500 4.500 1 6.500-5.500-3-5.500 3 1-6.500L3 10l6-1z",
  command: "M5 7l5 5-5 5M13 18h6",
  forward: "M6 6l6 6-6 6M13 6l6 6-6 6",
  back: "M18 6l-6 6 6 6M11 6l-6 6 6 6",
  undo: "M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6",
  redo: "M15 7l5 5-5 5M20 12H10a6 6 0 0 0-6 6",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  cut: "M6 4l12 13M18 4L6 17M6 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM18 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  paste: "M8 5H5v16h14V5h-3M8 3h8v4H8z",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5",
  close: "M6 6l12 12M18 6L6 18",
  template: "M4 4h16v5H4zM4 13h9v7H4zM16 13h4v7h-4z",
  monitor: "M3 4h18v13H3zM8 21h8M12 17v4",
  wrench: "M14 7a4 4 0 0 1 5-4l-3 3 2 3 3-3a4 4 0 0 1-6 5l-8 9-3-3 9-8a4 4 0 0 1 1-2z"
};

const LOGOS = {
  google: '<svg class="logo" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>',
  github: '<svg class="logo" viewBox="0 0 16 16"><path fill="#fff" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>'
};

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function fromHTML(html) {
  const box = document.createElement("span");
  box.innerHTML = html;
  return box.firstChild;
}

const svg = (name) => fromHTML(`<svg viewBox="0 0 24 24"><path d="${ICONS[name]}"/></svg>`);

document.querySelectorAll("#views [data-icon], header [data-icon], #more").forEach((b) => b.prepend(svg(b.dataset.icon)));

document.head.append(el("style", { textContent: `
  #modal { margin: auto; width: 88%; max-width: 360px; padding: 20px; border-radius: 16px; background: #2b2f39; color: #d9dce4; border: 1px solid #8aa4ff; box-shadow: 0 0 30px #8aa4ff66; }
  #modal[open] { animation: pop 0.2s ease; }
  #modal::backdrop { background: #000a; }
  #modal p { color: #d9dce4; white-space: pre-line; max-height: 50vh; overflow: auto; }
  #modal input { width: 100%; margin-top: 10px; padding: 14px; font: inherit; color: inherit; background: #18191f; border: 1px solid #8aa4ff; border-radius: 10px; outline: none; box-shadow: 0 0 14px #8aa4ff55; }
  #modal div { display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px; }
  #modal div button:last-child { background: #8aa4ff; color: #18191f; border-radius: 8px; padding: 10px 20px; }
  .CodeMirror-dialog { background: #2b2f39 !important; color: #d9dce4; padding: 10px !important; }
  .CodeMirror-dialog input { background: #18191f !important; color: #fff !important; padding: 8px; border: 1px solid #8aa4ff !important; border-radius: 6px; }
  #sheet.tall { max-height: 85%; overflow-y: auto; }
  .sheet-head { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #343844; }
  .option > svg:first-child { color: #9aa0b0; width: 26px; height: 26px; }
  .option .label small { display: block; white-space: normal; padding-top: 4px; }
  .option > svg:last-child { display: none; }
  #toast { position: fixed; left: 50%; bottom: 90px; transform: translateX(-50%); z-index: 30; white-space: nowrap; padding: 12px 18px; border-radius: 10px; background: #2b2f39; border: 1px solid #8aa4ff; }

  #panel.still > * { animation: none; }
  .head { min-height: 46px; }
  .head h2 { flex: 1; }
  .head button { padding: 10px 9px; color: #9aa0b0; }
  .head button.on { color: #8aa4ff; background: #8aa4ff22; border-radius: 8px; }
  .head h3 { flex: 1; padding: 0; text-transform: uppercase; }
  .node { display: flex; align-items: center; border-radius: 10px; }
  .node.active { background: #2f3b56; }
  .node .main { flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; text-align: left; padding: 14px 6px; white-space: nowrap; overflow: hidden; }
  .node .main svg { width: 18px; height: 18px; color: #9aa0b0; }
  .node .main .type { margin: 0; width: 22px; }
  .find { display: flex; align-items: center; gap: 10px; padding: 0 12px; margin: 8px 0; background: #18191f; border: 1px solid #343844; border-radius: 8px; }
  .find:focus-within { border-color: #8aa4ff; }
  #panel .find input { border: 0; padding: 14px 0; background: none; }
  .matches { max-height: 30vh; overflow-y: auto; border-bottom: 1px solid #343844; }
  .hero { text-align: center; padding: 36px 0 10px; }
  .hero .tile { display: inline-block; background: #2b2f39; border-radius: 16px; padding: 18px; color: #8aa4ff; }
  .hero .tile svg { width: 34px; height: 34px; }
  .primary { background: #3f6cc9; color: #fff; }
  .link { display: block; width: 100%; color: #8aa4ff; padding: 16px; }
  .info > svg:first-child { color: #8aa4ff; }
  .info .label small { display: block; white-space: normal; padding-top: 4px; }
  .info > svg:last-child, .info > small { display: none; }
  .sign { display: flex; justify-content: center; align-items: center; gap: 14px; width: 86%; margin: 24px auto 0; padding: 16px; border-radius: 40px; background: #333; color: #fff; }
  .sign.google { background: #fff; color: #333; }
  .logo { stroke: none; width: 24px; height: 24px; }
  .terms { padding-top: 36px; }
  .terms button { color: #8aa4ff; padding: 0; }

  dialog.viewer { margin: 0; padding: 0; border: 0; width: 100%; max-width: 100%; height: 100%; max-height: 100%; background: #18191f; color: #d9dce4; }
  dialog.viewer[open] { display: flex; flex-direction: column; animation: pop 0.2s ease; }
  .viewer button { color: #d9dce4; }
  .viewer-head { display: flex; align-items: center; gap: 10px; padding: 4px 14px; background: #1f222a; border-bottom: 1px solid #343844; flex: none; }
  .viewer-head h2 { flex: 1; min-width: 0; font-size: 17px; overflow-wrap: anywhere; }
  .viewer-head button { padding: 10px; }
  .viewer-body { flex: 1; min-height: 0; overflow: auto; padding: 8px 12px; }
  .viewer-body h3 { overflow-wrap: anywhere; }
  .viewer-body .text { white-space: pre-wrap; overflow-wrap: anywhere; }
  .viewer-bar { display: flex; gap: 8px; padding: 8px; background: #1f222a; flex: none; }
  .viewer-bar button { flex: 1; padding: 12px; border-radius: 8px; background: #2b2f39; }
  .viewer-bar button.primary { background: #3f6cc9; color: #fff; }
  .branch { display: flex; align-items: center; }
  .branch .row { flex: 1; min-width: 0; }
  .branch > button:last-child { padding: 12px; }
  .diff { font: 13px/1.6 monospace; border: 1px solid #343844; border-radius: 8px; overflow: hidden; }
  .diff div { display: flex; gap: 8px; padding: 0 6px; white-space: pre-wrap; overflow-wrap: anywhere; }
  .diff div span { flex: none; width: 34px; text-align: right; color: #6b7182; }
  .diff div code { flex: 1; min-width: 0; font: inherit; }
  .diff .add { background: #4fc27a2b; }
  .diff .del { background: #ff6b6b2b; }
  .diff .gap { justify-content: center; color: #9aa0b0; background: #2b2f39; }

  .log { padding: 4px 18px 24px; }
  .log-top, .log-sum, .log-section, .log-item { display: flex; align-items: center; gap: 12px; }
  .log-top { justify-content: space-between; border-bottom: 1px solid #343844; }
  .log-top span, .log-section { color: #9aa0b0; }
  .log-sum { gap: 22px; padding: 16px 0 4px; flex-wrap: wrap; }
  .log-sum span { display: flex; align-items: center; gap: 8px; }
  .log-section { padding: 22px 0 8px; font-size: 13px; letter-spacing: 1px; }
  .log-item { align-items: flex-start; padding: 8px 0; line-height: 1.5; }
  .log svg { width: 20px; height: 20px; flex: none; }
  .log .new { color: #a6d189; }
  .log .improved { color: #e5c07b; }
  .log .fixed { color: #d68fb0; }
  .log-old { width: 100%; text-align: left; padding: 18px 0; margin-top: 18px; border-top: 1px solid #343844; }

  #helpers { display: flex; gap: 8px; padding: 6px 8px; flex: none; }
  #swipe { flex: 1; text-align: center; padding: 10px; border: 1px dashed #8aa4ff; border-radius: 10px; color: #9aa0b0; font-size: 13px; touch-action: none; user-select: none; -webkit-user-select: none; }
  #swipe.on { background: #8aa4ff33; }
  #history { padding: 10px 16px; border-radius: 10px; background: #2b2f39; color: #8aa4ff; }

  #keys { display: flex; gap: 6px; padding: 6px 8px; overflow-x: auto; flex: none; }
  #keys button { flex: none; min-width: 42px; padding: 10px; border-radius: 8px; background: #2b2f39; color: #d9dce4; font-family: monospace; }
  .CodeMirror-hints { z-index: 25; background: #2b2f39; border: 1px solid #8aa4ff; border-radius: 8px; font-size: 15px; }
  .CodeMirror-hint { color: #d9dce4; padding: 8px 12px; }
  li.CodeMirror-hint-active { background: #3f6cc9; color: #fff; }

  #runner:not([hidden]) { display: flex; flex-direction: column; }
  #preview { flex: 1; min-height: 0; width: 100%; }
  #runbar { display: flex; gap: 8px; padding: 6px 8px; background: #1f222a; flex: none; }
  #runbar button { flex: 1; padding: 10px; border-radius: 8px; background: #2b2f39; color: #d9dce4; }
  #runbar button.on { background: #3f6cc9; color: #fff; }
  #runbar button.bad { color: #ff8f8f; }
  #console { height: 40%; overflow: auto; background: #18191f; color: #d9dce4; font: 13px monospace; border-top: 1px solid #343844; flex: none; }
  #console div { padding: 6px 10px; border-bottom: 1px solid #343844; white-space: pre-wrap; word-break: break-word; }
  #console .error { color: #ff8f8f; }
  #console .warn { color: #e5c07b; }
  body.splitting { height: 50dvh !important; min-height: 0 !important; }
  body.splitting #helpers, body.splitting #status { display: none; }
  #runner.split { position: fixed; top: 50dvh; left: 0; right: 0; bottom: 0; width: auto; height: auto; z-index: 1; border-top: 2px solid #8aa4ff; }
  body.splitting #shade { z-index: 10; }
  body.splitting #drawer { z-index: 11; }
  body.splitting #sheet { z-index: 12; }
` }));

// ---------- Popups ----------
function popup(title, value, cancel = true, type = "text") {
  return new Promise((done) => {
    const input = value === undefined ? null : el("input", { type, value, autocapitalize: "off" });
    const box = el("dialog", { id: "modal" });
    let result = null;
    const form = el("form", { onsubmit: (e) => {
      e.preventDefault();
      result = input ? input.value.trim() : true;
      box.close();
    } });
    const buttons = el("div");
    if (cancel) buttons.append(el("button", { type: "button", textContent: "Cancel", onclick: () => box.close() }));
    buttons.append(el("button", { textContent: "OK" }));
    form.append(el("p", { textContent: title }));
    if (input) form.append(input);
    form.append(buttons);
    box.append(form);
    box.onclose = () => { box.remove(); done(result); };
    document.body.append(box);
    box.showModal();
    if (input) input.select();
  });
}
const ask = (title, value = "") => popup(title, value);
const say = (text) => popup(text, undefined, false);
const sure = (text) => popup(text);

// Full-screen window for diffs, branches and pull requests
function shutViewers() {
  document.querySelectorAll("dialog.viewer").forEach((v) => { v.close(); v.remove(); });
}

function viewer(title, content, buttons = []) {
  shutViewers();
  const box = el("dialog", { className: "viewer" });
  box.append(
    el("div", { className: "viewer-head" },
      el("h2", { textContent: title }),
      el("button", { ariaLabel: "Close", onclick: shutViewers }, svg("close"))),
    el("div", { className: "viewer-body" }, ...content));
  if (buttons.length) {
    box.append(el("div", { className: "viewer-bar" }, ...buttons.map(([label, action, extra]) =>
      el("button", { textContent: label, className: extra || "", onclick: () => { shutViewers(); action(); } }))));
  }
  box.addEventListener("cancel", () => box.remove());
  document.body.append(box);
  box.showModal();
}

// ---------- Editor ----------
const cm = CodeMirror($("editor"), {
  theme: "dracula",
  lineNumbers: true,
  indentUnit: 2,
  tabSize: 2,
  lineWrapping: true,
  extraKeys: { "Ctrl-Space": "autocomplete", "Ctrl-/": "toggleComment" }
});

const modes = { html: "htmlmixed", htm: "htmlmixed", css: "css", js: "javascript", mjs: "javascript", json: "application/json", xml: "xml", svg: "xml" };
const ext = (name) => name.split(".").pop().toLowerCase();
const base = (path) => path.split("/").pop();
const parent_ = (path) => path.split("/").slice(0, -1).join("/");
const isText = (name) => !/\.(png|jpe?g|gif|webp|ico|bmp|mp3|mp4|wav|ogg|webm|woff2?|ttf|otf|eot|pdf|zip)$/i.test(name);
const docs = new Map();
let state, db, timer;
let view = "home";
let lastView = "";
let filtering = false;
let selected = null;
let busy = false;
const closed = new Set();
const search = { text: "", replace: "", only: "", replacing: false, matchCase: false, word: false, regex: false, filtering: false };

const starter = () => ({
  "index.html": '<!DOCTYPE html>\n<html>\n<head>\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Hello from Latrom</h1>\n  <script src="script.js"><\/script>\n</body>\n</html>\n',
  "style.css": "body {\n  font-family: system-ui;\n  text-align: center;\n}\n",
  "script.js": "console.log('Ready');\n"
});

// ---------- Projects and storage ----------
const project = () => state.projects.find((p) => p.id === state.active);

function newProject(name, files, lab = false) {
  const names = Object.keys(files);
  const current = names.includes("index.html") ? "index.html" : names.find(isText) || "";
  return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, files, folders: [], lab, current, tabs: current ? [current] : [], updated: Date.now() };
}

const request = (req) => new Promise((ok, fail) => {
  req.onsuccess = () => ok(req.result);
  req.onerror = () => fail(req.error);
});
const store = (mode) => db.transaction("data", mode).objectStore("data");

async function saveNow() {
  clearTimeout(timer);
  if (!db) return;
  try {
    await request(store("readwrite").put(state, "state"));
  } catch (error) {
    $("info").textContent = "Not saved!";
  }
}

function save() {
  project().updated = Date.now();
  clearTimeout(timer);
  timer = setTimeout(saveNow, 400);
}

document.addEventListener("visibilitychange", () => { if (document.hidden) saveNow(); });

// Remembers when a file was last changed
function touch(path) {
  const p = project();
  p.times = p.times || {};
  p.times[path] = Date.now();
}

// ---------- Files, folders and tabs ----------
function openFile(name) {
  const p = project();
  if (name && !isText(name)) return say("This file can't be edited as text.");
  p.current = name || "";
  if (name && !p.tabs.includes(name)) p.tabs.push(name);
  if (treeOptions().reveal) {
    for (let path = parent_(p.current); path; path = parent_(path)) closed.delete(path);
  }
  if (!docs.has(p.current)) docs.set(p.current, CodeMirror.Doc(p.files[p.current] || "", modes[ext(p.current)] || null));
  cm.swapDoc(docs.get(p.current));
  cm.setOption("readOnly", !p.current);
  cm.refresh();
  $("title").textContent = p.name;
  drawTabs();
  drawStatus();
  drawKeys();
  save();
}

const badge = (name) => el("span", { className: "type " + ext(name), textContent: ext(name) === "html" ? "<>" : ext(name).slice(0, 3).toUpperCase() });

function drawTabs() {
  const p = project();
  $("tabs").replaceChildren(...p.tabs.map((name) =>
    el("button", { className: name === p.current ? "active" : "", onclick: () => openFile(name) }, badge(name), base(name))));
  const active = $("tabs").querySelector(".active");
  if (active) active.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function drawStatus() {
  const pos = cm.getCursor();
  $("position").textContent = `Ln ${pos.line + 1}, Col ${pos.ch + 1}`;
  $("info").textContent = project().current ? ext(project().current).toUpperCase() : "";
}

function allFolders() {
  const p = project();
  const found = new Set();
  const add = (path) => { while (path) { found.add(path); path = parent_(path); } };
  (p.folders || []).forEach(add);
  Object.keys(p.files).forEach((name) => add(parent_(name)));
  return found;
}

const taken = (path) => path in project().files || allFolders().has(path);
const clean = (path) => (path || "").split("/").map((x) => x.trim()).filter((x) => x && x !== "." && x !== "..").join("/");
const inside = (path, folder) => path === folder || path.startsWith(folder + "/");

async function newFile(folder = "") {
  const name = clean(await ask("New file name", folder ? folder + "/" : ""));
  if (!name) return;
  if (!(name in project().files)) {
    if (taken(name)) return say("A folder already has that name.");
    project().files[name] = "";
    touch(name);
  }
  closeAll();
  openFile(name);
}

async function newFolder(folder = "") {
  const name = clean(await ask("New folder name", folder ? folder + "/" : ""));
  if (!name) return;
  if (taken(name)) return say("That name is already used.");
  const p = project();
  p.folders = [...(p.folders || []), name];
  save();
  showFiles();
}

function removePaths(paths) {
  const p = project();
  const gone = (name) => paths.some((path) => inside(name, path));
  const folders = [...allFolders()].filter((f) => !gone(f));
  for (const name of Object.keys(p.files).filter(gone)) {
    delete p.files[name];
    if (p.times) delete p.times[name];
    docs.delete(name);
  }
  p.folders = folders;
  p.tabs = p.tabs.filter((t) => !gone(t));
  openFile(gone(p.current) ? p.tabs[0] || "" : p.current);
}

async function renamePath(old) {
  const p = project();
  const name = clean(await ask("Rename or move", old));
  if (!name || name === old) return;
  if (taken(name) || inside(name, old)) return say("You can't use that name.");
  const move = (path) => (inside(path, old) ? name + path.slice(old.length) : path);
  const moveKeys = (object) => Object.fromEntries(Object.entries(object).map(([path, data]) => [move(path), data]));
  const folders = [...allFolders()].map(move);
  p.files = moveKeys(p.files);
  p.times = moveKeys(p.times || {});
  p.folders = folders;
  p.tabs = p.tabs.map(move);
  (p.snaps || []).forEach((s) => { s.file = move(s.file); });
  docs.clear();
  openFile(move(p.current));
  showFiles();
}

async function deletePath(path) {
  if (!(await sure("Delete " + path + "?"))) return;
  removePaths([path]);
  showFiles();
}

function closeTab() {
  const p = project();
  if (p.tabs.length < 2) return say("This is your only open tab.");
  const i = p.tabs.indexOf(p.current);
  p.tabs.splice(i, 1);
  openFile(p.tabs[Math.max(0, i - 1)]);
}

// ---------- Project actions ----------
function switchProject(id) {
  if (!$("runner").hidden) closePreview();
  state.active = id;
  docs.clear();
  closed.clear();
  selected = null;
  closeAll();
  openFile(project().current);
}

function addProject(name, files, lab = false) {
  const p = newProject(name, files, lab);
  state.projects.push(p);
  switchProject(p.id);
  return p;
}

async function createLab() {
  const name = await ask("Name your lab");
  if (name) addProject(name, starter(), true);
}

function changeProject() {
  sheet("CHANGE PROJECT", state.projects.map((p) => [p.name, () => switchProject(p.id)]));
}

async function renameProject() {
  const name = await ask("Rename project", project().name);
  if (!name) return;
  project().name = name;
  openFile(project().current);
}

async function deleteProject() {
  if (!(await sure(`Delete "${project().name}"? This can't be undone.`))) return;
  state.projects = state.projects.filter((p) => p.id !== state.active);
  if (!state.projects.length) state.projects.push(newProject("My Project", starter()));
  switchProject(state.projects[0].id);
}

async function backup() {
  if (!window.JSZip) return say("The ZIP library didn't load. Check your internet.");
  const zip = new JSZip();
  for (const folder of allFolders()) zip.folder(folder);
  for (const [name, data] of Object.entries(project().files)) zip.file(name, data);
  const blob = await zip.generateAsync({ type: "blob" });
  const link = el("a", { href: URL.createObjectURL(blob), download: project().name + ".zip" });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

function projectMenu() {
  sheet("PROJECT", [["Backup ZIP", backup], ["Rename project", renameProject], ["Delete project", deleteProject]]);
}

$("picker").onchange = async () => {
  const file = $("picker").files[0];
  $("picker").value = "";
  if (!file) return;
  try {
    const zip = await JSZip.loadAsync(file);
    const entries = Object.values(zip.files).filter((f) => !f.dir && !/(^|\/)(\.git|__MACOSX|node_modules)\//.test(f.name));
    if (!entries.length) return say("That ZIP is empty.");
    const root = entries[0].name.split("/")[0] + "/";
    const strip = entries.every((f) => f.name.startsWith(root)) ? root.length : 0;
    const files = {};
    for (const f of entries) files[f.name.slice(strip)] = await f.async(isText(f.name) ? "string" : "uint8array");
    addProject(file.name.replace(/\.zip$/i, ""), files);
  } catch (error) {
    say("Couldn't open that ZIP.");
  }
};

// ---------- Drawer building blocks ----------
function row(label, action, { note = "", active = false, image = "file" } = {}) {
  return el("button", { className: "row" + (active ? " active" : ""), onclick: action },
    svg(image), el("span", { className: "label", textContent: label }), el("small", { textContent: note }), svg("chevron"));
}

function wide(label, image, action, extra = "") {
  return el("button", { className: "wide " + extra, onclick: action }, svg(image), label);
}

function tool(label, content, action, on = false) {
  return el("button", { ariaLabel: label, className: on ? "on" : "", onclick: action },
    ICONS[content] ? svg(content) : content);
}

function heading(text, ...buttons) {
  return el("div", { className: "head" }, el("h2", { textContent: text }), ...buttons);
}

function setBottom(items) {
  $("bottom").hidden = !items.length;
  $("bottom").replaceChildren(...items.map(([label, image, action]) =>
    el("button", { onclick: action }, svg(image), label)));
}

function ago(time) {
  const minutes = Math.floor((Date.now() - time) / 60000);
  const words = (n, unit) => `${n} ${unit}${n === 1 ? "" : "s"} ago`;
  if (minutes < 1) return "just now";
  if (minutes < 60) return words(minutes, "minute");
  if (minutes < 1440) return words(Math.floor(minutes / 60), "hour");
  return words(Math.floor(minutes / 1440), "day");
}

function closeAll() {
  $("drawer").hidden = $("sheet").hidden = $("shade").hidden = true;
}

function sheet(title, items) {
  $("sheet").classList.remove("tall");
  $("sheet").replaceChildren(el("h3", { textContent: title }),
    ...items.map(([label, action]) => row(label, () => { closeAll(); action(); })));
  $("sheet").scrollTop = 0;
  $("sheet").hidden = $("shade").hidden = false;
}

const projectRow = (p) => row(p.name, () => switchProject(p.id), { note: ago(p.updated), active: p.id === state.active, image: p.lab ? "flask" : "folder" });

function show(name) {
  view = name;
  selected = null;
  draw();
}

function showFiles() {
  $("drawer").hidden = $("shade").hidden = false;
  view = "files";
  draw();
}

function draw() {
  const same_ = view === lastView;
  $("panel").classList.toggle("still", same_);
  lastView = view;
  const screens = { home: homeView, files: filesView, search: searchView, git: gitView, account: accountView, labs: labsView, community: communityView };
  $("panel").replaceChildren(...screens[view]());
  $("views").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  if (!same_ && view === "files" && treeOptions().reveal) {
    const active = $("panel").querySelector(".node.active");
    if (active) active.scrollIntoView({ block: "nearest" });
  }
}

// ---------- Change Log ----------
function showLog(index) {
  const types = { new: ["plus", "new"], improved: ["up", "improved"], fixed: ["wrench", "fixed"] };
  const sections = { PROJECTS: "template", EDITOR: "code", PREVIEW: "play", FILES: "folder", SEARCH: "search", GIT: "git", UI: "monitor" };
  const release = RELEASES[index];
  const box = el("div", { className: "log" });
  box.append(el("div", { className: "log-top" },
    el("h2", { textContent: release.name }),
    el("span", { textContent: release.changes.length + " changes" })));

  const sum = el("div", { className: "log-sum" });
  for (const [type, [icon, word]] of Object.entries(types)) {
    const count = release.changes.filter((c) => c[0] === type).length;
    if (count) sum.append(el("span", { className: type }, svg(icon), count + " " + word));
  }
  box.append(sum);

  for (const [section, icon] of Object.entries(sections)) {
    const items = release.changes.filter((c) => c[1] === section);
    if (!items.length) continue;
    box.append(el("div", { className: "log-section" }, svg(icon), section + "  " + items.length));
    for (const [type, , text] of items) {
      const mark = svg(types[type][0]);
      mark.classList.add(type);
      box.append(el("div", { className: "log-item" }, mark, el("span", { textContent: text })));
    }
  }

  const older = RELEASES[index + 1];
  if (older) box.append(el("button", { className: "log-old", textContent: "Previous release  " + older.name + "  ›", onclick: () => showLog(index + 1) }));

  closeAll();
  $("sheet").classList.add("tall");
  $("sheet").replaceChildren(box);
  $("sheet").hidden = $("shade").hidden = false;
  $("sheet").scrollTop = 0;
}

// ---------- Navigation ----------
function homeView() {
  const p = project();
  const card = row("", () => show("files"));
  card.classList.add("card");
  card.querySelector("svg").replaceWith(el("span", { className: "badge" }, svg("folder")));
  card.querySelector(".label").append(p.name, el("small", { textContent: p.current || "No file open" }));
  const recent = [...state.projects].sort((a, b) => b.updated - a.updated).slice(0, 8);
  setBottom([["Settings", "gear", settings], ["Change Log", "list", () => showLog(0)]]);
  return [
    heading("Navigation", tool("New project", "plus", newProjectSheet)),
    card,
    wide("Change Project", "swap", changeProject),
    el("h3", { textContent: "EXPLORE" }),
    row("Community Labs", () => show("community"), { image: "telescope" }),
    row("My Labs", () => show("labs"), { image: "flask" }),
    el("h3", { textContent: "RECENT PROJECTS" }),
    ...recent.map(projectRow)
  ];
}

function labsView() {
  setBottom([]);
  return [heading("My Labs", tool("New lab", "plus", createLab)), ...state.projects.filter((x) => x.lab).map(projectRow),
    el("p", { textContent: "Labs are saved on this device." })];
}

function communityView() {
  setBottom([]);
  return [heading("Community Labs"), el("p", { textContent: "Not built yet. Sharing needs an online server." })];
}

// ---------- Files ----------
function toggle(set, value) {
  if (set.has(value)) set.delete(value);
  else set.add(value);
}

function treeOptions() {
  state.tree = state.tree || { sort: "name", foldersFirst: true, ignored: true, compact: false, reveal: true };
  return state.tree;
}

// Reads .gitignore and returns a test for "is this path ignored?"
function ignoreTest() {
  const text = project().files[".gitignore"];
  const rules = (typeof text === "string" ? text : "").split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const negate = line.startsWith("!");
      if (negate) line = line.slice(1);
      const folderOnly = line.endsWith("/");
      line = line.replace(/\/+$/, "");
      const anchored = line.includes("/");
      line = line.replace(/^\/+/, "");
      const body = line.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*\*\/|\*\*|\*|\?/g,
        (m) => (m === "**/" ? "(?:.*/)?" : m === "**" ? ".*" : m === "*" ? "[^/]*" : "[^/]"));
      return { negate, folderOnly, regex: new RegExp((anchored ? "^" : "(^|/)") + body + "$") };
    });

  return (path, isFolder = false) => {
    const parts = path.split("/");
    return parts.some((_, i) => {
      const part = parts.slice(0, i + 1).join("/");
      const folder = i < parts.length - 1 || isFolder;
      let hit = false;
      for (const rule of rules) {
        if ((!rule.folderOnly || folder) && rule.regex.test(part)) hit = !rule.negate;
      }
      return hit;
    });
  };
}

function modified(path) {
  const times = project().times || {};
  return Math.max(0, ...Object.keys(times).filter((name) => inside(name, path)).map((name) => times[name]));
}

function children(folder) {
  const options = treeOptions();
  const ignored = ignoreTest();
  const here = (path, isFolder) => parent_(path) === folder
    && (state.hidden || !base(path).startsWith("."))
    && (options.ignored || !ignored(path, isFolder));
  const items = [
    ...[...allFolders()].filter((path) => here(path, true)).map((path) => ({ path, isFolder: true })),
    ...Object.keys(project().files).filter((path) => here(path, false)).map((path) => ({ path, isFolder: false }))
  ];
  const byName = (a, b) => base(a.path).localeCompare(base(b.path));
  const sorters = {
    name: byName,
    type: (a, b) => (a.isFolder ? "" : ext(a.path)).localeCompare(b.isFolder ? "" : ext(b.path)) || byName(a, b),
    date: (a, b) => modified(b.path) - modified(a.path) || byName(a, b)
  };
  return items.sort((a, b) => (options.foldersFirst && b.isFolder - a.isFolder) || sorters[options.sort](a, b));
}

function node(path, isFolder, depth, label) {
  const p = project();
  const main = el("button", { className: "main" });
  if (selected) main.append(selected.has(path) ? "☑" : "☐");
  if (isFolder) main.append(svg(closed.has(path) ? "chevron" : "chevronDown"), svg("folder"));
  else main.append(badge(path));
  main.append(label);
  main.onclick = () => {
    if (selected) { toggle(selected, path); return draw(); }
    if (isFolder) { toggle(closed, path); return draw(); }
    closeAll();
    openFile(path);
  };

  const box = el("div", { className: "node" + (!isFolder && path === p.current ? " active" : "") }, main);
  box.style.paddingLeft = depth * 18 + "px";
  if (!selected) {
    box.append(tool("Options", "more", () => {
      const actions = [["Rename or move", () => renamePath(path)], ["Delete", () => deletePath(path)]];
      if (isFolder) actions.unshift(["New file here", () => newFile(path)], ["New folder here", () => newFolder(path)]);
      else actions.push(["Git history", () => fileHistory(path)]);
      sheet(path, actions);
    }));
  }
  return box;
}

function tree(folder = "", depth = 0) {
  const rows = [];
  for (const item of children(folder)) {
    let { path } = item;
    let label = base(path);
    if (!item.isFolder) {
      rows.push(node(path, false, depth, label));
      continue;
    }
    if (treeOptions().compact) {
      let inner = children(path);
      while (inner.length === 1 && inner[0].isFolder) {
        path = inner[0].path;
        label += "/" + base(path);
        inner = children(path);
      }
    }
    rows.push(node(path, true, depth, label));
    if (!closed.has(path)) rows.push(...tree(path, depth + 1));
  }
  return rows;
}

function fileOptions() {
  const options = treeOptions();
  const change = (action) => () => { action(); save(); showFiles(); fileOptions(); };
  const sort = (key, label) => [(options.sort === key ? "✓ " : "") + "Sort by " + label, change(() => { options.sort = key; })];
  const flag = (key, label) => [label + ": " + (options[key] ? "On" : "Off"), change(() => { options[key] = !options[key]; })];
  sheet("VIEW OPTIONS", [
    sort("name", "name"),
    sort("type", "type"),
    sort("date", "date modified"),
    flag("foldersFirst", "Folders first"),
    ["Hidden files: " + (state.hidden ? "Shown" : "Not shown"), change(() => { state.hidden = !state.hidden; })],
    ["Git-ignored files: " + (options.ignored ? "Shown" : "Not shown"), change(() => { options.ignored = !options.ignored; })],
    flag("compact", "Compact folders"),
    flag("reveal", "Reveal active file")
  ]);
  $("sheet").classList.add("tall");
}

function filesView() {
  const p = project();
  const list = el("div", {}, ...tree());
  const items = [
    heading("Files",
      tool("Find file", "search", () => { filtering = !filtering; draw(); }, filtering),
      tool("Select", "list", () => { selected = selected ? null : new Set(); draw(); }, !!selected),
      tool("Refresh", "refresh", () => { lastView = ""; draw(); }),
      tool("More", "more", projectMenu)),
    el("div", { className: "head" },
      el("h3", { textContent: p.name }),
      tool("Show current file", "target", () => {
        for (let path = parent_(p.current); path; path = parent_(path)) closed.delete(path);
        draw();
        const active = $("panel").querySelector(".node.active");
        if (active) active.scrollIntoView({ block: "center" });
      }),
      tool("Collapse folders", "collapse", () => { allFolders().forEach((f) => closed.add(f)); draw(); }),
      tool("View options", "sliders", fileOptions))
  ];

  if (filtering) {
    const input = el("input", { type: "search", placeholder: "File name" });
    input.oninput = () => {
      const query = input.value.toLowerCase();
      list.replaceChildren(...(query
        ? Object.keys(p.files).filter((f) => f.toLowerCase().includes(query)).map((f) => node(f, false, 0, f))
        : tree()));
    };
    items.push(el("div", { className: "find" }, svg("search"), input));
  }
  items.push(list);

  if (selected) {
    setBottom([
      ["Cancel", "close", () => { selected = null; draw(); }],
      [`Delete (${selected.size})`, "cut", async () => {
        if (!selected.size || !(await sure(`Delete ${selected.size} item(s)?`))) return;
        const paths = [...selected];
        selected = null;
        removePaths(paths);
        draw();
      }]
    ]);
  } else {
    setBottom([["New File", "newFile", () => newFile()], ["New Folder", "folderPlus", () => newFolder()]]);
  }
  return items;
}

// ---------- Search ----------
function pattern() {
  let source = search.regex ? search.text : search.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (search.word) source = `\\b(?:${source})\\b`;
  return new RegExp(source, search.matchCase ? "g" : "gi");
}

const searchable = () => Object.entries(project().files).filter(([name, text]) =>
  typeof text === "string" && name.toLowerCase().includes(search.only.toLowerCase()));

function searchView() {
  setBottom([]);
  const results = el("div", {}, el("p", { textContent: "Enter a search term and press Enter to find text in your project." }));
  const matches = el("div", { className: "matches" });

  const preview = () => {
    const names = searchable().map(([name]) => name).sort();
    matches.replaceChildren(
      el("h3", { textContent: `MATCHED FILES (${names.length})` }),
      ...names.map((name) => row(name, () => { closeAll(); openFile(name); })));
  };

  const run = () => {
    if (!search.text) return;
    let regex;
    try {
      regex = pattern();
    } catch (error) {
      return results.replaceChildren(el("p", { textContent: "That regular expression isn't valid." }));
    }
    const found = [];
    for (const [name, text] of searchable()) {
      text.split("\n").forEach((line, i) => {
        regex.lastIndex = 0;
        const match = regex.exec(line);
        if (!match || found.length >= 100) return;
        found.push(row(line.trim(), () => {
          closeAll();
          openFile(name);
          cm.setSelection({ line: i, ch: match.index }, { line: i, ch: match.index + match[0].length });
          cm.focus();
        }, { note: base(name) + ":" + (i + 1) }));
      });
    }
    results.replaceChildren(...(found.length ? found : [el("p", { textContent: "No results." })]));
  };

  const field = (key, placeholder, image, after) => {
    const input = el("input", { value: search[key], placeholder, autocapitalize: "off", enterKeyHint: "search" });
    input.oninput = () => { search[key] = input.value; if (after) after(); };
    input.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); run(); } };
    return el("div", { className: "find" }, svg(image), input);
  };

  const option = (label, content, key) => tool(label, content, () => { search[key] = !search[key]; draw(); }, search[key]);

  const items = [
    heading("Search",
      option("Replace", "replace", "replacing"),
      option("Match case", "Aa", "matchCase"),
      option("Whole word", "ab", "word"),
      option("Regular expression", ".*", "regex"),
      option("Filter files", "filter", "filtering")),
    field("text", "Find Text", "search")
  ];

  if (search.filtering) {
    items.push(field("only", "Only files containing...", "filter", preview), matches);
    preview();
  } else {
    search.only = "";
  }

  if (search.replacing) {
    items.push(field("replace", "Replace with", "replace"), wide("Replace All", "replace", async () => {
      if (!search.text) return;
      let regex;
      try { regex = pattern(); } catch (error) { return say("That regular expression isn't valid."); }
      const changed = searchable()
        .map(([name, text]) => [name, text, search.regex ? text.replace(regex, search.replace) : text.replace(regex, () => search.replace)])
        .filter(([, before, after]) => before !== after);
      if (!changed.length) return say("Nothing to replace.");
      if (!(await sure(`Replace in ${changed.length} file(s)?`))) return;
      for (const [name, before, after] of changed) {
        snapshot(name, before);
        project().files[name] = after;
        touch(name);
        docs.delete(name);
      }
      openFile(project().current);
      run();
    }));
  }

  items.push(results);
  run();
  return items;
}

// ---------- Git on this device ----------
function repoOf(p) {
  const repo = p.repo;
  if (!repo) return null;
  if (!repo.branches) {
    repo.branch = "main";
    repo.branches = { main: repo.commits || [] };
    delete repo.commits;
  }
  repo.synced = repo.synced || {};
  repo.tracked = repo.tracked || {};
  return repo;
}

const history_ = () => {
  const repo = repoOf(project());
  return repo.branches[repo.branch];
};

function same(a, b) {
  if (a === b) return true;
  if (a === undefined || b === undefined || typeof a === "string" || typeof b === "string") return false;
  return a.length === b.length && a.every((byte, i) => byte === b[i]);
}

const status = (before, after) => (before === undefined ? "added" : after === undefined ? "deleted" : "modified");

// Files that go into a commit: everything except new Git-ignored files
function committable() {
  const repo = repoOf(project());
  const last = history_()[0] ? history_()[0].files : {};
  const tracked = repo.tracked[repo.branch] || [];
  const ignored = ignoreTest();
  return Object.fromEntries(Object.entries(project().files).filter(([name]) =>
    name in last || tracked.includes(name) || !ignored(name)));
}

function changes() {
  const files = committable();
  const last = history_()[0] ? history_()[0].files : {};
  const list = [];
  for (const name of Object.keys(files)) {
    if (!(name in last)) list.push([name, "added"]);
    else if (!same(files[name], last[name])) list.push([name, "modified"]);
  }
  for (const name of Object.keys(last)) {
    if (!(name in project().files)) list.push([name, "deleted"]);
  }
  return list;
}

function addCommit(message) {
  const p = project();
  const files = committable();
  const list = history_();
  list.unshift({ message, time: Date.now(), files, folders: [...(p.folders || [])] });
  list.splice(30);
  save();
}

function loadSnapshot(files, folders) {
  const p = project();
  const ignored = ignoreTest();
  const kept = Object.entries(p.files).filter(([name]) => !(name in files) && ignored(name));
  for (const [name, text] of Object.entries(p.files)) {
    if (typeof text === "string" && text !== files[name]) snapshot(name, text);
  }
  for (const [name, data] of Object.entries(files)) {
    if (!same(p.files[name], data)) touch(name);
  }
  p.files = { ...files, ...Object.fromEntries(kept) };
  p.folders = [...folders];
  p.tabs = p.tabs.filter((t) => t in p.files);
  docs.clear();
  openFile(p.current in p.files ? p.current : p.tabs[0] || "");
}

async function commitChanges() {
  if (history_().length && !changes().length) return say("Nothing new to commit.");
  const message = await ask("Commit message");
  if (!message) return;
  addCommit(message);
  draw();
}

async function restoreCommit(commit) {
  if (!(await sure(`Restore "${commit.message}"? Changes you haven't committed will be replaced.`))) return;
  loadSnapshot(commit.files, commit.folders);
  draw();
}

// ---------- Diffs and file history ----------
function diffLines(before, after) {
  const a = before ? before.split("\n") : [];
  const b = after ? after.split("\n") : [];
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let end = 0;
  while (end < a.length - start && end < b.length - start && a[a.length - 1 - end] === b[b.length - 1 - end]) end++;
  const x = a.slice(start, a.length - end);
  const y = b.slice(start, b.length - end);
  const middle = [];

  if (x.length * y.length > 4000000) {
    middle.push(...x.map((t) => ["del", t]), ...y.map((t) => ["add", t]));
  } else {
    const w = y.length + 1;
    const table = new Uint32Array((x.length + 1) * w);
    for (let i = x.length - 1; i >= 0; i--) {
      for (let j = y.length - 1; j >= 0; j--) {
        table[i * w + j] = x[i] === y[j] ? table[(i + 1) * w + j + 1] + 1 : Math.max(table[(i + 1) * w + j], table[i * w + j + 1]);
      }
    }
    let i = 0;
    let j = 0;
    while (i < x.length || j < y.length) {
      if (i < x.length && j < y.length && x[i] === y[j]) { middle.push(["same", x[i]]); i++; j++; }
      else if (i < x.length && (j >= y.length || table[(i + 1) * w + j] >= table[i * w + j + 1])) middle.push(["del", x[i++]]);
      else middle.push(["add", y[j++]]);
    }
  }
  return [...a.slice(0, start).map((t) => ["same", t]), ...middle, ...a.slice(a.length - end).map((t) => ["same", t])];
}

const diffRow = (type, number, text) =>
  el("div", { className: type }, el("span", { textContent: number }), el("code", { textContent: text }));

function diffView(before, after) {
  if ([before, after].some((t) => t !== undefined && typeof t !== "string")) {
    return [el("p", { textContent: "This file isn't text, so there are no lines to compare." })];
  }
  const lines = diffLines(before || "", after || "");
  const near = new Uint8Array(lines.length);
  lines.forEach(([type], i) => { if (type !== "same") near.fill(1, Math.max(0, i - 3), i + 4); });

  const box = el("div", { className: "diff" });
  let oldLine = 0;
  let newLine = 0;
  let skipped = 0;
  let shown = 0;
  const gap = () => {
    if (skipped) box.append(el("div", { className: "gap", textContent: `⋯ ${skipped} unchanged line(s)` }));
    skipped = 0;
  };
  lines.forEach(([type, text], i) => {
    if (type !== "add") oldLine++;
    if (type !== "del") newLine++;
    if (!near[i]) { skipped++; return; }
    gap();
    if (shown++ < 2000) box.append(diffRow(type, type === "del" ? oldLine : newLine, text));
  });
  gap();
  if (shown > 2000) box.append(el("div", { className: "gap", textContent: "Diff is too long to show all of it." }));

  const added = lines.filter(([type]) => type === "add").length;
  const removed = lines.filter(([type]) => type === "del").length;
  return [el("p", { textContent: `+${added} added, −${removed} removed` }), box];
}

const showDiff = (title, before, after, buttons) => viewer(title, diffView(before, after), buttons);

function showChange(name) {
  const last = history_()[0] ? history_()[0].files : {};
  const now = project().files[name];
  const buttons = [["File history", () => fileHistory(name)]];
  if (now !== undefined && isText(name)) buttons.push(["Open file", () => { closeAll(); openFile(name); }, "primary"]);
  showDiff(name, last[name], now, buttons);
}

function showCommit(index) {
  const list = history_();
  const commit = list[index];
  const previous = list[index + 1] ? list[index + 1].files : {};
  const names = [...new Set([...Object.keys(commit.files), ...Object.keys(previous)])]
    .filter((name) => !same(commit.files[name], previous[name])).sort();
  viewer(commit.message, [
    el("p", { textContent: `${ago(commit.time)}, ${names.length} file(s) changed` }),
    ...names.map((name) => row(name, () =>
      showDiff(name, previous[name], commit.files[name], [["Back", () => showCommit(index)]]),
      { note: status(previous[name], commit.files[name]) }))
  ], [["Restore this commit", () => restoreCommit(commit), "primary"]]);
}

async function restoreVersion(name, data) {
  if (!(await sure(`Restore this version of ${name}?`))) return;
  const p = project();
  if (typeof p.files[name] === "string") snapshot(name, p.files[name]);
  p.files[name] = data;
  touch(name);
  docs.delete(name);
  closeAll();
  openFile(isText(name) ? name : p.current);
  save();
}

function fileHistory(name) {
  if (!project().repo) return say("Initialize a repository first (Repository tab).");
  const list = history_();
  const rows = [];
  list.forEach((commit, i) => {
    const before = list[i + 1] ? list[i + 1].files[name] : undefined;
    const after = commit.files[name];
    if (same(before, after)) return;
    const buttons = [["Back", () => fileHistory(name)]];
    if (after !== undefined) buttons.push(["Restore this version", () => restoreVersion(name, after), "primary"]);
    rows.push(row(commit.message, () => showDiff(name, before, after, buttons),
      { note: `${ago(commit.time)}, ${status(before, after)}`, image: "commit" }));
  });
  viewer("History: " + name, rows.length ? rows : [el("p", { textContent: "No commits include this file yet." })]);
}

// ---------- Branches ----------
async function newBranch() {
  const repo = repoOf(project());
  const name = clean(await ask("New branch name")).replace(/\s+/g, "-");
  if (!name) return;
  if (repo.branches[name]) return say("That branch already exists.");
  repo.branches[name] = [...history_()];
  repo.tracked[name] = [...(repo.tracked[repo.branch] || [])];
  repo.branch = name;
  save();
  showRepo();
}

function switchBranch(name) {
  const repo = repoOf(project());
  if (name === repo.branch) return showRepo();
  if (history_().length && changes().length) return say("Commit your changes before switching branches.");
  repo.branch = name;
  const last = history_()[0];
  if (last) loadSnapshot(last.files, last.folders);
  save();
  showRepo();
}

async function renameBranch(old) {
  const repo = repoOf(project());
  const name = clean(await ask("Rename branch", old)).replace(/\s+/g, "-");
  if (!name || name === old) return;
  if (repo.branches[name]) return say("That branch already exists.");
  repo.branches[name] = repo.branches[old];
  delete repo.branches[old];
  delete repo.synced[old];
  delete repo.tracked[old];
  if (repo.branch === old) repo.branch = name;
  save();
  showRepo();
}

async function deleteBranch(name) {
  const repo = repoOf(project());
  if (name === repo.branch) return say("Switch to another branch first.");
  if (!(await sure(`Delete branch "${name}" from this device? It stays on GitHub if you pushed it.`))) return;
  delete repo.branches[name];
  delete repo.synced[name];
  delete repo.tracked[name];
  save();
  showRepo();
}

function showRepo() {
  $("drawer").hidden = $("shade").hidden = false;
  view = "git";
  draw();
}

function branchMenu() {
  const repo = repoOf(project());
  viewer("Branches", Object.keys(repo.branches).map((name) => {
    const current = name === repo.branch;
    return el("div", { className: "branch" },
      row(name, () => { shutViewers(); switchBranch(name); },
        { note: current ? "current" : repo.branches[name].length + " commit(s)", active: current, image: "git" }),
      tool("Branch options", "more", () => {
        shutViewers();
        sheet(name, [["Switch to branch", () => switchBranch(name)], ["Rename branch", () => renameBranch(name)], ["Delete branch", () => deleteBranch(name)]]);
      }));
  }), [["New branch", newBranch, "primary"]]);
}

// ---------- GitHub ----------
const encodePath = (path) => path.split("/").map(encodeURIComponent).join("/");

async function github(path, method = "GET", body) {
  const headers = { Accept: "application/vnd.github+json" };
  if (state.token) headers.Authorization = "Bearer " + state.token;
  const reply = await fetch("https://api.github.com" + path, {
    method, headers, cache: "no-store", body: body ? JSON.stringify(body) : undefined
  });
  if (!reply.ok) {
    const info = await reply.json().catch(() => ({}));
    const error = new Error(`GitHub: ${info.message || "request failed"} (${reply.status})`);
    error.status = reply.status;
    throw error;
  }
  return reply.json();
}

function base64(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(binary);
}

const toBytes = (data) => (typeof data === "string" ? new TextEncoder().encode(data) : data);

// The same ID Git gives a file, used to skip unchanged files
async function blobID(data) {
  const bytes = toBytes(data);
  const head = new TextEncoder().encode(`blob ${bytes.length}\0`);
  const all = new Uint8Array(head.length + bytes.length);
  all.set(head);
  all.set(bytes, head.length);
  const hash = await crypto.subtle.digest("SHA-1", all);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function working(label, task) {
  if (busy) return;
  busy = true;
  const toast = el("div", { id: "toast", textContent: label });
  document.body.append(toast);
  try {
    await task(toast);
  } catch (error) {
    say(error.message);
  } finally {
    busy = false;
    toast.remove();
  }
}

async function remoteHead(api, branch) {
  try {
    return (await github(`${api}/git/ref/heads/${encodePath(branch)}`)).object.sha;
  } catch (error) {
    if (error.status === 404) return null;
    if (error.status === 409) throw new Error("That repository is empty. Add a README on GitHub first.");
    throw error;
  }
}

async function remoteTree(api, sha) {
  const commit = await github(`${api}/git/commits/${sha}`);
  const data = await github(`${api}/git/trees/${commit.tree.sha}?recursive=1`);
  if (data.truncated) throw new Error("That repository is too big for now.");
  return { sha: commit.tree.sha, files: data.tree.filter((f) => f.type === "blob") };
}

async function connectGitHub() {
  const p = project();
  const repo = repoOf(p);
  const old = repo.remote ? `https://github.com/${repo.remote.owner}/${repo.remote.name}` : "";
  const url = await ask("GitHub repository URL", old);
  if (!url) return;
  const match = url.match(/github\.com[/:]([^/]+)\/([^/#?]+)/i);
  if (!match) return say("That doesn't look like a GitHub URL.");
  const token = await popup("Fine-grained GitHub token (Contents: Read and write. For pull requests, also Pull requests: Read and write). It's saved on this device only.", state.token || "", true, "password");
  if (!token) return;
  state.token = token;

  await working("Connecting...", async () => {
    const remote = { owner: match[1], name: match[2].replace(/\.git$/, "") };
    await github(`/repos/${remote.owner}/${remote.name}`);
    const changed = !repo.remote || repo.remote.owner !== remote.owner || repo.remote.name !== remote.name;
    if (changed) {
      repo.synced = {};
      repo.tracked = {};
    }
    repo.remote = remote;
    save();
    draw();
  });
}

function remoteMenu() {
  const repo = repoOf(project());
  const { owner, name } = repo.remote;
  const address = `https://github.com/${owner}/${name}`;
  const item = (label, image, action) => row(label, () => { shutViewers(); action(); }, { image });
  viewer("Remote", [
    el("h3", { textContent: "ORIGIN" }),
    el("p", { className: "text", textContent: address }),
    el("p", { textContent: state.token ? "A token is saved on this device." : "No token saved." }),
    item("Open on GitHub", "monitor", () => window.open(address, "_blank")),
    item("Change repository or token", "swap", connectGitHub),
    item("Forget token", "close", () => { delete state.token; save(); say("Token removed from this device."); }),
    item("Disconnect repository", "cut", async () => {
      if (!(await sure("Disconnect this repository? Your files and commits stay."))) return;
      delete repo.remote;
      repo.synced = {};
      repo.tracked = {};
      save();
      showRepo();
    })
  ]);
}

async function push() {
  const p = project();
  const repo = repoOf(p);
  if (!state.token) return connectGitHub();
  if (!history_().length) return say("Commit first, then push.");

  await working("Pushing...", async (toast) => {
    const branch = repo.branch;
    const commit = repo.branches[branch][0];
    const api = `/repos/${repo.remote.owner}/${repo.remote.name}`;
    const head = await remoteHead(api, branch);
    let start = head;
    if (!start) {
      const info = await github(api);
      start = await remoteHead(api, info.default_branch);
      if (!start) throw new Error("Add a README on GitHub first.");
    }
    if (head && repo.synced[branch] && repo.synced[branch] !== head) throw new Error("GitHub has newer changes. Pull first.");

    const remoteData = await remoteTree(api, start);
    const remote = new Map(remoteData.files.map((f) => [f.path, f]));
    const changed = [];
    for (const [path, data] of Object.entries(commit.files)) {
      if (!remote.has(path) || remote.get(path).sha !== await blobID(data)) changed.push([path, data]);
    }
    const deleted = (repo.tracked[branch] || []).filter((path) => remote.has(path) && !(path in commit.files));

    const over = changed.filter(([path]) => remote.has(path));
    if (!repo.synced[branch] && over.length && !(await sure(`This will overwrite ${over.length} file(s) on GitHub. Continue?`))) return;
    if (deleted.length && !(await sure(`This will delete on GitHub:\n${deleted.join("\n")}`))) return;

    if (changed.length || deleted.length) {
      const entries = [];
      for (const [i, [path, data]] of changed.entries()) {
        toast.textContent = `Uploading ${i + 1} of ${changed.length}`;
        const blob = await github(`${api}/git/blobs`, "POST", { content: base64(toBytes(data)), encoding: "base64" });
        entries.push({ path, mode: remote.has(path) ? remote.get(path).mode : "100644", type: "blob", sha: blob.sha });
      }
      for (const path of deleted) entries.push({ path, mode: remote.get(path).mode, type: "blob", sha: null });
      const made = await github(`${api}/git/trees`, "POST", { base_tree: remoteData.sha, tree: entries });
      const next = await github(`${api}/git/commits`, "POST", { message: commit.message, tree: made.sha, parents: [start] });
      if (head) await github(`${api}/git/refs/heads/${encodePath(branch)}`, "PATCH", { sha: next.sha, force: false });
      else await github(`${api}/git/refs`, "POST", { ref: "refs/heads/" + branch, sha: next.sha });
      repo.synced[branch] = next.sha;
    } else {
      if (!head) await github(`${api}/git/refs`, "POST", { ref: "refs/heads/" + branch, sha: start });
      repo.synced[branch] = start;
    }
    repo.tracked[branch] = Object.keys(commit.files);
    save();
    say(changed.length || deleted.length ? "Pushed to GitHub." : "GitHub is already up to date.");
  });
}

async function pull() {
  const p = project();
  const repo = repoOf(p);
  if (history_().length && changes().length) return say("Commit your changes before pulling.");

  await working("Pulling...", async (toast) => {
    const branch = repo.branch;
    const api = `/repos/${repo.remote.owner}/${repo.remote.name}`;
    const head = await remoteHead(api, branch);
    if (!head) throw new Error("This branch isn't on GitHub yet.");
    if (repo.synced[branch] === head) return say("Already up to date.");
    if (!(await sure("Replace matching files with GitHub's version? Your commits stay in History."))) return;

    const remoteData = await remoteTree(api, head);
    const list = remoteData.files.filter((f) => !/(^|\/)node_modules\//.test(f.path));
    if (list.length > 200) throw new Error("That repository is too big for now.");

    const files = {};
    for (const [i, f] of list.entries()) {
      toast.textContent = `Downloading ${i + 1} of ${list.length}`;
      if (f.path in p.files && await blobID(p.files[f.path]) === f.sha) {
        files[f.path] = p.files[f.path];
        continue;
      }
      const blob = await github(`${api}/git/blobs/${f.sha}`);
      const bytes = Uint8Array.from(atob(blob.content.replace(/\s/g, "")), (c) => c.charCodeAt(0));
      files[f.path] = isText(f.path) ? new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes) : bytes;
    }

    // Keep files that only exist on this device
    const tracked = repo.tracked[branch] || [];
    for (const [path, data] of Object.entries(p.files)) {
      if (!(path in files) && !tracked.includes(path)) files[path] = data;
    }

    if (project() !== p) throw new Error("Pull stopped because you changed projects.");
    loadSnapshot(files, p.folders || []);
    repo.tracked[branch] = list.map((f) => f.path);
    addCommit("Pull from GitHub");
    repo.synced[branch] = head;
    save();
    draw();
    say("Pulled from GitHub.");
  });
}

// ---------- Pull requests ----------
function apiOf() {
  const { owner, name } = repoOf(project()).remote;
  return `/repos/${owner}/${name}`;
}

async function pullRequests() {
  shutViewers();
  await working("Loading...", async () => {
    const api = apiOf();
    const list = await github(`${api}/pulls?state=open&per_page=30`);
    viewer("Pull requests", list.length
      ? list.map((pr) => row(pr.title, () => showPull(api, pr), { note: "#" + pr.number, image: "git" }))
      : [el("p", { textContent: "No open pull requests." })],
      [["New pull request", newPull, "primary"]]);
  });
}

function patchView(patch) {
  if (!patch) return el("p", { textContent: "No text diff for this file." });
  return el("div", { className: "diff" }, ...patch.split("\n").map((line) => {
    const type = line.startsWith("+") ? "add" : line.startsWith("-") ? "del" : line.startsWith("@@") ? "gap" : "same";
    return el("div", { className: type }, el("code", { textContent: line }));
  }));
}

async function showPull(api, pr) {
  shutViewers();
  await working("Loading...", async () => {
    const files = await github(`${api}/pulls/${pr.number}/files?per_page=50`);
    viewer(`#${pr.number} ${pr.title}`, [
      el("p", { textContent: `${pr.user.login}: ${pr.head.ref} → ${pr.base.ref}` }),
      el("p", { className: "text", textContent: pr.body || "No description." }),
      ...files.flatMap((f) => [el("h3", { textContent: `${f.filename} (+${f.additions} −${f.deletions})` }), patchView(f.patch)])
    ], [["Back", pullRequests], ["Open on GitHub", () => window.open(pr.html_url, "_blank"), "primary"]]);
  });
}

async function newPull() {
  if (!state.token) return connectGitHub();
  const repo = repoOf(project());
  const branch = repo.branch;
  const api = apiOf();
  let target;
  await working("Checking...", async () => { target = (await github(api)).default_branch; });
  if (!target) return;
  if (branch === target) return say(`You're on ${target}. Make a new branch, change something, commit and push it, then open a pull request.`);
  if (!repo.synced[branch] || changes().length) return say("Commit and push this branch first.");

  const title = await ask("Pull request title", history_()[0] ? history_()[0].message : branch);
  if (!title) return;
  const body = await ask("Description (optional)");
  if (body === null) return;

  await working("Creating...", async () => {
    try {
      const pr = await github(`${api}/pulls`, "POST", { title, body, head: branch, base: target });
      say(`Pull request #${pr.number} created.`);
    } catch (error) {
      if (error.status === 422) throw new Error("GitHub refused. Check that you pushed your latest commit and that this branch doesn't already have a pull request.");
      throw error;
    }
  });
}

// ---------- Repository screen ----------
function gitView() {
  setBottom([]);
  const p = project();
  const top = heading("Repository", tool("Refresh", "refresh", () => { lastView = ""; draw(); }));

  if (!p.repo) {
    const info = (title, about, image) => {
      const box = row("", () => say(about + "."), { image });
      box.classList.add("info");
      box.querySelector(".label").append(title, el("small", { textContent: about }));
      return box;
    };
    return [top,
      el("div", { className: "hero" },
        el("span", { className: "tile" }, svg("git")),
        el("h2", { textContent: "Track changes with Git" }),
        el("p", { textContent: "Create a repository in this project to save versions of your work. Your files stay as they are." })),
      wide("Initialize Repository", "git", () => { p.repo = { branch: "main", branches: { main: [] } }; save(); draw(); }, "primary"),
      el("button", { className: "link", textContent: "Clone a Repository Instead", onclick: () => { closeAll(); cloneRepo(); } }),
      el("h3", { textContent: "WHAT GIT ADDS" }),
      info("Commit", "Save a snapshot of your changes", "commit"),
      info("Branch", "Try ideas without touching main", "git"),
      info("Push and pull", "Sync with GitHub", "updown")];
  }

  const repo = repoOf(p);
  const list = changes();
  const items = [top,
    wide("Branch: " + repo.branch, "git", branchMenu),
    wide("Commit", "commit", commitChanges, "primary"),
    el("h3", { textContent: `CHANGES (${list.length})` }),
    ...list.map(([name, kind]) => row(name, () => showChange(name), { note: kind }))];

  items.push(el("h3", { textContent: "GITHUB" }));
  if (repo.remote) {
    items.push(
      wide("Push", "up", push),
      wide("Pull", "down", pull),
      wide("Pull requests", "git", pullRequests),
      el("button", { className: "link", textContent: `${repo.remote.owner}/${repo.remote.name}`, onclick: remoteMenu }));
  } else {
    items.push(wide("Connect GitHub", "updown", connectGitHub));
  }

  items.push(el("h3", { textContent: "HISTORY" }),
    ...history_().map((c, i) => row(c.message, () => showCommit(i), { note: ago(c.time), image: "commit" })));
  return items;
}

// ---------- Sign In ----------
function accountView() {
  setBottom([]);
  const sign = (name, logo, extra) => el("button", {
    className: "sign " + extra,
    onclick: () => say(`Sign in with ${name} isn't connected yet. It needs an online server.`)
  }, fromHTML(LOGOS[logo]), "Sign in with " + name);
  const link = (text) => el("button", { textContent: text, onclick: () => say(text + " hasn't been written yet.") });

  return [heading("Sign In"),
    sign("Google", "google", "google"),
    sign("Github", "github", ""),
    el("p", { className: "terms" }, "Click “Sign In” to agree to our ", link("Terms of Service"),
      " and acknowledge that our ", link("Privacy Policy"), " applies to you.")];
}

// ---------- Settings ----------
function applySettings() {
  document.documentElement.style.setProperty("--size", state.size + "px");
  cm.setOption("lineWrapping", state.wrap);
  cm.refresh();
}

function setSize(size) {
  state.size = Math.min(24, Math.max(10, size));
  applySettings();
  save();
}

function settings() {
  sheet("SETTINGS", [
    ["Bigger text", () => setSize(state.size + 1)],
    ["Smaller text", () => setSize(state.size - 1)],
    ["Line wrap: " + (state.wrap ? "On" : "Off"), () => { state.wrap = !state.wrap; applySettings(); save(); }]
  ]);
}

// ---------- Time Machine ----------
function snapshot(file = project().current, text = cm.getValue()) {
  const p = project();
  if (!file) return;
  p.snaps = p.snaps || [];
  const last = p.snaps.find((s) => s.file === file);
  if (last && last.text === text) return;
  p.snaps.unshift({ file, text, time: Date.now() });
  p.snaps.splice(40);
  save();
}

// Keeps the original before your first edit, then checks every 30 seconds
cm.on("beforeChange", () => {
  if (!state) return;
  const p = project();
  if (p.current && !(p.snaps || []).some((s) => s.file === p.current)) snapshot();
});
setInterval(() => { if (state) snapshot(); }, 30000);

function timeMachine() {
  const file = project().current;
  if (!file) return say("Open a file first.");
  const list = (project().snaps || []).filter((s) => s.file === file);
  if (!list.length) return say("No history yet. Start typing and it saves automatically.");
  sheet("TIME MACHINE", list.map((s) => [
    `${ago(s.time)} (${s.text.split("\n").length} lines)`,
    async () => {
      if (!(await sure(`Restore ${file} from ${ago(s.time)}?`))) return;
      snapshot();
      cm.setValue(s.text);
    }
  ]));
}

// ---------- Swipe Cursor ----------
function addHelpers() {
  const pad = el("div", { id: "swipe", textContent: "Slide here to move cursor" });
  let start = null;

  pad.onpointerdown = (e) => {
    e.preventDefault();
    pad.setPointerCapture(e.pointerId);
    pad.classList.add("on");
    start = { x: e.clientX, y: e.clientY };
  };

  pad.onpointermove = (e) => {
    if (!start) return;
    const across = Math.trunc((e.clientX - start.x) / 10);
    const lines = Math.trunc((e.clientY - start.y) / 22);
    if (across) {
      cm.moveH(across, "char");
      start.x += across * 10;
    }
    if (lines) {
      cm.moveV(lines, "line");
      start.y += lines * 22;
    }
  };

  pad.onpointerup = pad.onpointercancel = () => {
    start = null;
    pad.classList.remove("on");
  };

  $("status").before(el("div", { id: "helpers" },
    pad,
    el("button", { id: "history", textContent: "History", onclick: timeMachine })));
  $("toolbar").before(keybar);
}

// ---------- Smart key bar ----------
// ¦ marks where the cursor goes
const keybar = el("div", { id: "keys" });
const plain = (list) => list.map((k) => [k, k]);
const KEYS = {
  html: [["<>", "<¦>"], ["</", "</"], ["div", "<div>¦</div>"], ["p", "<p>¦</p>"], ["h1", "<h1>¦</h1>"], ["button", "<button>¦</button>"], ["a", '<a href="¦"></a>'], ["img", '<img src="¦" alt="">'], ["class", 'class="¦"'], ["id", 'id="¦"'], ...plain(["=", "/", "!"])],
  css: [["{ }", "{\n  ¦\n}"], [":", ": "], [";", ";"], ["color", "color: ¦;"], ["bg", "background: ¦;"], ["margin", "margin: ¦;"], ["padding", "padding: ¦;"], ["flex", "display: flex;\n¦"], ["center", "justify-content: center;\nalign-items: center;¦"], ...plain(["#", ".", "px", "%"])],
  js: [["( )", "(¦)"], ["{ }", "{¦}"], ["[ ]", "[¦]"], ['" "', '"¦"'], ["` `", "`¦`"], ["=>", "=> "], ["log", "console.log(¦);"], ["fn", "function ¦() {\n}"], ["const", "const "], ["let", "let "], ["if", "if (¦) {\n}"], ...plain(["=", ";", ".", "!", "+", "&&", "||"])],
  other: plain(["{", "}", "[", "]", "(", ")", '"', "'", ":", ",", "=", "/"])
};

function insert(snippet) {
  if (!project().current) return;
  const [before, after = ""] = snippet.split("¦");
  const selection = cm.getSelection();
  const from = cm.indexFromPos(cm.getCursor("from"));
  cm.replaceSelection(before + selection + after);
  if (snippet.includes("¦")) cm.setCursor(cm.posFromIndex(from + before.length + selection.length));
  if (snippet.includes("\n")) {
    const last = cm.posFromIndex(from + before.length + selection.length + after.length).line;
    for (let line = cm.posFromIndex(from).line + 1; line <= last; line++) cm.indentLine(line, "smart");
  }
  cm.focus();
}

function drawKeys() {
  const type = ext(project().current || "");
  const set = /^html?$/.test(type) ? KEYS.html : type === "css" ? KEYS.css : /^m?js$/.test(type) ? KEYS.js : KEYS.other;
  keybar.replaceChildren(...set.map(([label, snippet]) =>
    el("button", { textContent: label, onpointerdown: (e) => e.preventDefault(), onclick: () => insert(snippet) })));
  keybar.scrollLeft = 0;
}

// ---------- Autocomplete and auto-closing tags ----------
function loadScript(path) {
  return new Promise((ok, fail) => {
    document.head.append(el("script", {
      src: "https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/addon/" + path + ".min.js",
      onload: ok,
      onerror: fail
    }));
  });
}

async function loadHelpers() {
  try {
    for (const path of ["edit/closebrackets", "fold/xml-fold", "edit/closetag", "hint/xml-hint", "hint/html-hint", "hint/css-hint", "hint/javascript-hint"]) {
      await loadScript(path);
    }
    cm.setOption("autoCloseBrackets", true);
    cm.setOption("autoCloseTags", true);
  } catch (error) {
    $("info").textContent = "Autocomplete needs internet";
  }
}

function suggest(editor) {
  const mode = editor.getModeAt(editor.getCursor()).name;
  const helper = { xml: CodeMirror.hint.html, css: CodeMirror.hint.css, javascript: CodeMirror.hint.javascript }[mode];
  const result = helper && helper(editor);
  return result && result.list.length ? result : CodeMirror.hint.anyword(editor);
}

function showSuggestions() {
  cm.showHint({ hint: suggest, completeSingle: false });
}

cm.on("inputRead", (editor, change) => {
  if (change.origin !== "+input" || editor.state.completionActive) return;
  const typed = change.text[change.text.length - 1].slice(-1);
  if (!/[\w<-]/.test(typed)) return;
  const token = editor.getTokenAt(editor.getCursor());
  const mode = editor.getModeAt(editor.getCursor()).name;
  if (/comment|string/.test(token.type || "")) return;
  if (typed !== "<") {
    if (token.string.length < 2) return;
    if (mode === "xml" && !/tag|attribute/.test(token.type || "")) return;
  }
  showSuggestions();
});

// ---------- Toolbar ----------
async function copy(cut) {
  const text = cm.getSelection();
  if (!text) return say("Select some text first.");
  try {
    await navigator.clipboard.writeText(text);
    if (cut) cm.replaceSelection("");
  } catch (error) {
    say("The phone blocked the clipboard. Use long-press instead.");
  }
}

async function paste() {
  try {
    cm.replaceSelection(await navigator.clipboard.readText());
    cm.focus();
  } catch (error) {
    say("The phone blocked the clipboard. Long-press to paste.");
  }
}

function commands() {
  sheet("COMMANDS", [
    ["New file", () => newFile()],
    ["Find", () => cm.execCommand("findPersistent")],
    ["Replace", () => cm.execCommand("replace")],
    ["Select all", () => cm.execCommand("selectAll")],
    ["Toggle comment", () => cm.toggleComment()],
    ["Autocomplete", () => { cm.focus(); showSuggestions(); }],
    ["Time Machine", timeMachine],
    ["Git history", () => { if (project().current) fileHistory(project().current); }]
  ]);
}

const symbols = ["<", ">", "/", "=", '"', "'", "(", ")", "{", "}", "[", "]", ";", ":", "!", "+", "-", "*", ".", ","];

const pages = [
  [["tab", () => cm.execCommand("insertSoftTab")], ["undo", () => cm.undo()], ["redo", () => cm.redo()],
   ["left", () => cm.execCommand("goCharLeft")], ["right", () => cm.execCommand("goCharRight")],
   ["up", () => cm.execCommand("goLineUp")], ["down", () => cm.execCommand("goLineDown")], ["forward", () => drawToolbar(1)]],
  [["back", () => drawToolbar(0)], ["copy", () => copy(false)], ["cut", () => copy(true)], ["paste", paste],
   ["code", () => sheet("SYMBOLS", symbols.map((s) => [s, () => { cm.replaceSelection(s); cm.focus(); }]))],
   ["command", commands]]
];

function drawToolbar(n) {
  $("toolbar").replaceChildren(...pages[n].map(([name, action]) =>
    el("button", { ariaLabel: name, onpointerdown: (e) => e.preventDefault(), onclick: action }, svg(name))));
}

// ---------- Preview ----------
let ranges = [];
let liveTimer;
let logCount = 0;

function resolve(from, path) {
  if (!path || /^([a-z]+:|\/\/|#)/i.test(path)) return null;
  const parts = path.startsWith("/") ? [] : from.split("/").slice(0, -1);
  for (const part of path.split(/[?#]/)[0].split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  return parts.join("/");
}

function dataURL(name, data) {
  const types = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", mp3: "audio/mpeg", mp4: "video/mp4" };
  return `data:${types[ext(name)] || "application/octet-stream"};base64,${base64(toBytes(data))}`;
}

// Runs inside the preview and sends messages to the console
function catcher() {
  const text = (value) => {
    if (value instanceof Error) return value.name + ": " + value.message;
    if (value && typeof value === "object") {
      try { return JSON.stringify(value); } catch (error) { return String(value); }
    }
    return String(value);
  };
  const send = (type, values, line = 0) =>
    parent.postMessage({ latrom: true, type, line, text: values.map(text).join(" ") }, "*");
  for (const type of ["log", "info", "warn", "error"]) {
    const original = console[type].bind(console);
    console[type] = (...values) => { send(type, values); original(...values); };
  }
  addEventListener("error", (e) => send("error", [e.message], (e.filename || "").startsWith("about:") ? e.lineno : 0));
  addEventListener("unhandledrejection", (e) => send("error", ["Promise:", e.reason]));
}

function build(start) {
  const files = project().files;
  const page = new DOMParser().parseFromString(files[start], "text/html");
  const find = (node, attr) => {
    const name = resolve(start, node.getAttribute(attr));
    return name && name in files ? name : null;
  };
  page.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
    const name = find(link, "href");
    if (name) link.replaceWith(el("style", { textContent: files[name] }));
  });
  const inlined = [];
  page.querySelectorAll("script[src]").forEach((script) => {
    const name = find(script, "src");
    if (!name) return;
    script.removeAttribute("src");
    script.setAttribute("data-file", name);
    script.textContent = files[name].replace(/<\/script/gi, "<\\/script");
    inlined.push(name);
    if (script.defer) page.body.append(script);
  });
  page.querySelectorAll("img[src], audio[src], video[src], source[src]").forEach((node) => {
    const name = find(node, "src");
    if (name) node.setAttribute("src", dataURL(name, files[name]));
  });
  page.head.prepend(el("script", { textContent: `(${catcher})()` }));
  const html = "<!DOCTYPE html>" + page.documentElement.outerHTML;

  // Remember which lines belong to which file
  ranges = inlined.map((name) => {
    const at = html.indexOf(">", html.indexOf(`data-file="${name}"`));
    return { name, start: html.slice(0, at).split("\n").length, count: files[name].split("\n").length };
  });
  return html;
}

const logBox = el("div", { id: "console", hidden: true });
const consoleButton = el("button", { textContent: "Console", onclick: () => {
  logBox.hidden = !logBox.hidden;
  consoleButton.classList.toggle("on", !logBox.hidden);
} });
const splitButton = el("button", { textContent: "Split view", onclick: () => setSplit(!$("runner").classList.contains("split")) });

$("runner").append(logBox, el("div", { id: "runbar" },
  consoleButton,
  el("button", { textContent: "Clear", onclick: clearLog }),
  splitButton));

function clearLog() {
  logCount = 0;
  logBox.replaceChildren();
  consoleButton.textContent = "Console";
  consoleButton.classList.remove("bad");
}

addEventListener("message", (e) => {
  if (e.source !== $("preview").contentWindow || !e.data || !e.data.latrom) return;
  if (logCount >= 200) return;
  logCount++;
  const range = ranges.find((r) => e.data.line >= r.start && e.data.line < r.start + r.count);
  const where = range ? ` (${range.name}, line ${e.data.line - range.start + 1})` : "";
  logBox.append(el("div", { className: e.data.type, textContent: e.data.text + where }));
  logBox.scrollTop = logBox.scrollHeight;
  consoleButton.textContent = `Console (${logCount})`;
  if (e.data.type === "error") consoleButton.classList.add("bad");
});

function setSplit(on) {
  $("runner").classList.toggle("split", on);
  document.body.classList.toggle("splitting", on);
  splitButton.classList.toggle("on", on);
  cm.refresh();
  if (on) cm.scrollIntoView(null);
}

function runPreview() {
  const p = project();
  const start = /\.html?$/i.test(p.current) ? p.current
    : "index.html" in p.files ? "index.html"
    : Object.keys(p.files).find((n) => /\.html?$/i.test(n));
  if (!start) return false;
  clearLog();
  $("preview").srcdoc = build(start);
  return true;
}

function closePreview() {
  clearTimeout(liveTimer);
  setSplit(false);
  $("runner").hidden = true;
  $("preview").srcdoc = "";
}

$("run").onclick = () => {
  cm.getInputField().blur();
  if (!runPreview()) return say("Add an .html file to run this project.");
  $("runner").hidden = false;
};

$("close").onclick = closePreview;

// ---------- New Project ----------
const page = (body) => `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="style.css">
</head>
<body>
${body}
  <script src="script.js"><\/script>
</body>
</html>
`;
const basicCSS = "body {\n  font-family: system-ui;\n  text-align: center;\n  padding: 24px;\n}\nbutton, input {\n  font: inherit;\n  padding: 10px 16px;\n}\n";

const templates = {
  "Web page": {
    "index.html": page("  <h1>Hello</h1>"),
    "style.css": basicCSS,
    "script.js": "console.log('Ready');\n"
  },
  "Counter app": {
    "index.html": page('  <h1 id="count">0</h1>\n  <button id="add">Add 1</button>'),
    "style.css": basicCSS,
    "script.js": "let n = 0;\ndocument.getElementById('add').onclick = () => {\n  document.getElementById('count').textContent = ++n;\n};\n"
  },
  "To-do list": {
    "index.html": page('  <h1>To-do</h1>\n  <input id="task" placeholder="New task">\n  <button id="add">Add</button>\n  <ul id="list"></ul>'),
    "style.css": basicCSS,
    "script.js": "const task = document.getElementById('task');\ndocument.getElementById('add').onclick = () => {\n  if (!task.value.trim()) return;\n  const item = document.createElement('li');\n  item.textContent = task.value;\n  item.onclick = () => item.remove();\n  document.getElementById('list').append(item);\n  task.value = '';\n};\n"
  }
};

async function emptyProject() {
  const name = await ask("Name your project");
  if (name) addProject(name, { "index.html": "" });
}

function fromTemplate() {
  sheet("TEMPLATES", Object.entries(templates).map(([name, files]) =>
    [name, () => addProject(name, { ...files })]));
}

async function cloneRepo() {
  const url = await ask("Public GitHub repository URL");
  if (!url) return;
  const match = url.match(/github\.com[/:]([^/]+)\/([^/#?]+)/i);
  if (!match) return say("That doesn't look like a GitHub URL.");
  const owner = match[1];
  const name = match[2].replace(/\.git$/, "");

  await working("Cloning...", async (toast) => {
    const api = `/repos/${owner}/${name}`;
    const branch = (await github(api)).default_branch;
    const head = await remoteHead(api, branch);
    if (!head) throw new Error("That repository is empty.");
    const remoteData = await remoteTree(api, head);
    const list = remoteData.files.filter((f) => !/(^|\/)node_modules\//.test(f.path));
    if (list.length > 200) throw new Error("That repository is too big for now.");
    if (!list.length) throw new Error("That repository is empty.");

    const files = {};
    for (const [i, f] of list.entries()) {
      toast.textContent = `Cloning ${i + 1} of ${list.length}`;
      const reply = await fetch(`https://raw.githubusercontent.com/${owner}/${name}/${head}/${encodePath(f.path)}`);
      if (!reply.ok) throw new Error("Couldn't download " + f.path);
      files[f.path] = isText(f.path) ? await reply.text() : new Uint8Array(await reply.arrayBuffer());
    }

    const p = addProject(name, files);
    p.repo = {
      branch,
      branches: { [branch]: [{ message: "Clone from GitHub", time: Date.now(), files: { ...files }, folders: [] }] },
      remote: { owner, name },
      synced: { [branch]: head },
      tracked: { [branch]: Object.keys(files) }
    };
    save();
  });
}

function option(title, about, image, action) {
  return el("button", { className: "row option", onclick: () => { closeAll(); action(); } },
    svg(image),
    el("span", { className: "label" }, title, el("small", { textContent: about })),
    svg("chevron"));
}

function newProjectSheet() {
  const close = el("button", {
    ariaLabel: "Close",
    onclick: () => {
      $("sheet").hidden = true;
      $("shade").hidden = $("drawer").hidden;
    }
  }, svg("close"));

  $("sheet").classList.add("tall");
  $("sheet").replaceChildren(
    el("div", { className: "sheet-head" }, el("h2", { textContent: "New Project" }), close),
    option("Empty project", "Start with a blank index.html", "folderPlus", emptyProject),
    option("Clone Repository", "Copy files from a public GitHub repo", "git", cloneRepo),
    option("From a template", "Start from a ready-made app", "template", fromTemplate),
    option("Import ZIP", "Unpack a .zip file into a new project", "file", () => $("picker").click()),
    option("Create with AI", "Coming soon", "star",
      () => say("Create with AI isn't built yet. It needs an AI service and an API key.")),
    el("h3", { textContent: "CURRENT PROJECT" }),
    option("Backup ZIP", "Download a copy", "copy", backup),
    option("Rename project", "Change its name", "code", renameProject),
    option("Delete project", "Remove it from this device", "cut", deleteProject));
  $("sheet").scrollTop = 0;
  $("sheet").hidden = $("shade").hidden = false;
}

// ---------- Events ----------
cm.on("change", () => {
  const p = project();
  if (!p.current) return;
  p.files[p.current] = cm.getValue();
  touch(p.current);
  save();
  if ($("runner").classList.contains("split")) {
    clearTimeout(liveTimer);
    liveTimer = setTimeout(runPreview, 1000);
  }
});
cm.on("cursorActivity", drawStatus);

$("menu").onclick = () => {
  cm.getInputField().blur();
  lastView = "";
  show("home");
  $("drawer").hidden = $("shade").hidden = false;
};
$("shade").onclick = closeAll;
$("views").onclick = (event) => {
  const button = event.target.closest("button");
  if (button) show(button.dataset.view);
};
$("find").onclick = () => cm.execCommand("findPersistent");
$("more").onclick = () => {
  const name = project().current;
  if (!name) return;
  sheet("FILE", [["Close tab", closeTab], ["Rename file", () => renamePath(name)], ["Delete file", () => deletePath(name)], ["Git history", () => fileHistory(name)]]);
};

// ---------- Start ----------
(async () => {
  try {
    const opening = indexedDB.open("latrom", 1);
    opening.onupgradeneeded = () => opening.result.createObjectStore("data");
    db = await request(opening);
    state = await request(store("readonly").get("state"));
    if (!state) {
      let old = await request(store("readonly").get("files"));
      if (!old) old = JSON.parse(localStorage.getItem("latrom-files") || "null");
      if (old) {
        const first = newProject("My Project", old);
        state = { projects: [first], active: first.id, size: 14, wrap: true };
      }
    }
  } catch (error) {
    db = null;
    say("Storage isn't available, so changes won't be saved.");
  }
  if (!state) {
    const first = newProject("My Project", starter());
    state = { projects: [first], active: first.id, size: 14, wrap: true };
  }
  applySettings();
  drawToolbar(0);
  addHelpers();
  openFile(project().current);
  loadHelpers();
})();

// END OF LATROM
