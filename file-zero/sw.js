/* الملف صفر — عامل الخدمة: بيجيب أحدث نسخة من النت دايماً، والكاش للأوفلاين بس */
const V='file0-v9',F=['./','index.html','cases.js','season.js','plus.js','gen.js','levels3d.js','scene3d.js','snd/ring.mp3','snd/steps.mp3','snd/door.mp3','snd/amb.mp3','snd/click.mp3','snd/paper.mp3','snd/find.mp3','snd/wrong.mp3','snd/stamp.mp3','snd/reveal.mp3','snd/heart.mp3','snd/drawer.mp3','snd/unlock.mp3','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin!==location.origin||q.headers.has('range')){return}
 e.respondWith(fetch(q,{cache:'no-store'}).then(r=>{if(r.ok&&r.status===200){const c=r.clone();caches.open(V).then(x=>x.put(q,c)).catch(()=>{})}return r})
 .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('index.html'):Response.error()))))});
