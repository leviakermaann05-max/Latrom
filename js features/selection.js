// SELECTION - Spck style tap and selection
(function () {
  if (typeof RELEASES !== "undefined") {
    RELEASES[0].changes.push([RELEASES[0].changes[0][0], "Editor", "Spck style selection with blue handles and icon menu"]);
    RELEASES[0].changes.push([RELEASES[0].changes[0][0], "Editor", "Fast auto scroll while dragging selection handles"]);
  }

  // auto scroll speed (bigger = faster)
  const SCROLL_MIN = 9;
  const SCROLL_MAX = 36;
  const EDGE = 60;

  function setup() {
    const wrap = cm.getWrapperElement();

    // ---------- STYLE ----------
    const style = document.createElement("style");
    style.textContent = `
      .CodeMirror-code, .CodeMirror-code * { pointer-events:none !important; -webkit-user-select:none; -webkit-touch-callout:none; }
      .CodeMirror-code { -webkit-user-select:text; caret-color:transparent !important; }
      .CodeMirror-cursors { display:none !important; }
      .sel-bar { position:absolute; width:1px; background:#fff; pointer-events:none; z-index:4; display:none; animation:selBlink 1.1s step-end infinite; }
      @keyframes selBlink { 50% { opacity:0; } }
      .sel-mark, .sel-line { background:#063b5f !important; }
      .CodeMirror-matchingbracket { outline:1px solid #ccc; border-radius:3px; }
      .sel-handle { position:fixed; width:36px; height:40px; z-index:15; visibility:hidden; touch-action:none; }
      .sel-handle i { position:absolute; top:0; width:27px; height:27px; background:#528bff; border-radius:50%; }
      .sel-handle.start i { right:18px; border-top-right-radius:0; }
      .sel-handle.end i { left:18px; border-top-left-radius:0; }
      .sel-handle.caret i { left:4.5px; top:6px; border-top-left-radius:0; transform:rotate(45deg); }
      .sel-catch { position:absolute; left:0; top:0; width:100%; margin:0; padding:0; border:0; outline:0; resize:none; overflow:hidden; opacity:0; z-index:2; font-size:16px; caret-color:transparent; -webkit-tap-highlight-color:transparent; }
      #sel-menu { position:fixed; display:none; z-index:16; background:#23262f; border:1px solid #343844; border-radius:6px; box-shadow:0 4px 14px rgba(0,0,0,.45); }
      #sel-menu button { width:40px; height:42px; padding:0; border:0; background:none; color:#9aa0b0; }
      #sel-menu svg { width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; vertical-align:middle; }
    `;
    document.head.appendChild(style);

    // ---------- ELEMENTS ----------
    const bar = document.createElement("div");
    bar.className = "sel-bar";
    cm.display.lineSpace.appendChild(bar);

    // invisible empty box that receives taps, so Android opens the keyboard
    const catcher = document.createElement("textarea");
    catcher.className = "sel-catch";
    catcher.tabIndex = -1;
    catcher.setAttribute("aria-hidden", "true");
    catcher.setAttribute("autocomplete", "off");
    catcher.setAttribute("spellcheck", "false");
    cm.display.sizer.appendChild(catcher);

    // the box only covers the part of the code you can see
    function fitCatcher() {
      catcher.style.top = cm.getScrollInfo().top + "px";
      catcher.style.height = wrap.clientHeight + "px";
    }

    function makeHandle(type) {
      const h = document.createElement("div");
      h.className = "sel-handle " + type;
      h.innerHTML = "<i></i>";
      document.body.appendChild(h);
      return h;
    }
    const startH = makeHandle("start");
    const endH = makeHandle("end");
    const caretH = makeHandle("caret");

    const paths = {
      cut: "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12",
      copy: "M9 9h11v11H9zM5 15H4V4h11v1",
      paste: "M9 4h6v3H9zM9 5H5v16h14V5h-4",
      all: "M4 4h2M10 4h4M18 4h2v2M20 10v4M20 18v2h-2M14 20h-4M6 20H4v-2M4 14v-4M4 6V4M8 8h8v8H8z",
      web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"
    };
    const menu = document.createElement("div");
    menu.id = "sel-menu";
    menu.innerHTML = Object.keys(paths).map(k =>
      `<button type="button" data-a="${k}" aria-label="${k}"><svg viewBox="0 0 24 24"><path d="${paths[k]}"/></svg></button>`
    ).join("");
    document.body.appendChild(menu);

    // ---------- STATE ----------
    let sel = null, marks = [], lines = [], selDoc = null;
    let caretOn = false, copied = "", down = null, dragging = null;
    let lastTap = { time: 0, x: 0, y: 0 };
    let touches = 0;

    // ---------- KEEP SCROLL POSITION ----------
    // stops the jump to the top while the keyboard opens
    function keepPlace(top) {
      const mine = touches;
      [0, 100, 250, 450, 700].forEach(wait => {
        setTimeout(() => {
          if (mine !== touches || dragging) return;
          cm.scrollTo(null, top);
          cm.scrollIntoView(null, 30);
          window.scrollTo(0, 0);
          fitCatcher();
          place();
        }, wait);
      });
    }

    // ---------- DRAWING ----------
    function clearPaint() {
      marks.forEach(m => m.clear());
      marks = [];
      if (selDoc) lines.forEach(l => selDoc.removeLineClass(l, "background", "sel-line"));
      lines = [];
      selDoc = null;
    }

    function paint(full) {
      clearPaint();
      if (!sel) return;
      selDoc = cm.getDoc();
      if (full) {
        for (let i = 0; i < cm.lineCount(); i++) lines.push(cm.addLineClass(i, "background", "sel-line"));
      } else {
        marks.push(cm.markText(sel.from, sel.to, { className: "sel-mark" }));
      }
    }

    function show(handle, on) {
      handle.style.visibility = on ? "visible" : "hidden";
    }

    function put(handle, pos, offset) {
      const c = cm.cursorCoords(pos, "window");
      const r = cm.getScrollerElement().getBoundingClientRect();
      show(handle, c.bottom > r.top && c.top < r.bottom && c.left >= r.left && c.left <= r.right);
      handle.style.left = (c.left - offset) + "px";
      handle.style.top = c.bottom + "px";
    }

    function place() {
      if (sel) {
        bar.style.display = "none";
        show(caretH, false);
        put(startH, sel.from, 36 - 18);
        put(endH, sel.to, 18);
        return;
      }
      show(startH, false);
      show(endH, false);
      const c = cm.cursorCoords(cm.getCursor(), "local");
      bar.style.left = c.left + "px";
      bar.style.top = c.top + "px";
      bar.style.height = (c.bottom - c.top) + "px";
      bar.style.display = (cm.hasFocus() || caretOn) ? "block" : "none";
      if (caretOn) put(caretH, cm.getCursor(), 18);
      else show(caretH, false);
    }

    function showMenu() {
      menu.querySelectorAll("button").forEach(b => {
        const needs = ["cut", "copy", "web"].includes(b.dataset.a);
        b.style.display = needs && !sel ? "none" : "";
      });
      menu.style.display = "flex";
      const a = cm.cursorCoords(sel ? sel.from : cm.getCursor(), "window");
      const b = cm.cursorCoords(sel ? sel.to : cm.getCursor(), "window");
      const r = cm.getScrollerElement().getBoundingClientRect();
      let top = a.top - menu.offsetHeight - 8;
      if (top < r.top) top = b.bottom + 44;
      top = Math.max(r.top + 4, Math.min(top, r.bottom - menu.offsetHeight - 4));
      let left = a.left - menu.offsetWidth / 2;
      left = Math.max(6, Math.min(left, window.innerWidth - menu.offsetWidth - 6));
      menu.style.top = top + "px";
      menu.style.left = left + "px";
    }

    function hideMenu() { menu.style.display = "none"; }

    function hideAll() {
      sel = null;
      caretOn = false;
      clearPaint();
      hideMenu();
      place();
    }

    function select(from, to, full) {
      caretOn = false;
      sel = null;
      cm.setCursor(to, null, { scroll: false });
      sel = { from: from, to: to };
      paint(full);
      place();
    }

    // ---------- PICK A WORD ----------
    function pick(x, y) {
      const pos = cm.coordsChar({ left: x, top: y }, "window");
      const text = cm.getLine(pos.line);
      let i = pos.ch;
      if (x < cm.cursorCoords(pos, "window").left) i--;
      const ch = text[i];
      if (!ch || /\s/.test(ch)) return null;
      let a = i, b = i + 1;
      if (ch === '"' || ch === "'" || ch === "`") {
        const found = [];
        for (let n = 0; n < text.length; n++) {
          if (text[n] === ch && text[n - 1] !== "\\") found.push(n);
        }
        for (let n = 0; n + 1 < found.length; n += 2) {
          if (i >= found[n] && i <= found[n + 1]) { a = found[n]; b = found[n + 1] + 1; }
        }
      } else {
        const word = /[A-Za-z0-9_$\u00C0-\u024F]/;
        if (word.test(ch)) {
          while (a > 0 && word.test(text[a - 1])) a--;
          while (b < text.length && word.test(text[b])) b++;
        }
      }
      return { from: { line: pos.line, ch: a }, to: { line: pos.line, ch: b } };
    }

    // ---------- TAPS ----------
    function skip(target) {
      return target.closest(".CodeMirror-gutters, .CodeMirror-gutter-wrapper, .CodeMirror-vscrollbar, .CodeMirror-hscrollbar, .CodeMirror-dialog");
    }

    wrap.addEventListener("touchstart", e => {
      touches++;
      if (e.touches.length > 1 || skip(e.target)) { down = null; return; }
      const t = e.touches[0];
      down = { x: t.clientX, y: t.clientY, time: Date.now(), moved: false, long: false };
    }, { capture: true, passive: true });

    wrap.addEventListener("touchmove", e => {
      if (!down) return;
      const t = e.touches[0];
      if (Math.hypot(t.clientX - down.x, t.clientY - down.y) > 10) down.moved = true;
    }, { capture: true, passive: true });

    wrap.addEventListener("touchend", e => {
      const d = down;
      down = null;
      if (!d || d.moved) return;
      e.stopPropagation();
      if (d.long || Date.now() - d.time > 500) {
        e.preventDefault();
        return;
      }

      const now = Date.now();
      const double = now - lastTap.time < 350 && Math.hypot(d.x - lastTap.x, d.y - lastTap.y) < 30;
      lastTap = { time: double ? 0 : now, x: d.x, y: d.y };
      const top = cm.getScrollInfo().top;

      if (double) {
        const word = pick(d.x, d.y);
        if (word) {
          select(word.from, word.to);
          showMenu();
          return;
        }
      }

      const wasOn = caretOn || !!sel;
      const hadSel = !!sel;
      sel = null;
      clearPaint();
      hideMenu();
      caretOn = hadSel || !wasOn;
      cm.setCursor(cm.coordsChar({ left: d.x, top: d.y }, "window"), null, { scroll: false });
      place();
      keepPlace(top);
    }, { capture: true, passive: false });

    // keep CodeMirror's own mouse handling away from the tap box
    ["mousedown", "dblclick"].forEach(type => {
      wrap.addEventListener(type, e => {
        if (e.target === catcher) e.stopPropagation();
      }, true);
    });

    // keyboard is open now, hand the typing back to the editor
    catcher.addEventListener("click", () => {
      setTimeout(() => {
        const top = cm.getScrollInfo().top;
        cm.focus();
        cm.scrollTo(null, top);
        place();
      }, 80);
    });
    catcher.addEventListener("input", () => { catcher.value = ""; });

    wrap.addEventListener("contextmenu", e => {
      if (skip(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      if (down) down.long = true;
      const top = cm.getScrollInfo().top;
      const tapped = cm.coordsChar({ left: e.clientX, top: e.clientY }, "window");
      const word = pick(e.clientX, e.clientY);
      cm.focus();
      cm.scrollTo(null, top);
      if (word) {
        select(word.from, word.to);
      } else {
        sel = null;
        clearPaint();
        cm.setCursor(tapped, null, { scroll: false });
        caretOn = true;
        place();
      }
      showMenu();
    }, true);

    // ---------- DRAG HANDLES + AUTO SCROLL ----------
    function dragUpdate() {
      const d = dragging;
      const r = cm.getScrollerElement().getBoundingClientRect();
      const x = d.nowX + d.dx;
      const y = Math.max(r.top + 2, Math.min(d.nowY + d.dy, r.bottom - 2));
      const pos = cm.coordsChar({ left: x, top: y }, "window");

      if (d.handle === caretH) {
        cm.setCursor(pos, null, { scroll: false });
        place();
        return;
      }
      const a = d.anchor;
      const p = cm.indexFromPos(pos);
      const q = cm.indexFromPos(a);
      if (p === q) return;
      const from = p < q ? pos : a;
      const to = p < q ? a : pos;
      if (sel && cm.indexFromPos(sel.from) === Math.min(p, q) && cm.indexFromPos(sel.to) === Math.max(p, q)) {
        place();
        return;
      }
      select(from, to);
    }

    function autoScroll() {
      const d = dragging;
      if (!d) return;
      if (d.moved) {
        const r = cm.getScrollerElement().getBoundingClientRect();
        const up = (r.top + EDGE) - d.nowY;
        const downward = d.nowY - (r.bottom - EDGE);
        let step = 0;
        if (up > 0) step = -Math.min(SCROLL_MAX, SCROLL_MIN + up * 0.45);
        else if (downward > 0) step = Math.min(SCROLL_MAX, SCROLL_MIN + downward * 0.45);
        if (step) {
          const before = cm.getScrollInfo().top;
          cm.scrollTo(null, before + step);
          if (cm.getScrollInfo().top !== before) dragUpdate();
        }
      }
      d.frame = requestAnimationFrame(autoScroll);
    }

    [startH, endH, caretH].forEach(h => {
      h.addEventListener("pointerdown", e => {
        e.preventDefault();
        if (dragging) return;
        touches++;
        const c = cm.cursorCoords(h === caretH ? cm.getCursor() : h === startH ? sel.from : sel.to, "window");
        dragging = {
          handle: h, id: e.pointerId,
          x: e.clientX, y: e.clientY, nowX: e.clientX, nowY: e.clientY, moved: false,
          dx: c.left - e.clientX, dy: (c.top + c.bottom) / 2 - e.clientY,
          anchor: sel ? (h === startH ? sel.to : sel.from) : null
        };
        dragging.frame = requestAnimationFrame(autoScroll);
      });
    });

    document.addEventListener("pointermove", e => {
      if (!dragging || e.pointerId !== dragging.id) return;
      dragging.nowX = e.clientX;
      dragging.nowY = e.clientY;
      if (Math.hypot(e.clientX - dragging.x, e.clientY - dragging.y) > 6) dragging.moved = true;
      if (!dragging.moved) return;
      hideMenu();
      dragUpdate();
    });

    function dragEnd(e) {
      if (!dragging || e.pointerId !== dragging.id) return;
      const moved = dragging.moved;
      cancelAnimationFrame(dragging.frame);
      dragging = null;
      if (e.type === "pointerup" && (sel || !moved)) showMenu();
    }
    document.addEventListener("pointerup", dragEnd);
    document.addEventListener("pointercancel", dragEnd);

    // ---------- MENU ----------
    function copyText(text) {
      copied = text;
      const fallback = () => {
        const t = document.createElement("textarea");
        t.value = text;
        t.readOnly = true;
        t.style.cssText = "position:fixed;left:-999px;top:0";
        document.body.appendChild(t);
        t.select();
        document.execCommand("copy");
        t.remove();
        cm.focus();
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(fallback);
      else fallback();
    }

    menu.addEventListener("pointerdown", e => e.preventDefault());
    menu.addEventListener("mousedown", e => e.preventDefault());
    menu.addEventListener("click", e => {
      const button = e.target.closest("button");
      if (!button) return;
      const action = button.dataset.a;
      const range = sel ? { from: sel.from, to: sel.to } : { from: cm.getCursor(), to: cm.getCursor() };
      const text = cm.getRange(range.from, range.to);

      if (action === "all") {
        const last = cm.lastLine();
        select({ line: 0, ch: 0 }, { line: last, ch: cm.getLine(last).length }, true);
        showMenu();
        return;
      }
      if (action === "copy") copyText(text);
      if (action === "web") window.open("https://www.google.com/search?q=" + encodeURIComponent(text), "_blank");
      if (action === "cut") {
        copyText(text);
        hideAll();
        cm.replaceRange("", range.from, range.to, "+delete");
        return;
      }
      if (action === "paste") {
        hideAll();
        const insert = value => cm.replaceRange(value, range.from, range.to, "paste");
        if (navigator.clipboard && navigator.clipboard.readText) {
          navigator.clipboard.readText().then(insert).catch(() => insert(copied));
        } else {
          insert(copied);
        }
        return;
      }
      hideAll();
    });

    // ---------- EDITOR EVENTS ----------
    cm.on("beforeChange", (_, change) => {
      if (!sel || !change.update) return;
      const origin = change.origin || "";
      if (origin === "+input" || origin === "*compose" || origin === "paste") {
        const range = sel;
        sel = null;
        change.update(range.from, range.to, change.text);
      } else if (origin === "+delete") {
        const range = sel;
        sel = null;
        change.update(range.from, range.to, [""]);
      }
    });

    // typing anything removes the blue drop
    cm.on("change", () => {
      sel = null;
      caretOn = false;
      clearPaint();
      hideMenu();
      place();
    });

    cm.on("cursorActivity", () => place());
    cm.on("scroll", () => { fitCatcher(); hideMenu(); place(); });
    cm.on("update", () => fitCatcher());
    cm.on("refresh", () => { fitCatcher(); place(); });
    cm.on("focus", () => place());
    cm.on("blur", () => place());
    cm.on("swapDoc", () => setTimeout(() => { fitCatcher(); hideAll(); }, 0));
    window.addEventListener("resize", () => setTimeout(() => { fitCatcher(); place(); }, 150));
    fitCatcher();

    document.addEventListener("pointerdown", e => {
      if (!e.target.closest(".CodeMirror, #sel-menu, .sel-handle, #toolbar")) hideAll();
    }, true);

    // ---------- MATCHING BRACKETS ----------
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/addon/edit/matchbrackets.min.js";
    script.onload = () => cm.setOption("matchBrackets", true);
    document.head.appendChild(script);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
// END OF SELECTION
