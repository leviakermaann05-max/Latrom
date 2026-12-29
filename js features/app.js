/* Latrom - installable app */
(() => {
  const add = (tag, attrs) => document.head.appendChild(Object.assign(document.createElement(tag), attrs));
  
  add("link", { rel: "manifest", href: "manifest.json" });
  add("link", { rel: "icon", type: "image/png", href: "icon.png" });
  add("link", { rel: "apple-touch-icon", href: "icon.png" });
  add("meta", { name: "theme-color", content: "#1f222a" });
  add("meta", { name: "apple-mobile-web-app-capable", content: "yes" });
  add("meta", { name: "apple-mobile-web-app-title", content: "Latrom" });
  
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  
  if (typeof RELEASES !== "undefined") {
    const type = RELEASES[0].changes[0][0];
    RELEASES[0].changes.push([type, "App", "Install Latrom on phones and computers"]);
    RELEASES[0].changes.push([type, "App", "New Latrom app icon"]);
  }
})();
// END OF APP
