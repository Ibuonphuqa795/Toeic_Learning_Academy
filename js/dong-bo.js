// Đồng bộ tiến độ giữa các máy của cùng một người: đăng nhập Google (Firebase Auth), sổ nằm ở Firestore, mỗi tài khoản một tệp chỉ chủ nó mở được.
// Gọi thẳng REST nên không cần bộ mã Firebase. Cách tạo kho và luật bảo mật: docs/DONG-BO.md. Luật gộp: js/gop-may.js.
import {DB} from './cau-hinh.js';
const O='chuyentau.db',MO='chuyentau.dn',co=!!(DB.khoa&&DB.du);
const doc=(k,s=localStorage)=>{try{return JSON.parse(s.getItem(k))}catch(x){return null}},ghi=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(x){}};
const chuoi=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join('');
// Google trả người học về đúng trang này kèm thẻ ở sau dấu #. Lấy ra và xóa khỏi thanh địa chỉ ngay, trước khi phần điều hướng đọc tới.
let ve=null;if(co&&/(^#|&)(id_token|error)=/.test(location.hash)){ve=Object.fromEntries(new URLSearchParams(location.hash.slice(1)));history.replaceState(null,'',location.pathname+location.search+'#cai-dat')}

export function dongBo(c){const{$,e,ic,K,bao}=c,APP=c.APP||location.protocol=='file:';
let S=doc(O)||{},the=null,het=0,tt='',dang=false,hen=0,chon=null,duoc=null,ghep=null;
// S: rt thẻ gia hạn, uid, ten, thu (email), goc sổ lần đồng bộ trước, ban mốc của sổ trên mạng, luc giờ xong lần cuối, cu tài khoản dùng trước đó
const luuS=()=>ghi(O,S),vao=()=>!!S.rt,dai=()=>{const d=K.kho.d;return Object.keys(d.tu).length+Object.keys(d.cau).length>0};
class Loi extends Error{constructor(m,ma){super(m);this.ma=ma}}
async function goi(u,o={}){const r=await fetch(u,{...o,signal:AbortSignal.timeout?.(25000)});let j=null;try{j=await r.json()}catch(x){}if(!r.ok)throw new Loi(j?.error?.status||j?.error?.message||String(r.status),r.status);return j}
const gui=(u,b,o={})=>goi(u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b),...o});
async function layThe(){if(the&&Date.now()<het)return the;const rt=S.rt;let r;try{r=await goi(`${DB.goc.moi}token?key=${DB.khoa}`,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',refresh_token:rt})})}
  catch(x){if(x.ma==400||x.ma==403){thoat();throw new Loi('hetphien',401)}throw x}
  the=r.id_token;het=Date.now()+(+r.expires_in-120)*1e3;S.uid=r.user_id;if(r.refresh_token)S.rt=r.refresh_token;luuS();return the}
const cho=p=>`${DB.goc.kho}projects/${DB.du}/databases/(default)/documents/${p}`,co_=async()=>({authorization:'Bearer '+await layThe()});
// đăng xuất vẫn nhớ sổ gốc, để cùng tài khoản đó vào lại thì gộp đúng phần mới học
const roi=()=>S.uid?{cu:S.uid,cg:S.goc,cb:S.ban}:{cu:S.cu,cg:S.cg,cb:S.cb};
const thoat=()=>{S=roi();the=null;chon=null;ghep=null;luuS()};

/* ---------- đồng bộ ---------- */
const layXa=async mat=>{try{return await goi(cho('so/'+S.uid)+(mat?'?mask.fieldPaths=v':''),{headers:await co_()})}catch(x){if(x.ma==404)return null;throw x}};
async function chay(){await layThe();if(S.cu==S.uid&&S.cg&&!S.goc){S.goc=S.cg;S.ban=S.cb}delete S.cg;delete S.cb;
  for(let lan=0;lan<4;lan++){let moi=false,ra=K.xuat();let x=await layXa(1);
    if(x&&x.updateTime!==S.ban||!x&&S.goc){x=await layXa(0);if(x){const xa=await K.moMa(x.fields.d.stringValue);
        if(!S.goc&&dai()&&duoc!='gop'){if(duoc!='mang'){chon='mang';return've'}K.thay(xa);ra=K.xuat();moi=true}else{const r=K.gopXa(S.goc||'',xa);ra=r.ra;moi=r.moi}S.goc=JSON.stringify(xa);S.ban=x.updateTime;luuS()}
      else{S.goc='';S.ban=''}}
    else if(!x&&!S.goc&&S.cu&&S.cu!=S.uid&&dai()&&duoc!='gop'){if(duoc!='trang'){chon='trang';return've'}K.thay({});ra=K.xuat();moi=true}
    duoc=null;chon=null;
    if(!x||ra!==S.goc&&!K.giong(ra,S.goc)){const d=await K.dongMa(ra),q=new URLSearchParams(x?{'currentDocument.updateTime':x.updateTime}:{'currentDocument.exists':'false'}),b=JSON.stringify({fields:{d:{stringValue:d},v:{integerValue:'1'}}});
      try{const r=await goi(cho('so/'+S.uid)+'?'+q,{method:'PATCH',headers:{...await co_(),'content-type':'application/json'},body:b,keepalive:b.length<6e4&&document.hidden});S.ban=r.updateTime}
      catch(l){if(l.ma==409||l.ma==412||l.message=='FAILED_PRECONDITION'){await new Promise(z=>setTimeout(z,300+Math.random()*900));if(moi)c.veLai();continue}throw l}}
    S.goc=ra;S.cu=S.uid;S.luc=Date.now();luuS();if(moi)c.veLai();return'xong'}
  throw new Loi('ban',409)}
let lai=false;
async function chayMot(){if(!co||!vao())return;if(dang){lai=true;return}if(chon&&!duoc)return;clearTimeout(hen);hen=0;dang=true;tt='dang';veTT();
  try{const f=()=>{S={...S,...(doc(O)||{})};return vao()?chay():'xong'};tt=await(navigator.locks?navigator.locks.request('chuyentau-db',f):f())}
  catch(x){tt=x.message=='hetphien'?'het':x.ma==403?'cam':x.ma==429||x.message=='RESOURCE_EXHAUSTED'?'day':x.ma?'loi':'mang'}
  dang=false;veKhung();if(lai){lai=false;hoan(3000)}}
const hoan=(ms=12000)=>{if(!co||!vao())return;clearTimeout(hen);hen=setTimeout(chayMot,ms)};
if(co){addEventListener('so-luu',()=>{if(!dang)hoan();else lai=true});addEventListener('online',()=>hoan(500));
  document.addEventListener('visibilitychange',()=>{if(!vao())return;if(!document.hidden)hoan(300);else if(hen)chayMot()})}

/* ---------- đăng nhập ---------- */
async function nhanThe(r){S={rt:r.refreshToken,uid:r.localId,ten:String(r.displayName||r.fullName||'').slice(0,60),thu:String(r.email||'').slice(0,90),...roi()};the=r.idToken;het=Date.now()+(+r.expiresIn-120)*1e3;luuS();await chayMot()}
function vaoGoogle(){const st=chuoi(16),no=chuoi(16);ghi(MO,{st,no,t:Date.now()});location.assign(DB.goc.google+'?'+new URLSearchParams({client_id:DB.khach,redirect_uri:location.origin+location.pathname,response_type:'id_token',scope:'openid email profile',state:st,nonce:no,prompt:'select_account'}))}
async function xuLyVe(){if(!ve)return;const v=ve,g=doc(MO);ve=null;ghi(MO,null);if(v.error)return bao(v.error=='access_denied'?'Chưa đăng nhập.':'Google báo lỗi: '+v.error.slice(0,60));
  try{const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(v.id_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0))));if(!g||g.st!==v.state||g.no!==o.nonce)return bao('Lần đăng nhập này đã cũ, bấm lại nhé.');
    tt='dang';veTT();await nhanThe(await gui(`${DB.goc.dn}accounts:signInWithIdp?key=${DB.khoa}`,{postBody:new URLSearchParams({id_token:v.id_token,providerId:'google.com'}).toString(),requestUri:'http://localhost',returnSecureToken:true,returnIdpCredential:false}));if(tt=='xong')bao('Đã đăng nhập và đồng bộ')}
  catch(x){tt='';veKhung();bao(x.ma?'Chưa đăng nhập được. Tài khoản này có thể chưa được mở.':'Chưa đăng nhập được. Kiểm tra mạng rồi thử lại.')}}

