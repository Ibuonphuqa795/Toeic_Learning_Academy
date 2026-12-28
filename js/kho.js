import {gopGhi,gopTrang,gonGhi,gopMay} from './gop-may.js';
// Sổ hành trình: lưu trong trình duyệt của máy đang dùng, có mã sao lưu để mang sang máy khác.
const K='chuyentau.v1',rong=()=>({tu:{},bai:{},cau:{},thi:[],drive:{},ngay:{},viec:{},chep:{},de:{},nd:[],tai:{},gc:{},gs:{},cu:{},thu:{},tc:{ngay:{},kl:{},ve:0,giu:{},tieu:0,ch:{},do:{},mac:{x:'',c:''},an:0},gn:{t:'',s:0},cd:{giong:0,am:1,to:60,dan:1,nh:2,ton:50,hinh:0,phut:40,thi:'',mt:0}});
const mo=s=>{const r=rong(),d={...r,...JSON.parse(s||'{}')};d.tc={...r.tc,...d.tc,do:{...(d.tc?.do||{})},mac:{...r.tc.mac,...(d.tc?.mac||{})},an:d.tc?.an||0};return d};
let D=rong(),luuDuoc=true,goc='';/* goc: bản đang nằm trong bộ nhớ trình duyệt mà tab này biết */try{const s=localStorage.getItem(K);if(s){D=mo(s);goc=s}}catch(e){luuDuoc=false}
// Ứng dụng có thể đang mở ở hai tab. Trước khi ghi, gộp phần tab kia vừa ghi vào sổ của tab này: chỗ nào chỉ một bên đổi thì lấy bên đó,
// hai bên cùng đổi thì giữ bên đang ghi, riêng số đếm trong ngày thì cộng lại. g bản gốc chung, m sổ tab này (sửa tại chỗ), k bản tab kia
const laVat=x=>!!x&&typeof x=='object'&&!Array.isArray(x),nhu=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b);
export function gop(g,m,k,cong){for(const x of new Set([...Object.keys(m),...Object.keys(k)])){const a=g[x],b=m[x],c=k[x];
  if(cong&&x!='n'&&typeof b=='number'&&typeof c=='number'){m[x]=Math.max(0,b+c-(a||0));continue}
  if((x=='ngay'||x=='viec'&&b?.n==c?.n)&&laVat(b)&&laVat(c)){gop(laVat(a)&&a.n==b.n?a:{},b,c,1);continue}// hai bên đếm ra cùng một số vẫn phải cộng
  if(nhu(b,c)||!nhu(b,a)&&nhu(c,a))continue;
  if(x=='gn'){m[x]=gopGhi(a,b,c)||{t:'',s:0};continue}
  if(nhu(b,a)){if(c===undefined)delete m[x];else m[x]=c}
  else if((x=='thi'||x=='nd')&&Array.isArray(b)&&Array.isArray(c))m[x]=[...b,...c.filter(y=>!b.some(z=>z.t==y.t))].sort((y,z)=>y.t-z.t);
  else if(x=='viec'&&laVat(b)&&laVat(c)&&b.n!=c.n){if((c.n||0)>(b.n||0))m[x]=c}
  else if(laVat(b)&&laVat(c)&&x!='dang'&&x!='kq')gop(laVat(a)?a:{},b,c)}return m}
