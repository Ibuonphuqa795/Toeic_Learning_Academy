// Trang xem tiến độ chỉ-đọc (xem.html).
// Tuyệt đối không import js/kho.js, không đọc/ghi chuyentau.v1 hay chuyentau.db, không bao giờ gửi PATCH/POST/DELETE lên so/.
import {DB} from './cau-hinh.js';
import {goi,chuoi,docThe,doiThe,denGoogle,G} from './ma-may.js';

const O='chuyentau.xem',MO='chuyentau.xem.dn';
const o=document.getElementById('o');
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt','"':'&quot;'}[c]));
const doc=(k,s=localStorage)=>{try{return JSON.parse(s.getItem(k))}catch(x){return null}};
const ghi=(k,v,s=localStorage)=>{try{v==null?s.removeItem(k):s.setItem(k,JSON.stringify(v))}catch(x){}};
const homNay=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const ngayTuSo=n=>{const d=new Date();return new Date((n+d.getTimezoneOffset()/1440)*864e5)};
const dinhNgay=n=>{const d=new Date(n*864e5);return `${d.getUTCDate()}/${d.getUTCMonth()+1}`};
const dinhGio=iso=>{if(!iso)return'Chưa rõ';const d=new Date(iso);if(Number.isNaN(d.getTime()))return iso;return d.toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'})};

const q=new URLSearchParams(location.hash.slice(1));
if(location.hash)history.replaceState(null,'',location.pathname+location.search);

ghi(O,null);// bỏ phiên xem cũ từng lưu lâu dài trên máy
let S=doc(O,sessionStorage)||{},idToken=null,het=0,lanTai=0,dangLay=null;
const luuS=()=>ghi(O,S,sessionStorage);
const co=!!(DB.khoa&&DB.du);

const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const ong=async(u,x)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(x)).arrayBuffer());
async function moMa(m){
  const s=String(m||'').replace(/\s+/g,''),l=s.slice(0,4);
  if(l!='CT1.'&&l!='CT0.')throw Error('Dữ liệu sổ không đúng định dạng CT1/CT0.');
  let u=un(s.slice(4));
  if(l=='CT1.'){
    if(typeof DecompressionStream=='undefined')throw Error('Trình duyệt này chưa hỗ trợ giải nén dữ liệu (DecompressionStream).');
    u=await ong(u,new DecompressionStream('deflate-raw'));
  }
  return JSON.parse(new TextDecoder().decode(u));
}

async function layThe(){
  if(idToken&&Date.now()<het)return idToken;
  if(!S.rt)throw Object.assign(Error('Chưa đăng nhập'),{ma:401});
  if(dangLay)return dangLay;
  const phien=S,p=(async()=>{
    let r;
    try{
      r=await goi(`${DB.goc.moi}token?key=${DB.khoa}`,{
        method:'POST',
        headers:{'content-type':'application/x-www-form-urlencoded'},
        body:new URLSearchParams({grant_type:'refresh_token',refresh_token:phien.rt})
      });
    }catch(x){
      if(S===phien&&(x.ma==400||x.ma==403)){xoaPhien();throw Object.assign(Error('Phiên đăng nhập đã hết, em đăng nhập lại nhé.'),{ma:401})}
      throw x;
    }
    if(S!==phien)throw Object.assign(Error('Phiên đăng nhập đã đổi'),{ma:401});
    idToken=r.id_token;
    het=Date.now()+(+r.expires_in-120)*1e3;
    if(r.refresh_token)S.rt=r.refresh_token;
    luuS();
    return idToken;
  })();
  dangLay=p;
  try{return await p}finally{if(dangLay===p)dangLay=null}
}

const xoaPhien=()=>{S={};idToken=null;het=0;dangLay=null;ghi(O,null,sessionStorage);ghi(MO,null,sessionStorage)};

function dauTrang(nut=''){
  const tk=S.thu?`<span class="nho">Người xem: <b>${e(S.thu)}</b></span>`:'';
  return `<div class="dau"><div><h1>Chuyến tàu của Quỳnh <span class="badge">Chỉ đọc</span></h1>${tk}</div>${nut?`<div class="nutnhom">${nut}</div>`:''}</div>`;
}

