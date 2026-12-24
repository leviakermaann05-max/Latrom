// ---------- Your announcements (only you edit this, newest first) ----------
const NEWS = [
  "Latrom 0.6\n• New Files, Search, Repository and Sign In screens\n• Folders\n• Save versions of your project",
  "Latrom 0.5\n• New Project sheet\n• Projects, tabs and preview"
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
  monitor: "M3 4h18v13H3zM8 21h8M12 17v4"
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
  #sheet.tall { max-height: 85%; }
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
` }));

// ---------- Popups ----------
function popup(title, value, cancel = true) {
  return new Promise((done) => {
    const input = value === undefined ? null : el("input", { value, autocapitalize: "off" });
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
const parent = (path) => path.split("/").slice(0, -1).join("/");
const isText = (name) => !/\.(png|jpe?g|gif|webp|ico|bmp|mp3|mp4|wav|ogg|webm|woff2?|ttf|otf|eot|pdf|zip)$/i.test(name);
const docs = new Map();
let state, db, timer;
let view = "home";
let lastView = "";
let filtering = false;
let selected = null;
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

// ---------- Files, folders and tabs ----------
function openFile(name) {
  const p = project();
  if (name && !isText(name)) return say("This file can't be edited as text.");
  p.current = name || "";
  if (name && !p.tabs.includes(name)) p.tabs.push(name);
  if (!docs.has(p.current)) docs.set(p.current, CodeMirror.Doc(p.files[p.current] || "", modes[ext(p.current)] || null));
  cm.swapDoc(docs.get(p.current));
  cm.setOption("readOnly", !p.current);
  cm.refresh();
  $("title").textContent = p.name;
  drawTabs();
  drawStatus();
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
  const add = (path) => { while (path) { found.add(path); path = parent(path); } };
  (p.folders || []).forEach(add);
  Object.keys(p.files).forEach((name) => add(parent(name)));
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
  const folders = [...allFolders()].map(move);
  p.files = Object.fromEntries(Object.entries(p.files).map(([path, data]) => [move(path), data]));
  p.folders = folders;
  p.tabs = p.tabs.map(move);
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
  $("panel").classList.toggle("still", view === lastView);
  lastView = view;
  const screens = { home: homeView, files: filesView, search: searchView, git: gitView, account: accountView, labs: labsView, community: communityView };
  $("panel").replaceChildren(...screens[view]());
  $("views").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
}

// ---------- Navigation ----------
function homeView() {
  const p = project();
  const card = row("", () => show("files"));
  card.classList.add("card");
  card.querySelector("svg").replaceWith(el("span", { className: "badge" }, svg("folder")));
  card.querySelector(".label").append(p.name, el("small", { textContent: p.current || "No file open" }));
  const recent = [...state.projects].sort((a, b) => b.updated - a.updated).slice(0, 8);
  setBottom([["Settings", "gear", settings], ["Change Log", "list", () => say(NEWS.join("\n\n"))]]);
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
      sheet(path, actions);
    }));
  }
  return box;
}

function tree(folder = "", depth = 0) {
  const show = (name) => state.hidden || !name.startsWith(".");
  const here = (path) => parent(path) === folder && show(base(path));
  const rows = [];
  for (const path of [...allFolders()].filter(here).sort()) {
    rows.push(node(path, true, depth, base(path)));
    if (!closed.has(path)) rows.push(...tree(path, depth + 1));
  }
  for (const path of Object.keys(project().files).filter(here).sort()) rows.push(node(path, false, depth, base(path)));
  return rows;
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
        for (let path = parent(p.current); path; path = parent(path)) closed.delete(path);
        draw();
        const active = $("panel").querySelector(".node.active");
        if (active) active.scrollIntoView({ block: "center" });
      }),
      tool("Collapse folders", "collapse", () => { allFolders().forEach((f) => closed.add(f)); draw(); }),
      tool("File options", "sliders", () => sheet("FILE OPTIONS", [
        ["Hidden files: " + (state.hidden ? "Shown" : "Not shown"), () => { state.hidden = !state.hidden; save(); showFiles(); }]
      ])))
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

  const field = (key, placeholder, image) => {
    const input = el("input", { value: search[key], placeholder, autocapitalize: "off", enterKeyHint: "search" });
    input.oninput = () => { search[key] = input.value; };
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

  if (search.filtering) items.push(field("only", "Only files containing...", "filter"));
  else search.only = "";

  if (search.replacing) {
    items.push(field("replace", "Replace with", "replace"), wide("Replace All", "replace", async () => {
      if (!search.text) return;
      let regex;
      try { regex = pattern(); } catch (error) { return say("That regular expression isn't valid."); }
      const changes = searchable()
        .map(([name, text]) => [name, text, search.regex ? text.replace(regex, search.replace) : text.replace(regex, () => search.replace)])
        .filter(([, before, after]) => before !== after);
      if (!changes.length) return say("Nothing to replace.");
      if (!(await sure(`Replace in ${changes.length} file(s)?`))) return;
      for (const [name, , after] of changes) {
        project().files[name] = after;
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

// ---------- Repository (versions saved on this device) ----------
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
      wide("Initialize Repository", "git", () => { p.repo = { commits: [] }; save(); draw(); }, "primary"),
      el("button", { className: "link", textContent: "Clone a Repository Instead", onclick: () => { closeAll(); cloneRepo(); } }),
      el("h3", { textContent: "WHAT GIT ADDS" }),
      info("Commit", "Save a snapshot of your changes", "commit"),
      info("Branch", "Try ideas without touching main", "git"),
      info("Push and pull", "Sync with GitHub, GitLab or Bitbucket", "updown")];
  }

  const commit = async () => {
    const message = await ask("Commit message");
    if (!message) return;
    p.repo.commits.unshift({ message, time: Date.now(), files: { ...p.files }, folders: [...(p.folders || [])] });
    p.repo.commits = p.repo.commits.slice(0, 30);
    save();
    draw();
  };

  const restore = async (c) => {
    if (!(await sure(`Restore "${c.message}"? Changes you haven't committed will be lost.`))) return;
    p.files = { ...c.files };
    p.folders = [...c.folders];
    p.tabs = p.tabs.filter((t) => t in p.files);
    docs.clear();
    openFile(p.current in p.files ? p.current : p.tabs[0] || "");
    draw();
  };

  return [top,
    wide("Commit", "commit", commit, "primary"),
    el("p", { textContent: "Versions are saved on this device. Branches, push and pull aren't built yet." }),
    el("h3", { textContent: "HISTORY" }),
    ...p.repo.commits.map((c) => row(c.message, () => restore(c), { note: ago(c.time), image: "commit" }))];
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
    ["Autocomplete", () => { cm.focus(); cm.showHint({ hint: CodeMirror.hint.anyword, completeSingle: false }); }]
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
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data;
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return `data:${types[ext(name)] || "application/octet-stream"};base64,${btoa(binary)}`;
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
  page.querySelectorAll("script[src]").forEach((script) => {
    const name = find(script, "src");
    if (!name) return;
    script.removeAttribute("src");
    script.textContent = files[name].replace(/<\/script/gi, "<\\/script");
    if (script.defer) page.body.append(script);
  });
  page.querySelectorAll("img[src], audio[src], video[src], source[src]").forEach((node) => {
    const name = find(node, "src");
    if (name) node.setAttribute("src", dataURL(name, files[name]));
  });
  return "<!DOCTYPE html>" + page.documentElement.outerHTML;
}