/* ---------- mã ghép máy: máy đã đăng nhập cho máy khác vào cùng tài khoản bằng một mã dùng một lần, sống 10 phút ---------- */
// thẻ gia hạn được khóa bằng chính mã đó; trên mạng chỉ có dấu băm của mã làm tên và bản đã khóa
const CHU='23456789ABCDEFGHJKMNPQRSTUVWXYZ',b64=u=>btoa(String.fromCharCode(...u)),un=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
const bam=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),ten=async m=>[...await bam('ten:'+m)].map(x=>x.toString(16).padStart(2,'0')).join(''),khoa=async m=>crypto.subtle.importKey('raw',await bam('khoa:'+m),'AES-GCM',false,['encrypt','decrypt']);
async function taoMa(){let m='';while(m.length<10){const x=crypto.getRandomValues(new Uint8Array(1))[0];if(x<248)m+=CHU[x%31]}const iv=crypto.getRandomValues(new Uint8Array(12));await layThe();
  const k=await crypto.subtle.encrypt({name:'AES-GCM',iv},await khoa(m),new TextEncoder().encode(JSON.stringify({rt:S.rt,ten:S.ten,thu:S.thu}))),het=Date.now()+6e5;
  await goi(cho('ghep/'+await ten(m))+'?currentDocument.exists=false',{method:'PATCH',headers:{...await co_(),'content-type':'application/json'},body:JSON.stringify({fields:{d:{stringValue:b64(iv)+'.'+b64(new Uint8Array(k))},han:{timestampValue:new Date(het).toISOString()}}})});
  ghep={m,het};setTimeout(()=>{if(ghep?.m==m){boMa(m);ghep=null;veKhung()}},6e5)}
