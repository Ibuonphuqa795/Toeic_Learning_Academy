// Sổ hành trình: lưu trong trình duyệt của máy đang dùng, có mã sao lưu để mang sang máy khác.
const K='chuyentau.v1',rong=()=>({tu:{},bai:{},cau:{},thi:[],drive:{},ngay:{},cd:{giong:0,am:1,to:60,dan:1,hinh:0}});
let D=rong(),luuDuoc=true;try{const s=localStorage.getItem(K);if(s)D={...rong(),...JSON.parse(s)}}catch(e){luuDuoc=false}
export const luu=()=>{try{localStorage.setItem(K,JSON.stringify(D));luuDuoc=true}catch(e){luuDuoc=false}return luuDuoc};
export const kho={get d(){return D},get ok(){return luuDuoc}};
export const homNay=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const CACH=[0,1,2,4,8,16,32];// số ngày chờ của mỗi hộp nhớ
export const tu=(b,i)=>D.tu[b+'.'+i];
export const daHoc=(b,i)=>(tu(b,i)?.b||0)>0;
// lần đầu học xong: đúng ngay thì vào hộp 2, có sai thì hộp 1
export function hoc(b,i,sai){const k=b+'.'+i,o=D.tu[k]||{b:0};o.b=Math.max(o.b,sai?1:2);o.h=homNay()+CACH[o.b];if(sai)o.x=(o.x||0)+1;D.tu[k]=o;nhip();luu()}
export function on(b,i,dung){const k=b+'.'+i,o=D.tu[k]||{b:1};if(dung)o.b=Math.min(6,o.b+1);else{o.b=1;o.x=(o.x||0)+1}o.h=homNay()+CACH[o.b];D.tu[k]=o;nhip();luu()}
export function sao(b,i){const k=b+'.'+i,o=D.tu[k]||{b:0};o.s=o.s?0:1;if(!o.s&&!o.b)delete D.tu[k];else D.tu[k]=o;luu();return!!o.s}
export const denHan=()=>{const n=homNay();return Object.entries(D.tu).filter(([,o])=>o.b>0&&o.h<=n).sort((a,b)=>a[1].b-b[1].b||a[1].h-b[1].h).map(([k])=>k.split('.').map(Number))};
export const nhip=(n=1)=>{const h=homNay();D.ngay[h]=(D.ngay[h]||0)+n};
export const chuoi=()=>{let h=homNay(),n=0;if(!D.ngay[h])h--;while(D.ngay[h]){n++;h--}return n};
export function cau(id,dung){const o=D.cau[id]||{n:0};o.n++;o.d=dung?1:0;D.cau[id]=o;nhip();luu()}
// mã sao lưu
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const ong=async(u,x)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(x)).arrayBuffer());
export async function maSaoLuu(){const u=new TextEncoder().encode(JSON.stringify(D));try{return'CT1.'+b64(await ong(u,new CompressionStream('deflate-raw')))}catch(e){return'CT0.'+b64(u)}}
export async function napMa(m){m=m.replace(/\s+/g,'');const l=m.slice(0,4);if(l!='CT1.'&&l!='CT0.')throw Error('Mã phải bắt đầu bằng CT1 hoặc CT0');let u=un(m.slice(4));if(l=='CT1.')u=await ong(u,new DecompressionStream('deflate-raw'));const o=JSON.parse(new TextDecoder().decode(u));
  const vat=x=>x&&typeof x=='object'&&!Array.isArray(x)?x:{},N=v=>Number.isFinite(+v)?+v:0;const s=rong();// chỉ nhận đúng kiểu dữ liệu đã biết
  for(const[k,v]of Object.entries(vat(o.tu)))if(/^\d+\.\d+$/.test(k))s.tu[k]={b:Math.max(0,Math.min(6,N(v.b))),h:N(v.h),x:N(v.x),s:N(v.s)};
  for(const[k,v]of Object.entries(vat(o.bai)))if(/^\d+$/.test(k))s.bai[k]={toa:N(v.toa)};
  for(const[k,v]of Object.entries(vat(o.cau)))if(/^p\d-[\d.-]+$/.test(k))s.cau[k]={n:N(v.n),d:N(v.d)};
  for(const[k,v]of Object.entries(vat(o.ngay)))if(/^\d+$/.test(k))s.ngay[k]=N(v);
  if(Array.isArray(o.thi))s.thi=o.thi.slice(-40).map(x=>({t:N(x.t),lc:N(x.lc),rc:N(x.rc),dl:N(x.dl),tl:N(x.tl),dr:N(x.dr),tr:N(x.tr),ten:String(x.ten||'').slice(0,60)}));
  s.cd={...rong().cd,am:D.cd.am??1,to:D.cd.to??60,dan:D.cd.dan??1,hinh:D.cd.hinh??0,giong:N(o.cd?.giong)?1:0};D=s;luu()}