$("run").onclick = () => {
  const p = project();
  const start = /\.html?$/i.test(p.current) ? p.current
    : "index.html" in p.files ? "index.html"
    : Object.keys(p.files).find((n) => /\.html?$/i.test(n));
  if (!start) return say("Add an .html file to run this project.");
  cm.getInputField().blur();
  $("preview").srcdoc = build(start);
  $("runner").hidden = false;
};

$("close").onclick = () => {
  $("runner").hidden = true;
  $("preview").srcdoc = "";
};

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
  const repo = match[2].replace(/\.git$/, "");
  const encode = (path) => path.split("/").map(encodeURIComponent).join("/");
  const get = async (link) => {
    const reply = await fetch(link);
    if (!reply.ok) throw new Error("Request failed (" + reply.status + ")");
    return reply;
  };

  const toast = el("div", { id: "toast", textContent: "Cloning..." });
  document.body.append(toast);
  try {
    const api = `https://api.github.com/repos/${owner}/${repo}`;
    const info = await (await get(api)).json();
    const branch = info.default_branch;
    const data = await (await get(`${api}/git/trees/${encodeURIComponent(branch)}?recursive=1`)).json();
    const list = data.tree.filter((f) => f.type === "blob" && !/(^|\/)node_modules\//.test(f.path));
    if (data.truncated || list.length > 200) throw new Error("That repository is too big for now.");
    if (!list.length) throw new Error("That repository is empty.");

    const files = {};
    for (const [i, f] of list.entries()) {
      toast.textContent = `Cloning ${i + 1} of ${list.length}`;
      const reply = await get(`https://raw.githubusercontent.com/${owner}/${repo}/${encode(branch)}/${encode(f.path)}`);
      files[f.path] = isText(f.path) ? await reply.text() : new Uint8Array(await reply.arrayBuffer());
    }
    addProject(repo, files);
  } catch (error) {
    say("Couldn't clone. " + error.message);
  } finally {
    toast.remove();
  }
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
    el("h3", { textContent: "REMOTE" }),
    option("Connect to CLI", "Coming soon", "monitor",
      () => say("Connect to CLI isn't built yet. It needs a helper program on your computer.")),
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
  save();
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
  sheet("FILE", [["Close tab", closeTab], ["Rename file", () => renamePath(name)], ["Delete file", () => deletePath(name)]]);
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
  openFile(project().current);
})();

// END OF LATROM
