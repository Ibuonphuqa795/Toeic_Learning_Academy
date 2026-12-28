// Đồng bộ tiến độ giữa các máy của cùng một người: đăng nhập Google (Firebase Auth), sổ nằm ở Firestore, mỗi tài khoản một tệp chỉ chủ nó mở được.
// Gọi thẳng REST nên không cần bộ mã Firebase. Cách tạo kho và luật bảo mật: docs/DONG-BO.md. Luật gộp: js/gop-may.js.
import {DB} from './cau-hinh.js';
import {Loi,goi,chuoi,taoSo,docThe,doiThe,denGoogle,guiThe,boThe,layThe as nhanMa,G} from './ma-may.js';
const O='chuyentau.db',MO='chuyentau.dn',co=!!(DB.khoa&&DB.du);
const doc=(k,s=localStorage)=>{try{return JSON.parse(s.getItem(k))}catch(x){return null}},ghi=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(x){}};
// Google trả người học về đúng trang này kèm thẻ ở sau dấu #. Lấy ra và xóa khỏi thanh địa chỉ ngay, trước khi phần điều hướng đọc tới.
let ve=null;if(co&&/(^#|&)(id_token|error)=/.test(location.hash)&&!/[#&]state=(?:may|xem)-/.test(location.hash)){ve=Object.fromEntries(new URLSearchParams(location.hash.slice(1)));history.replaceState(null,'',location.pathname+location.search+'#cai-dat')}

export function dongBo(c){const{$,e,ic,K,bao}=c,APP=c.APP||location.protocol=='file:';
let S=doc(O)||{},the=null,het=0,tt='',dang=false,hen=0,ghep=null;
// S: rt thẻ gia hạn, uid, ten, thu (email), goc sổ lần đồng bộ trước, ban mốc của sổ trên mạng, luc giờ xong lần cuối, cu tài khoản dùng trước đó
const luuS=()=>ghi(O,S),vao=()=>!!S.rt;
async function layThe(){if(the&&Date.now()<het)return the;const rt=S.rt;let r;try{r=await goi(`${DB.goc.moi}token?key=${DB.khoa}`,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',refresh_token:rt})})}
  catch(x){if(x.ma==400||x.ma==403){thoat();throw new Loi('hetphien',401)}throw x}
  the=r.id_token;het=Date.now()+(+r.expires_in-120)*1e3;S.uid=r.user_id;if(r.refresh_token)S.rt=r.refresh_token;luuS();return the}
const cho=p=>`${DB.goc.kho}projects/${DB.du}/databases/(default)/documents/${p}`,co_=async()=>({authorization:'Bearer '+await layThe()});
// đăng xuất vẫn nhớ sổ gốc, để cùng tài khoản đó vào lại thì gộp đúng phần mới học
const roi=()=>S.uid?{cu:S.uid,cg:S.goc,cb:S.ban}:{cu:S.cu,cg:S.cg,cb:S.cb};
const thoat=()=>{S=roi();the=null;ghep=null;luuS()};

/* ---------- đồng bộ ---------- */
const layXa=async mat=>{try{return await goi(cho('so/'+S.uid)+(mat?'?mask.fieldPaths=v':''),{headers:await co_()})}catch(x){if(x.ma==404)return null;throw x}};
// Mỗi tài khoản một sổ. Máy đang giữ sổ của tài khoản khác thì cất sổ đó lại trên máy (kể cả phần chưa kịp gửi lên), rồi mở sổ của tài khoản vừa vào.
// Phần học lúc máy chưa từng đăng nhập ai thì thuộc về tài khoản đăng nhập đầu tiên, và được cộng vào sổ của tài khoản đó.
function doiSo(){c.truocDoi?.();const k=O+'.'+S.cu,m=O+'.'+S.uid,g=JSON.stringify({ra:K.xuat(),goc:S.cg||'',ban:S.cb||''});localStorage.setItem(k,g);const n=doc(m);
  K.thay(n?JSON.parse(n.ra):{});S.goc=n?.goc||'';S.ban=n?.ban||'';S.cu=S.uid;delete S.cg;delete S.cb;luuS();ghi(m,null);c.veLai(true);bao('Đang dùng sổ của '+(S.thu||S.ten))}
async function chay(){await layThe();if(S.cu&&S.cu!=S.uid&&!S.goc)doiSo();if(S.cu==S.uid&&S.cg&&!S.goc){S.goc=S.cg;S.ban=S.cb}delete S.cg;delete S.cb;
  for(let lan=0;lan<4;lan++){let moi=false,ra=K.xuat();let x=await layXa(1);
    if(x&&x.updateTime!==S.ban||!x&&S.goc){x=await layXa(0);if(x){const xa=await K.moMa(x.fields.d.stringValue);
        const r=K.gopXa(S.goc||'',xa);ra=r.ra;moi=r.moi;S.goc=JSON.stringify(xa);S.ban=x.updateTime;luuS()}
      else{S.goc='';S.ban=''}}
    if(!x||ra!==S.goc&&!K.giong(ra,S.goc)){const d=await K.dongMa(ra),q=new URLSearchParams(x?{'currentDocument.updateTime':x.updateTime}:{'currentDocument.exists':'false'}),b=JSON.stringify({fields:{d:{stringValue:d},v:{integerValue:'1'}}});
      try{const r=await goi(cho('so/'+S.uid)+'?'+q,{method:'PATCH',headers:{...await co_(),'content-type':'application/json'},body:b,keepalive:b.length<6e4&&document.hidden});S.ban=r.updateTime}
      catch(l){if(l.ma==409||l.ma==412||l.message=='FAILED_PRECONDITION'){await new Promise(z=>setTimeout(z,300+Math.random()*900));if(moi)c.veLai();continue}throw l}}
    S.goc=ra;S.cu=S.uid;S.luc=Date.now();luuS();if(moi)c.veLai();return'xong'}
  throw new Loi('ban',409)}
let lai=false;
async function chayMot(){if(!co||!vao())return;if(dang){lai=true;return}clearTimeout(hen);hen=0;dang=true;tt='dang';veTT();
  try{const f=()=>{const r=S.rt;S=doc(O)||S;if(S.rt!==r)the=null;return vao()?chay():'xong'};tt=await(navigator.locks?navigator.locks.request('chuyentau-db',f):f())}
  catch(x){tt=x.message=='hetphien'?'het':x.ma==403?'cam':x.ma==429||x.message=='RESOURCE_EXHAUSTED'?'day':x.ma?'loi':'mang'}
  dang=false;veKhung();if(tt=='xong')c.xong?.();if(lai){lai=false;hoan(3000)}}
const hoan=(ms=12000)=>{if(!co||!vao())return;clearTimeout(hen);hen=setTimeout(chayMot,ms)};
if(co){addEventListener('so-luu',()=>{if(!dang)hoan();else lai=true});addEventListener('online',()=>hoan(500));
  document.addEventListener('visibilitychange',()=>{if(!vao())return;if(!document.hidden)hoan(300);else if(hen)chayMot()})}

/* ---------- đăng nhập ---------- */
async function nhanThe(r){S={rt:r.refreshToken,uid:r.localId,ten:String(r.displayName||r.fullName||'').slice(0,60),thu:String(r.email||'').slice(0,90),...roi()};the=r.idToken;het=Date.now()+(+r.expiresIn-120)*1e3;luuS();await chayMot()}
function vaoGoogle(){const st=chuoi(16),no=chuoi(16);ghi(MO,{st,no,t:Date.now()});denGoogle(DB,location.origin+location.pathname,st,no)}
async function xuLyVe(){if(!ve)return;const v=ve,g=doc(MO);ve=null;ghi(MO,null);if(v.error)return bao(v.error=='access_denied'?'Chưa đăng nhập.':'Google báo lỗi: '+v.error.slice(0,60));
  try{const o=docThe(v.id_token);if(!g||g.st!==v.state||g.no!==o.nonce)return bao('Lần đăng nhập này đã cũ, bấm lại nhé.');
    tt='dang';veTT();await nhanThe(await doiThe(DB,v.id_token));if(tt=='xong')bao('Đã đăng nhập và đồng bộ')}
  catch(x){tt='';veKhung();bao(x.ma?'Chưa đăng nhập được. Tài khoản này có thể chưa được mở.':'Chưa đăng nhập được. Kiểm tra mạng rồi thử lại.')}}

/* ---------- mã ghép máy: máy đã đăng nhập cho máy khác vào cùng tài khoản bằng một mã dùng một lần, sống 10 phút ---------- */
async function taoMa(){const m=taoSo(10);await layThe();const het=await guiThe(DB,m,the,{rt:S.rt,ten:S.ten,thu:S.thu});ghep={m,het};setTimeout(()=>{if(ghep?.m==m){boMa(m);ghep=null;veKhung()}},6e5)}
const boMa=m=>boThe(DB,m);
async function dungMa(m,con){const o=await nhanMa(DB,m);if(con&&!con())return false;S={rt:o.rt,ten:o.ten,thu:o.thu,...roi()};the=null;luuS();await chayMot();return true}

/* ---------- ứng dụng máy tính: đăng nhập ở trình duyệt, xem js/vao-may.js. Ứng dụng giữ mã và hỏi kho tới khi thẻ được gửi sang ---------- */
let doi=null,hoiHen=0;
function moMay(){if(!doi)doi={m:taoSo(20),het:Date.now()+6e5};open(`${DB.trang}vao.html?v=1#m=${doi.m}`,'_blank','noopener');veKhung();hoiMay()}
function thoiMay(){clearTimeout(hoiHen);doi=null;veKhung()}
async function hoiMay(){clearTimeout(hoiHen);const d=doi;if(!d||d.ban)return;if(Date.now()>d.het){thoiMay();return bao('Chưa thấy đăng nhập xong. Bấm lại nhé.')}d.ban=true;
  try{if(!await dungMa(d.m,()=>doi==d))return;doi=null;veKhung();if(tt=='xong')bao('Đã đăng nhập và đồng bộ');return}catch(x){}d.ban=false;if(doi==d)hoiHen=setTimeout(hoiMay,2500)}
if(APP)for(const s of['focus','visibilitychange'])addEventListener(s,()=>{if(doi&&!document.hidden)hoiMay()},true);

/* ---------- khung trong bảng Cài đặt ---------- */
const luc=()=>{const p=Math.round((Date.now()-S.luc)/6e4);return!S.luc?'Chưa đồng bộ lần nào.':p<1?'Vừa đồng bộ xong.':p<60?`Đồng bộ ${p} phút trước.`:p<1440?`Đồng bộ ${Math.round(p/60)} giờ trước.`:`Đồng bộ ${Math.round(p/1440)} ngày trước.`};
const loiTT=()=>({dang:'Đang đồng bộ',mang:'Chưa có mạng. Có mạng lại thì tự đồng bộ tiếp.',loi:'Chưa đồng bộ được, lát nữa sẽ tự thử lại.',cam:'Kho trên mạng chưa nhận tài khoản này. Tiến độ vẫn còn trên máy.',day:'Kho trên mạng hết lượt hôm nay, mai tự chạy tiếp.'}[tt]||luc());
// sổ đang được lưu lên tài khoản; đăng nhập rồi nhưng lâu không lên được thì không tính
const yen=()=>vao()&&!!S.luc&&Date.now()-S.luc<14*864e5&&tt!='cam';
const veTT=()=>{const n=$('#dbtt');if(n)n.textContent=loiTT();c.doiLuu?.()};
const nhap=`<label for="dbma">Mã ghép máy<input class="hop" id="dbma" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="14" placeholder="Ví dụ ABCDE-23456"></label><div class="nutnhom"><button class="nut p n" data-a="dbdung">Ghép máy này</button></div>`;
function noi(){if(chan)return'<h3>Đồng bộ nhiều máy</h3><p>Bộ cài này cũ quá nên chưa đồng bộ được. Tải bộ cài mới ở <a href="https://github.com/Ibuonphuqa795/Toeic_Learning_Academy/releases/latest" target="_blank" rel="noopener">trang tải về</a>, tiến độ trên máy vẫn còn.</p>';
  if(vao())return`<h3>Đồng bộ nhiều máy</h3><p>${S.ten?`<b>${e(S.ten)}</b>, `:''}${e(S.thu)}<br><span class="mo" id="dbtt">${loiTT()}</span></p><p>Điện thoại, iPad hay máy khác chỉ cần đăng nhập cùng tài khoản này là tự đồng bộ. Máy nào Google không cho đăng nhập thì ghép bằng mã.</p>${ghep?`<div class="dbghep"><b>${ghep.m.slice(0,5)}-${ghep.m.slice(5)}</b><p>Trên máy kia, mở <b>Cài đặt</b> (nút bánh răng), nhập mã này rồi bấm <b>Ghép máy này</b>. Mã dùng một lần, trong 10 phút. Đừng gửi cho người khác, ai có mã là vào được sổ của em.</p></div>`:''}<div class="nutnhom"><button class="nut n" data-a="dbngay">Đồng bộ ngay</button><button class="nut p n" data-a="dbtao">${ghep?'Tạo mã khác':'Lấy mã ghép máy'}</button><button class="nut p n" data-a="dbra">Đăng xuất</button></div>`;
  return`<h3>Đồng bộ nhiều máy</h3><p>${tt=='het'?'Phiên đăng nhập đã hết, vào lại nhé. ':''}Đăng nhập thì học trên điện thoại, mở iPad hay máy tính là thấy tiếp. Tiến độ đang có trên máy này được giữ.</p>${APP?(doi?`<div class="dbghep"><b>${doi.m.slice(0,4)}</b><p>Trình duyệt vừa mở ra. Số ở đó giống số này thì đăng nhập bằng Google, xong quay lại đây là vào luôn.</p></div><div class="nutnhom"><button class="nut p n" data-a="dbmay">Mở lại trình duyệt</button><button class="nut p n" data-a="dbthoi">Thôi</button></div>`:`<button class="nut p dbgg" data-a="dbmay">${G}Đăng nhập bằng Google</button><p class="mo">Trình duyệt sẽ mở ra để em đăng nhập.</p>`)+`<details class="dbmo"><summary>Không mở được trình duyệt? Dùng mã</summary><p>Trên trang web hoặc điện thoại đã đăng nhập, mở <b>Cài đặt</b> (nút bánh răng), bấm <b>Lấy mã ghép máy</b> rồi nhập mã vào đây.</p>${nhap}</details>`:`<button class="nut p dbgg" data-a="dbvao">${G}Đăng nhập bằng Google</button><details class="dbmo"><summary>Google không cho đăng nhập ở đây? Dùng mã</summary>${nhap}</details>`}`}
const khung=()=>co?`<section class="phan" id="dbo">${noi()}</section>`:'',veNut=()=>{const n=$('#tknut');if(!n||!co)return;const t=(S.ten||S.thu||'?').trim(),v=vao(),can=v&&tt=='cam'||!v&&tt=='het';n.hidden=false;n.classList.toggle('vao',v);n.classList.toggle('can',can);
  n.innerHTML=v?`<i>${e([...t][0].toUpperCase())}</i><span>${e(t.split(/\s+/).pop().slice(0,12))}</span>`:`${ic('nguoi')}<span>Đăng nhập</span>`;n.setAttribute('aria-label',v?`Tài khoản ${t}${can?', cần xem lại':', đang đồng bộ nhiều máy'}`:'Đăng nhập để đồng bộ nhiều máy')},
veKhung=()=>{veNut();const n=$('#dbo');if(n&&document.activeElement?.id!='dbma')n.innerHTML=noi();veTT()};
// bộ cài máy tính trước 1.34.0 không cho trang gọi ra mạng
let chan=false;if(co&&c.APP)fetch('data/ban.json').then(r=>{chan=!/googleapis/.test(r.headers.get('content-security-policy')||'');if(chan)veKhung()}).catch(()=>{});
const hoi=(n,s)=>{if(n.dataset.x)return true;n.dataset.x=1;n.textContent=s;return false};
const HD={dbvao:vaoGoogle,dbmay:moMay,dbthoi:thoiMay,dbngay:()=>{chayMot()},
  dbra:n=>{if(!hoi(n,'Bấm lần nữa để đăng xuất'))return;thoat();tt='';veKhung();bao('Đã đăng xuất. Tiến độ vẫn còn trên máy này.')},
  dbtao:async n=>{n.disabled=true;try{if(ghep)boMa(ghep.m);await taoMa()}catch(x){bao('Chưa tạo được mã. Kiểm tra mạng rồi thử lại.')}veKhung();$('.dbghep')?.scrollIntoView({block:'nearest'})},
  dbdung:async n=>{const o=$('#dbma'),m=o.value.toUpperCase().replace(/[^0-9A-Z]/g,'');if(m.length!=10)return bao('Mã có 10 chữ và số.');n.disabled=true;try{await dungMa(m);o.blur();veKhung();if(vao()&&tt=='xong')bao('Đã ghép và đồng bộ')}catch(x){n.disabled=false;bao(x.ma==404||x.ma==403?'Mã sai hoặc đã hết hạn. Lấy mã mới ở máy kia.':'Chưa ghép được. Kiểm tra mạng rồi thử lại.')}}};
// sổ ở máy này có chắc là sổ mới nhất không: chưa đăng nhập thì chỉ có sổ này, đăng nhập rồi thì phải vừa đồng bộ xong
return{co,khung,HD,moi:()=>!co||!vao()||Date.now()-(S.luc||0)<6e5,yen:()=>!!co&&yen(),batDau:()=>{if(!co)return;veNut();if(ve)xuLyVe();else if(vao())hoan(1500)}}}