const nhan=s=>{if(s&&s!==goc)try{gop(mo(goc),D,mo(s));goc=s}catch(e){}};
export const luu=de=>{try{if(de!==true)nhan(localStorage.getItem(K));const s=JSON.stringify(D);localStorage.setItem(K,s);goc=s;luuDuoc=true;dispatchEvent(new Event('so-luu'))}catch(e){luuDuoc=false}return luuDuoc};
const xemLai=()=>{try{nhan(localStorage.getItem(K))}catch(e){}};
addEventListener('storage',e=>{if(e.key==K)xemLai()});// tin báo có thể tới trễ và mang bản cũ, nên luôn đọc lại sổ hiện tại
document.addEventListener('visibilitychange',()=>{if(!document.hidden)xemLai()});
export const kho={get d(){return D},get ok(){return luuDuoc}};
export const homNay=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const CACH=[0,1,2,4,8,16,32];// số ngày chờ của mỗi hộp nhớ
export const tu=(b,i)=>D.tu[b+'.'+i];
export const daHoc=(b,i)=>(tu(b,i)?.b||0)>0;
// lần đầu học xong: đúng ngay thì vào hộp 2, có sai thì hộp 1
export function hoc(b,i,sai){const k=b+'.'+i,o=D.tu[k]||{b:0};if(sai)o.b=o.b>3?2:1;else o.b=Math.max(o.b,2);o.h=homNay()+(sai?1:CACH[o.b]);if(sai)o.x=(o.x||0)+1;delete o.l;D.tu[k]=o;nhip();luu()}
// lọc nhanh: đã biết thì vào hộp 3, hẹn rải từ 4 đến 10 ngày để không dồn về một ngày; chưa biết thì ghi l để lần lọc sau hỏi từ khác trước
export function loc(b,i,biet){const k=b+'.'+i,o=D.tu[k]||{b:0};if(biet){o.b=Math.max(o.b,3);o.h=homNay()+CACH[3]+Math.floor(Math.random()*7);delete o.l}else o.l=1;D.tu[k]=o;nhip();luu()}
export function on(b,i,dung){viec('on');const k=b+'.'+i,o=D.tu[k]||{b:1};if(dung)o.b=Math.min(6,o.b+1);else{o.b=o.b>3?2:1;o.x=(o.x||0)+1}o.h=homNay()+(dung?CACH[o.b]:1);/* quên một từ từng nhớ lâu thì mai hỏi lại, nhớ ra thì được nghỉ dài hơn từ mới */D.tu[k]=o;nhip();luu()}
// gặp từ lạ trong bài đọc, đưa thẳng vào lịch ôn từ ngày mai
export function them(b,i){const k=b+'.'+i,o=D.tu[k]||{b:0};if(o.b)return;o.b=1;o.h=homNay()+1;delete o.l;D.tu[k]=o;nhip();luu()}
export function sao(b,i){const k=b+'.'+i,o=D.tu[k]||{b:0};o.s=o.s?0:1;if(!o.s&&!o.b&&!o.l)delete D.tu[k];else D.tu[k]=o;luu();return!!o.s}
export const denHan=()=>{const n=homNay();return Object.entries(D.tu).filter(([,o])=>o.b>0&&o.h<=n).sort((a,b)=>a[1].b-b[1].b||a[1].h-b[1].h).map(([k])=>k.split('.').map(Number))};
// những từ vừa học hoặc vừa đưa vào lịch ôn trong hôm nay, suy từ hộp nhớ và ngày hẹn nên không phải lưu gì thêm: [chủ đề, thứ tự, số lần quên]
export const vuaHoc=()=>{const n=homNay();return Object.entries(D.tu).filter(([,o])=>o.b==1&&o.h==n+1||o.b==2&&o.h==n+2).map(([k,o])=>[...k.split('.').map(Number),o.x||0])};
export const nhip=(n=1)=>{const h=homNay();D.ngay[h]=(D.ngay[h]||0)+n};
export function thuong(n){if(!n)return;const h=homNay();D.tc.ngay[h]=(D.tc.ngay[h]||0)+n;luu()}
export const chuoi=()=>{let h=homNay(),n=0;if(!D.ngay[h])h--;while(D.ngay[h]||D.tc.giu[h]){if(D.ngay[h])n++;h--}return n};
// vé giữ chuỗi: những ngày lỡ nghỉ ngay trước hôm nay được bù bằng vé, chỉ khi đủ vé nối lại được với chuỗi cũ. Trả về số vé vừa dùng
export function giuChuoi(){const L=[];let h=homNay()-1;while(!D.ngay[h]&&!D.tc.giu[h]&&L.length<=D.tc.ve)L.push(h--);if(!L.length||L.length>D.tc.ve||!D.ngay[h]&&!D.tc.giu[h])return 0;for(const x of L)D.tc.giu[x]=1;D.tc.ve-=L.length;luu();return L.length}
// nhầm trong trò chơi rồi xin ôn lại: hẹn ngày mai, lùi một hộp nhớ chứ không về lại từ đầu
export function mai(b,i){const k=b+'.'+i,o=D.tu[k]||{b:0};o.b=Math.max(1,o.b-1);o.h=homNay()+1;o.x=(o.x||0)+1;delete o.l;D.tu[k]=o}
// Câu sai vào sổ và được hỏi lại: hôm sau, rồi 3 ngày, rồi 7 ngày. Đúng đủ ba lần thì rời sổ, sai lại thì làm lại từ đầu.
const LAI=[0,1,3,7];
// c: đáp án đã chọn khi sai, để biết hay dính kiểu bẫy nào
const LY_DO=['tu','np','nghe','nham','gio'];
export function cau(id,dung,c,doan){const o=D.cau[id]||{n:0};o.n++;o.d=dung?1:0;delete o.u;
  if(!dung){if(c!=null)o.c=c;else delete o.c;o.k=1;o.h=homNay()+1}
  else if(doan){o.u=1;delete o.c;o.k=1;o.h=homNay()+1}
  else if(o.k&&o.h<=homNay()){if(++o.k>3){delete o.k;delete o.h;delete o.c}else o.h=homNay()+LAI[o.k]}
  if(!o.k){delete o.l;delete o.lt}D.cau[id]=o;nhip();luu()}