const boMa=async m=>fetch(cho('ghep/'+await ten(m))+'?key='+DB.khoa,{method:'DELETE'}).catch(()=>{});
async function dungMa(m){const r=await goi(cho('ghep/'+await ten(m))+'?key='+DB.khoa),[a,b]=r.fields.d.stringValue.split('.'),o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(a)},await khoa(m),un(b))));boMa(m);
  S={rt:o.rt,ten:o.ten,thu:o.thu,...roi()};the=null;luuS();await chayMot()}

/* ---------- khung trong bảng Cài đặt ---------- */
const luc=()=>{const p=Math.round((Date.now()-S.luc)/6e4);return!S.luc?'Chưa đồng bộ lần nào.':p<1?'Vừa đồng bộ xong.':p<60?`Đồng bộ ${p} phút trước.`:p<1440?`Đồng bộ ${Math.round(p/60)} giờ trước.`:`Đồng bộ ${Math.round(p/1440)} ngày trước.`};
const loiTT=()=>({dang:'Đang đồng bộ',mang:'Chưa có mạng. Có mạng lại thì tự đồng bộ tiếp.',loi:'Chưa đồng bộ được, lát nữa sẽ tự thử lại.',cam:'Kho trên mạng chưa nhận tài khoản này. Tiến độ vẫn còn trên máy.',day:'Kho trên mạng hết lượt hôm nay, mai tự chạy tiếp.'}[tt]||luc());
const veTT=()=>{const n=$('#dbtt');if(n)n.textContent=loiTT()};
const G='<svg class="gg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.500 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M47 24.500c0-1.600-.2-3.100-.4-4.500H24v9h12.900c-.6 3-2.200 5.500-4.800 7.200l7.700 6C44.400 38 47 31.800 47 24.500z"/><path fill="#FBBC05" d="M10.500 28.600c-.5-1.500-.8-3-.8-4.600s.3-3.100.8-4.600l-8-6.200C.900 16.500 0 20.100 0 24s.900 7.500 2.600 10.800z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>';
const nhap=`<label for="dbma">Mã ghép máy<input class="hop" id="dbma" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="14" placeholder="Ví dụ ABCDE-23456"></label><div class="nutnhom"><button class="nut p n" data-a="dbdung">Ghép máy này</button></div>`;
function noi(){if(chan)return'<h3>Đồng bộ nhiều máy</h3><p>Bộ cài này cũ quá nên chưa đồng bộ được. Tải bộ cài mới ở <a href="https://github.com/Ibuonphuqa795/Toeic_Learning_Academy/releases/latest" target="_blank" rel="noopener">trang tải về</a>, tiến độ trên máy vẫn còn.</p>';
  if(chon)return`<h3>Máy này đang có tiến độ riêng</h3><p>${chon=='mang'?`Tài khoản <b>${e(S.thu)}</b> cũng đã có tiến độ trên mạng. Nếu cả hai đều của em thì gộp lại. Nếu tiến độ trên máy này là của người khác thì chỉ lấy bản trên mạng, phần trên máy này sẽ mất.`:`Tiến độ trên máy này trước đây thuộc tài khoản khác. Em muốn mang nó vào <b>${e(S.thu)}</b>, hay bắt đầu sổ mới?`}</p><div class="nutnhom"><button class="nut n" data-a="dbgop">${chon=='mang'?'Gộp cả hai':'Mang vào'}</button><button class="nut p n" data-a="dbbo">${chon=='mang'?'Chỉ lấy bản trên mạng':'Bắt đầu sổ mới'}</button><button class="nut p n" data-a="dbra">Đăng xuất</button></div>`;
  if(vao())return`<h3>Đồng bộ nhiều máy</h3><p>${S.ten?`<b>${e(S.ten)}</b>, `:''}${e(S.thu)}<br><span class="mo" id="dbtt">${loiTT()}</span></p><p>Điện thoại, iPad hay máy khác chỉ cần đăng nhập cùng tài khoản này là tự đồng bộ. Riêng ứng dụng trên Mac và Windows thì ghép bằng mã, một lần cho mỗi máy.</p>${ghep?`<div class="dbghep"><b>${ghep.m.slice(0,5)}-${ghep.m.slice(5)}</b><p>Trên máy kia, mở <b>Cài đặt</b> (nút bánh răng), nhập mã này rồi bấm <b>Ghép máy này</b>. Mã dùng một lần, trong 10 phút. Đừng gửi cho người khác, ai có mã là vào được sổ của em.</p></div>`:''}<div class="nutnhom"><button class="nut n" data-a="dbngay">Đồng bộ ngay</button><button class="nut p n" data-a="dbtao">${ghep?'Tạo mã khác':'Lấy mã ghép máy'}</button><button class="nut p n" data-a="dbra">Đăng xuất</button></div>`;
  return`<h3>Đồng bộ nhiều máy</h3><p>${tt=='het'?'Phiên đăng nhập đã hết, vào lại nhé. ':''}Đăng nhập thì học trên điện thoại, mở iPad hay máy tính là thấy tiếp. Tiến độ đang có trên máy này được giữ.</p>${APP?'<p>Trong ứng dụng máy tính: trên trang web hoặc điện thoại đã đăng nhập, mở <b>Cài đặt</b> (nút bánh răng), bấm <b>Lấy mã ghép máy</b> rồi nhập mã vào đây. Chỉ làm một lần.</p>'+nhap:`<button class="nut p dbgg" data-a="dbvao">${G}Đăng nhập bằng Google</button><details class="dbmo"><summary>Google không cho đăng nhập ở đây? Dùng mã</summary>${nhap}</details>`}`}
