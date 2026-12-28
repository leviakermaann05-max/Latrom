// ---------- Latrom: Projects screen and safer storage ----------
// Loads after script.js and uses its functions

RELEASES[0].changes.push(
  ["new", "PROJECTS", "Add a Projects screen with search, Recent, All and Remote tabs"],
  ["new", "PROJECTS", "Add a project menu with Open, Pin, Rename, Export ZIP and Delete"],
  ["new", "PROJECTS", "Pin projects to keep them at the top"],
  ["improved", "PROJECTS", "Ask for a random 3-digit code before deleting a project"],
  ["improved", "PROJECTS", "Add a backup way to save when normal storage is blocked"]
);

document.head.append(el("style", { textContent: `
  #projects { position: fixed; inset: 0; z-index: 40; display: flex; flex-direction: column; background: #18191f; color: #d9dce4; }
  #projects[hidden] { display: none; }
  #projects button { background: none; border: 0; color: inherit; font: inherit; }
  #projects svg { width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
  .p-head { display: flex; align-items: center; gap: 14px; padding: 8px 12px; background: #1f222a; border-bottom: 1px solid #343844; }
  .p-head h2 { flex: 1; margin: 0; font-size: 20px; font-weight: 400; color: #9aa0b0; }
  .p-head button { padding: 10px; }
  .p-find { display: flex; align-items: center; gap: 10px; margin: 16px 16px 4px; padding: 0 14px; border: 1px solid #343844; border-radius: 10px; color: #9aa0b0; }
  .p-find:focus-within { border-color: #8aa4ff; }
  .p-find input { flex: 1; min-width: 0; padding: 15px 0; background: none; border: 0; outline: none; font: inherit; color: #d9dce4; }
  .p-tabs { display: flex; margin: 0 16px; border-bottom: 1px solid #343844; }
  #projects .p-tabs button { flex: 1; padding: 16px 0; color: #9aa0b0; border-bottom: 3px solid transparent; }
  #projects .p-tabs button.on { color: #d9dce4; border-bottom-color: #8aa4ff; }
  .p-list { flex: 1; overflow-y: auto; padding: 0 16px 30px; }
  .p-count { margin: 0; padding: 30px 0 14px; font-size: 13px; letter-spacing: 1px; color: #9aa0b0; border-bottom: 1px solid #343844; }
  .p-row { display: flex; align-items: center; border-bottom: 1px solid #343844; }
  #projects .p-main { flex: 1; min-width: 0; display: flex; align-items: center; gap: 14px; padding: 14px 0; text-align: left; }
  .p-icon { display: flex; padding: 10px; border: 1px solid #343844; border-radius: 10px; color: #9aa0b0; }
  .p-row.active .p-icon { color: #8aa4ff; border-color: #8aa4ff; }
  .p-text { flex: 1; min-width: 0; }
  .p-text b, .p-text small { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .p-text b { font-weight: 500; }
  .p-text small, .p-time { color: #9aa0b0; font-size: 13px; }
  .p-time { flex: none; }
  #projects .p-more { padding: 14px 4px 14px 14px; color: #9aa0b0; }
  .p-note { text-align: center; color: #9aa0b0; font-size: 12px; padding-top: 20px; }

  dialog.p-sheet { position: fixed; inset: auto 0 0 0; box-sizing: border-box; width: 100%; max-width: 600px; max-height: 90vh; margin: 0 auto; padding: 0; overflow-y: auto; background: #1f222a; color: #d9dce4; border: 0; border-top: 1px solid #343844; border-radius: 20px 20px 0 0; }
  dialog.p-sheet[open] { animation: p-up 0.25s ease-out; }
  dialog.p-sheet::backdrop { background: rgba(0, 0, 0, 0.6); }
  @keyframes p-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
  dialog.p-sheet button { background: none; border: 0; color: inherit; font: inherit; }
  dialog.p-sheet svg { width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
  .p-top { display: flex; align-items: center; gap: 14px; padding: 16px; border-bottom: 1px solid #343844; }
  .p-top h3 { flex: 1; min-width: 0; margin: 0; font-size: 18px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  dialog.p-sheet .p-close { display: flex; padding: 8px; color: #9aa0b0; }
  .p-body { padding: 16px 16px 24px; }
  .p-info { margin: 0 0 18px; color: #9aa0b0; font-size: 14px; }
  .p-grid { display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid #343844; border-radius: 10px; overflow: hidden; }
  dialog.p-sheet .p-grid button { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 18px 2px; font-size: 13px; }
  dialog.p-sheet .p-grid button + button { border-left: 1px solid #343844; }
  dialog.p-sheet .p-grid button:active { background: #2a2e39; }
  dialog.p-sheet .p-delete { display: flex; align-items: center; gap: 16px; width: 100%; margin-top: 16px; padding: 18px 0; text-align: left; color: #f08c8c; border-top: 1px solid #343844; border-bottom: 1px solid #343844; }
  .p-warn { display: flex; gap: 12px; padding: 16px; border-radius: 10px; background: #3a2d34; line-height: 1.5; overflow-wrap: anywhere; }
  .p-warn svg { color: #f08c8c; }
  .p-code { padding: 3px 9px; border-radius: 6px; background: #2e3a55; font-family: monospace; font-size: 17px; }
  .p-input { box-sizing: border-box; width: 100%; padding: 15px; background: #18191f; color: #d9dce4; border: 1px solid #343844; border-radius: 10px; outline: none; font: inherit; transition: box-shadow 0.2s, border-color 0.2s; }
  .p-input:focus { border-color: #8aa4ff; box-shadow: 0 0 14px rgba(138, 164, 255, 0.55); }
  .p-foot { display: flex; justify-content: flex-end; padding: 16px; border-top: 1px solid #343844; }
  dialog.p-sheet .p-ok { padding: 14px 28px; color: #f08c8c; background: #3a2d34; border: 1px solid #6b454d; border-radius: 8px; }
  dialog.p-sheet .p-ok:disabled { opacity: 0.4; }

  body.on-projects #shade { z-index: 41; }
  body.on-projects #drawer { z-index: 42; }
  body.on-projects #sheet { z-index: 43; }
  #toast { z-index: 50; }
` }));

