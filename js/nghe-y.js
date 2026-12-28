// Nghe hiểu ý: nghe một câu, chọn nghĩa đúng trong bốn nghĩa. Tập bắt ý cả câu, bước nằm giữa chép chính tả (từng chữ) và bài Part 3, 4 (cả đoạn).
// Câu lấy từ kho có sẵn nên không có tệp dữ liệu riêng: câu hỏi Part 2, câu ví dụ của từ vựng, lời thoại Part 3 và 4. Lời của đề 200 câu chỉ dùng khi đã nộp đề đó.
// Kết quả lưu ở `tai` trong sổ, mã yhoi, ycau, ynoi: [đúng, tổng].
import {GIA,docLen} from './may-doc.js';
export const NHOM={yhoi:['Câu hỏi Part 2','một câu hỏi ngắn, hiểu hỏi gì là loại được hai đáp án'],ycau:['Câu đơn','câu ví dụ của từ vựng, ưu tiên từ đã học'],ynoi:['Lời thoại Part 3 và 4','một lượt nói, dài hơn và nhanh hơn']};
const BO=new Set('là của có không được các những một này đó và thì mà ở cho với trong tôi bạn anh chị em cô ấy ông bà chúng mình họ nó đã đang sẽ rồi'.split(' '));
const tachTu=s=>new Set(s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').split(/\s+/).filter(x=>x&&!BO.has(x)));
// ba nghĩa sai: cùng nói về một chuyện dài gần bằng và cùng là câu hỏi hay câu kể để không đoán được, nhưng không giống tới mức cũng đúng
export function chonSai(x,kho,ngau=Math.random){const A=x.tu??=tachTu(x.vi),L=x.vi.length,ds=[];
  for(const y of kho){if(y===x||y.vi==x.vi||y.en==x.en)continue;const r=y.vi.length/L;if(r<.55||r>1.8)continue;const B=y.tu??=tachTu(y.vi);let c=0;for(const t of A)if(B.has(t))c++;const g=c/Math.max(1,Math.min(A.size,B.size));if(g>.7)continue;ds.push([g+(y.bai==x.bai?.25:0)+(/\?\s*$/.test(y.vi)==/\?\s*$/.test(x.vi)?.4:0)-Math.abs(1-r)*.25+ngau()*.12,y.vi])}
  const ra=[];for(const[,v]of ds.sort((a,b)=>b[0]-a[0])){if(!ra.includes(v))ra.push(v);if(ra.length==3)break}return ra}
export function ngheY(c){const{$,e,ic,K,bang,bao,tron,tieng,dung,noi,phat,docCham}=c,MOI=10;
const so=()=>K.kho.d.tai,dem=k=>{const o=so()[k];return o?`hiểu đúng ${o[0]}/${o[1]} câu`:''};
const soTu=s=>s.split(/\s+/).length;
// kho câu của từng nhóm: x là chỗ của câu trong bài để phát bản thu sẵn nếu có
const kho=k=>k=='yhoi'?c.khoMo(2).map(d=>({en:d.q[0],vi:d.q[1],bai:d.id,x:[d.id,0,d.q[0]]})):k=='ycau'?c.TU().flatMap(t=>t.w.map((w,i)=>({en:w[6],vi:w[7],bai:'t'+t.id,hoc:K.daHoc(t.id,i),x:['t'+t.id,i*4+3,w[6]]}))):[...c.khoMo(3),...c.khoMo(4)].flatMap(d=>d.l.map((l,i)=>({en:l[1],vi:l[2],bai:d.id,x:[d.id,i,l[1]]})).filter(y=>{const n=soTu(y.en);return n>=6&&n<=17&&y.vi.length<=78}/* đủ ngắn để bốn nghĩa vừa một màn hình điện thoại */));
let ma=0,ganDay=[];// câu vừa gặp trong lần mở này thì để dành
function ve(){c.dat(null);bang('Nghe hiểu ý',`<p class="luat">Nghe một câu rồi chọn nghĩa, <b>không nhìn chữ</b>. Bắt lấy ai, làm gì, khi nào; sót một hai từ cũng không sao. Cố hiểu ngay từ lần nghe đầu, vì đi thi chỉ được nghe một lần.</p>${Object.entries(NHOM).map(([k,[t,m]])=>`<button class="hang" data-a="nylam" data-k="${k}"><span>${t}<small>${dem(k)||m}</small></span>${ic('phat')}</button>`).join('')}`,{lui:'nghe'})}
function lam(k){const ds=kho(k),ut=y=>(ganDay.includes(y.en)?2:0)+(y.hoc?-1:0);
  // câu đơn: nửa lượt là từ đã học, còn lại lấy khắp kho
  let L=tron(ds).sort((a,b)=>ut(a)-ut(b));if(k=='ycau'){const h=L.filter(y=>y.hoc).slice(0,MOI/2);L=[...h,...tron(ds.filter(y=>!h.includes(y)&&!ganDay.includes(y.en))).slice(0,MOI-h.length)]}
  const hang=[];for(const y of L){if(hang.length==MOI)break;const s=chonSai(y,ds);if(s.length==3)hang.push({y,o:tron([y.vi,...s]),nghe:0})}
  if(hang.length<4)return bao('Chưa đủ câu để luyện.');ganDay=[...hang.map(q=>q.y.en),...ganDay].slice(0,60);
  c.dat({loai:'ny',k,hang:tron(hang),goc:hang.length,n:0,dung:0,ngay:0,kq:null});veCau();nghe(0)}
const P=()=>{const v=c.V();return v?.loai=='ny'?v:null};
async function doc(x,cham,nut){const m=++ma;document.querySelectorAll('.keu').forEach(n=>n.classList.remove('keu'));nut?.classList.add('keu');const xong=()=>{if(m==ma)nut?.classList.remove('keu')};
  if(!cham){const ok=await phat(x[0],x[1],x[2]);xong();return ok}
  // bản thu sẵn thì phát chậm lại, còn lại nhờ giọng máy đọc chậm
  if(c.coThu(x[0])){await docCham(x,nut);return}
  dung();const S=window.speechSynthesis;if(!S)return xong();noi(true);const u=doc.u=docLen(x[2],GIA.get(x[0])?.find(d=>d.k==x[1])?.v||'W:us',.72);u.onend=u.onerror=()=>{noi(false);xong()};S.speak(u)}
const nghe=async cham=>{const p=P(),q=p?.hang[p.n];if(!q)return;if(p.kq==null)q.nghe++;
  // đáp án chỉ mở khi câu đã đọc xong; mạng quá chậm hay máy không phát được thì sau 8 giây vẫn mở, không để kẹt
  const doi=doc(q.y.x,cham,$(`[data-a=nynghe][data-n="${cham?1:0}"]`)),m=ma,ok=await Promise.race([Promise.resolve(doi).catch(()=>false),new Promise(r=>setTimeout(r,8000))]);
  if(ok===false&&m!==ma)return;// bấm nghe lại giữa chừng: lần nghe sau sẽ mở đáp án
  if(P()!==p||p.hang[p.n]!==q||p.kq!=null||q.daNghe)return;
  if(ok===false)bao('Chưa phát được tiếng. Bấm Nghe lại.');
  q.daNghe=true;document.querySelectorAll('[data-a=nychon]').forEach(n=>n.disabled=false)};
const loa=q=>`<button class="loa t" data-a="nynoi" data-c="${e(JSON.stringify(q.y.x))}" aria-label="Nghe câu này">${ic('loa')}</button>`;
function veCau(){const p=P(),q=p.hang[p.n];if(!q)return het();const xong=p.kq!=null,d=q.o[p.kq]==q.y.vi,pc=Math.round(p.n/p.hang.length*100);c.dongTra();
  bang(`Nghe hiểu ý<small>${q.lai?'Nghe lại câu đã nhầm':`Câu ${p.n+1} trên ${p.goc}`}</small>`,`<div class="nghe2"><button class="loa to" data-a="nynghe" data-n="0">${ic('loa')}Nghe lại</button><button class="loa to" data-a="nynghe" data-n="1">${ic('cham')}Nghe chậm</button></div>
  ${xong?`<p class="cau" lang="en" style="margin:0 0 14px">${c.gach(e(q.y.en))}</p>`:'<p class="hoi">Câu vừa nghe nói gì?</p>'}
  <div class="lc">${q.o.map((t,n)=>`<button data-a="nychon" data-i="${n}"${xong||!q.daNghe?' disabled':''} class="${xong?t==q.y.vi?'d':p.kq==n?'s':'':''}"><span class="k">${n+1}</span><span>${e(t)}</span></button>`).join('')}</div>`,
  {lam:1,lui:'nghe-y',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,chan:xong?`<div class="chan ${d?'d':'s'}"><b class="kq">${ic(d?'dungr':'sair')}${d?'Đúng':'Chưa đúng'}</b><div class="gt">${d?q.nghe<2?'Hiểu ngay từ lần nghe đầu.':'Bấm Nghe lại, lần này vừa nghe vừa nhìn chữ.':`Câu này nghĩa là: <b>${e(q.y.vi)}</b> Bấm Nghe lại và để ý chỗ vừa hụt.`}</div><button class="nut" data-a="nytiep">Tiếp tục</button></div>`:''});
  $(xong?'.chan .nut':'.than')?.focus({preventScroll:true})}
function chon(n){const p=P(),q=p?.hang[p.n];if(!q||p.kq!=null||!q.daNghe)return;p.kq=+n.dataset.i;const d=q.o[p.kq]==q.y.vi;ma++;dung();
  if(!q.lai){const o=so()[p.k]||[0,0];so()[p.k]=[o[0]+(d?1:0),o[1]+1];K.viec('tai');K.nhip();K.luu();if(d){p.dung++;if(q.nghe<2)p.ngay++}}
  if(!d)p.hang.push({y:q.y,o:tron(q.o),nghe:0,lai:1});d?tieng.dung():tieng.sai();veCau()}
function tiep(){const p=P();if(!p||p.kq==null)return;p.n++;p.kq=null;veCau();nghe(0)}
function het(){const p=P(),ds=p.hang.slice(0,p.goc);ma++;dung();c.vui();bang('Nghe hiểu ý',`<h2>Hiểu đúng ${p.dung} trên ${p.goc} câu</h2><p>${p.ngay?`Trong đó ${p.ngay} câu hiểu ngay từ lần nghe đầu.`:'Lần sau thử chọn sau một lần nghe.'} Bấm loa, nghe và nói theo từng câu một lần.</p><ul class="dstu">${ds.map(q=>`<li><div><span lang="en">${e(q.y.en)}</span><br><small>${e(q.y.vi)}</small></div>${loa(q)}</li>`).join('')}</ul>`,{lui:'nghe-y',chan:`<div class="chan hai"><button class="nut" data-a="nylam" data-k="${p.k}">Thêm 10 câu</button><a class="nut p" href="#nghe-y">Chọn phần khác</a></div>`});c.dat(null)}
const nhan=()=>{const[d,t]=Object.keys(NHOM).reduce((s,k)=>{const o=so()[k]||[0,0];return[s[0]+o[0],s[1]+o[1]]},[0,0]);return t?`nghe một câu, chọn nghĩa đúng, đã hiểu ${Math.round(d/t*100)}%`:'nghe một câu, chọn nghĩa đúng mà không nhìn chữ'};
return{ve,nhan,roi:()=>{ma++},HD:{nylam:n=>lam(n.dataset.k),nychon:chon,nytiep:tiep,nynghe:n=>nghe(+n.dataset.n),nynoi:n=>doc(JSON.parse(n.dataset.c),0,n)}}}
