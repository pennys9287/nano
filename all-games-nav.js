/* Small home link for every game. The page sets data-corner and data-top on this script. */
(function () {
  var script = document.currentScript;
  var corner = (script && script.getAttribute("data-corner")) || "left";
  var top = (script && script.getAttribute("data-top")) || "10";
  if (/^\d+(\.\d+)?$/.test(top)) top += "px";
  var inFolder = /\/davids-games\//.test(location.pathname);
  var style = document.createElement("style");
  style.textContent = [
    ".all-games-nav{position:fixed;z-index:100000;display:inline-flex;align-items:center;gap:6px;",
    "padding:7px 11px;border-radius:999px;background:#fff;color:#1a1630;",
    "font:700 14px/1 'Segoe UI',Tahoma,sans-serif;text-decoration:none;",
    "border:2px solid #1a1630;box-shadow:0 2px 10px rgba(0,0,0,.4);touch-action:manipulation;",
    "-webkit-tap-highlight-color:transparent;user-select:none;}",
    ".all-games-nav.left{left:10px;}",
    ".all-games-nav.right{right:10px;}",
    ".all-games-nav svg{width:16px;height:16px;display:block;flex:none;}"
  ].join("");
  var link = document.createElement("a");
  link.className = "all-games-nav " + (corner === "right" ? "right" : "left");
  link.href = inFolder ? "../" : "./";
  link.setAttribute("aria-label", "All Games");
  link.tabIndex = -1;
  link.style.top = "calc(" + top + " + env(safe-area-inset-top))";
  link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4.2 3.5 11h2.2v8.2h4.6v-5.1h3.4v5.1h4.6V11h2.2L12 4.2z"/></svg><span>All Games</span>';
  function keepGameKeys(event) {
    event.stopPropagation();
  }
  link.addEventListener("pointerdown", keepGameKeys);
  link.addEventListener("mousedown", keepGameKeys);
  link.addEventListener("touchstart", keepGameKeys);
  document.head.appendChild(style);
  if (document.body) document.body.appendChild(link);
  else document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(link); });
})();

/* GoatCounter visitor stats for every game that loads this script.
   Skipped on file: pages, and skipped if the page already has the GoatCounter snippet. */
(function () {
  if (location.protocol === "file:") return;
  if (document.querySelector("script[data-goatcounter]")) return;
  var gc = document.createElement("script");
  gc.async = true;
  gc.src = "//gc.zgo.at/count.js";
  gc.setAttribute("data-goatcounter", "https://mrprickles.goatcounter.com/count");
  (document.head || document.documentElement).appendChild(gc);
})();
