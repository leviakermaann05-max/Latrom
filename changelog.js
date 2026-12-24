// ---------- Latrom: Change Log screen and swipe to open ----------
// Loads after script.js and projects.js

RELEASES[0].changes.push(
  ["improved", "UI", "New Change Log with a filter, version tabs and section icons"],
  ["new", "UI", "Swipe right from the left side to open the menu"]
);

document.head.append(el("style", { textContent: `
  .l-find { box-sizing: border-box; width: calc(100% - 32px); margin: 16px; padding: 14px; background: #18191f; color: #d9dce4; border: 1px solid #343844; border-radius: 10px; outline: none; font: inherit; }
  .l-find:focus { border-color: #8aa4ff; box-shadow: 0 0 14px rgba(138, 164, 255, 0.55); }
  .l-tabs { display: flex; overflow-x: auto; border-bottom: 1px solid #343844; }
  .l-tabs button { flex: none; padding: 14px 18px; background: none; border: 0; border-bottom: 3px solid transparent; color: #9aa0b0; font: inherit; }
  .l-tabs button.on { color: #d9dce4; border-bottom-color: #8aa4ff; }
  .l-body { padding: 0 16px 30px; color: #d9dce4; }
  .l-head { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #343844; }
  .l-head span, .l-section { color: #9aa0b0; }
  .l-counts { display: flex; flex-wrap: wrap; gap: 18px; padding: 16px 0 0; }
  .l-section { display: flex; align-items: center; gap: 12px; margin: 28px 0 14px; font-size: 13px; letter-spacing: 1px; }
  .l-body svg { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
  .l-row { display: flex; gap: 14px; margin: 14px 0; line-height: 1.5; }
  .l-row ul { margin: 6px 0 0; padding-left: 18px; color: #9aa0b0; font-size: 14px; }
  .l-new { color: #a6d189; }
  .l-improved { color: #e5c07b; }
  .l-fixed { color: #d98caa; }
  .l-prev { display: flex; justify-content: space-between; width: 100%; margin-top: 24px; padding: 18px 0; background: none; border: 0; border-top: 1px solid #343844; color: #9aa0b0; font: inherit; }
` }));

const L_TYPES = {
  new: '<path d="M12 5v14M5 12h14"/>',
  improved: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  fixed: '<path d="M14 6a5 5 0 0 0-6 6l-5 5 4 4 5-5a5 5 0 0 0 6-6l-3 3-4-4z"/>'
};

const L_SECTIONS = {
  PROJECTS: '<path d="M3 6h6l2 2h10v11H3z"/>',
  FILES: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',
  EDITOR: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  PREVIEW: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>',
  SEARCH: '<path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5"/>',
  GIT: '<path d="M6 4v16M6 16c8 0 12-3 12-9M18 4v3"/>',
  UI: '<path d="M4 4h16v16H4zM4 9h16M10 9v11"/>'
};

const lIcon = (path, className) => el("span", { className: className || "", style: "display:flex", innerHTML: `<svg viewBox="0 0 24 24">${path || L_SECTIONS.UI}</svg>` });

let logIndex = 0;

// Replaces showLog from script.js
function showLog() {
  const body = el("div", { className: "l-body" });
  const tabs = el("div", { className: "l-tabs" });
  const find = el("input", { className: "l-find", type: "search", placeholder: "Filter changes..." });

  const draw = () => {
    const release = RELEASES[logIndex];
    const query = find.value.trim().toLowerCase();
    const changes = release.changes.filter((c) => c.join(" ").toLowerCase().includes(query));

    tabs.replaceChildren(...RELEASES.map((r, i) =>
      el("button", { textContent: r.name.replace("Release ", ""), className: i === logIndex ? "on" : "", onclick: () => { logIndex = i; draw(); } })));

    const counts = el("div", { className: "l-counts" });
    for (const type of Object.keys(L_TYPES)) {
      const total = changes.filter((c) => c[0] === type).length;
      if (total) counts.append(el("span", { className: "l-" + type, style: "display:flex;gap:6px;align-items:center" }, lIcon(L_TYPES[type]), `${total} ${type}`));
    }

    const content = [
      el("div", { className: "l-head" }, el("h2", { textContent: release.name }), el("span", { textContent: `${changes.length} changes` })),
      counts
    ];

    for (const section of new Set(changes.map((c) => c[1]))) {
      const items = changes.filter((c) => c[1] === section);
      content.push(el("div", { className: "l-section" }, lIcon(L_SECTIONS[section]), `${section}  ${items.length}`));
      for (const [type, , text, points] of items) {
        const words = el("div", {}, text);
        if (points) words.append(el("ul", {}, ...points.map((point) => el("li", { textContent: point }))));
        content.push(el("div", { className: "l-row" }, lIcon(L_TYPES[type], "l-" + type), words));
      }
    }

    if (!changes.length) content.push(el("p", { textContent: "No changes found" }));

    const previous = RELEASES[logIndex + 1];
    if (previous) {
      content.push(el("button", { className: "l-prev", onclick: () => { logIndex++; draw(); } },
        el("span", { textContent: "Previous release  " + previous.name }), el("span", { textContent: "›" })));
    }
    body.replaceChildren(...content);
  };

  find.oninput = draw;
  $("panel").replaceChildren(find, tabs, body);
  draw();
}

// ---------- Swipe to open the menu ----------
let swipeStart = null;

document.addEventListener("touchstart", (event) => {
  const touch = event.touches[0];
  swipeStart = touch.clientX < 50 && $("drawer").hidden ? { x: touch.clientX, y: touch.clientY } : null;
}, { passive: true });

document.addEventListener("touchend", (event) => {
  if (!swipeStart) return;
  const touch = event.changedTouches[0];
  const moved = touch.clientX - swipeStart.x;
  if (moved > 70 && Math.abs(touch.clientY - swipeStart.y) < moved / 2) $("menu").onclick();
  swipeStart = null;
}, { passive: true });

// END OF CHANGELOG
