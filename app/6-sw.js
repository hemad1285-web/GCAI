/* GCAI Academy Engine — service worker.
   Install is fail-closed: if any asset of the approved content cannot be cached,
   the install fails and the previous version keeps serving.
   v1 never deletes another cache (old-cache retirement is deliberately not part
   of this phase), so a bad update can never take the working copy away. */
'use strict';

var CACHE = 'gcai-engine-v1.0.0';
var MANIFEST = 'asset-manifest.json';

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    var res = await fetch(MANIFEST, { cache: 'no-store' });
    if (!res.ok) throw new Error('asset manifest unavailable');
    var list = await res.json();
    if (!Array.isArray(list) || !list.length) throw new Error('asset manifest empty');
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
