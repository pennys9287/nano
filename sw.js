/* Fun Games I Made — caches the hub and every game so it opens offline.
   Paths are relative to this worker, which lives at /nano/sw.js on GitHub Pages. */
const CACHE = "fun-games-v2";

const APP_FILES = [
  "./",
  "index.html",
  "game.html",
  "scroller.html",
  "ring-runner.html",
  "pachirisu-snake.html",
  "rhythm-tapper.html",
  "tile-slide.html",
  "manifest.json",
  "favicon.ico",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-192.png",
  "icons/icon-maskable-512.png",
  "scroller/theme.ogg",
  "scroller/crash.ogg",
  "davids-games/rabbid-tactics.html",
  "davids-games/rabbid-show.html",
  "davids-games/kitty-hawk.html",
  "davids-games/choo-choo.html",
  "davids-games/plunger-invasion.html",
  "davids-games/flying-boat.html",
  "davids-games/balloon-bandits.html",
  "davids-games/plunger-patrol.html",
  "davids-games/bunny-battle.html",
  "davids-games/pip-hop.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(APP_FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return;

  event.respondWith(fromCacheOrNetwork(event.request));
});

async function fromCacheOrNetwork(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === "basic") {
      cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    if (request.mode === "navigate") {
      const home = await cache.match("index.html");
      if (home) return home;
    }
    throw err;
  }
}
