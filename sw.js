// Jaringan lebih dulu (agar perubahan teks langsung tampil), cadangan dari simpanan saat sinyal lemah.
const C='natalama-v1',F=['./','index.html','teks.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 const net=fetch(r,{cache:'no-cache'}).then(async x=>{if(x.ok)await(await caches.open(C)).put(r,x.clone());return x});
 const simpan=()=>caches.match(r,{ignoreSearch:true});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(new Promise((ok,gagal)=>{
  const t=setTimeout(async()=>{const c=await simpan();if(c)ok(c)},3000);
  net.then(x=>{clearTimeout(t);ok(x)},async err=>{clearTimeout(t);const c=await simpan();c?ok(c):gagal(err)});
 }));
});