// ---------- Icons ----------
const P_ICONS = {
  open: '<path d="M3 18V6a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v3M3 18l3-7h15l-3 8H4a1 1 0 0 1-1-1z"/>',
  pin: '<path d="M8 3h8M9 3v7l-3 4h12l-3-4V3M12 14v7"/>',
  rename: '<path d="M4 20l1-4L16 5a2 2 0 0 1 3 3L8 19zM14 7l3 3"/>',
  zip: '<path d="M12 4v11M7 11l5 5 5-5M4 17v3h16v-3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  warn: '<path d="M12 4L2 20h20zM12 10v4M12 17v.5"/>'
};

const pIcon = (name) => el("span", { style: "display:flex", innerHTML: `<svg viewBox="0 0 24 24">${P_ICONS[name]}</svg>` });

// ---------- Storage ----------
const BACKUP_KEY = "latrom-backup";
let storageChecked = false;
let storageWorks = true;

const packBytes = (key, value) => (value instanceof Uint8Array ? { latromBytes: base64(value) } : value);
const unpackBytes = (key, value) => (value && typeof value.latromBytes === "string"
  ? Uint8Array.from(atob(value.latromBytes), (c) => c.charCodeAt(0))
  : value);

// Replaces saveNow from script.js
async function saveNow() {
  clearTimeout(timer);
  if (!state) return;
  if (db) {
    try {
      await request(store("readwrite").put(state, "state"));
      storageWorks = true;
      return;
    } catch (error) {
      // Try the backup storage below
    }
  } else if (!storageChecked) {
    return;
  }
  try {
    localStorage.setItem(BACKUP_KEY, JSON.stringify(state, packBytes));
    storageWorks = true;
  } catch (error) {
    storageWorks = false;
    $("info").textContent = "Not saved!";
  }
}

