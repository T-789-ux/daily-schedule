"use strict";
/* Keeps a copy of the app on the phone, so it opens without internet.
   Change VERSION whenever any file changes: phones fetch the new files in the background
   and use them the next time the app is opened. Saved schedules are not touched. */
const VERSION="2",BOX="daily-schedule-"+VERSION;
const FILES=["./","style.css","app.js","manifest.webmanifest","fonts/anuphan-thai.woff2","fonts/anuphan-latin.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
// Other apps on this address keep their own copies: only this app's old ones go
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("daily-schedule-")&&k!==BOX).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(BOX).then(c=>r.mode==="navigate"?c.match("./"):c.match(r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
