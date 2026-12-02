self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // Presence of a fetch handler is enough for installation.
  // Requests continue through the network so the app stays current.
});
