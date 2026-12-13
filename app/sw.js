/* GCAI Academy Engine — service worker.
   Install is fail-closed: if any asset of the approved content cannot be cached,
   the install fails and the previous version keeps serving.
   v1 never deletes another cache (old-cache retirement is deliberately not part
   of this phase), so a bad update can never take the working copy away. */
'use strict';

var CACHE = 'gcai-engine-v1.0.0';
var PRECACHE = ["index.html", "app.css", "app.js", "content.json", "sw.js", "manifest.webmanifest", "1-icon-180.png", "8-icon-192.png", "9-icon-512.png", "img/15-s01.webp", "img/16-s02.webp", "img/17-s03.webp", "img/18-s04.webp", "img/19-s05.webp", "img/20-s06.webp", "img/21-s07.webp", "img/22-s08.webp", "img/23-s09.webp", "img/24-s10.webp", "img/25-s11.webp", "img/26-s12.webp", "img/27-s13.webp", "img/28-s14.webp", "img/29-s15.webp", "img/30-s16.webp", "img/31-s17.webp", "img/32-s18.webp", "img/33-s19.webp", "img/34-s20.webp", "img/35-s21.webp", "img/36-s22.webp", "img/37-s23.webp", "img/38-s24.webp", "img/39-s25.webp", "img/40-s26.webp", "img/41-s27.webp", "img/42-s28.webp", "img/43-s29.webp", "img/44-s30.webp", "img/45-s31.webp", "img/46-s32.webp", "img/47-s33.webp", "img/48-s34.webp", "img/49-s35.webp", "img/50-s36.webp", "img/51-s37.webp", "img/52-s38.webp", "img/53-s39.webp", "img/54-s40.webp", "img/55-s41.webp", "img/56-s42.webp", "img/57-s43.webp", "img/58-s44.webp", "img/59-s45.webp", "img/60-s46.webp", "img/61-s47.webp", "img/62-s48.webp", "img/63-s49.webp", "img/64-s50.webp", "img/65-s51.webp", "img/66-s52.webp", "img/67-s53.webp", "img/68-s54.webp", "img/69-s55.webp", "img/70-s56.webp", "img/71-s57.webp", "img/72-s58.webp", "img/73-s59.webp", "img/74-s60.webp", "img/75-s61.webp", "img/76-s62.webp", "img/77-s63.webp", "img/78-s64.webp", "img/79-s65.webp", "img/80-s66.webp", "img/81-s67.webp", "img/82-s68.webp", "img/83-s69.webp", "img/84-s70.webp", "img/85-s71.webp", "img/86-s72.webp", "img/87-s73.webp", "img/88-s74.webp", "img/89-s75.webp", "img/90-s76.webp", "img/91-s77.webp", "img/92-s78.webp", "img/93-s79.webp", "img/94-s80.webp", "img/95-s81.webp", "img/96-s82.webp", "img/97-s83.webp", "img/98-s84.webp", "img/99-s85.webp", "img/100-s86.webp", "img/101-s87.webp", "img/102-s88.webp"];

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    var list = PRECACHE;
    if (!Array.isArray(list) || !list.length) throw new Error('precache list empty');
    var cache = await caches.open(CACHE);
    for (var i = 0; i < list.length; i++) {
      var url = list[i];
      var r = await fetch(url, { cache: 'reload' });
      if (!r || !r.ok) throw new Error('asset failed: ' + url);
      await cache.put(url, r.clone());
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith((async function () {
    var cache = await caches.open(CACHE);
    var hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      var net = await fetch(req);
      if (net && net.ok) cache.put(req, net.clone());
      return net;
    } catch (err) {
      if (req.mode === 'navigate') {
        var idx = await cache.match('index.html');
        if (idx) return idx;
      }
      return new Response('offline', { status: 503, headers: { 'content-type': 'text/plain' } });
    }
  })());
});