export function datLyDo(id,ma){xemLai();const o=D.cau[id];if(!o?.k||ma!=null&&!LY_DO.includes(ma))return;if(ma==null||o.l===ma){delete o.l;delete o.lt}else{o.l=ma;o.lt=homNay()}luu()}
export const lyDoCua=id=>LY_DO.includes(D.cau[id]?.l)?D.cau[id].l:'';
export function tongLyDo(songay=7){const n=homNay(),r={tu:0,np:0,nghe:0,nham:0,gio:0,doan:0,tong:0},trong=t=>Number.isInteger(t)&&t>n-songay&&t<=n;
  for(const o of Object.values(D.cau)){if(o.k&&LY_DO.includes(o.l)&&trong(o.lt)){r[o.l]++;r.tong++}if(o.d===1&&o.u===1&&o.k===1&&trong(o.h-1))r.doan++}return r}
export const saiHan=()=>{const n=homNay();return Object.entries(D.cau).filter(([,o])=>o.k).map(([id,o])=>({id,k:o.k,h:o.h,den:o.h<=n}))};
// đếm việc đã làm trong ngày cho trang Hôm nay
export function viec(k,n=1){const h=homNay();if(D.viec.n!=h)D.viec={n:h};D.viec[k]=(D.viec[k]||0)+n}
export const viecNay=()=>D.viec.n==homNay()?D.viec:{};
// bản cũ chưa có sổ câu sai: đưa các câu đang sai vào sổ, hẹn ngay hôm nay
for(const o of Object.values(D.cau))if(o.d===0&&!o.k){o.k=1;o.h=homNay()}
// giấy ghi chú. nen: chữ trong sổ lúc ô ghi khớp với sổ lần cuối; sổ đã đổi từ đó thì gộp từng trang theo dòng. Trả về chữ đang nằm trong sổ
export function ghiChu(t,nen){xemLai();const o=D.gn??={t:'',s:0},r=o.t===nen?gonGhi(t):gopTrang(nen,t,o.t);if(r!==o.t)D.gn={t:r,s:Math.max(Date.now(),(o.s||0)+1)};return luu()?D.gn.t:null}
// mã sao lưu
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const ong=async(u,x)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(x)).arrayBuffer());
export const maSaoLuu=()=>dongMa(JSON.stringify(D));
export async function dongMa(s){const u=new TextEncoder().encode(s);try{return'CT1.'+b64(await ong(u,new CompressionStream('deflate-raw')))}catch(e){return'CT0.'+b64(u)}}
export async function napMa(m){D=sach(await moMa(m));luu(true)}
export async function moMa(m){m=m.replace(/\s+/g,'');const l=m.slice(0,4);if(l!='CT1.'&&l!='CT0.')throw Error('Mã phải bắt đầu bằng CT1 hoặc CT0');let u=un(m.slice(4));if(l=='CT1.')u=await ong(u,new DecompressionStream('deflate-raw'));return JSON.parse(new TextDecoder().decode(u))}
function sach(o){const vat=x=>x&&typeof x=='object'&&!Array.isArray(x)?x:{},N=v=>Number.isFinite(+v)?+v:0;const s=rong();// chỉ nhận đúng kiểu dữ liệu đã biết
  for(const[k,v]of Object.entries(vat(o.tu)))if(/^\d+\.\d+$/.test(k))s.tu[k]={b:Math.max(0,Math.min(6,N(v.b))),h:N(v.h),x:N(v.x),s:N(v.s),...(N(v.l)?{l:1}:{})};
  for(const[k,v]of Object.entries(vat(o.bai)))if(/^\d+$/.test(k))s.bai[k]={toa:N(v.toa)};
  for(const[k,v]of Object.entries(vat(o.cau)))if(/^(p\d|dn|ht|dc)-[\d.-]+$/.test(k)&&v&&typeof v=='object'&&!Array.isArray(v)){const d=N(v.d)?1:0,u=v.u===1&&d&&v.k===1&&Number.isSafeInteger(v.h)&&v.h>0,a={n:N(v.n),d,...(!u&&[0,1,2,3].includes(v.c)?{c:v.c}:{}),...(N(v.k)>0?{k:Math.min(3,N(v.k)),h:N(v.h)}:d?{}:{k:1,h:homNay()})};if(u)a.u=1;if(a.k&&LY_DO.includes(v.l)&&Number.isSafeInteger(v.lt)&&v.lt>=0&&v.lt<=homNay()+1){a.l=v.l;a.lt=v.lt}s.cau[k]=a}
  for(const k of Object.keys(vat(o.chep)))if(/^[pt]\d+[\d.-]*$/.test(k))s.chep[k]=1;
  for(const[k,v]of Object.entries(vat(o.ngay)))if(/^\d+$/.test(k))s.ngay[k]=N(v);
  if(Array.isArray(o.thi))s.thi=o.thi.slice(-40).map(x=>({t:N(x.t),lc:N(x.lc),rc:N(x.rc),dl:N(x.dl),tl:N(x.tl),dr:N(x.dr),tr:N(x.tr),ten:String(x.ten||'').slice(0,60)}));
  if(typeof o.gn?.t=='string'&&N(o.gn.s)>0)s.gn={t:gonGhi(o.gn.t),s:N(o.gn.s)};
  if(Array.isArray(o.nd))s.nd=o.nd.slice(-80).map(x=>({t:N(x?.t),p:N(x?.p)==6?6:7,q:N(x?.q),s:N(x?.s),d:N(x?.d)})).filter(x=>x.q>0&&x.s>0);
  for(const[k,v]of Object.entries(vat(o.gc)))if(/^(ngan|vua|dai|p5)$/.test(k)&&Array.isArray(v)&&N(v[1])>0)s.gc[k]=[Math.max(0,Math.min(N(v[0]),N(v[1]))),N(v[1])];
  for(const k of Object.keys(vat(o.gs)))if(/^(\d+\.\d+|p5-\d+)$/.test(k))s.gs[k]=1;
  for(const[k,v]of Object.entries(vat(o.cu)))if(/^\d{1,2}\.\d{1,3}$/.test(k)&&N(v)>0)s.cu[k]=N(v)>1?2:1;
  for(const[k,v]of Object.entries(vat(o.thu)))if(/^[a-z]{2,6}\d{0,2}$/.test(k)&&N(v?.n)>0)s.thu[k]={n:N(v.n),m:N(v.m)?1:0,...(N(v.s)>0?{s:N(v.s)}:{})};
  {const t=vat(o.tc),so=(x,r,m=1e6)=>Object.fromEntries(Object.entries(vat(x)).filter(([k])=>r.test(k)).map(([k,v])=>[k,Math.max(0,Math.min(m,N(v)))])),DO=/^(no|hoa|mu|kinh|khan|vuong)$/,do_=so(t.do,DO,1),mc=vat(t.mac),giuMac=v=>typeof v=='string'&&DO.test(v)&&do_[v]?v:'';s.tc={ngay:so(t.ngay,/^\d+$/),kl:so(t.kl,/^(doi|tai|ds|chu|tim|chuyen|nhanh)$/),ve:Math.max(0,Math.min(2,N(t.ve))),giu:so(t.giu,/^\d+$/,1),tieu:Math.max(0,N(t.tieu)),ch:so(t.ch,/^p3-\d+$/,1),do:do_,mac:{x:giuMac(mc.x),c:giuMac(mc.c)},an:Math.max(0,N(t.an))}}
  for(const[k,v]of Object.entries(vat(o.tai)))if(/^([a-z]{2,5}|c\d{1,3})$/.test(k)&&Array.isArray(v)&&N(v[1])>0)s.tai[k]=[Math.max(0,Math.min(N(v[0]),N(v[1]))),N(v[1])];
  for(const[k,v]of Object.entries(vat(o.de)))if(/^\d+$/.test(k)){const g={},tl=x=>/^[A-D-]{200}$/.test(x)?x:null,kieu=x=>['ca','nghe','doc'].includes(x)?x:'ca',tg=x=>Object.fromEntries(Object.entries(vat(x)).filter(([a])=>/^[5-7]$/.test(a)).map(([a,b])=>[a,N(b)])),tb=x=>Object.fromEntries(Object.entries(vat(x)).filter(([a])=>/^(1\d\d|200)$/.test(a)).map(([a,b])=>[a,N(b)]));
    if(tl(v.kq?.tl)){const q=v.kq;g.kq={t:N(q.t),tl:q.tl,kieu:kieu(q.kieu),tg:tg(q.tg),tb:tb(q.tb)};for(const x of['lc','rc','dl','dr','tl2','tr2'])g.kq[x]=N(q[x]);if(q.tn&&q.td){g.kq.tn=N(q.tn);g.kq.td=N(q.td)}}
    if(tl(v.dang?.tl)){const q=v.dang;g.dang={kieu:kieu(q.kieu),ph:q.ph=='doc'?'doc':'nghe',tl:q.tl,q:N(q.q),co:Array.isArray(q.co)?q.co.map(N).slice(0,200):[],con:Math.min(4500,N(q.con)),tg:tg(q.tg),tb:tb(q.tb),xem:N(q.xem)}}
    if(g.kq||g.dang)s.de[k]=g}
  const phieu=x=>Object.fromEntries(Object.entries(vat(x)).filter(([q,c])=>/^\d{1,3}$/.test(q)&&+q>0&&+q<201&&/^[A-D]$/.test(c))),dv=vat(o.drive);if(dv.tl||dv.key)s.drive={bo:Math.max(0,Math.min(20,N(dv.bo))),de:Math.max(1,Math.min(10,N(dv.de)||1)),tl:phieu(dv.tl),key:phieu(dv.key),...(dv.cham?{cham:1}:{}),...(N(dv.m)?{m:N(dv.m)}:{})};
  for(const[k,v]of Object.entries(vat(o.viec)))if(/^[a-z]\w{0,11}$/.test(k))s.viec[k]=N(v);
  s.cd={...rong().cd,...(D.cd.ngt?{ngt:D.cd.ngt}:{}),...(D.cd.the?{the:D.cd.the}:{}),am:D.cd.am??1,to:D.cd.to??60,dan:D.cd.dan??1,nh:D.cd.nh??2,ton:D.cd.ton??50,hinh:D.cd.hinh??0,giong:N(o.cd?.giong)?1:0,thu:N(o.cd?.thu)||D.cd.thu||0,sl:homNay()/* mã vừa nạp chính là một bản dự phòng */,phut:[20,40,60].includes(N(o.cd?.phut))?N(o.cd.phut):40,mt:Math.max(0,Math.min(990,N(o.cd?.mt))),thi:/^\d{4}-\d\d-\d\d$/.test(o.cd?.thi)?o.cd.thi:''};return s}
