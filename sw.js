// Minimal service worker: lets browsers treat the page as an installable app.
// It does not cache anything, so the page always loads the latest version.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
