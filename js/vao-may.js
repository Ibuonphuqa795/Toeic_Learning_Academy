// Trang đăng nhập hộ ứng dụng máy tính (vao.html). Google không cho đăng nhập trong cửa sổ ứng dụng, nên ứng dụng mở trang này ở trình duyệt kèm một mã sau dấu #.
// Đăng nhập xong, thẻ được khóa bằng mã đó rồi gửi qua kho; chỉ ứng dụng đang giữ mã mới mở được. Trang không đụng tới sổ học trong trình duyệt này.
import {DB} from './cau-hinh.js';
import {goi,chuoi,docThe,doiThe,denGoogle,guiThe,G} from './ma-may.js';
const O='chuyentau.vaomay',o=document.getElementById('o'),e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const doc=()=>{try{return JSON.parse(sessionStorage.getItem(O))}catch(x){return null}},ghi=v=>{try{v?sessionStorage.setItem(O,JSON.stringify(v)):sessionStorage.removeItem(O)}catch(x){}};
const q=new URLSearchParams(location.hash.slice(1));history.replaceState(null,'',location.pathname+location.search);
const hien=(t,h)=>{o.innerHTML=`<h1>${t}</h1>${h}`;const n=document.getElementById('di');if(n)n.onclick=()=>di(n)};
const nut=t=>`<button id="di">${G}${t}</button>`;
const so=m=>`<p>Số này phải giống số đang hiện trong ứng dụng:</p><p class="so">${m.slice(0,4)}</p><p class="nho">Nếu em không vừa bấm đăng nhập trong ứng dụng, hoặc số khác nhau, thì đóng trang này lại.</p>`;
const cu=()=>hien('Trang này đã hết hạn','<p>Quay lại ứng dụng, bấm <b>Đăng nhập bằng Google</b> lần nữa nhé.</p>');
// Google chỉ trả về trang chính, rồi js/mo-dau.js chuyển tiếp sang đây. Trình duyệt còn giữ bản cũ của trang chính thì đợi nó tải bản mới xong đã.
async function doiBan(){const r=await navigator.serviceWorker?.getRegistration().catch(()=>null);if(!r)return;r.update().catch(()=>{});
  for(let i=0;i<40;i++){if(/state=may-/.test(await(await fetch('js/mo-dau.js')).text().catch(()=>'')))return;await new Promise(x=>setTimeout(x,1500))}}
async function di(n){const g=doc();if(!g||Date.now()-g.t>54e4)return cu();n.disabled=true;n.lastChild.textContent='Đang mở Google';
  try{await doiBan()}catch(x){n.disabled=false;n.lastChild.textContent='Chưa có mạng, bấm lại';return}
  g.st='may-'+chuoi(16);g.no=chuoi(16);ghi(g);denGoogle(DB,new URL('./',location.href).href,g.st,g.no)}
async function veTuGoogle(){const g=doc();if(!g||g.st!==q.get('state')||Date.now()-g.t>58e4)return cu();
  if(q.get('error'))return hien('Chưa đăng nhập',so(g.m)+nut('Đăng nhập bằng Google'));
  hien('Đang đăng nhập','<p>Đợi một chút nhé.</p>');
  try{if(docThe(q.get('id_token')).nonce!==g.no)return cu();const r=await doiThe(DB,q.get('id_token'));
    await guiThe(DB,g.m,r.idToken,{rt:r.refreshToken,ten:String(r.displayName||r.fullName||'').slice(0,60),thu:String(r.email||'').slice(0,90)});ghi(null);
    hien('Xong rồi',`<p>Ứng dụng đang vào sổ của <b>${e(r.email||'em')}</b>. Quay lại ứng dụng để học tiếp, trang này đóng được rồi.</p>`)}
  catch(x){hien('Chưa đăng nhập được','<p>Kiểm tra mạng rồi thử lại.</p>'+nut('Thử lại'))}}
if(q.get('m')){const m=q.get('m');if(/^[2-9A-HJKMNP-Z]{20}$/.test(m)){ghi({m,t:Date.now()});hien('Đăng nhập cho ứng dụng trên máy tính',so(m)+nut('Số giống nhau, đăng nhập bằng Google'))}else cu()}
else if(q.get('state'))veTuGoogle();
else{const g=doc();g&&Date.now()-g.t<54e4?hien('Đăng nhập cho ứng dụng trên máy tính',so(g.m)+nut('Số giống nhau, đăng nhập bằng Google')):cu()}
