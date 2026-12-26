// Ghép câu: xếp các từ rời thành câu đúng trật tự. Câu lấy từ ví dụ của từ vựng và từ các câu Part 5 lẻ.
import {docLen} from './may-doc.js';
const MOI=10,so=n=>Math.floor(Math.random()*n),tronDay=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=so(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
export const MUC={ngan:['Câu ngắn','4 đến 6 từ, câu ví dụ của từ vựng',4,6],vua:['Câu vừa','7 hoặc 8 từ',7,8],dai:['Câu dài','9 đến 12 từ',9,12],p5:['Câu Part 5','câu thật của Part 5, kèm quy tắc ngữ pháp',7,13]};
// hai từ hai bên and, or đổi chỗ thì câu vẫn đúng (salt and pepper, pepper and salt)
const chuan=t=>{t=[...t];for(let i=1;i<t.length-1;i++)if(/^(and|or)$/.test(t[i])&&/^[a-z]{4,}$/.test(t[i-1])&&/^[a-z]{4,}$/.test(t[i+1])&&t[i-1]>t[i+1])[t[i-1],t[i+1]]=[t[i+1],t[i-1]];return t.join(' ')};
export function dungCau(t,m){if(chuan(t)==chuan(m))return true;
  // turn off the light now, turn the light off now: đều đúng
  for(let i=1;i<m.length-2;i++)if(/^(off|up|out|away|back)$/.test(m[i])&&/^(the|a|an|my|your|his|her|our|their|this|that|these|those)$/.test(m[i+1]))for(let j=i+2;j<Math.min(m.length-1,i+5);j++){const x=[...m];x.splice(i,1);x.splice(j,0,m[i]);if(x.join(' ')==t.join(' '))return true}
  return false}
// những từ nằm đúng thứ tự so với câu mẫu (dãy con chung dài nhất); các từ còn lại là từ đặt sai chỗ
export function dungCho(t,m){const L=[...Array(t.length+1)].map(()=>Array(m.length+1).fill(0));for(let i=t.length-1;i>=0;i--)for(let j=m.length-1;j>=0;j--)L[i][j]=t[i]==m[j]?1+L[i+1][j+1]:Math.max(L[i+1][j],L[i][j+1]);const r=new Set();for(let i=0,j=0;i<t.length&&j<m.length;)if(t[i]==m[j]){r.add(i);i++;j++}else L[i+1][j]>=L[i][j+1]?i++:j++;return r}

export function ghepCau(c){const{$,e,ic,K,bang,bao,tieng,dung,noi}=c,gap=new Set();
const D=()=>K.kho.d,P=()=>{const v=c.V();return v?.loai=='gc'?v:null};
const chu=k=>{const o=D().gc[k];return o?`đúng ${o[0]}/${o[1]} câu`:''};
/* ---------- nguồn câu ---------- */
function kho(k){const[,,a,b]=MUC[k],hop=t=>t.length>=a&&t.length<=b;
  if(k=='p5')return c.cauP5().map(x=>({id:x.id,m:x.cau.replace('___',x.o[0]).split(/\s+/),vi:x.dich,ghi:x.dung,uu:0})).filter(x=>hop(x.m));
  return c.TU().flatMap(t=>t.w.map((w,i)=>({id:t.id+'.'+i,m:w[6].split(/\s+/),vi:w[7],tu:w[0],nghia:w[5],ghi:w[8],uu:K.daHoc(t.id,i)?1:0}))).filter(x=>hop(x.m)&&/^[^.?!]+[.?!]$/.test(x.m.join(' ').replace(/\b(Mr|Ms|Mrs|Dr)\./g,'$1')))}
function chon(k){const s=D().gs,ds=kho(k),sai=tronDay(ds.filter(x=>s[x.id])).slice(0,4),con=ds.filter(x=>!s[x.id]).map(x=>[Math.random()*(x.uu?.35:1)+(gap.has(x.id)?2:0),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);return tronDay([...sai,...con.slice(0,MOI-sai.length)])}
/* ---------- trang chọn ---------- */
function ve(){c.dat(null);const n=Object.keys(D().gs).length,t=Object.values(D().gc).reduce((s,o)=>s+o[1],0);
  bang('Ghép câu',`<p>Đọc nghĩa tiếng Việt rồi chạm từng từ để xếp thành câu tiếng Anh. Quen trật tự từ thì làm Part 5 và Part 6 nhanh hơn hẳn.</p>${n?`<p class="luat">${n} câu từng xếp sai sẽ được hỏi lại trước.</p>`:''}
  ${Object.entries(MUC).map(([k,x])=>`<button class="hang" data-a="gclam" data-k="${k}"><span>${x[0]}<small>${x[1]}${chu(k)?', '+chu(k):''}</small></span>${ic('phat')}</button>`).join('')}
  ${t?'':'<h3 class="nho">Ba mẹo để xếp nhanh</h3><ul><li>Tìm từ viết hoa: nó đứng đầu câu. Từ có dấu chấm đứng cuối.</li><li>Tìm động từ, rồi hỏi: ai làm, làm gì, ở đâu, khi nào.</li><li><b lang="en">the, a, my</b> luôn đứng trước danh từ. Tính từ chen vào giữa: <span lang="en">the <b>new</b> office</span>.</li></ul>'}`,{lui:'doc'})}
/* ---------- lượt luyện ---------- */
function lam(k){const ds=chon(k);if(!ds.length)return bao('Chưa có câu nào ở mức này.');c.dat({loai:'gc',k,ds,n:0,dung:0,sai:[],lan:0});moi()}
function moi(){const p=P(),q=p.ds[p.n],m=q.m;let v=tronDay(m.map((_,i)=>i));for(let g=0;g<20&&v.map(i=>m[i]).join(' ')==m.join(' ');g++)v=tronDay(v);p.o=v;p.x=[];p.kq=null;p.goi=0;gap.add(q.id);veCau()}
const nut=(p,i,tra)=>{const q=p.ds[p.n],het=p.x.includes(i);return`<button class="manh${!tra&&het?' manh-het':''}" data-a="${tra?'gcbo':'gcdat'}" data-i="${i}"${!tra&&het?' disabled aria-hidden="true"':''} lang="en">${e(q.m[i])}</button>`};
const tra=p=>p.x.length?p.x.map(i=>nut(p,i,1)).join(''):'<span class="mo">Chạm từng từ bên dưới</span>',khoTu=p=>p.o.map(i=>nut(p,i)).join('');
function veCau(){const p=P(),q=p.ds[p.n],xong=p.kq!=null,pc=Math.round(p.n/p.ds.length*100);let than;
  if(xong){const t=p.x.map(i=>q.m[i]),ok=dungCho(t,q.m);than=`${p.kq?'':`<h3 class="nho">Câu em xếp</h3><p class="gcem" lang="en">${t.map((w,i)=>ok.has(i)?e(w):`<s>${e(w)}</s>`).join(' ')}</p><h3 class="nho">Câu đúng</h3>`}<div class="vd" style="border:0;margin:0;padding:0"><p class="cau" lang="en">${e(q.m.join(' '))}<small lang="vi">${e(q.vi)}</small></p></div><button class="loa to" data-a="gcnghe">${ic('loa')}Nghe và đọc theo</button>${q.tu?`<p><b lang="en">${e(q.tu)}</b>: ${e(q.nghia)}. ${e(q.ghi)}</p>`:`<p>${e(q.ghi)}</p>`}`}
  else than=`<p class="gcvi">${e(q.vi)}</p><div class="gctra" id="gctra" role="group" aria-label="Câu đang xếp">${tra(p)}</div><div class="gckho" id="gckho" role="group" aria-label="Các từ còn lại">${khoTu(p)}</div>`;
  bang(`${MUC[p.k][0]}<small>Câu ${p.n+1} trên ${p.ds.length}</small>`,than,{lam:1,lui:'ghep-cau',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,
   chan:xong?`<div class="chan ${p.kq?'d':'s'}"><b class="kq">${ic(p.kq?'dungr':'sair')}${p.kq?p.goi?'Đúng, có dùng gợi ý':'Đúng':'Chưa đúng'}</b>${p.kq?'':'<div class="gt">Từ gạch ngang là từ đặt sai chỗ.</div>'}<button class="nut" data-a="gctiep">${p.n+1<p.ds.length?'Tiếp tục':'Xem kết quả'}</button></div>`:`<div class="chan hai"><button class="nut p" data-a="gcgoi">Gợi ý</button><button class="nut" data-a="gcxem" id="gcxem"${p.x.length<q.m.length?' disabled':''}>Kiểm tra</button></div>`});
  $(xong?'.chan .nut':'.than')?.focus({preventScroll:true})}
// chỉ vẽ lại hai khay từ, để không mất chỗ đang cuộn
function khay(tieu){const p=P();$('#gctra').innerHTML=tra(p);$('#gckho').innerHTML=khoTu(p);const x=$('#gcxem');x.disabled=p.x.length<p.ds[p.n].m.length;(x.disabled?$(tieu||'#gckho .manh:not(.manh-het)'):x)?.focus({preventScroll:true})}
function dat(i){const p=P();if(!p||p.kq!=null||p.x.includes(i))return;p.x.push(i);khay()}
function boRa(i){const p=P();if(!p||p.kq!=null)return;p.x=p.x.filter(y=>y!=i);khay()}
// giữ phần đầu đang đúng, bỏ phần sai phía sau, rồi đặt giúp từ kế tiếp
function goi(){const p=P(),q=p?.ds[p.n];if(!q||p.kq!=null)return;let n=0;while(n<p.x.length&&q.m[p.x[n]]==q.m[n])n++;if(n>=q.m.length)return bao('Câu này đúng rồi, bấm Kiểm tra.');p.x=p.x.slice(0,n);p.x.push(p.o.find(i=>q.m[i]==q.m[n]&&!p.x.includes(i)));p.goi++;khay()}
function xemKq(){const p=P(),q=p?.ds[p.n];if(!q||p.kq!=null||p.x.length<q.m.length)return;const d=dungCau(p.x.map(i=>q.m[i]),q.m);p.kq=d;const s=D().gs;
  if(p.n<p.dau0){const o=D().gc[p.k]||[0,0],g=d&&!p.goi;D().gc[p.k]=[o[0]+(g?1:0),o[1]+1];if(g){p.dung++;delete s[q.id]}else{s[q.id]=1;p.sai.push(q);p.ds.push(q)}}
  else if(!d&&p.ds.length<30)p.ds.push(q);
  K.viec('gc');K.nhip();K.luu();d?tieng.dung():tieng.sai();veCau();nghe()}
function nghe(){const p=P(),q=p?.ds[p.n];if(!q)return;dung();const S=window.speechSynthesis;if(!S)return;const u=nghe.u=docLen(q.m.join(' '),p.n%2?'M:us':'W:us',.95);u.onstart=()=>noi(true);u.onend=u.onerror=()=>noi(false);S.speak(u)}
function tiep(){const p=P();if(!p||p.kq==null)return;dung();if(++p.n>=p.ds.length)return het();moi()}
function het(){const p=P();dung();c.vui();bang('Ghép câu',`<h2>Xếp đúng ngay ${p.dung} trên ${p.dau0} câu</h2>${p.sai.length?`<p>Các câu nên đọc to lại một lần:</p><ul class="dstu">${p.sai.map(q=>`<li><div><span lang="en">${e(q.m.join(' '))}</span><br><small>${e(q.vi)}</small></div></li>`).join('')}</ul>`:'<p>Không sai câu nào.</p>'}`,{lui:'ghep-cau',chan:`<div class="chan hai"><button class="nut" data-a="gclam" data-k="${p.k}">Thêm 10 câu</button><a class="nut p" href="#ghep-cau">Chọn mức khác</a></div>`});c.dat(null)}
const nhan=()=>{const o=Object.values(D().gc).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);return o[1]?`xếp từ rời thành câu, đúng ngay ${Math.round(o[0]/o[1]*100)}%`:'xếp từ rời thành câu cho quen trật tự từ'};
return{ve,nhan,lui:()=>{const p=P();if(p&&p.kq==null&&p.x.length)boRa(p.x.at(-1))},HD:{gclam:n=>{lam(n.dataset.k);const p=P();if(p)p.dau0=p.ds.length},gcdat:n=>dat(+n.dataset.i),gcbo:n=>boRa(+n.dataset.i),gcgoi:goi,gcxem:xemKq,gctiep:tiep,gcnghe:nghe}}}
