/* Fun Games I Made — offline cache with fresh HTML on each visit.
   This file is /nano/sw.js on GitHub Pages. Relative paths stay inside that folder.
   Browsers should revalidate this script (register with updateViaCache: "none"). */
const CACHE = "fun-games-v138";

const APP_FILES = [
  "./",
  "index.html",
  "game.html",
  "scroller.html",
  "ring-runner.html",
  "pachirisu-snake.html",
  "rhythm-tapper.html",
  "tile-slide.html",
  "critter-quest.html",
  "sky-boat-quest.html",
  "hero-quest.html",
  "foodie-cafe.html",
  "runway-stars.html",
  "snazzy-threads.html",
  "dragon-egg-island.html",
  "potion-academy.html",
  "unicorn-ranch.html",
  "pop-star-tour.html",
  "underwater-vet.html",
  "images/underwater-vet.jpg",
  "waterpark-builder.html",
  "images/waterpark-builder.jpg",
  "crystal-cave.html",
  "images/crystal-cave.jpg",
  "doorbell-dreams.html",
  "images/doorbell-dreams.jpg",
  "shop-hop-stars.html",
  "images/shop-hop-stars.jpg",
  "tinsel-and-toolbelts.html",
  "images/tinsel-and-toolbelts.jpg",
  "fuzzlympics.html",
  "images/fuzzlympics.jpg",
  "saucy-slices.html",
  "images/saucy-slices.jpg",
  "giant-pet-hotel.html",
  "images/giant-pet-hotel.jpg",
  "mermaid-hair-salon.html",
  "images/mermaid-hair-salon.jpg",
  "island-resort-boss.html",
  "images/island-resort-boss.jpg",
  "deep-sea-treasure-diver.html",
  "images/deep-sea-treasure-diver.jpg",
  "gingerbread-village.html",
  "images/gingerbread-village.jpg",
  "slither-snake.html",
  "images/slither-snake.jpg",
  "davids-games/game-idea-mixer.html",
  "images/game-idea-mixer.jpg",
  "bowling-alley-bonanza.html",
  "images/bowling-alley-bonanza.jpg",
  "lemonade-stand-empire.html",
  "images/lemonade-stand-empire.jpg",
  "davids-games/rabbid-super-mix.html",
  "images/rabbid-super-mix.jpg",
  "submarine-pizza-delivery.html",
  "images/submarine-pizza-delivery.jpg",
  "davids-games/secret-underground-base.html",
  "images/secret-underground-base.jpg",
  "davids-games/rabbid-mega-mech.html",
  "images/rabbid-mega-mech.jpg",
  "otter-waterslide-world.html",
  "images/otter-waterslide-world.jpg",
  "davids-games/rabbid-obstacle-tower.html",
  "images/rabbid-obstacle-tower.jpg",
  "davids-games/rabbid-toy-store-chaos.html",
  "images/rabbid-toy-store-chaos.jpg",
  "davids-games/star-rabbids-dark-light.html",
  "images/star-rabbids-dark-light.jpg",
  "axolotl-crystal-cave.html",
  "images/axolotl-crystal-cave.jpg",
  "neon-paint-splash.html",
  "images/neon-paint-splash.jpg",
  "cat-dance-battle.html",
  "images/cat-dance-battle.jpg",
  "giant-aquarium-builder.html",
  "images/giant-aquarium-builder.jpg",
  "crystal-clear-caves.html",
  "images/crystal-clear-caves.jpg",
  "stuffymania.html",
  "images/stuffymania.jpg",
  "twiffer.html",
  "images/twiffer.jpg",
  "davids-games/starship-space-battle-3d.html",
  "images/starship-space-battle-3d.jpg",
  "davids-games/galaxy-open-world-quest-3d.html",
  "images/galaxy-open-world-quest-3d.jpg",
  "davids-games/brick-legends-star-region-3d.html",
  "images/brick-legends-star-region-3d.jpg",
  "davids-games/unleash-power-dark-lord-3d.html",
  "images/unleash-power-dark-lord-3d.jpg",
  "davids-games/mr-bears-hero-galaxy-3d.html",
  "images/mr-bears-hero-galaxy-3d.jpg",
  "davids-games/mr-bears-honey-farm-3d.html",
  "images/mr-bears-honey-farm-3d.jpg",
  "davids-games/mr-bears-honey-mine-together.html",
  "images/mr-bears-honey-mine-together.jpg",
  "davids-games/mr-bears-cave-neighborhood-3d.html",
  "images/mr-bears-cave-neighborhood-3d.jpg",
  "davids-games/big-bear-adventure.html",
  "images/big-bear-adventure.jpg",
  "davids-games/brave-plunger-heroes.html",
  "images/brave-plunger-heroes.jpg",
  "davids-games/cloud-bakery-escape.html",
  "images/cloud-bakery-escape.jpg",
  "davids-games/mr-bears-small-family-cave-3d.html",
  "images/mr-bears-small-family-cave-3d.jpg",
  "davids-games/mr-bears-forest-adventure-3d.html",
  "images/mr-bears-forest-adventure-3d.jpg",
  "davids-games/mr-bears-snowy-rabbid-adventure-3d.html",
  "images/mr-bears-snowy-rabbid-adventure-3d.jpg",
  "davids-games/rabbid-midnight-dragon.html",
  "images/rabbid-midnight-dragon.jpg",
  "davids-games/kitty-robot-adventure-3d.html",
  "images/kitty-robot-adventure-3d.jpg",
  "davids-games/orange-cat-house-builder-3d.html",
  "images/orange-cat-house-builder-3d.jpg",
  "davids-games/mr-bears-pirate-treasure-island-3d.html",
  "images/mr-bears-pirate-treasure-island-3d.jpg",
  "davids-games/pokemon-friends-playtime.html",
  "images/pokemon-friends-playtime.jpg",
  "davids-games/mr-bears-log-racing-3d.html",
  "images/mr-bears-log-racing-3d.jpg",
  "davids-games/mr-bears-cave.html",
  "images/mr-bears-cave.jpg",
  "davids-games/progress-lavender-kitty.html",
  "images/progress-lavender-kitty.jpg",
  "davids-games/rabbid-castle-escape.html",
  "images/rabbid-castle-escape.jpg",
  "davids-games/rabbid-toilet-escape.html",
  "images/rabbid-toilet-escape.jpg",
  "davids-games/rabbid-adventure-battle.html",
  "images/rabbid-adventure-battle.jpg",
  "all-games-nav.js",
  "manifest.json",
  "favicon.ico",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-192.png",
  "icons/icon-maskable-512.png",
  "scroller/theme.ogg",
  "scroller/crash.ogg",
  "davids-games/rabbid-city.html",
  "davids-games/rabbid-battle-online.html",
  "davids-games/rabbid-movie-studio.html",
  "davids-games/rabbid-skeleton-cave.html",
  "davids-games/secret-code.html",
  "davids-games/breath-of-a-rabbid.html",
  "davids-games/palupa.html",
  "davids-games/sticky-game.html",
  "davids-games/rabbid-dino-ranch.html",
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
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(APP_FILES))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(activate());
});

