// Bộ nhớ ngoại tuyến. Mọi tệp: có bản đã lưu thì dùng ngay, không hỏi mạng, nên mở ứng dụng là vào liền.
// Bản mới được tải trọn gói vào kho LOI mới ở phía sau, lần mở kế tiếp mới dùng, nên không bao giờ lẫn tệp cũ với tệp mới. Ba mã dưới đây do tools/tep.mjs ghi mỗi khi tệp thay đổi.
const LOI='loi-a727d91401',KHO='kho-944ffcfbbf',BAN='7193d2eaf93fff6d';
const NHA=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);// chạy thử trên máy mình thì luôn lấy tệp vừa sửa
const TIENG='tieng-1';// giọng thu sẵn: nghe tới đâu giữ tới đó, không mất khi có bản mới. Thu lại tệp cũ thì đổi số này
const nang=p=>/\/(audio|am|img|font|vendor|icon)\//.test(p);
// Có bản mới thì mã KHO đổi dù chỉ một tệp nặng khác đi. Tệp nào còn đúng mã sha256 trong data/ban.json thì chuyển từ kho cũ sang,
// tệp nào đổi thì tải lại, để người đã bấm "Tải hết về máy" vẫn học được khi mất mạng mà không phải tải lại từ đầu.
const maBam=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
const chuyenKho=async()=>{const cu=(await caches.keys()).filter(k=>/^kho-/.test(k)&&k!=KHO);if(!cu.length)return;const ban=await(await fetch('data/ban.json?v='+BAN,{cache:'no-cache'})).json();if(ban.so!=BAN)return;
  const moi=await caches.open(KHO),goc=registration.scope,ds=[];for(const k of cu){const c=await caches.open(k);for(const q of await c.keys())ds.push([c,q])}let i=0;
  await Promise.all([1,2,3,4].map(async()=>{while(i<ds.length){const[c,q]=ds[i++],f=decodeURI(q.url.slice(goc.length)),ma=ban.tep[f];if(!ma||await moi.match(q.url))continue;const r=await c.match(q);if(r&&await maBam(await r.clone().arrayBuffer())==ma)await moi.put(q.url,r);else try{const m=await fetch(f,{cache:'no-cache'});if(m.status==200)await moi.put(q.url,m)}catch(x){}}}))};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{await chuyenKho().catch(()=>{});const c=await caches.open(LOI),t=await(await fetch('data/tep.json',{cache:'no-cache'})).json();await Promise.all(t.loi.map(async f=>{const o=nang('/'+f)?await caches.open(KHO):c;if(o!=c&&await o.match(f))return;const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw Error(f);await o.put(f,r)}))})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(/^(loi|kho)-/.test(k)&&k!=LOI&&k!=KHO)await caches.delete(k);await clients.claim()})()));
// trình phát của Safari hỏi từng đoạn tệp nên phải cắt đúng đoạn từ bản đã lưu
const cat=async(r,h)=>{const m=/bytes=(\d*)-(\d*)/.exec(h);if(!m||r.status!=200)return r;const b=await r.arrayBuffer(),n=b.byteLength;let a=m[1]?+m[1]:n-+m[2],z=m[1]&&m[2]?+m[2]:n-1;z=Math.min(z,n-1);if(a>z||a<0)return new Response('',{status:416,headers:{'content-range':'bytes */'+n}});return new Response(b.slice(a,z+1),{status:206,headers:{'content-type':r.headers.get('content-type')||'application/octet-stream','content-length':String(z-a+1),'content-range':`bytes ${a}-${z}/${n}`,'accept-ranges':'bytes'}})};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||!u.href.startsWith(registration.scope)||/\/(vao|xem)\.html$/.test(u.pathname))return;const khoa=u.origin+u.pathname,h=q.headers.get('range');
  const giong=/\/tieng\//.test(u.pathname);
  if(giong||nang(u.pathname))e.respondWith((async()=>{const c=await caches.open(giong?TIENG:KHO);let r=await c.match(khoa);if(!r){r=await fetch(khoa);if(r.status==200)e.waitUntil(c.put(khoa,r.clone()).catch(()=>{}))}return h?cat(r,h):r})());
  else e.respondWith((async()=>{const c=await caches.open(LOI),k=q.mode=='navigate'?registration.scope+'index.html':khoa;if(!NHA&&!(q.mode=='navigate'&&u.search)){const r=await c.match(k);if(r)return r}
    const mang=fetch(q.mode=='navigate'?q:new Request(khoa,{cache:'no-cache'}));try{return await Promise.race([mang,new Promise((x,z)=>setTimeout(()=>z(1),4000))])}catch(x){return await c.match(k)||mang}})())});