function checkStorage() {
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if (db) {
    storageChecked = true;
    return;
  }
  const warning = $("modal");
  if (warning) warning.close();
  try {
    localStorage.setItem("latrom-test", "1");
    localStorage.removeItem("latrom-test");
    const saved = localStorage.getItem(BACKUP_KEY);
    if (saved) {
      state = JSON.parse(saved, unpackBytes);
      docs.clear();
      applySettings();
      openFile(project().current);
    }
    storageChecked = true;
    saveNow();
  } catch (error) {
    storageWorks = false;
    say("This browser is blocking storage, so changes won't be saved. Open Latrom in Chrome (not incognito).");
  }
}

const waitForStart = setInterval(() => {
  if (!state || !$("keys")) return;
  clearInterval(waitForStart);
  checkStorage();
}, 100);

// ---------- Projects screen ----------
let projectTab = "recent";
let shownAt = 0;

const projectList = el("div", { className: "p-list" });
const projectFind = el("input", { type: "search", placeholder: "Find a project...", autocapitalize: "off", oninput: () => drawProjects() });
const projectTabs = el("div", { className: "p-tabs" },
  ...[["recent", "Recent"], ["all", "All"], ["remote", "Remote"]].map(([key, label]) =>
    el("button", { textContent: label, value: key, onclick: () => { projectTab = key; drawProjects(); } })));

const projectScreen = el("div", { id: "projects", hidden: true },
  el("div", { className: "p-head" },
    el("button", { ariaLabel: "Menu", onclick: () => $("menu").onclick() }, svg("menu")),
    el("h2", { textContent: "Projects" }),
    el("button", { ariaLabel: "New project", onclick: () => newProjectSheet() }, svg("plus"))),
  el("div", { className: "p-find" }, svg("search"), projectFind),
  projectTabs,
  projectList);
document.body.append(projectScreen);

const isRemote = (p) => Boolean(p.repo && p.repo.remote);
const projectIcon = (p) => el("span", { className: "p-icon" }, svg(isRemote(p) ? "git" : p.lab ? "flask" : "folder"));

function drawProjects() {
  const query = projectFind.value.trim().toLowerCase();
  // Pinned projects come first, then the newest
  let list = [...state.projects].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.updated - a.updated);
  if (projectTab === "remote") list = list.filter(isRemote);
  if (query) list = list.filter((p) => p.name.toLowerCase().includes(query));
  if (projectTab === "recent") list = list.slice(0, 8);

  projectTabs.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.value === projectTab));

  const title = { recent: "RECENT", all: "PROJECTS", remote: "REMOTE" }[projectTab];
  const rows = list.map((p) =>
    el("div", { className: "p-row" + (p.id === state.active ? " active" : "") },
      el("button", { className: "p-main", onclick: () => switchProject(p.id) },
        projectIcon(p),
        el("span", { className: "p-text" },
          el("b", { textContent: p.name }),
          el("small", { textContent: (isRemote(p) ? "GitHub" : "Local") + (p.pinned ? " · Pinned" : "") })),
        el("span", { className: "p-time", textContent: ago(p.updated) })),
      el("button", { className: "p-more", ariaLabel: "Options", onclick: () => projectOptions(p) }, svg("more"))));

  const content = rows.length
    ? [el("p", { className: "p-count", textContent: `${title}  ${rows.length}` }), ...rows]
    : [el("p", { textContent: "No Projects Found" })];
  content.push(el("p", { className: "p-note", textContent: storageWorks ? "Changes save automatically on this device." : "Changes can't be saved in this browser." }));
  projectList.replaceChildren(...content);
}

function showProjects() {
  if (!$("runner").hidden) closePreview();
  closeAll();
  cm.getInputField().blur();
  shownAt = Date.now();
  projectFind.value = "";
  projectScreen.hidden = false;
  document.body.classList.add("on-projects");
  drawProjects();
  projectList.scrollTop = 0;
}

function hideProjects() {
  projectScreen.hidden = true;
  document.body.classList.remove("on-projects");
}

// ---------- Project options ----------
function bottomSheet(className) {
  const dialog = el("dialog", { className: "p-sheet " + className });
  dialog.onclose = () => dialog.remove();
  // Tapping the dark area closes it
  dialog.onclick = (event) => {
    if (event.target === dialog && event.clientY < dialog.getBoundingClientRect().top) dialog.close();
  };
  document.body.append(dialog);
  return dialog;
}