/* ---------- đồng bộ nhiều máy (js/dong-bo.js) ---------- */
// phần sổ đi theo người học; âm lượng, độ nét, lịch nhắc giữ bản thì mỗi máy một kiểu nên ở lại máy
const THEO=['giong','thu','phut','mt','thi'],phan=o=>{const s=sach(o);s.cd=Object.fromEntries(THEO.map(k=>[k,s.cd[k]]));return s};
export const xuat=()=>JSON.stringify(phan(D));
// sửa tại chỗ vì các bài đang mở có thể đang cầm một mảnh của sổ
const dat=(m,s)=>{for(const k of Object.keys(m))if(!(k in s))delete m[k];for(const[k,v]of Object.entries(s))if(laVat(v)&&laVat(m[k]))dat(m[k],v);else if(!nhu(m[k],v))m[k]=v};
export const thay=o=>{D=sach(o);luu(true)};
// thứ tự khóa có thể khác nhau giữa hai máy nên so theo nội dung
const xep=x=>Array.isArray(x)?x.map(xep):laVat(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,xep(x[k])])):x;
export const giong=(a,b)=>!!a&&!!b&&JSON.stringify(xep(JSON.parse(a)))===JSON.stringify(xep(JSON.parse(b)));
// goc: sổ (chuỗi) lần đồng bộ trước, '' nếu chưa có; xa: sổ lấy trên mạng về. Trả về sổ sau khi gộp và sổ này có gì mới cho máy không
export function gopXa(goc,xa){xemLai();const cu=xuat(),s=gopMay(goc?phan(JSON.parse(goc)):null,JSON.parse(cu),phan(xa)),ra=JSON.stringify(s);if(nhu(s,JSON.parse(cu)))return{ra:cu,moi:false};
  const{cd,...con}=s,{pha,het,bo,de,m}=D.drive||{};for(const[k,v]of Object.entries(con))if(laVat(v)&&laVat(D[k]))dat(D[k],v);else D[k]=v;Object.assign(D.cd,cd);if(pha&&D.drive&&D.drive.bo===bo&&D.drive.de===de&&(D.drive.m||0)===(m||0))Object.assign(D.drive,{pha,het});luu(true);return{ra,moi:true}}
