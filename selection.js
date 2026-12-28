// ===== Latrom Tap to Select =====
(() => {
  function setup() {
    const wrap = cm.getWrapperElement();

    const css = document.createElement("style");
    css.textContent = `
      .sel-mark { background: rgba(138,164,255,.4); }
      .sel-blank { display: inline-block; width: .6em; }
      #sel-menu { position: fixed; z-index: 500; display: flex; background: #fff; color: #111;
        border-radius: 10px; box-shadow: 0 4px 18px #0008; padding: 0 4px; white-space: nowrap;
        opacity: 0; visibility: hidden; transform: scale(.9);
        transition: opacity .15s, transform .15s, visibility .15s; }
      #sel-menu.open { opacity: 1; visibility: visible; transform: none; }
      #sel-menu button { border: 0; background: none; color: inherit; font: inherit;
        font-size: 15px; padding: 14px 13px; }
      #sel-menu button:active { background: #8aa4ff44; }
      .sel-handle { position: fixed; z-index: 499; width: 36px; height: 36px; display: none;
        touch-action: none; }
      .sel-handle::after { content: ""; position: absolute; top: 0; width: 20px; height: 20px;
        background: #5b7cfa; border-radius: 50%; }
      .sel-handle.start::after { right: 0; border-top-right-radius: 2px; }
      .sel-handle.end::after { left: 0; border-top-left-radius: 2px; }
    `;
    document.head.append(css);

    const menu = document.createElement("div");
    menu.id = "sel-menu";
    menu.innerHTML = `
      <button data-a="cut">Cut</button>
      <button data-a="copy">Copy</button>
      <button data-a="paste">Paste</button>
      <button data-a="all">Select All</button>`;

    const startHandle = document.createElement("div");
    startHandle.className = "sel-handle start";
    const endHandle = document.createElement("div");
    endHandle.className = "sel-handle end";
    document.body.append(menu, startHandle, endHandle);

    // sel is our own blue selection, so Android doesn't draw its green one
    let sel = null, marks = [], dragging = false;
    let touchedAt = 0, shownAt = 0, copied = "", down = null;

    const hasText = () => !!sel && CodeMirror.cmpPos(sel.from, sel.to) !== 0;

    function clearMarks() {
      marks.forEach(m => m.clear());
      marks = [];
    }

    function hide() {
      clearMarks();
      sel = null;
      menu.classList.remove("open");
      startHandle.style.display = endHandle.style.display = "none";
    }

    function show(from, to) {
      clearMarks();
      sel = { from, to };
      if (hasText()) {
        marks.push(cm.markText(from, to, { className: "sel-mark" }));
        // Empty lines have no text, so give them a small blue box
        for (let line = from.line; line < to.line; line++) {
          if (cm.getLine(line).length) continue;
          const box = document.createElement("span");
          box.className = "sel-mark sel-blank";
          box.textContent = "\u00a0";
          marks.push(cm.setBookmark({ line, ch: 0 }, { widget: box }));
        }
      }
      shownAt = Date.now();
      place();
    }

    function place() {
      if (!sel) return;
      const selected = hasText();
      const area = wrap.getBoundingClientRect();
      const a = cm.charCoords(sel.from, "window");
      const b = cm.charCoords(sel.to, "window");
      const visible = c => c.bottom > area.top && c.top < area.bottom &&
        c.left >= area.left - 2 && c.left <= area.right + 2;

      startHandle.style.display = selected && visible(a) ? "block" : "none";
      startHandle.style.left = `${a.left - 36}px`;
      startHandle.style.top = `${a.bottom}px`;
      endHandle.style.display = selected && visible(b) ? "block" : "none";
      endHandle.style.left = `${b.left}px`;
      endHandle.style.top = `${b.bottom}px`;

      menu.querySelector('[data-a="cut"]').hidden = !selected;
      menu.querySelector('[data-a="copy"]').hidden = !selected;

      const width = menu.offsetWidth, height = menu.offsetHeight;
      let top = a.top - height - 10;
      if (top < area.top) top = b.bottom + 42;
      top = Math.max(area.top + 4, Math.min(top, area.bottom - height - 4));
      const left = Math.max(8, Math.min(a.left - width / 2, innerWidth - width - 8));
      menu.style.top = `${top}px`;
      menu.style.left = `${left}px`;
      const onScreen = a.top < area.bottom && b.bottom > area.top;
      menu.classList.toggle("open", !dragging && onScreen);
    }

    // Inside quotes: take the whole quote, even across lines. Otherwise take the word.
    function pick(line, ch) {
      // Comments are matched too, so words like don't in them are ignored
      const parts = /\/\/.*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|"(?:\\[\s\S]|[^"\\])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`/g;
      const text = cm.getValue("\n");
      const at = cm.indexFromPos({ line, ch });
      let found;
      while ((found = parts.exec(text))) {
        const start = found.index, end = start + found[0].length;
        if (start > at) break;
        if (at < end && "\"'`".includes(found[0][0])) {
          return { anchor: cm.posFromIndex(start), head: cm.posFromIndex(end) };
        }
      }
      return cm.findWordAt({ line, ch });
    }

    function charAt(x, y) {
      const pos = cm.coordsChar({ left: x, top: y }, "window");
      let ch = pos.ch;
      if (x < cm.charCoords({ line: pos.line, ch }, "window").left && ch > 0) ch--;
      return { pos, ch };
    }

    // ----- One tap -----
    function tapped(x, y, before) {
      const { pos, ch } = charAt(x, y);
      const line = cm.getLine(pos.line) || "";

      const onText = /\S/.test(line.charAt(ch)) &&
        x <= cm.charCoords({ line: pos.line, ch: line.length }, "window").left + 6 &&
        y <= cm.charCoords(pos, "window").bottom + 4;

      if (onText) {
        const word = pick(pos.line, ch);
        const again = hasText() &&
          CodeMirror.cmpPos(sel.from, word.anchor) === 0 &&
          CodeMirror.cmpPos(sel.to, word.head) === 0;
        // Tap the same thing again to close it and type there
        if (again && Date.now() - shownAt > 400) return hide();
        return show(word.anchor, word.head);
      }

      // Tapping a space only moves the cursor
      if (ch < line.length && /\s/.test(line.charAt(ch))) return hide();

      // Past the end of a line: tap the cursor again for Paste
      const now = before.cursor;
      if (!sel && before.focused && now.line === pos.line && now.ch === pos.ch) show(pos, pos);
      else hide();
    }

    wrap.addEventListener("touchstart", e => {
      const t = e.touches[0];
      touchedAt = Date.now();
      down = { x: t.clientX, y: t.clientY, time: Date.now(),
        cursor: cm.getCursor(), focused: cm.hasFocus() };
    }, { capture: true, passive: true });

    wrap.addEventListener("touchend", e => {
      if (!down) return;
      const t = e.changedTouches[0];
      const x = t.clientX, y = t.clientY, before = down;
      touchedAt = Date.now();
      if (Math.hypot(x - before.x, y - before.y) > 10 || Date.now() - before.time > 350) return;
      // Wait a moment so the editor finishes handling the tap first
      setTimeout(() => tapped(x, y, before), 60);
    }, { capture: true, passive: true });

    // Long press does the same thing
    cm.on("contextmenu", (editor, e) => {
      e.preventDefault();
      const { pos, ch } = charAt(e.clientX, e.clientY);
      const word = pick(pos.line, ch);
      touchedAt = Date.now();
      show(word.anchor, word.head);
    });

    // ----- Drag the blue handles -----
    function drag(handle, isStart) {
      let fixed, offset;
      handle.addEventListener("pointerdown", e => {
        e.preventDefault();
        handle.setPointerCapture(e.pointerId);
        dragging = true;
        fixed = isStart ? sel.to : sel.from;
        const c = cm.charCoords(isStart ? sel.from : sel.to, "window");
        offset = e.clientY - (c.top + c.bottom) / 2;
        place();
      });
      handle.addEventListener("pointermove", e => {
        if (!dragging) return;
        const pos = cm.coordsChar({ left: e.clientX, top: e.clientY - offset }, "window");
        const order = CodeMirror.cmpPos(pos, fixed);
        if (order === 0) return;
        show(order < 0 ? pos : fixed, order < 0 ? fixed : pos);
        cm.scrollIntoView(pos, 20);
      });
      const stop = () => {
        dragging = false;
        place();
      };
      handle.addEventListener("pointerup", stop);
      handle.addEventListener("pointercancel", stop);
    }
    drag(startHandle, true);
    drag(endHandle, false);

    // ----- Menu buttons -----
    async function copy(text) {
      copied = text;
      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {
        const box = document.createElement("textarea");
        box.value = text;
        document.body.append(box);
        box.select();
        document.execCommand("copy");
        box.remove();
      }
    }

    menu.addEventListener("pointerdown", e => e.preventDefault());

    menu.addEventListener("click", async e => {
      const button = e.target.closest("button");
      if (!button || !sel) return;
      const action = button.dataset.a;
      const { from, to } = sel;

      if (action === "all") {
        const last = cm.lastLine();
        return show({ line: 0, ch: 0 }, { line: last, ch: cm.getLine(last).length });
      }
      hide();
      if (action === "cut" || action === "copy") {
        // Keeps quotes, spaces and empty lines exactly as written
        const done = copy(cm.getRange(from, to));
        if (action === "cut") cm.replaceRange("", from, to);
        await done;
      }
      if (action === "paste") {
        let text = copied;
        try { text = await navigator.clipboard.readText(); } catch (err) {}
        if (text) cm.replaceRange(text, from, to);
      }
      cm.focus();
    });

    // ----- Keep it in the right place -----
    cm.on("cursorActivity", () => {
      if (dragging) return;
      // If Android selects something by itself, turn it blue instead
      if (cm.somethingSelected() && Date.now() - touchedAt < 700) {
        const from = cm.getCursor("from"), to = cm.getCursor("to");
        cm.setCursor(to);
        show(from, to);
      } else if (Date.now() - touchedAt > 700) {
        hide();
      }
    });
    cm.on("scroll", place);
    cm.on("change", hide);
    cm.on("swapDoc", hide);
    addEventListener("resize", () => setTimeout(place, 50));

    document.addEventListener("pointerdown", e => {
      if (!wrap.contains(e.target) && !menu.contains(e.target) &&
          !e.target.classList.contains("sel-handle")) hide();
    }, true);

    if (typeof RELEASES !== "undefined") {
      RELEASES[0].changes.push([
        RELEASES[0].changes[0][0],
        "Editor",
        "Tap once to select a word or a whole quote, with blue handles"
      ]);
    }
  }

  addEventListener("DOMContentLoaded", setup);
})();
// END OF SELECTION
