const CACHE='quickorder-v0.8.2';
const SHEET='https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
const CORE=['./','index.html','master.html','style.css','db.js','master.js','app.js','excel.js','history.js','edit.js','export.js','backup.js','pwa.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);try{const r=await fetch(SHEET,{mode:'no-cors'});if(r.ok||r.type==='opaque')await c.put(SHEET,r);}catch{} })()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('quickorder-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(r.url!==SHEET&&(u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope)))return;e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(r,{ignoreSearch:r.url!==SHEET});if(hit)return hit;try{const res=await fetch(r);if(r.url===SHEET&&(res.ok||res.type==='opaque'))await c.put(r,res.clone());return res;}catch(err){if(r.mode==='navigate')return await c.match('index.html');throw err;}})());});
