// ===== Latrom Auto Save =====
(() => {
  if (typeof RELEASES !== "undefined" && RELEASES[0] && RELEASES[0].changes[0]) {
    const type = RELEASES[0].changes[0][0];
    RELEASES[0].changes.push([type, "Editor", "Every change saves automatically"]);
  }

  let wait, dirty = false;

  function flush() {
    clearTimeout(wait);
    // Never save before your projects have loaded
    if (!dirty || !state.projects || !state.projects.length) return;
    dirty = false;
    saveNow();
  }

  function changed() {
    dirty = true;
    clearTimeout(wait);
    wait = setTimeout(flush, 300);
  }

  // Typing, paste, undo and redo
  cm.on("change", (editor, change) => {
    if (change.origin !== "setValue") changed();
  });

  // Buttons, popups, switches and inputs
  document.addEventListener("click", changed, true);
  document.addEventListener("input", changed, true);
  document.addEventListener("change", changed, true);

  // Leaving or closing the app
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });
  addEventListener("pagehide", flush);
})();
// END OF AUTOSAVE
