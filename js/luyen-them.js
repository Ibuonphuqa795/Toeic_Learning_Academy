// Chạm từ để tra trong bài đã chấm, và bài luyện cụm đồng nghĩa của Part 7.
export function luyenThem(c){const{$,$$,e,ic,K,bang,bao,tron,day,w,loaT,giong,nutSao,loaiVi,tieng,phat}=c;
/* ---------- tra từ ---------- */
let re=null,dang=null,yDau=0;
// từ có nghĩa trong kho khác hẳn nghĩa thường gặp trong bài (thirty minutes, I'm fine, due to) thì không gạch, kẻo tra ra nghĩa sai
const BO=new Set(['minutes','forward','fine','resume','due','face','sharp','produce','water']);
const bangTu=new Map();
// các dạng hay gặp của một từ: số nhiều, -s, -ed, -ing
const bienThe=(t,pos)=>{const r=[],v=/\bv\b/.test(pos),n=/\bn\b/.test(pos);if(!v&&!n)return r;const y=/[^aeiou]y$/.test(t),es=/(s|x|z|ch|sh)$/.test(t);r.push(y?t.slice(0,-1)+'ies':t+(es?'es':'s'));
  if(v){if(/e$/.test(t))r.push(t+'d',t.replace(/e$/,'ing'));else{r.push(y?t.slice(0,-1)+'ied':t+'ed',t+'ing');if(/[^aeiou][aeiou][bdgklmnprt]$/.test(t)){const k=t+t.at(-1);r.push(k+'ed',k+'ing')}}}return r};
// cụm có nghĩa riêng, khác hẳn nghĩa của từ nằm trong nó: nhận ra cả cụm để không gạch
const BOCUM=['of course','no wonder','lead up to','leads up to','so far away','a look after','many thanks to','setting the tables','the window seats eight','lining up','we went bowling','held on','kept on a leash','paid off the','rose garden','the leaves','some leaves','two leaves','first leaves','falling leaves','fallen leaves','tea leaves','dry leaves','are worn','quite worn','right away','lost and found'];
// động từ và danh từ đổi dạng bất quy tắc; bỏ left vì hay là "bên trái"
const BATQT=new Map('become became|begin began begun|bend bent|break broke broken|breed bred|bring brought|build built|buy bought|choose chose chosen|come came|deal dealt|draw drew drawn|drive drove driven|fall fell fallen|feed fed|find found|forget forgot forgotten|get got gotten|give gave given|go went gone|grow grew grown|hang hung|hold held|keep kept|kneel knelt|lay laid|lead led|lend lent|lose lost|make made|mean meant|meet met|oversee oversaw overseen|overtake overtook overtaken|pay paid|repay repaid|ride rode ridden|rise rose risen|run ran|sell sold|send sent|shake shook shaken|show shown|shrink shrank shrunk|spend spent|stand stood|sweep swept|take took taken|teach taught|tear tore torn|throw threw thrown|undergo underwent undergone|understand understood|undertake undertook undertaken|wear wore worn|win won|withdraw withdrew withdrawn|overcome overcame|sew sewn|foot feet|loaf loaves|shelf shelves|knife knives|tooth teeth'.split('|').map(x=>{const[k,...a]=x.split(' ');return[k,a]}));
const thoat=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function lapBang(){const TU=c.TU();const cum=[...BOCUM];for(const t of TU)t.w.forEach((x,i)=>{const s=x[0].toLowerCase();if(BO.has(s))return;if(!bangTu.has(s))bangTu.set(s,[t.id,i]);if(/ /.test(s))cum.push(s)});
  for(const t of TU)t.w.forEach((x,i)=>{const s=x[0].toLowerCase();if(BO.has(s))return;const[dau,...sau]=s.split(' '),duoi=sau.length?' '+sau.join(' '):'';/* cụm động từ thì chia từ đầu: looked after, took off */if(duoi&&!/\bv\b/.test(x[1]))return;for(const d of[...bienThe(dau,duoi?'v':x[1]),...BATQT.get(dau)||[]]){if(!bangTu.has(d+duoi)){bangTu.set(d+duoi,[t.id,i]);if(duoi)cum.push(d+duoi)}}});
  // gom các cụm theo từ đầu để máy dò nhanh
  const nh=new Map();for(const s of cum){const k=s.indexOf(' '),d=s.slice(0,k);nh.has(d)||nh.set(d,[]);nh.get(d).push(s.slice(k+1))}
  re=new RegExp("<[^>]+>|&[#\\w]+;|\\b(?:"+[...nh].map(([d,L])=>thoat(d)+' (?:'+L.sort((a,b)=>b.length-a.length).map(thoat).join('|')+')').join('|')+")\\b|[A-Za-z][A-Za-z-]*",'gi')}
// nhận HTML đã thoát ký tự, gạch chân những từ có trong kho từ vựng; mỗi từ chỉ gạch một lần trong một đoạn
const gach=h=>{if(!re)lapBang();const co=new Set();return h.replace(re,(s,vt)=>{const v=s[0]=='<'||s[0]=='&'||/^(?:['’]|&#39;)t\b/.test(h.slice(vt+s.length,vt+s.length+7))/* won't không phải won */||/^[A-Z][a-z]+$/.test(s)&&!/(^|[.!?:>“"‘]\s*)$/.test(h.slice(Math.max(0,vt-3),vt))/* chữ hoa giữa câu là tên riêng */?null:bangTu.get(s.toLowerCase());if(!v||co.has(v+''))return s;co.add(v+'');return`<button class="tra" data-a="tra" data-b="${v[0]}" data-i="${v[1]}">${s}</button>`})};
// các từ của kho có trong một đoạn chữ thường, dạng [chủ đề, số thứ tự]
const tim=t=>[...gach(e(t)).matchAll(/data-b="(\d+)" data-i="(\d+)"/g)].map(x=>[+x[1],+x[2]]);
const dong=()=>{$('#tratu')?.remove();dang?.classList.remove('c');dang=null};
function tra(n){const b=+n.dataset.b,i=+n.dataset.i,x=w(b,i),lai=dang==n;dong();if(lai)return;dang=n;yDau=n.getBoundingClientRect().top;n.classList.add('c');const o=K.tu(b,i),h=o?.b?o.h-K.homNay():0,d=document.createElement('div');d.id='tratu';d.setAttribute('role','dialog');d.setAttribute('aria-label','Nghĩa của '+x.en);
  d.innerHTML=`<div class="tudau"><div><b class="tt" lang="en">${e(x.en)}</b> <span class="ipa">/${e(giong()?x.uk:x.us)}/</span><p>${e(x.vi)} <span class="loai">(${loaiVi(x.pos)})</span></p></div>${loaT(b,i,giong(),'Nghe '+x.en)}${nutSao(b,i)}<button class="tron" data-a="dongtra" aria-label="Đóng">${ic('sair')}</button></div>
  ${o?.b?`<p class="mo">Từ này đang trong lịch ôn, ${h>0?`gặp lại sau ${h} ngày`:'đến hạn hôm nay'}.</p>`:'<button class="nut n" data-a="themon">Đưa vào lịch ôn</button>'}`;document.body.append(d);
  // đặt ngay dưới từ vừa chạm, thiếu chỗ thì đặt lên trên, luôn chừa hàng nút ở cuối bảng
  const r=n.getClientRects()[0],g=$('.bang').getBoundingClientRect(),day_=$('.chan')?.getBoundingClientRect().top??g.bottom,W=d.offsetWidth,H=d.offsetHeight,duoi=r.bottom+10;d.style.left=Math.max(g.left+8,Math.min(r.left-20,g.right-W-8))+'px';d.style.top=(duoi+H<=day_-6||r.top-H-10<8?duoi:r.top-H-10)+'px'}
addEventListener('hashchange',dong);addEventListener('resize',dong);document.addEventListener('scroll',()=>{if(dang&&Math.abs(dang.getBoundingClientRect().top-yDau)>30)dong()},true);document.addEventListener('pointerdown',ev=>{if(dang&&!ev.target.closest('#tratu,.tra'))dong()});document.addEventListener('keydown',ev=>{if(ev.key=='Escape'&&dang){const n=dang;dong();n.focus()}});

/* ---------- cụm đồng nghĩa ---------- */
let DN=null;const ma=i=>'dn-'+(i+1),nho=i=>K.kho.d.cau[ma(i)],MOI=10;
const nap=async()=>{const r=await fetch('data/dong-nghia.json');if(!r.ok)throw Error('dong-nghia');return r.json()};
// ưu tiên cụm sai đến hạn, rồi cụm chưa gặp, sau cùng là cụm gặp lâu nhất (đúng rồi thì ít hỏi lại)
const chonDS=()=>{const n=K.homNay(),bac=o=>!o?1:o.k&&o.h<=n?0:o.k?2:3;return tron(day(DN.length)).sort((a,b)=>bac(nho(a))-bac(nho(b))||(nho(a)?.n||0)-(nho(b)?.n||0)).slice(0,MOI)};
const nhieu=i=>{const x=DN[i],ra=[];for(const cung of[1,0])for(const j of tron(day(DN.length))){const y=DN[j];if(ra.length>=3)break;if(j==i||cung&&y[0]!=x[0]||x[6].includes(j)||y[3]==x[3]||ra.some(k=>DN[k][2]==y[2]))continue;if(!ra.includes(j))ra.push(j)}return ra};
async function mo(){const h=location.hash;try{DN??=await nap()}catch(x){return bao('Chưa mở được phần này. Kiểm tra mạng rồi thử lại.')}if(location.hash!=h)return;c.dat({loai:'dn',hang:chonDS().map(i=>({i,o:tron([i,...nhieu(i)])})),n:0,dung:0,goc:MOI,kq:null});ve()}
const to=x=>{const s=e(x[4]),t=e(x[1]),k=s.toLowerCase().indexOf(t.toLowerCase());return s.slice(0,k)+'<mark>'+s.slice(k,k+t.length)+'</mark>'+s.slice(k+t.length)};
function ve(){const P=c.V(),s=P.hang[P.n];if(!s)return het();const x=DN[s.i],xong=P.kq!=null,pc=Math.round(P.n/P.hang.length*100);
  bang(`Cụm đồng nghĩa<small>${s.lai?'Hỏi lại câu sai':`Câu ${P.n+1} trên ${P.goc}`}</small>`,`${P.n||xong?'':'<p class="luat">Đáp án Part 7 hiếm khi chép lại từ trong bài. Đọc cả câu, rồi chọn cách nói khác của <b>cụm được tô</b>.</p>'}
  <div class="vd" style="border:0;margin:0;padding:0"><button class="loa t" data-a="doan" data-id="dn" data-k="0" data-c="${e(x[4])}" aria-label="Nghe câu này">${ic('loa')}</button><p class="cau" lang="en">${to(x)}${xong?`<small lang="vi">${e(x[5])}</small>`:''}</p></div><p class="hoi">Cụm được tô gần nghĩa nhất với</p>
  <div class="lc">${s.o.map((j,k)=>`<button data-a="dnchon" data-i="${k}"${xong?' disabled':''} class="${xong?j==s.i?'d':P.kq==k?'s':'':''}"><span class="k">${k+1}</span><span lang="en">${e(DN[j][2])}</span></button>`).join('')}</div>`,
  {lam:1,lui:'doc',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,chan:xong?`<div class="chan ${s.o[P.kq]==s.i?'d':'s'}"><b class="kq">${ic(s.o[P.kq]==s.i?'dungr':'sair')}${s.o[P.kq]==s.i?'Đúng':'Chưa đúng'}</b><div class="gt"><b lang="en">${e(x[1])}</b> = <b lang="en">${e(x[2])}</b>: ${e(x[3])}.${s.o[P.kq]==s.i?'':`<br><b lang="en">${e(DN[s.o[P.kq]][2])}</b> là cách nói khác của <b lang="en">${e(DN[s.o[P.kq]][1])}</b>: ${e(DN[s.o[P.kq]][3])}. Câu này sẽ hỏi lại ở cuối lượt.`}</div><button class="nut" data-a="dntiep">Tiếp tục</button></div>`:''});
  $(xong?'.chan .nut':'.than')?.focus({preventScroll:true})}
function chon(n){const P=c.V(),s=P.hang[P.n];if(P.kq!=null)return;P.kq=+n.dataset.i;const d=s.o[P.kq]==s.i;if(!s.lai){K.viec('dn');K.cau(ma(s.i),d);if(d)P.dung++}if(!d)P.hang.push({i:s.i,o:tron(s.o),lai:1});d?tieng.dung():tieng.sai();ve()}
function het(){const P=c.V(),ds=P.hang.slice(0,P.goc).map(s=>DN[s.i]);c.vui();bang('Cụm đồng nghĩa',`<h2>Đúng ngay ${P.dung} trên ${P.goc} cụm</h2><p>Đã nhớ ${demDN()} trên ${DN.length} cụm. Cụm sai sẽ được hỏi trước ở những ngày sau.</p><ul class="dstu">${ds.map(x=>`<li><div><b lang="en">${e(x[1])}</b> = <span lang="en">${e(x[2])}</span><br><small>${e(x[3])}</small></div></li>`).join('')}</ul>`,{lui:'doc',chan:'<div class="chan hai"><button class="nut" data-a="dnnua">Thêm 10 cụm</button><a class="nut p" href="#doc">Danh sách</a></div>'});c.dat(null)}
const demDN=()=>Object.entries(K.kho.d.cau).filter(([k,o])=>k.startsWith('dn-')&&o.d).length;
return{gach,tim,mo,demDN,dong,HD:{tra,dongtra:dong,themon:n=>{if(!dang)return;K.them(+dang.dataset.b,+dang.dataset.i);dong();bao('Đã đưa vào lịch ôn, gặp lại ngày mai')},dnchon:chon,dntiep:()=>{const P=c.V();P.n++;P.kq=null;ve()},dnnua:mo}}}