async function activate() {
  const keys = await caches.keys();
  await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
  await self.clients.claim();
  const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  // Start the refresh, but do not wait for it. Waiting here deadlocks activation
  // because the new navigation needs this worker to finish activating.
  windows.forEach((client) => {
    client.navigate(client.url).catch(() => {});
  });
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  // PeerJS is bundled in Rabbid City. Its broker, STUN, and TURN calls go to
  // other sites (0.peerjs.com, stun.l.google.com, turn.peerjs.com). Leave those
  // to the browser so Play Together is not cached or rewritten.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return;

  // Videos stream with Range requests and answer 206 Partial Content. Leave them
  // to the browser so seeking and playback work and the big movie is not cached.
  if (url.pathname.endsWith(".mp4") || event.request.headers.has("range")) return;

  if (isHtmlRequest(event.request, url)) {
    event.respondWith(networkFirst(event.request));
    return;
  }

  event.respondWith(staleWhileRevalidate(event.request));
});

function isHtmlRequest(request, url) {
  if (request.mode === "navigate" || request.destination === "document") return true;
  const path = url.pathname;
  return path.endsWith(".html") || path.endsWith("/");
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request, { cache: "no-cache" });
    if (response && response.ok && response.type === "basic") {
      cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    if (request.mode === "navigate") {
      const home = await cache.match("index.html");
      if (home) return home;
    }
    throw err;
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  const refreshing = fetch(request)
    .then((response) => {
      if (response && response.ok && response.type === "basic") {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  if (cached) return cached;
  const response = await refreshing;
  if (response) return response;
  throw new Error("offline and not cached");
}
