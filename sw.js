// 電波なしで開くための保管係。FILES は 名前→中身の印。印が同じファイルは取り直さない
const FILES={"audio0.json": "89d211e9a77f", "audio1.json": "243d2fa37f87", "audio10.json": "204ef6b01228", "audio11.json": "1a025074b2e1", "audio12.json": "bf8395d2677a", "audio13.json": "833dc473d551", "audio14.json": "5213eacd3119", "audio15.json": "72e539c347f8", "audio16.json": "492ba577816b", "audio17.json": "3d44bc4d92d2", "audio18.json": "8e72d1329c75", "audio19.json": "ed10702d1e96", "audio2.json": "bca060f6dbb7", "audio20.json": "4be02c74a4bb", "audio21.json": "d7e87f39beff", "audio22.json": "40af6a4205f1", "audio23.json": "1aef6efa6e6c", "audio24.json": "11c5f86b4afd", "audio25.json": "411f1d2f4808", "audio26.json": "f5a1bfe24f98", "audio27.json": "f181f84ad345", "audio3.json": "9b128d519d54", "audio4.json": "f55114b79ca3", "audio5.json": "b8e865d10115", "audio6.json": "9bf29a24a60b", "audio7.json": "8a8d312e536d", "audio8.json": "7c45f18cf440", "audio9.json": "f02b4261bc43", "icon-180.png": "d35ecbc043f4", "icon-192.png": "e10acc767fa0", "icon-512.png": "07c73ce680f6", "index.html": "b987bcce28b3", "link0.json": "62896bb881e9", "link1.json": "01b99aab618e", "link2.json": "4d75f4b9927c", "link3.json": "f594d97b0862", "link4.json": "9ba3e5cf46fb", "manifest.webmanifest": "29a95253a38e", "my0.json": "b40b459f0d40", "my1.json": "b90e9a86774e", "my2.json": "0a5469740f54", "syn0.json": "36ef454fb1f3", "syn1.json": "ac9166d7df67", "syn2.json": "845ae9495964", "syn3.json": "dd8e8d82954c", "syn4.json": "ee0e71856fba", "syn5.json": "514f6f14e2c8", "syn6.json": "a093227f5441", "syn7.json": "c2013397a8a4", "text0.json": "0bc520d8815d", "text1.json": "5fadbbcc5d0e", "text2.json": "61e16798b275", "text3.json": "cca9dfac4994", "text4.json": "4eb74b52310a", "text5.json": "141670bc372f", "text6.json": "26a23d2ea5da"},NAME='akasheet';
const key=f=>new URL(f+'?v='+FILES[f],registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(NAME),all=Object.keys(FILES).length;let n=0,said=0;
  const say=async o=>{for(const w of await clients.matchAll({includeUncontrolled:true,type:'window'}))w.postMessage(o)};
  const q=Object.keys(FILES),need=[];for(const f of q)if(await c.match(key(f)))n++;else need.push(f);
  const one=async()=>{for(let f;f=need.shift();){const r=await fetch(key(f),{cache:'no-cache'});if(!r.ok)throw new Error(f);await c.put(key(f),r);n++;if(n<all&&Date.now()-said>300){said=Date.now();await say({n,all})}}};
  try{await Promise.all([one(),one(),one(),one()])}catch(x){await say({n:all,all,fail:true});throw x}
  await say({n:all,all});await skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(NAME),keep=new Set(Object.keys(FILES).map(key));for(const r of await c.keys())if(!keep.has(r.url))await c.delete(r);await clients.claim()})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(registration.scope))return;
  const f=u.pathname.slice(new URL(registration.scope).pathname.length)||'index.html';if(!FILES[f])return;
  e.respondWith((async()=>{const r=await (await caches.open(NAME)).match(key(f));return r||fetch(e.request)})());
});
