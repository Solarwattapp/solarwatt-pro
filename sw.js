/* SOLARWATT PRO — offline shell.
   Cache-first for the app itself, so it opens in a roof void with no signal.
   PDFs in /docs/ are network-first: a replaced manual shows the new revision
   while the phone is online, and the copy already opened still opens offline.
   Bump CACHE when you ship a new build; the old cache is dropped on activate. */
const CACHE = 'solarwatt-pro-v14';
const ASSETS = [
  './',
  './index.html',
  './kb.js',
  './art.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './brand/mark-brand-64.png',
  './brand/mark-brand-128.png',
  './brand/lockup-horizontal.png',
  './brand/lockup-horizontal-white.png'
];

self.addEventListener('install', function(e){
  e.waitUntil((async function(){
    const c = await caches.open(CACHE);
    await Promise.all(ASSETS.map(function(u){ return c.add(u).catch(function(){}); }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    const keys = await caches.keys();
    await Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function(e){
  const r = e.request;
  if(r.method !== 'GET') return;
  const u = new URL(r.url);
  if(u.origin !== self.location.origin) return;

  // documents: always try the network, fall back to whatever was opened before
  if(u.pathname.indexOf('/docs/') > -1){
    e.respondWith((async function(){
      try {
        const res = await fetch(r, { cache: 'no-store' });
        if(res && res.ok){ const copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(r, copy); }); }
        return res;
      } catch(err){
        const hit = await caches.match(r);
        if(hit) return hit;
        throw err;
      }
    })());
    return;
  }

  e.respondWith((async function(){
    const hit = await caches.match(r, { ignoreSearch: true });
    if(hit) return hit;
    try {
      const res = await fetch(r);
      const copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(r, copy); });
      return res;
    } catch(err){
      if(r.mode === 'navigate'){
        const shell = await caches.match('./index.html');
        if(shell) return shell;
      }
      throw err;
    }
  })());
});