function veDangNhap(loi=''){
  lanTai++;
  o.innerHTML=`${dauTrang()}
    <p>Trang này chỉ <b>đọc</b> sổ học trên Firestore của tài khoản được cấp quyền trong <b>Firestore Rules</b>. Không bao giờ sửa hoặc ghi đè dữ liệu của người học.</p>
    ${loi?`<div class="loi">${e(loi)}</div>`:''}
    ${co?`<button class="ggnut" id="btnVao">${G}Đăng nhập bằng Google</button>`:'<div class="loi">Ứng dụng chưa cấu hình Firebase trong js/cau-hinh.js.</div>'}
    <p class="chan">Nếu chưa có quyền, em hãy nhờ người quản lý cấp quyền đọc đúng sổ cần xem.</p>`;
  const b=document.getElementById('btnVao');
  if(b)b.onclick=()=>{
    const st='xem-'+chuoi(16),no=chuoi(16);
    ghi(MO,{st,no,t:Date.now()},sessionStorage);
    denGoogle(DB,new URL('./',location.href).href,st,no);
  };
}

function veNhapUid(loi=''){
  lanTai++;
  o.innerHTML=`${dauTrang('<button class="phu" id="btnRa">Đăng xuất</button>')}
    <h2>Nhập UID của người học cần xem</h2>
    <p class="nho">Lấy UID tại Firebase Console → Authentication → Users → cột <b>User UID</b>. UID được giữ trong tab này đến khi em đăng xuất hoặc đóng tab.</p>
    ${loi?`<div class="loi">${e(loi)}</div>`:''}
    <form id="fUid">
      <label for="inUid">UID người học
        <input class="hop" id="inUid" required autocomplete="off" spellcheck="false" maxlength="128" placeholder="Ví dụ: AbCdEf123456..." value="${e(S.uidXem||'')}">
      </label>
      <div class="nutnhom" style="margin-top:14px">
        <button type="submit">Xem tiến độ</button>
      </div>
    </form>`;
  document.getElementById('btnRa').onclick=()=>{xoaPhien();veDangNhap()};
  document.getElementById('fUid').onsubmit=ev=>{
    ev.preventDefault();
    const uid=document.getElementById('inUid').value.trim();
    if(!/^[A-Za-z0-9_-]{6,128}$/.test(uid))return veNhapUid('UID không hợp lệ (chỉ gồm chữ, số, _ hoặc -, từ 6 đến 128 ký tự).');
    S.uidXem=uid;luuS();taiTienDo();
  };
}

function tinhChuoi(d,n){
  const ngay=d.ngay||{},giu=d.tc?.giu||{};
  let h=n,dem=0;
  if(!ngay[h])h--;
  while(ngay[h]||giu[h]){if(ngay[h])dem++;h--}
  return dem;
}