const khung=()=>co?`<section class="phan" id="dbo">${noi()}</section>`:'',veNut=()=>{const n=$('#tknut');if(!n||!co)return;const t=(S.ten||S.thu||'?').trim(),v=vao(),can=v&&(!!chon||tt=='cam')||!v&&tt=='het';n.hidden=false;n.classList.toggle('vao',v);n.classList.toggle('can',can);
  n.innerHTML=v?`<i>${e([...t][0].toUpperCase())}</i><span>${e(t.split(/\s+/).pop().slice(0,12))}</span>`:`${ic('nguoi')}<span>Đăng nhập</span>`;n.setAttribute('aria-label',v?`Tài khoản ${t}${can?', cần xem lại':', đang đồng bộ nhiều máy'}`:'Đăng nhập để đồng bộ nhiều máy')},
veKhung=()=>{veNut();const n=$('#dbo');if(n&&document.activeElement?.id!='dbma')n.innerHTML=noi();else veTT()};
// bộ cài máy tính trước 1.34.0 không cho trang gọi ra mạng
let chan=false;if(co&&c.APP)fetch('data/ban.json').then(r=>{chan=!/googleapis/.test(r.headers.get('content-security-policy')||'');if(chan)veKhung()}).catch(()=>{});
const hoi=(n,s)=>{if(n.dataset.x)return true;n.dataset.x=1;n.textContent=s;return false};
const HD={dbvao:vaoGoogle,dbngay:()=>{chayMot()},dbgop:()=>{duoc='gop';chayMot()},dbbo:n=>{if(!hoi(n,'Bấm lần nữa để bỏ phần trên máy'))return;duoc=chon;chayMot()},
  dbra:n=>{if(!chon&&!hoi(n,'Bấm lần nữa để đăng xuất'))return;thoat();tt='';veKhung();bao('Đã đăng xuất. Tiến độ vẫn còn trên máy này.')},
  dbtao:async n=>{n.disabled=true;try{if(ghep)boMa(ghep.m);await taoMa()}catch(x){bao('Chưa tạo được mã. Kiểm tra mạng rồi thử lại.')}veKhung();$('.dbghep')?.scrollIntoView({block:'nearest'})},
  dbdung:async n=>{const o=$('#dbma'),m=o.value.toUpperCase().replace(/[^0-9A-Z]/g,'');if(m.length!=10)return bao('Mã có 10 chữ và số.');n.disabled=true;try{await dungMa(m);o.blur();veKhung();if(vao()&&tt=='xong')bao('Đã ghép và đồng bộ')}catch(x){n.disabled=false;bao(x.ma==404||x.ma==403?'Mã sai hoặc đã hết hạn. Lấy mã mới ở máy kia.':'Chưa ghép được. Kiểm tra mạng rồi thử lại.')}}};
return{co,khung,HD,batDau:()=>{if(!co)return;veNut();if(ve)xuLyVe();else if(vao())hoan(1500)}}}
