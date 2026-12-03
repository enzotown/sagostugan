/* Sagostugan — service worker. Cachas bara på https (se index.html). */
const CACHE = 'kotten-sagostugan-v11';
const ASSETS = ["sma-ljud.js", "app.js", "index.html", "kotten.js", "kotten/hej-utan.svg", "larare.html", "ljud/roster.txt",
  "manifest.webmanifest", "icon-180.png", "icon-512.png", "ljud/lines.js", "ljud/rosten.js",
  "ljud/sagostugan-01.mp3",
  "ljud/sagostugan-02.mp3",
  "ljud/sagostugan-03.mp3",
  "ljud/sagostugan-04.mp3",
  "ljud/sagostugan-05.mp3",
  "ljud/sagostugan-06.mp3",
  "ljud/sagostugan-07.mp3",
  "ljud/sagostugan-08.mp3",
  "ljud/sagostugan-09.mp3",
  "ljud/sagostugan-10.mp3",
  "ljud/sagostugan-11.mp3",
  "ljud/sagostugan-12.mp3",
  "ljud/sagostugan-13.mp3",
  "ljud/sagostugan-14.mp3",
  "ljud/sagostugan-15.mp3"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.location.origin)) return;
  e.respondWith(
    caches.match(r, { ignoreSearch: true }).then((hit) => hit || fetch(r).then((svar) => {
      if (svar && svar.status === 200) {
        const kopia = svar.clone();
        caches.open(CACHE).then((c) => c.put(r, kopia));
      }
      return svar;
    }).catch(() => caches.match('index.html')))
  );
});