function veBaoCao(d,updateTime){
  const n=homNay();
  const ngay=d.ngay||{};
  const luotNay=+(ngay[n]||0);
  const tongNgay=Object.values(ngay).filter(v=>+v>0).length;
  const chuoiNgay=tinhChuoi(d,n);
  const mt=+(d.cd?.mt||0);
  const thiNgay=d.cd?.thi||'';

  // Từ vựng
  let tvHoc=0,tvVung=0,tvDenHan=0,tvSao=0;
  for(const v of Object.values(d.tu||{})){
    const b=+(v?.b||0);
    if(b>0){tvHoc++;if(b>=4)tvVung++;if(v.h<=n)tvDenHan++}
    if(v?.s)tvSao++;
  }

  // Câu sai & lý do sai (7 ngày qua)
  const LY_DO_TEN={tu:'Từ vựng',np:'Ngữ pháp',nghe:'Nghe chưa rõ',nham:'Đọc nhầm',gio:'Hết giờ',doan:'Đoán trúng'};
  const lyDo={tu:0,np:0,nghe:0,nham:0,gio:0,doan:0};
  let cauSai=0,cauDenHan=0;
  const trong7=t=>Number.isInteger(t)&&t>n-7&&t<=n;
  for(const c of Object.values(d.cau||{})){
    if(c?.k||c?.d===0){
      cauSai++;
      if(!c.k||c.h<=n)cauDenHan++;
      if(c.k&&['tu','np','nghe','nham','gio'].includes(c.l)&&trong7(c.lt))lyDo[c.l]++;
    }
    if(c?.d===1&&c?.u===1&&c?.k===1&&trong7(c.h-1))lyDo.doan++;
  }
  const maxLd=Math.max(1,...Object.values(lyDo));

  // 14 ngày gần nhất
  const cot14=[];
  for(let i=13;i>=0;i--){const k=n-i;cot14.push({k,v:+(ngay[k]||0),nay:i===0})}
  const max14=Math.max(1,...cot14.map(x=>x.v));

  // Đề thi thử: gộp d.de (kq) và d.thi
  const dsThi=[];
  for(const [k,v] of Object.entries(d.de||{})){
    if(v?.kq){
      const lc=+(v.kq.lc||0),rc=+(v.kq.rc||0);
      dsThi.push({t:+(v.kq.t||0),ten:`Đề ${k}`,lc,rc,tong:lc&&rc?lc+rc:0,kieu:v.kq.kieu||'ca'});
    }
  }
  for(const x of (Array.isArray(d.thi)?d.thi:[])){
    const lc=+(x.lc||0),rc=+(x.rc||0);
    dsThi.push({t:+(x.t||0),ten:x.ten||'Đề thi thử',lc,rc,tong:lc&&rc?lc+rc:0,kieu:'thi'});
  }
  dsThi.sort((a,b)=>b.t-a.t);

  const nut=`<button class="phu" id="btnTai">Làm mới</button><button class="phu" id="btnDoi">Đổi UID</button><button class="phu" id="btnRa">Đăng xuất</button>`;
  const thiMuc=mt?`<b>${mt}</b><span>Mục tiêu${thiNgay?' · '+e(thiNgay):''}</span>`:`<b>${e(thiNgay||'—')}</b><span>Ngày thi</span>`;

  o.innerHTML=`${dauTrang(nut)}
    <p class="nho" style="margin-bottom:14px">Đang xem UID: <span class="uid-chip">${e(S.uidXem)}</span><br>Đồng bộ lần cuối: <b>${e(dinhGio(updateTime))}</b></p>
    <div class="luoi">
      <div class="o"><b class="so">${chuoiNgay} ngày</b><span>Chuỗi học</span></div>
      <div class="o"><b class="so">${luotNay}</b><span>Lượt hôm nay</span></div>
      <div class="o"><b class="so">${tongNgay} ngày</b><span>Tổng ngày đã học</span></div>
      <div class="o">${thiMuc}</div>
    </div>

    <section class="phan">
      <h2>14 ngày gần nhất</h2>
      <div class="cot-ds">
        ${cot14.map(x=>{
          const h=x.v?Math.max(8,Math.round(x.v/max14*100)):3;
          const cls=x.nay?'nay':x.v?'co':'';
          return `<div class="cot" title="${dinhNgay(x.k)}: ${x.v} lượt"><em>${x.v||''}</em><i class="${cls}" style="height:${h}%"></i><small>${dinhNgay(x.k)}</small></div>`;
        }).join('')}
      </div>
    </section>

    <section class="phan">
      <h2>Từ vựng</h2>
      <div class="luoi" style="margin-bottom:0">
        <div class="o"><b class="so">${tvHoc}</b><span>Đã học</span></div>
        <div class="o"><b class="so">${tvVung}</b><span>Nhớ vững (hộp ≥ 4)</span></div>
        <div class="o"><b class="so">${tvDenHan}</b><span>Đến hạn hôm nay</span></div>
        <div class="o"><b class="so">${tvSao}</b><span>Đang gắn sao</span></div>
      </div>
    </section>

    <section class="phan">
      <h2>Câu sai &amp; lý do sai (7 ngày qua)</h2>
      <p class="nho" style="margin-bottom:10px">Đang trong sổ sai: <b>${cauSai}</b> câu · Đến hạn ôn hôm nay: <b>${cauDenHan}</b> câu</p>
      <div class="thanh-ds">
        ${Object.entries(LY_DO_TEN).map(([k,ten])=>{
          const v=lyDo[k],w=v?Math.max(4,Math.round(v/maxLd*100)):0;
          return `<div class="thanh"><span>${ten}</span><div class="nen"><i style="width:${w}%"></i></div><b class="so">${v}</b></div>`;
        }).join('')}
      </div>
    </section>

    <section class="phan">
      <h2>Đề thi thử (${dsThi.length})</h2>
      ${dsThi.length?`<div class="bang-wrap"><table>
        <thead><tr><th>Đề</th><th>Nghe (LC)</th><th>Đọc (RC)</th><th>Tổng</th><th>Ngày</th></tr></thead>
        <tbody>${dsThi.slice(0,25).map(x=>`<tr>
          <td>${e(x.ten)}</td>
          <td class="so">${x.lc||'—'}</td>
          <td class="so">${x.rc||'—'}</td>
          <td class="so"><b>${x.tong||'—'}</b></td>
          <td class="so">${x.t?e(new Date(x.t).toLocaleDateString('vi-VN')):'—'}</td>
        </tr>`).join('')}</tbody>
      </table></div>`:'<p class="nho">Chưa có bài thi thử nào được ghi nhận.</p>'}
    </section>

    <p class="chan">Chế độ chỉ đọc — mọi thao tác trên trang này không thể sửa sổ của người học.</p>`;

  document.getElementById('btnTai').onclick=()=>taiTienDo();
  document.getElementById('btnDoi').onclick=()=>veNhapUid();
  document.getElementById('btnRa').onclick=()=>{xoaPhien();veDangNhap()};
}

