/* Latrom - popup animations without jumping */
(() => {
  const low = (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 4;
  const time = low ? ".18s" : ".26s";
  
  const SHEETS = `
    :host,.root,.layer{overflow:hidden;overflow:clip}
    .sheet{animation:sm-in ${time} ease-out backwards!important;overscroll-behavior:contain}
    .dim,.picker{animation:sm-fade ${time} ease-out backwards!important}
    .body,.list{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
    button{touch-action:manipulation;cursor:pointer}
    @keyframes sm-in{from{opacity:0;transform:translate3d(0,24px,0)}to{opacity:1;transform:translate3d(0,0,0)}}
    @keyframes sm-fade{from{opacity:0}to{opacity:1}}
    @media (prefers-reduced-motion:reduce){.sheet,.dim,.picker{animation:none!important}}
  `;
  
  function smooth(el) {
    const root = el.shadowRoot;
    if (!root || root.querySelector("style[data-smooth]")) return;
    const style = document.createElement("style");
    style.dataset.smooth = "";
    style.textContent = SHEETS;
    root.appendChild(style);
  }
  
  function scan(node) {
    if (node.nodeType !== 1) return;
    smooth(node);
    node.querySelectorAll("*").forEach(smooth);
  }
  
  /* give focus to a spot that is already on screen, so nothing scrolls */
  const realShow = HTMLDialogElement.prototype.showModal;
  HTMLDialogElement.prototype.showModal = function() {
    if (![...this.children].some(c => c.shadowRoot)) return realShow.call(this);
    scan(this);
    this.style.setProperty("overflow", "clip", "important");
    const spot = document.createElement("span");
    spot.tabIndex = -1;
    spot.setAttribute("autofocus", "");
    spot.style.cssText = "position:absolute;top:0;left:0;width:1px;height:1px;outline:none";
    this.prepend(spot);
    realShow.call(this);
    spot.focus({ preventScroll: true });
    this.scrollTop = 0;
  };
  
  scan(document.body);
  new MutationObserver(list => {
    list.forEach(m => m.addedNodes.forEach(scan));
  }).observe(document.body, { childList: true, subtree: true });
  
  if (typeof RELEASES !== "undefined") {
    RELEASES[0].changes.push([RELEASES[0].changes[0][0], "App", "Smoother popup animations"]);
  }
})();
// END OF SMOOTH
