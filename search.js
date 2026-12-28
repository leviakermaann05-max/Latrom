// ===== Latrom Find & Replace =====
(() => {
  if (typeof RELEASES !== "undefined" && RELEASES[0] && RELEASES[0].changes[0]) {
    const type = RELEASES[0].changes[0][0];
    RELEASES[0].changes.push([type, "Editor", "Spck-style find and replace panel"]);
  }

  const css = document.createElement("style");
  css.textContent = `
    #fd { position: absolute; top: 0; right: 0; z-index: 30; width: 280px; max-width: 100%;
      box-sizing: border-box; display: flex; background: #1f222a; color: #d5d8e3;
      border: 1px solid #343844; border-top: 0; border-right: 0; border-radius: 0 0 0 10px;
      font-family: Roboto, system-ui, sans-serif; opacity: 0; visibility: hidden;
      transform: translateY(-12px); transition: opacity .18s, transform .18s, visibility 0s .18s; }
    #fd.open { opacity: 1; visibility: visible; transform: none;
      transition: opacity .18s, transform .18s; }
    #fd button { border: 0; background: transparent; color: inherit; padding: 0; font: inherit;
      display: grid; place-items: center; border-radius: 6px; -webkit-tap-highlight-color: transparent; }
    #fd button:active { background: #fff2; }
    #fd button.on { color: #8aa4ff; background: #8aa4ff26; }
    #fd svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8;
      stroke-linecap: round; stroke-linejoin: round; }
    #fd .fd-arrow { width: 22px; flex: none; border-radius: 0; }
    #fd .fd-arrow svg { width: 14px; height: 14px; transition: transform .18s; }
    #fd.more .fd-arrow svg { transform: rotate(90deg); }
    #fd .fd-main { flex: 1; min-width: 0; padding: 4px 8px 8px 0; }
    #fd .fd-tools { display: flex; justify-content: space-between; }
    #fd .fd-tools button { width: 34px; height: 36px; }
    #fd .fd-field { display: flex; align-items: center; border-bottom: 1px solid #8aa4ff; }
    #fd input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent;
      color: #fff; font: 16px Roboto, system-ui, sans-serif; padding: 8px; }
    #fd .fd-count { font-size: 13px; color: #9aa0b0; padding-right: 8px; white-space: nowrap; }
    #fd .fd-replace { display: none; margin-top: 6px; }
    #fd.more .fd-replace { display: flex; }
    #fd .fd-replace button { padding: 6px 8px; font-size: 13px; color: #8aa4ff; }
    .fd-hit { background: rgba(138,164,255,.28) !important; }
    .fd-now { background: rgba(255,184,76,.55) !important; }
    .fd-scope { background: rgba(255,255,255,.07); }
  `;
  document.head.append(css);

  const icon = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const box = document.createElement("div");
  box.id = "fd";
  box.innerHTML = `
    <button class="fd-arrow" data-a="more" aria-label="Show replace">${icon("M8 5l8 7-8 7z")}</button>
    <div class="fd-main">
      <div class="fd-tools">
        <button data-a="scope" aria-label="Find in selection">${icon("M5 7h14 M5 12h9 M5 17h14")}</button>
        <button data-a="regex" aria-label="Regular expression">${icon("M15 5v10 M10.700 7.500l8.600 5 M19.300 7.500l-8.600 5 M5 17h2v2H5z")}</button>
        <button data-a="case" aria-label="Match case">Aa</button>
        <button data-a="word" aria-label="Whole word"><span style="text-decoration: underline overline">Abl</span></button>
        <button data-a="prev" aria-label="Previous">${icon("M12 19V5 M6 11l6-6 6 6")}</button>
        <button data-a="next" aria-label="Next">${icon("M12 5v14 M6 13l6 6 6-6")}</button>
        <button data-a="close" aria-label="Close">${icon("M6 6l12 12 M18 6L6 18")}</button>
      </div>
      <div class="fd-field">
        <input class="fd-find" placeholder="Find" enterkeyhint="next" autocomplete="off" autocapitalize="off" spellcheck="false">
        <span class="fd-count">0/0</span>
      </div>
      <div class="fd-field fd-replace">
        <input class="fd-with" placeholder="Replace" autocomplete="off" autocapitalize="off" spellcheck="false">
        <button data-a="one">Replace</button>
        <button data-a="all">All</button>
      </div>
    </div>`;

  const host = $("editor");
  if (getComputedStyle(host).position === "static") host.style.position = "relative";
  host.append(box);

  const q = s => box.querySelector(s);
  const input = q(".fd-find"), other = q(".fd-with"), count = q(".fd-count");
  const flags = { regex: false, case: false, word: false };
  let hits = [], marks = [], now = -1, current = null, scope = null, picked = null, busy = false;

  const isOpen = () => box.classList.contains("open");

  function clearMarks() {
    marks.forEach(m => m.clear());
    marks = [];
    if (current) current.clear();
    current = null;
  }

  function clearScope() {
    if (scope) scope.clear();
    scope = null;
    q('[data-a="scope"]').classList.remove("on");
  }

  function pattern() {
    let source = input.value;
    if (!source) return null;
    if (!flags.regex) source = source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (flags.word) source = `(?<![\\w$])(?:${source})(?![\\w$])`;
    try { return new RegExp(source, flags.case ? "gm" : "gim"); }
    catch (e) { return null; }
  }

  function collect() {
    const re = pattern();
    if (!re) return [];
    const range = scope && scope.find();
    const low = range ? cm.indexFromPos(range.from) : 0;
    const high = range ? cm.indexFromPos(range.to) : Infinity;
    const found = [];
    for (const m of cm.getValue("\n").matchAll(re)) {
      const end = m.index + m[0].length;
      if (!m[0].length || m.index < low || end > high) continue;
      found.push({ start: m.index, groups: m, from: cm.posFromIndex(m.index), to: cm.posFromIndex(end) });
    }
    return found;
  }

  function label() {
    count.textContent = `${now + 1}/${hits.length}`;
  }

  function show(i) {
    if (current) current.clear();
    current = null;
    if (!hits.length) { now = -1; label(); return; }
    now = (i + hits.length) % hits.length;
    const hit = hits[now];
    current = cm.markText(hit.from, hit.to, { className: "fd-now" });
    cm.setSelection(hit.from, hit.to);
    cm.scrollIntoView({ from: hit.from, to: hit.to }, 150);
    label();
  }

  // jump: move to the first match at or after this position
  function refresh(jump) {
    clearMarks();
    hits = collect();
    marks = hits.slice(0, 1000).map(h => cm.markText(h.from, h.to, { className: "fd-hit" }));
    const at = cm.indexFromPos(jump || cm.getCursor("from"));
    let i = hits.findIndex(h => h.start >= at);
    if (i < 0) i = 0;
    if (jump) return show(i);
    now = hits.length ? i : -1;
    label();
  }

  function swap(hit) {
    let text = other.value;
    if (flags.regex) {
      text = text.replace(/\$(\$|&|\d)/g, (all, key) =>
        key === "$" ? "$" : key === "&" ? hit.groups[0] : hit.groups[key] ?? "");
    }
    cm.replaceRange(text, hit.from, hit.to, "*replace");
  }

  function replaceOne() {
    if (now < 0 || cm.getOption("readOnly")) return;
    busy = true;
    const hit = hits[now];
    const start = hit.start;
    const before = cm.getValue("\n").length;
    swap(hit);
    const end = start + (hit.groups[0].length + cm.getValue("\n").length - before);
    busy = false;
    refresh(cm.posFromIndex(end));
  }

  function replaceAll() {
    if (!hits.length || cm.getOption("readOnly")) return;
    busy = true;
    const list = collect().reverse();
    cm.operation(() => list.forEach(swap));
    busy = false;
    refresh();
  }

  function open() {
    picked = cm.somethingSelected()
      ? { from: cm.getCursor("from"), to: cm.getCursor("to") } : null;
    const text = cm.getSelection();
    if (text && !text.includes("\n")) input.value = text;
    box.classList.add("open");
    $("find").style.color = "#8aa4ff";
    refresh();
    input.focus();
    input.select();
  }

  function close() {
    box.classList.remove("open");
    $("find").style.color = "";
    clearMarks();
    clearScope();
    input.blur();
    other.blur();
  }

  function toggleScope(button) {
    if (scope) {
      clearScope();
    } else {
      const range = picked || (cm.somethingSelected()
        ? { from: cm.getCursor("from"), to: cm.getCursor("to") } : null);
      if (!range) return;
      scope = cm.markText(range.from, range.to,
        { className: "fd-scope", inclusiveLeft: true, inclusiveRight: true });
      button.classList.add("on");
    }
    refresh();
    show(now);
  }

  // Keep the keyboard open when tapping the panel buttons
  box.addEventListener("mousedown", e => {
    if (e.target.closest("button")) e.preventDefault();
  });

  box.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (!button) return;
    const action = button.dataset.a;
    if (action in flags) {
      flags[action] = !flags[action];
      button.classList.toggle("on", flags[action]);
      refresh(cm.getCursor("from"));
    }
    if (action === "more") box.classList.toggle("more");
    if (action === "scope") toggleScope(button);
    if (action === "prev") show(now - 1);
    if (action === "next") show(cm.somethingSelected() ? now + 1 : now);
    if (action === "one") replaceOne();
    if (action === "all") replaceAll();
    if (action === "close") close();
  });

  input.addEventListener("input", () => refresh(cm.getCursor("from")));

  box.addEventListener("keydown", e => {
    if (e.key === "Escape") close();
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (e.target === other) replaceOne();
    else show(e.shiftKey ? now - 1 : now + 1);
  });

  // Typing in the file or switching files
  cm.on("change", (editor, change) => {
    if (!isOpen() || busy) return;
    if (change.origin === "setValue") clearScope();
    refresh();
  });
  cm.on("swapDoc", () => {
    if (!isOpen()) return;
    clearScope();
    picked = null;
    refresh();
  });

  // The top search button opens this panel
  document.addEventListener("click", e => {
    if (!e.target.closest("#find")) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    isOpen() ? close() : open();
  }, true);
})();
// END OF SEARCH