async function taiTienDo(){
  if(!S.uidXem)return veNhapUid();
  if(typeof S.uidXem!='string'||!/^[A-Za-z0-9_-]{6,128}$/.test(S.uidXem))return veNhapUid('UID không hợp lệ. Em kiểm tra lại nhé.');
  const uid=S.uidXem,lan=++lanTai;
  o.innerHTML=`${dauTrang('<button class="phu" id="btnDoi">Đổi UID</button><button class="phu" id="btnRa">Đăng xuất</button>')}<p class="nho">Đang tải sổ học…</p>`;
  document.getElementById('btnDoi').onclick=()=>veNhapUid();
  document.getElementById('btnRa').onclick=()=>{xoaPhien();veDangNhap()};
  try{
    const token=await layThe();
    if(lan!==lanTai)return;
    const url=`${DB.goc.kho}projects/${DB.du}/databases/(default)/documents/so/${encodeURIComponent(uid)}`;
    const r=await goi(url,{method:'GET',cache:'no-store',headers:{authorization:'Bearer '+token}});
    if(lan!==lanTai)return;
    const raw=r?.fields?.d?.stringValue;
    if(!raw)throw Error('Tệp sổ trên Firestore chưa có dữ liệu trường d.');
    const data=await moMa(raw);
    if(lan===lanTai)veBaoCao(data,r.updateTime);
  }catch(x){
    if(lan!==lanTai)return;
    if(x.ma==401){xoaPhien();return veDangNhap('Phiên đăng nhập đã hết, em đăng nhập lại nhé.')}
    if(x.ma==403)return veNhapUid('Em chưa có quyền đọc sổ này. Hãy nhờ người quản lý kiểm tra quyền.');
    if(x.ma==404)return veNhapUid('Chưa tìm thấy sổ học. Em kiểm tra UID và việc đồng bộ của người học nhé.');
    veNhapUid('Chưa tải được sổ học. Em kiểm tra mạng rồi thử lại nhé.');
  }
}

async function xuLyVe(){
  const g=doc(MO,sessionStorage);
  if(!g||g.st!==q.get('state')||!Number.isFinite(g.t)||Date.now()<g.t||Date.now()-g.t>58e4){
    if(S.rt)return S.uidXem?taiTienDo():veNhapUid();
    return veDangNhap('Lần đăng nhập này đã hết hạn, em bấm lại nhé.');
  }
  ghi(MO,null,sessionStorage);
  if(q.get('error'))return veDangNhap(q.get('error')=='access_denied'?'Em chưa đăng nhập.':'Chưa đăng nhập được bằng Google. Em thử lại nhé.');
  o.innerHTML=`${dauTrang()}<p class="nho">Đang xác thực đăng nhập…</p>`;
  try{
    const payload=docThe(q.get('id_token'));
    if(payload.nonce!==g.no)return veDangNhap('Mã xác thực không khớp, bấm đăng nhập lại.');
    const r=await doiThe(DB,q.get('id_token'));
    S={rt:r.refreshToken,uid:r.localId,thu:String(r.email||'').slice(0,90),ten:String(r.displayName||'').slice(0,60)};
    idToken=r.idToken;
    het=Date.now()+(+r.expiresIn-120)*1e3;
    luuS();
    S.uidXem?taiTienDo():veNhapUid();
  }catch(x){
    veDangNhap(x.ma?'Chưa đăng nhập được (mã '+x.ma+').':'Chưa đăng nhập được. Kiểm tra mạng rồi thử lại.');
  }
}

if(!co)veDangNhap();
else if(q.get('state')?.startsWith('xem-')||q.get('error'))xuLyVe();
else if(S.rt)S.uidXem?taiTienDo():veNhapUid();
else veDangNhap();