const closeButton = (dialog) => el("button", { className: "p-close", ariaLabel: "Close", onclick: () => dialog.close() }, pIcon("close"));

function projectOptions(p) {
  const dialog = bottomSheet("p-options");
  const action = (icon, label, run) =>
    el("button", { onclick: () => { dialog.close(); run(); } }, pIcon(icon), el("span", { textContent: label }));

  dialog.append(
    el("div", { className: "p-top" }, projectIcon(p), el("h3", { textContent: p.name }), closeButton(dialog)),
    el("div", { className: "p-body" },
      el("p", { className: "p-info", textContent: `${isRemote(p) ? "GitHub" : "Local"} · ${ago(p.updated)}` }),
      el("div", { className: "p-grid" },
        action("open", "Open", () => switchProject(p.id)),
        action("pin", p.pinned ? "Unpin" : "Pin", () => pinProject(p)),
        action("rename", "Rename", () => renameAny(p)),
        action("zip", "Export ZIP", () => backupAny(p))),
      el("button", { className: "p-delete", onclick: () => { dialog.close(); deleteAny(p); } },
        pIcon("trash"), el("span", { textContent: "Delete Project" }))));
  dialog.showModal();
}

function pinProject(p) {
  p.pinned = !p.pinned;
  saveNow();
  drawProjects();
}

async function renameAny(p) {
  const name = await ask("Rename project", p.name);
  if (!name) return;
  p.name = name;
  if (p.id === state.active) $("title").textContent = name;
  saveNow();
  drawProjects();
}

async function backupAny(p) {
  if (!window.JSZip) return say("The ZIP library didn't load. Check your internet.");
  const zip = new JSZip();
  for (const folder of p.folders || []) zip.folder(folder);
  for (const [name, data] of Object.entries(p.files)) zip.file(name, data);
  const blob = await zip.generateAsync({ type: "blob" });
  const link = el("a", { href: URL.createObjectURL(blob), download: p.name + ".zip" });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

// ---------- Delete with a code ----------
let lastCode = "";

function newCode() {
  let code;
  do {
    code = String(Math.floor(100 + Math.random() * 900));
  } while (code === lastCode);
  lastCode = code;
  return code;
}

function deleteAny(p) {
  const code = newCode();
  const dialog = bottomSheet("p-confirm");
  const input = el("input", { className: "p-input", type: "text", inputMode: "numeric", maxLength: 3, autocomplete: "off" });
  const ok = el("button", { className: "p-ok", type: "button", textContent: "Ok", disabled: true });

  const confirmDelete = () => {
    if (input.value.trim() !== code) return;
    dialog.close();
    removeProject(p);
  };
  input.oninput = () => { ok.disabled = input.value.trim() !== code; };
  input.onkeydown = (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    confirmDelete();
  };
  ok.onclick = confirmDelete;

  dialog.append(
    el("div", { className: "p-top" }, el("h3", { textContent: "Delete Project" }), closeButton(dialog)),
    el("div", { className: "p-body" },
      el("div", { className: "p-warn" },
        pIcon("warn"),
        el("span", {},
          el("b", { textContent: `"${p.name}"` }),
          " will be permanently deleted. It can NOT be recovered!")),
      el("p", {}, "Type ", el("span", { className: "p-code", textContent: code }), " to confirm."),
      input),
    el("div", { className: "p-foot" }, ok));
  dialog.showModal();
  input.focus();
}

function removeProject(p) {
  const wasActive = p.id === state.active;
  state.projects = state.projects.filter((x) => x.id !== p.id);
  if (!state.projects.length) state.projects.push(newProject("My Project", starter()));
  if (wasActive) openAnyProject(state.projects[0].id);
  saveNow();
  drawProjects();
}

// ---------- Connect to script.js ----------
const openAnyProject = switchProject;
switchProject = function (id) {
  hideProjects();
  openAnyProject(id);
};

changeProject = showProjects;

// Close this screen when you open a file from the drawer
$("panel").addEventListener("click", () => {
  const wasOpen = !projectScreen.hidden;
  setTimeout(() => {
    if (wasOpen && $("drawer").hidden && Date.now() - shownAt > 100) hideProjects();
  });
}, true);

// END OF PROJECTS
