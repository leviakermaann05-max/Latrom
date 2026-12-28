// ===== Latrom Preview =====
(() => {
  if (typeof RELEASES !== "undefined" && RELEASES[0] && RELEASES[0].changes[0]) {
    const type = RELEASES[0].changes[0][0];
    RELEASES[0].changes.push(
      [type, "Preview", "Smooth animations for the preview screen and menu"],
      [type, "Preview", "Tap outside the menu to close it"],
      [type, "Preview", "Console with thin dark edges"],
      [type, "Preview", "Preview and console settings save automatically"],
      [type, "Preview", "Console opens faster"],
      [type, "Preview", "Screen Resolution popup with Default (Device) and Desktop Mode"]
    );
  }

  const ERUDA = "https://cdn.jsdelivr.net/npm/eruda@3/eruda.min.js";
  const PREFS = "latrom-preview";
  const MODES = [
    { name: "Default (Device)" },
    { name: "Desktop Mode", w: 1280 },
    { name: "1366 × 768 (Laptop)", w: 1366, h: 768 },
    { name: "1440 × 900 (MacBook)", w: 1440, h: 900 },
    { name: "360 × 640 (Galaxy S5)", w: 360, h: 640 },
    { name: "393 × 851 (Pixel 7)", w: 393, h: 851 },
    { name: "800 × 1280 (Galaxy Tab)", w: 800, h: 1280 },
    { name: "810 × 1080 (Tab S6 Lite)", w: 810, h: 1080 }
  ];
  const MIME = {
    png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif",
    webp: "image/webp", svg: "image/svg+xml", ico: "image/x-icon",
    mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg", mp4: "video/mp4",
    webm: "video/webm", woff: "font/woff", woff2: "font/woff2", ttf: "font/ttf"
  };

  // ----- Console download (only once) -----
  let erudaCode = null;

  async function fetchEruda() {
    let cache = null;
    try {
      cache = await caches.open("latrom-tools");
      const saved = await cache.match(ERUDA);
      if (saved) return await saved.text();
    } catch (e) {}
    const res = await fetch(ERUDA);
    if (!res.ok) throw new Error("Download failed");
    const copy = res.clone();
    const text = await res.text();
    if (cache) cache.put(ERUDA, copy).catch(() => {});
    return text;
  }

  function getEruda() {
    if (!erudaCode) {
      erudaCode = fetchEruda().catch(e => {
        erudaCode = null;
        throw e;
      });
    }
    return erudaCode;
  }

  getEruda().catch(() => {});

  const css = document.createElement("style");
  css.textContent = `
    #pv { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column;
      background: #212121; color: #fff; font-family: Roboto, system-ui, sans-serif;
      transform: translateY(100%); opacity: 0; visibility: hidden;
      transition: transform .32s cubic-bezier(.2,.8,.2,1), opacity .25s, top .3s, visibility 0s .32s; }
    #pv.open { transform: none; opacity: 1; visibility: visible;
      transition: transform .32s cubic-bezier(.2,.8,.2,1), opacity .25s, top .3s; }
    #pv.split { top: 50%; box-shadow: 0 -4px 20px #0008; }
    #pv header { display: flex; align-items: center; gap: 4px; padding: 8px 6px 8px 16px;
      background: #212121; flex: none; }
    #pv .pv-titles { flex: 1; min-width: 0; }
    #pv .pv-name { font-size: 19px; font-weight: 500; white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis; }
    #pv .pv-sub { font-size: 13px; color: #bbb; }
    #pv .pv-btn { width: 44px; height: 44px; border: 0; border-radius: 50%; background: transparent;
      color: #fff; display: grid; place-items: center; padding: 0;
      transition: transform .15s, background .2s, color .2s; -webkit-tap-highlight-color: transparent; }
    #pv .pv-btn:active { transform: scale(.85); background: #fff2; }
    #pv .pv-btn.on { color: #8aa4ff; background: #8aa4ff22; }
    #pv .pv-btn svg { width: 24px; height: 24px; fill: none; stroke: currentColor;
      stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    #pv .spin svg { animation: pv-spin .6s cubic-bezier(.4,0,.2,1); }
    @keyframes pv-spin { to { transform: rotate(360deg); } }
    #pv .pv-bar { height: 2px; flex: none; background: #8aa4ff; transform-origin: left;
      transform: scaleX(0); opacity: 0; }
    #pv .pv-bar.run { animation: pv-load .7s ease-out; }
    @keyframes pv-load { 0% { transform: scaleX(0); opacity: 1; }
      80% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(1); opacity: 0; } }
    #pv .pv-stage { flex: 1; position: relative; overflow: hidden; background: #333; }
    #pv iframe { position: absolute; border: 0; background: #fff; width: 100%; height: 100%;
      left: 0; top: 0; transform-origin: top left; transition: opacity .25s; }
    #pv .pv-shade { position: absolute; inset: 0; z-index: 2; visibility: hidden;
      background: #0000; transition: background .2s, visibility 0s .2s; }
    #pv .pv-shade.open { visibility: visible; background: #0003; transition: background .2s; }
    #pv .pv-menu { position: absolute; z-index: 3; top: 54px; right: 8px; width: 240px;
      max-height: calc(100% - 64px); overflow-y: auto; overflow-x: hidden; background: #fafafa;
      color: #222; border-radius: 10px; padding: 6px 0; box-shadow: 0 10px 30px #0007;
      transform-origin: top right; transform: scale(.6); opacity: 0; visibility: hidden;
      transition: transform .18s ease-in, opacity .18s, visibility 0s .18s; }
    #pv .pv-menu.open { transform: none; opacity: 1; visibility: visible;
      transition: transform .26s cubic-bezier(.2,1.25,.4,1), opacity .18s; }
    #pv .pv-item { display: flex; justify-content: space-between; align-items: center; width: 100%;
      border: 0; background: transparent; color: inherit; font: inherit; font-size: 16px;
      text-align: left; padding: 13px 20px; transition: background .2s; }
    #pv .pv-item:active { background: #0001; }
    #pv .pv-item:disabled { color: #bbb; }
    #pv .pv-menu.open .pv-item { animation: pv-item .25s ease-out backwards; }
    @keyframes pv-item { from { opacity: 0; transform: translateX(14px); } }
    #pv .pv-switch { width: 34px; height: 20px; border-radius: 10px; background: #bbb;
      position: relative; transition: background .2s; }
    #pv .pv-switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px;
      height: 16px; border-radius: 50%; background: #fff; transition: transform .2s; }
    #pv .pv-switch.on { background: #5b7cfa; }
    #pv .pv-switch.on::after { transform: translateX(14px); }
    #pv .pv-toast { position: absolute; z-index: 4; left: 16px; right: 16px; bottom: 20px;
      background: #111; color: #fff; border: 1px solid #8aa4ff; border-radius: 10px;
      padding: 12px 16px; font-size: 14px; opacity: 0; transform: translateY(16px);
      pointer-events: none; transition: opacity .25s, transform .25s; }
    #pv .pv-toast.open { opacity: 1; transform: none; }
    #pv .pv-res { position: absolute; inset: 0; z-index: 5; display: flex; align-items: center;
      justify-content: center; background: #0008; opacity: 0; visibility: hidden;
      transition: opacity .2s, visibility .2s; }
    #pv .pv-res.open { opacity: 1; visibility: visible; }
    #pv .pv-res-box { width: min(86vw, 340px); max-height: 90%; overflow-y: auto;
      background: #1f222a; border: 1px solid #343844; border-radius: 10px; padding: 16px 0 8px;
      transform: scale(.92); transition: transform .2s; }
    #pv .pv-res.open .pv-res-box { transform: none; }
    #pv .pv-res h3 { margin: 0 20px 8px; font-size: 18px; }
    #pv .pv-res label { display: flex; align-items: center; gap: 14px; padding: 11px 20px;
      font-size: 15px; }
    #pv .pv-res input { width: 18px; height: 18px; margin: 0; accent-color: #8aa4ff; }
    #pv .pv-res button { display: block; margin: 6px 12px 0 auto; padding: 10px 12px;
      background: none; border: 0; color: #8aa4ff; font-weight: bold; font-size: 14px; }
  `;
  document.head.append(css);

  const icon = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const pv = document.createElement("div");
  pv.id = "pv";
  pv.innerHTML = `
    <header>
      <div class="pv-titles"><div class="pv-name"></div><div class="pv-sub"></div></div>
      <button class="pv-btn" data-a="console" aria-label="Console">${icon("M3 5h18v14H3z M7 9l3 3-3 3 M12 15h5")}</button>
      <button class="pv-btn" data-a="refresh" aria-label="Refresh">${icon("M20 11a8 8 0 0 0-14-4.5L4 9 M4 4v5h5 M4 13a8 8 0 0 0 14 4.500L20 15 M20 20v-5h-5")}</button>
      <button class="pv-btn" data-a="menu" aria-label="Menu">${icon("M12 5h.01 M12 12h.01 M12 19h.01")}</button>
    </header>
    <div class="pv-bar"></div>
    <div class="pv-stage"></div>
    <div class="pv-shade"></div>
    <div class="pv-menu"></div>
    <div class="pv-toast"></div>
    <div class="pv-res">
      <div class="pv-res-box">
        <h3>Screen Resolution</h3>
        ${MODES.map((m, i) => `<label><input type="radio" name="pv-mode" value="${i}">${m.name}</label>`).join("")}
        <button type="button">CANCEL</button>
      </div>
    </div>`;
  document.body.append(pv);

  const q = s => pv.querySelector(s);
  const stage = q(".pv-stage"), menu = q(".pv-menu"), shade = q(".pv-shade"), popup = q(".pv-res");

  // ----- Saved settings -----
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(PREFS)) || {}; } catch (e) {}
  let zoom = prefs.zoom || 100, zooming = prefs.zooming !== false, consoleOn = !!prefs.consoleOn;
  let mode = prefs.mode ?? (Number(localStorage.getItem("latrom-resolution")) || 0);
  if (!MODES[mode]) mode = 0;
  let consoleData = prefs.console || {};
  let frame, pages = [], at = 0, toastTimer;
  pv.classList.toggle("split", !!prefs.split);
  q('[data-a="console"]').classList.toggle("on", consoleOn);

  function keep() {
    try {
      localStorage.setItem(PREFS, JSON.stringify({
        zoom, zooming, consoleOn, mode,
        split: pv.classList.contains("split"),
        console: consoleData
      }));
    } catch (e) {}
  }

  // ----- Files -----
  function resolve(from, ref) {
    if (!ref || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)) return null;
    let path = new URL(ref, "http://p/" + from).pathname.slice(1);
    try { path = decodeURIComponent(path); } catch (e) {}
    return Object.prototype.hasOwnProperty.call(project().files, path) ? path : null;
  }

  function dataURL(path) {
    const file = project().files[path];
    const bytes = typeof file === "string" ? new TextEncoder().encode(file) : file;
    let text = "";
    for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
    const type = MIME[path.split(".").pop().toLowerCase()] || "application/octet-stream";
    return `data:${type};base64,${btoa(text)}`;
  }

  const read = path => {
    const file = project().files[path];
    return typeof file === "string" ? file : new TextDecoder().decode(file);
  };

  const fixCSS = (text, from) => text.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (all, quote, ref) => {
    const path = resolve(from, ref);
    return path ? `url("${dataURL(path)}")` : all;
  });

  // ----- Runs inside the preview page -----
  function shim(data, start) {
    const send = msg => parent.postMessage({ pv: 1, ...msg }, "*");
    const makeStore = (items, changed) => {
      const has = k => Object.prototype.hasOwnProperty.call(items, k);
      return {
        getItem: k => has(k) ? items[k] : null,
        setItem: (k, v) => { items[k] = String(v); changed(); },
        removeItem: k => { delete items[k]; changed(); },
        clear: () => { for (const k in items) if (!k.startsWith("eruda")) delete items[k]; changed(); },
        key: i => Object.keys(items)[i] ?? null,
        get length() { return Object.keys(items).length; }
      };
    };
    const save = () => {
      const page = {}, tools = {};
      for (const k in data) (k.startsWith("eruda") ? tools : page)[k] = data[k];
      send({ type: "store", data: page, tools });
    };
    Object.defineProperty(window, "localStorage", { value: makeStore(data, save), configurable: true });
    Object.defineProperty(window, "sessionStorage", { value: makeStore({}, () => {}), configurable: true });

    const cookies = {};
    Object.defineProperty(document, "cookie", {
      configurable: true,
      get: () => Object.entries(cookies).map(([k, v]) => `${k}=${v}`).join("; "),
      set: text => {
        const pair = String(text).split(";")[0];
        const cut = pair.indexOf("=");
        if (cut > 0) cookies[pair.slice(0, cut).trim()] = pair.slice(cut + 1).trim();
      }
    });

    let zoom = start.zoom, zooming = start.zooming, open = start.console, gap = 0, from = 100;
    let ready = false, problem = "";

    // Remember messages logged before the console is ready
    const early = [];
    ["log", "info", "warn", "error", "debug"].forEach(name => {
      const original = console[name];
      console[name] = (...args) => {
        if (!ready) early.push([name, args]);
        original.apply(console, args);
      };
    });
    addEventListener("error", e => {
      if (!ready && e.message) early.push(["error", [e.message]]);
    });

    const apply = () => { if (document.body) document.body.style.zoom = zoom / 100; };
    const showConsole = () => {
      if (problem && open) send({ type: "fail", text: problem });
      if (!ready) return;
      open ? eruda.show() : eruda.hide();
    };

    const darkEdges = () => {
      const root = eruda._shadowRoot || (eruda._container && eruda._container.shadowRoot) || document.head;
      const style = document.createElement("style");
      style.textContent = ".eruda-dev-tools { border: 2px solid #212121 !important;" +
        " box-shadow: none !important; transition: none !important; box-sizing: border-box !important; }";
      root.appendChild(style);
    };

    const startConsole = code => {
      if (ready) return;
      try {
        const s = document.createElement("script");
        s.textContent = code;
        document.documentElement.append(s);
        eruda.init({
          tool: ["console", "elements", "network", "resources"],
          defaults: { displaySize: 55, transparency: 1, theme: "Light" }
        });
        if (eruda._entryBtn) eruda._entryBtn.hide();
        darkEdges();
        ready = true;
        const tool = eruda.get("console");
        early.splice(0).forEach(([name, args]) => tool[name](...args));
      } catch (e) {
        problem = "Console failed: " + e.message;
      }
      showConsole();
    };

    addEventListener("DOMContentLoaded", () => {
      apply();
      send({ type: "need" });
    });

    addEventListener("message", e => {
      if (e.source !== parent) return;
      if (e.data.type === "eruda") {
        open = e.data.open;
        startConsole(e.data.code);
      }
      if (e.data.type === "noeruda") {
        problem = "Console could not load. Check your internet, then press refresh.";
        showConsole();
      }
      if (e.data.type === "console") {
        open = e.data.on;
        if (open && !ready && !problem) send({ type: "fail", text: "Console is still loading..." });
        showConsole();
      }
      if (e.data.type === "zoom") { zoom = e.data.zoom; apply(); }
      if (e.data.type === "zooming") zooming = e.data.on;
    });

    const distance = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    addEventListener("touchstart", e => {
      if (e.touches.length === 2) { gap = distance(e.touches); from = zoom; }
    }, { passive: true });
    addEventListener("touchmove", e => {
      if (!zooming || !gap || e.touches.length !== 2) return;
      e.preventDefault();
      zoom = Math.round(Math.min(400, Math.max(50, from * distance(e.touches) / gap)));
      apply();
      send({ type: "zoomed", zoom });
    }, { passive: false });
    addEventListener("touchend", () => { gap = 0; });

    addEventListener("click", e => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented) return;
      const href = a.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        const to = document.getElementById(href.slice(1));
        if (to) to.scrollIntoView({ behavior: "smooth" });
      } else if (!/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) {
        e.preventDefault();
        send({ type: "go", href });
      }
    });
  }

  function build(page) {
    const doc = new DOMParser().parseFromString(read(page), "text/html");
    const safe = code => code.replace(/<\/script/gi, "<\\/script");

    doc.querySelectorAll('link[rel="stylesheet"][href]').forEach(link => {
      const path = resolve(page, link.getAttribute("href"));
      if (!path) return;
      const style = doc.createElement("style");
      style.textContent = fixCSS(read(path), path);
      link.replaceWith(style);
    });
    doc.querySelectorAll("style").forEach(s => { s.textContent = fixCSS(s.textContent, page); });
    doc.querySelectorAll("[style]").forEach(n => n.setAttribute("style", fixCSS(n.getAttribute("style"), page)));
    doc.querySelectorAll("img[src], video[src], audio[src], source[src]").forEach(n => {
      const path = resolve(page, n.getAttribute("src"));
      if (path) n.setAttribute("src", dataURL(path));
    });
    doc.querySelectorAll("script[src]").forEach(script => {
      const path = resolve(page, script.getAttribute("src"));
      if (!path) return;
      const later = script.hasAttribute("defer") || script.type === "module";
      script.removeAttribute("src");
      script.textContent = safe(read(path));
      if (later) doc.body.append(script);
    });

    const json = value => JSON.stringify(value).replace(/</g, "\\u003c");
    const data = { ...project().previewStorage, ...consoleData };
    const first = doc.createElement("script");
    first.textContent = `(${shim})(${json(data)}, ${json({ zoom, zooming, console: consoleOn })});`;
    doc.head.prepend(first);
    if (!doc.querySelector('meta[name="viewport"]')) {
      const meta = doc.createElement("meta");
      meta.name = "viewport";
      meta.content = "width=device-width, initial-scale=1";
      doc.head.prepend(meta);
    }
    return "<!DOCTYPE html>" + doc.documentElement.outerHTML;
  }

  const message = text => `<body style="font-family:sans-serif;padding:24px">${text}</body>`;

  // ----- Screen -----
  const title = () => { q(".pv-sub").textContent = `Preview · ${zoom}% Zoom`; };
  const tell = msg => frame && frame.contentWindow && frame.contentWindow.postMessage(msg, "*");

  function toast(text) {
    const box = q(".pv-toast");
    box.textContent = text;
    box.classList.add("open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove("open"), 3500);
  }

  function fit() {
    if (!frame) return;
    const { w, h } = MODES[mode];
    const sw = stage.clientWidth, sh = stage.clientHeight;
    if (!w || !sw || !sh) {
      Object.assign(frame.style, { width: "", height: "", left: "", top: "", transform: "" });
      return;
    }
    // Desktop Mode has no fixed height, so it fills the whole screen
    const scale = h ? Math.min(sw / w, sh / h, 1) : sw / w;
    const height = h || sh / scale;
    Object.assign(frame.style, {
      width: `${w}px`,
      height: `${height}px`,
      left: `${(sw - w * scale) / 2}px`,
      top: `${(sh - height * scale) / 2}px`,
      transform: `scale(${scale})`
    });
  }

  function load() {
    const bar = q(".pv-bar");
    bar.classList.remove("run");
    void bar.offsetWidth;
    bar.classList.add("run");

    const next = document.createElement("iframe");
    next.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups");
    next.srcdoc = pages.length ? build(pages[at]) : message("No HTML file in this project.");
    stage.innerHTML = "";
    stage.append(next);
    frame = next;
    fit();
    next.style.opacity = 0;
    next.onload = () => { next.style.opacity = 1; };
    title();
  }

  function start() {
    const p = project();
    const all = Object.keys(p.files).filter(f => /\.html?$/i.test(f));
    const page = /\.html?$/i.test(p.current || "") && all.includes(p.current) ? p.current
      : all.includes("index.html") ? "index.html" : all[0];
    pages = page ? [page] : [];
    at = 0;
    q(".pv-name").textContent = p.name;
    if (document.activeElement) document.activeElement.blur();
    pv.classList.add("open");
    load();
  }

  function exit() {
    showMenu(false);
    popup.classList.remove("open");
    pv.classList.remove("open");
    setTimeout(() => {
      if (!pv.classList.contains("open")) { stage.innerHTML = ""; frame = null; }
    }, 330);
  }

  // ----- Menu -----
  function showMenu(on) {
    if (on) mainMenu();
    menu.classList.toggle("open", on);
    shade.classList.toggle("open", on);
  }

  function item(text, run, i) {
    const b = document.createElement("button");
    b.className = "pv-item";
    b.textContent = text;
    b.style.animationDelay = `${i * 25}ms`;
    b.onclick = run;
    menu.append(b);
    return b;
  }

  function mainMenu() {
    menu.innerHTML = "";
    let i = 0;
    const add = (text, run) => item(text, run, i++);
    const close = run => () => { showMenu(false); run(); };

    add("Open in Browser...", close(() => {
      if (!pages.length) return;
      const html = build(pages[at]).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
      const wrap = `<meta name="viewport" content="width=device-width,initial-scale=1">` +
        `<iframe sandbox="allow-scripts allow-forms allow-modals" style="position:fixed;inset:0;width:100%;height:100%;border:0" srcdoc="${html}"></iframe>`;
      window.open(URL.createObjectURL(new Blob([wrap], { type: "text/html" })), "_blank");
    }));
    add("Back", close(() => { at--; load(); })).disabled = at <= 0;
    add("Forward", close(() => { at++; load(); })).disabled = at >= pages.length - 1;

    const toggle = add("Zooming", () => {
      zooming = !zooming;
      knob.classList.toggle("on", zooming);
      tell({ type: "zooming", on: zooming });
      keep();
    });
    const knob = document.createElement("span");
    knob.className = "pv-switch" + (zooming ? " on" : "");
    toggle.append(knob);

    add("Reset Zoom", close(() => { zoom = 100; tell({ type: "zoom", zoom }); title(); keep(); }));
    add("Screen Resolution", close(() => {
      popup.querySelectorAll("input")[mode].checked = true;
      popup.classList.add("open");
    }));
    add(pv.classList.contains("split") ? "Full view" : "Split view", close(() => {
      pv.classList.toggle("split");
      keep();
    }));
    add("Clear Cache", close(() => {
      project().previewStorage = {};
      save();
      load();
    }));
    add("Exit", exit);
  }

  // ----- Events -----
  shade.addEventListener("click", () => showMenu(false));

  popup.addEventListener("click", e => {
    if (e.target === popup || e.target.closest("button")) popup.classList.remove("open");
  });

  popup.addEventListener("change", e => {
    mode = Number(e.target.value);
    keep();
    fit();
    popup.classList.remove("open");
  });

  q("header").addEventListener("click", e => {
    const b = e.target.closest(".pv-btn");
    if (!b) return showMenu(false);
    const action = b.dataset.a;
    if (action === "menu") return showMenu(!menu.classList.contains("open"));
    showMenu(false);
    if (action === "console") {
      consoleOn = !consoleOn;
      b.classList.toggle("on", consoleOn);
      tell({ type: "console", on: consoleOn });
      keep();
    }
    if (action === "refresh") {
      b.classList.remove("spin");
      void b.offsetWidth;
      b.classList.add("spin");
      load();
    }
  });

  addEventListener("message", e => {
    if (!frame || e.source !== frame.contentWindow || !e.data || !e.data.pv) return;
    if (e.data.type === "need") {
      const target = frame.contentWindow;
      getEruda().then(
        code => target.postMessage({ type: "eruda", code, open: consoleOn }, "*"),
        () => target.postMessage({ type: "noeruda" }, "*")
      );
    }
    if (e.data.type === "store") {
      project().previewStorage = e.data.data;
      consoleData = e.data.tools;
      save();
      keep();
    }
    if (e.data.type === "zoomed") { zoom = e.data.zoom; title(); keep(); }
    if (e.data.type === "fail") toast(e.data.text);
    if (e.data.type === "go") {
      let path = resolve(pages[at], e.data.href);
      if (!path) path = resolve(pages[at], e.data.href.replace(/\/?$/, "/index.html"));
      if (path && /\.html?$/i.test(path)) {
        pages = [...pages.slice(0, at + 1), path];
        at++;
        load();
      }
    }
  });

  // Refit when the preview area changes size
  new ResizeObserver(fit).observe(stage);

  document.addEventListener("click", e => {
    if (!e.target.closest("#run")) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    start();
  }, true);
})();
// END OF PREVIEW
