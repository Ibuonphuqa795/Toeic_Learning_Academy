// Dịch theo cụm: cắt câu thành cụm, gắn nghĩa từng cụm, đọc câu dịch xuôi, rồi ghép các cụm lại thành câu. 16 bài, mỗi bài 10 câu, từ câu ba cụm tới câu dài kiểu Part 7.
// Dữ liệu ở data/cum.json (ghi ra từ tools/cum.txt), mỗi câu [[[cụm, nghĩa],…], câu dịch xuôi]. Tiến độ ở sổ `cu`, khóa là bài.câu, giá trị 2 là làm đúng ngay, 1 là còn sai.
const MOI=5;
export function dichCum(c){const{$,e,ic,K,bang,bao,tron,tieng,dung,phat}=c;
let G=null;const vuaGap=new Set(),so=()=>K.kho.d.cu,ma=(b,i)=>(b+1)+'.'+(i+1),P=()=>{const v=c.V();return v?.loai=='cum'?v:null};
const nap=async()=>{if(G)return true;try{const r=await fetch('data/cum.json');if(!r.ok)throw 0;G=await r.json();return true}catch(x){bao('Chưa mở được phần này. Kiểm tra mạng rồi thử lại.');return false}};
const xong=b=>G[b].c.filter((_,i)=>so()[ma(b,i)]).length,TONG=160,dem=()=>Object.keys(so()).length;
const nhan=()=>{const d=dem();return`cắt câu dài thành cụm, dịch từng cụm rồi ghép lại${d?`, đã làm ${d} trên ${TONG} câu`:''}`};
const cau=q=>G[q.b].c[q.i][0].map(x=>x[0]).join(' ');
/* ---------- trang chọn ---------- */
async function ve(){const h=location.hash;if(!await nap()||location.hash!=h)return;c.dat(null);const d=dem(),ke=G.findIndex((_,b)=>xong(b)<G[b].c.length);
  bang('Dịch theo cụm',`${d?'':`<p>Đừng dịch từng chữ. Người đọc nhanh cắt câu thành từng cụm, hiểu từng cụm, rồi nối lại:</p>${bangCum([['The new sales manager','Người quản lý kinh doanh mới'],['will meet','sẽ gặp'],['our clients','khách hàng của chúng ta'],['on Monday.','vào thứ Hai']])}`}
  <button class="nut" style="width:100%" data-a="cmlam" data-n="-1">${d?'Làm 5 câu tiếp theo':'Bắt đầu với 5 câu ngắn'}</button><p class="mo" style="margin:10px 0 14px">${d?`Đã làm ${d} trên ${TONG} câu. Câu còn sai sẽ được hỏi lại trước.`:'Mỗi ngày 5 câu, khoảng 5 phút. Câu dài dần lên.'}</p>
  ${G.map((x,b)=>{const n=xong(b);return`<button class="hang" data-a="cmlam" data-n="${b}"><span>${b+1}. ${e(x.t)}<small>${n==x.c.length?'đã xong, làm lại để nhớ':n?`${n}/${x.c.length} câu`:b==ke&&d?'bài kế tiếp':`${x.c.length} câu`}</small></span>${ic(n==x.c.length?'dungr':'phat')}</button>`}).join('')}`,{lui:'doc'})}
const bangCum=ds=>`<ul class="cmb">${ds.map(([a,b])=>`<li><b lang="en">${e(a)}</b><span>${e(b)}</span></li>`).join('')}</ul>`;
/* ---------- lượt luyện ---------- */
// tối đa hai câu còn sai từ lượt trước, rồi câu chưa làm theo đúng thứ tự bài; hết câu mới thì lấy câu cũ ngẫu nhiên
// câu vừa sai chỉ tạm nghỉ chừng hai lượt rồi lại được hỏi
const nhoGap=x=>{vuaGap.delete(x);vuaGap.add(x);if(vuaGap.size>8)vuaGap.delete(vuaGap.values().next().value)};
function chon(b){const L=G.flatMap((x,n)=>b<0||n==b?x.c.map((_,i)=>({b:n,i})):[]),s=q=>so()[ma(q.b,q.i)],sai=tron(L.filter(q=>s(q)==1&&!vuaGap.has(ma(q.b,q.i)))).slice(0,2),moi=L.filter(q=>!s(q)).slice(0,MOI-sai.length),cu=tron(L.filter(q=>s(q)&&!sai.includes(q))).slice(0,MOI-sai.length-moi.length);return[...sai,...moi,...cu]}
async function lam(n){const h=location.hash;if(!await nap()||location.hash!=h)return;const b=+(n?.dataset.n??-1),ds=chon(b);c.dat({loai:'cum',b,ds,goc:ds.length,n:0,dung:0,sai:[]});batCau()}
function batCau(){const p=P(),q=p.ds[p.n],m=G[q.b].c[q.i][0].length;p.buoc=1;p.x=[];p.loi=0;p.kq=null;p.goi=0;p.o=xao(m);nhoGap(ma(q.b,q.i));veCau()}
const xao=m=>{const a=[...Array(m).keys()];let v=tron(a);for(let g=0;g<20&&v.every((x,i)=>x==i);g++)v=tron(a);return v};
const tien=p=>{const pc=Math.round((p.n+(p.kq!=null?1:p.buoc==2?.5:0))/p.ds.length*100);return`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`};
const hang=(p,ds)=>ds.map(([a,b],i)=>`<li class="${i<p.x.length?'d':i==p.x.length?'ke':''}"${i==p.x.length?' aria-current="step"':''}><b lang="en">${e(a)}</b><span>${i<p.x.length?e(b):i==p.x.length?'nghĩa là gì?':''}</span></li>`).join('');
const khoNghia=(p,ds)=>p.o.map(i=>`<button class="manh${p.x.includes(i)?' manh-het':''}" data-a="cmnghia" data-i="${i}"${p.x.includes(i)?' disabled aria-hidden="true"':''}>${e(ds[i][1])}</button>`).join('');
const manh=(ds,i,p,tra)=>{const het=!tra&&p.x.includes(i);return`<button class="manh${het?' manh-het':''}" data-a="${tra?'cmbo':'cmdat'}" data-i="${i}"${het?' disabled aria-hidden="true"':''} lang="en">${e(ds[i][0])}</button>`};
const traCum=(p,ds)=>p.x.length?p.x.map(i=>manh(ds,i,p,1)).join(''):'<span class="mo">Chạm từng cụm bên dưới</span>',khoCum=(p,ds)=>p.o.map(i=>manh(ds,i,p)).join('');
function veCau(){const p=P(),q=p.ds[p.n],[ds,xuoi]=G[q.b].c[q.i],o={lam:1,lui:'dich-cum',phai:tien(p)},du=p.x.length==ds.length,td=`Dịch theo cụm<small>${p.n<p.goc?`Câu ${p.n+1} trên ${p.goc}`:'Làm lại câu sai'}</small>`;
  if(p.kq!=null){bang(td,`${p.kq?'':`<p class="gcem" lang="en"><small lang="vi">Câu em ghép</small>${p.x.map((x,i)=>x==i?e(ds[x][0]):`<s>${e(ds[x][0])}</s>`).join(' ')}</p>`}${bangCum(ds)}<p class="cmx"><small>Dịch xuôi</small>${e(xuoi)}</p><button class="loa to" data-a="cmnghe">${ic('loa')}Nghe và đọc theo từng cụm</button>`,{...o,chan:`<div class="chan ${p.kq?'d':'s'}"><b class="kq">${ic(p.kq?'dungr':'sair')}${p.kq?p.goi?'Đúng, có dùng gợi ý':'Đúng':'Chưa đúng thứ tự'}</b>${p.kq?'':`<div class="gt" lang="en">${e(ds.map(x=>x[0]).join(' '))}</div>`}<button class="nut" data-a="cmtiep">${p.n+1<p.ds.length?'Tiếp tục':'Xem kết quả'}</button></div>`})}
  else if(p.buoc==1){const mo=!p.n||p.ds[p.n-1].b!=q.b;
    bang(td,`${mo?`<p class="luat"><b>${e(G[q.b].t)}.</b> ${e(G[q.b].m)}</p>`:''}<h2 class="cmt">Bước 1: chọn nghĩa cho từng cụm</h2><ol class="cmb" id="cmh">${hang(p,ds)}</ol><div class="gckho" id="cmk" role="group" aria-label="Các nghĩa">${khoNghia(p,ds)}</div>`,o)}
  else bang(td,`<h2 class="cmt">Bước 2: ghép các cụm thành câu</h2><p class="gcvi">${e(xuoi)}</p><div class="gctra" id="gctra" role="group" aria-label="Câu đang ghép">${traCum(p,ds)}</div><div class="gckho" id="gckho" role="group" aria-label="Các cụm còn lại">${khoCum(p,ds)}</div>`,{...o,chan:`<div class="chan hai"><button class="nut p" data-a="cmgoi">Gợi ý</button><button class="nut" id="cmxem" data-a="cmxem"${du?'':' disabled'}>Kiểm tra</button></div>`});
  $(p.kq!=null?'.chan .nut':'.than')?.focus({preventScroll:true})}
/* bước 1: chọn đúng thì gắn luôn, chọn nhầm thì báo và cho chọn lại */
function nghia(n){const p=P();if(!p||p.buoc!=1||p.kq!=null)return;const q=p.ds[p.n],[ds,xuoi]=G[q.b].c[q.i],i=+n.dataset.i;if(p.x.includes(i)||p.x.length>=ds.length)return;
  if(i!=p.x.length){p.loi++;tieng.sai();n.classList.remove('nham');void n.offsetWidth;n.classList.add('nham');return}
  p.x.push(i);$('#cmh').innerHTML=hang(p,ds);
  if(p.x.length<ds.length){$('#cmk').innerHTML=khoNghia(p,ds);$('#cmk .manh:not(.manh-het)')?.focus({preventScroll:true});return}
  tieng.dung();$('#cmk').outerHTML=`<p class="cmx"><small>Nối lại thành câu dịch xuôi</small>${e(xuoi)}</p>`;$('.bang').insertAdjacentHTML('beforeend','<div class="chan"><button class="nut" data-a="cmbuoc">Ghép lại câu tiếng Anh</button></div>');$('.chan .nut').focus({preventScroll:true});$('.cmx').scrollIntoView({block:'nearest'});nghe()}
function buoc2(){const p=P();if(!p||p.buoc!=1)return;dung();p.buoc=2;p.x=[];p.o=xao(p.o.length);veCau()}
/* bước 2 */
function khay(){const p=P(),q=p.ds[p.n],ds=G[q.b].c[q.i][0];$('#gctra').innerHTML=traCum(p,ds);$('#gckho').innerHTML=khoCum(p,ds);const x=$('#cmxem');x.disabled=p.x.length<ds.length;(x.disabled?$('#gckho .manh:not(.manh-het)'):x)?.focus({preventScroll:true})}
const o2=()=>{const p=P();return p&&p.buoc==2&&p.kq==null?p:null};
const dat=i=>{const p=o2();if(!p||p.x.includes(i))return;p.x.push(i);khay()},boRa=i=>{const p=o2();if(!p)return;p.x=p.x.filter(y=>y!=i);khay()};
function goi(){const p=o2();if(!p)return;let n=0;while(n<p.x.length&&p.x[n]==n)n++;if(n>=p.o.length)return bao('Câu này đúng rồi, bấm Kiểm tra.');p.x=[...p.x.slice(0,n),n];p.goi++;khay()}
function xem(){const p=o2();if(!p||p.x.length<p.o.length)return;const q=p.ds[p.n],k=ma(q.b,q.i),d=p.x.every((x,i)=>x==i),sach=d&&!p.goi&&p.loi<2;p.kq=d;
  if(p.n<p.goc){so()[k]=sach?2:1;K.viec('cum');if(sach)p.dung++;else p.sai.push(q);if(!d)p.ds.push(q)}
  K.nhip();K.luu();d?tieng.dung():tieng.sai();veCau();nghe()}
function nghe(){const p=P(),q=p?.ds[p.n];if(q)phat('cum-'+q.b,q.i,cau(q))}
function tiep(){const p=P();if(!p||p.kq==null)return;dung();if(++p.n>=p.ds.length)return het();batCau()}
function het(){const p=P();dung();c.vui();bang('Dịch theo cụm',`<h2>Làm gọn ${p.dung} trên ${p.goc} câu</h2>${p.sai.length?`<p>Các câu nên đọc to lại một lần, ngắt ở dấu gạch:</p><ul class="dstu">${p.sai.map(q=>`<li><div><span lang="en">${G[q.b].c[q.i][0].map(x=>e(x[0])).join(' <i class="ngat">/</i> ')}</span><br><small>${e(G[q.b].c[q.i][1])}</small></div></li>`).join('')}</ul>`:'<p>Không vướng câu nào.</p>'}`,{lui:'dich-cum',chan:`<div class="chan hai"><button class="nut" data-a="cmlam" data-n="${p.b}">Thêm 5 câu</button><a class="nut p" href="#hom-nay">Việc hôm nay</a></div>`});c.dat(null)}
return{ve,nhan,lui:()=>{const p=o2();if(p?.x.length)boRa(p.x.at(-1))},HD:{cmlam:lam,cmnghia:nghia,cmbuoc:buoc2,cmdat:n=>dat(+n.dataset.i),cmbo:n=>boRa(+n.dataset.i),cmgoi:goi,cmxem:xem,cmtiep:tiep,cmnghe:nghe}}}
