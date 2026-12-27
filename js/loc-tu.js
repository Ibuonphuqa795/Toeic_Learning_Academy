// Lọc nhanh từ đã biết: xem từ, chọn nghĩa. Chọn đúng thì từ vào thẳng lịch ôn thưa và bài học bỏ qua từ đó, chưa biết thì để dành cho bài học.
const MOI=20,BIET=3;// số từ mỗi lượt; từ hộp nhớ 3 trở lên coi như đã biết
export function locTu(c){const{$,e,ic,K,bang,bao,tron,day,w,giong,loaiVi,loaT,nhieuTu,tieng,LOI}=c;
let nguon={k:'chinh',cd:1},hen=0;
const biet=(b,i)=>(K.tu(b,i)?.b||0)>=BIET;
// toa nào cả 5 từ đều đã biết thì coi như học xong, tàu chạy tiếp tới toa có từ mới
function tienToa(b){const o=K.kho.d.bai[b]||{toa:0},cu=o.toa;while(o.toa<3&&day(5).every(k=>biet(b,o.toa*5+k)))o.toa++;if(o.toa!=cu){K.kho.d.bai[b]=o;K.luu()}return o.toa}
const cacBai=()=>nguon.k=='chude'?[nguon.cd]:c.TU().map(t=>t.id).filter(b=>nguon.k=='chinh'?b<=LOI:b>LOI);
const cacTu=()=>cacBai().flatMap(b=>day(15).map(i=>[b,i]));
// từ chưa hỏi lần nào đi trước, hết rồi mới hỏi lại từ lần trước chưa biết
function dem(){const ds=cacTu(),cu=ds.filter(([b,i])=>!K.daHoc(b,i)&&K.tu(b,i)?.l),moi=ds.filter(([b,i])=>!K.daHoc(b,i)&&!K.tu(b,i)?.l);return{tong:ds.length,moi,cu,chon:(moi.length?moi:cu).slice(0,MOI)}}
function ve(){clearTimeout(hen);c.dat(null);const d=dem(),n=d.chon.length,biet_=d.tong-d.moi.length-d.cu.length;
  bang('Lọc nhanh từ đã biết',`<p class="luat">Xem từ rồi chọn nghĩa, mỗi từ vài giây. Từ em đã biết thì <b>bài học sẽ bỏ qua</b>, chỉ gặp lại trong lịch ôn. Không chắc thì bấm <b>Không biết</b>, đừng đoán.</p>
  <h3>Lọc từ nào</h3><div class="loc" role="group" aria-label="Lọc từ nào">${[['chinh','Từ chính'],['them','Từ mở rộng'],['chude','Một chủ đề']].map(([k,t])=>`<button data-a="ltnguon" data-k="${k}" aria-pressed="${nguon.k==k}">${t}</button>`).join('')}</div>
  ${nguon.k=='chude'?`<label for="ltcd">Chủ đề<select class="hop" id="ltcd">${c.TU().map(t=>`<option value="${t.id}"${t.id==nguon.cd?' selected':''}>${t.id}. ${e(t.vi)}</option>`).join('')}</select></label>`:''}
  <p class="mo">${d.tong} từ: ${biet_} từ đã học hoặc đã biết, ${d.cu.length} từ chưa biết, ${d.moi.length} từ chưa hỏi.</p>`,
  {lui:'tu',chan:`<div class="chan">${n?`<button class="nut" data-a="ltlam">${d.moi.length?`Lọc ${n} từ`:`Hỏi lại ${n} từ chưa biết`}</button>`:'<a class="nut" href="#on">Nhóm này đã lọc hết, đi ôn từ</a>'}</div>`})}
function lam(){const ds=dem().chon;if(!ds.length)return ve();c.dat({loai:'lt',hang:tron(ds).map(([b,i])=>{const x=w(b,i);return{b,i,o:tron([x,...nhieuTu(x,3)])}}),n:0,kq:null,biet:0});veCau()}
function veCau(){const P=c.V(),s=P.hang[P.n];if(!s)return het();const x=w(s.b,s.i),xong=P.kq!=null,dg=xong&&s.o[P.kq]?.en==x.en,pc=Math.round(P.n/P.hang.length*100);
  bang(`Lọc từ<small>Từ ${P.n+1} trên ${P.hang.length}</small>`,`<div class="tudau"><div><p class="tu${x.en.length>13?' dai':''}" lang="en">${e(x.en)}</p><p class="loai"><span class="ipa">/${e(giong()?x.uk:x.us)}/</span> ${loaiVi(x.pos)}</p></div>${loaT(x.b,x.i,giong(),'Nghe từ này')}</div>
  <div class="lc" style="margin-top:16px">${s.o.map((y,k)=>`<button data-a="ltchon" data-i="${k}"${xong?' disabled':''} class="${xong?y.en==x.en?'d':P.kq==k?'s':'':''}"><span class="k">${k+1}</span><span>${e(y.vi)}</span></button>`).join('')}</div>`,
  {lam:1,lui:'loc-tu',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,
   chan:!xong?'<div class="chan"><button class="nut p" data-a="ltchon" data-i="-1">Không biết</button></div>':dg?`<div class="chan d"><b class="kq">${ic('dungr')}Đã biết</b></div>`:`<div class="chan ${P.kq<0?'':'s'}">${P.kq<0?'':`<b class="kq">${ic('sair')}Chưa đúng</b>`}<div class="vd" style="border:0;margin:0 0 10px;padding:0">${loaT(x.b,x.i,3,'Nghe câu ví dụ')}<p lang="en">${e(x.cau)}<small lang="vi">${e(x.dich)}</small></p></div><button class="nut" data-a="lttiep">Tiếp tục</button></div>`});
  $(xong&&!dg?'.chan .nut':'.than')?.focus({preventScroll:true})}
function tiep(){clearTimeout(hen);const P=c.V();if(P?.loai!='lt'||P.kq==null)return;P.n++;P.kq=null;veCau()}
function chon(n){const P=c.V(),s=P.hang[P.n];if(P.kq!=null)return;P.kq=+n.dataset.i;const dg=P.kq>=0&&s.o[P.kq].en==w(s.b,s.i).en;s.dg=dg;K.loc(s.b,s.i,dg);if(dg){tienToa(s.b);P.biet++;tieng.dung()}else if(P.kq>=0)tieng.sai();veCau();if(dg)hen=setTimeout(tiep,550)}
function het(){const d=dem(),P=c.V(),la=P.hang.filter(s=>!s.dg);for(const b of new Set(P.hang.map(s=>s.b)))tienToa(b);if(P.biet)c.vui();c.dat({loai:'lthet',la});
  bang('Lọc nhanh từ đã biết',`<h2>Đã biết ${P.biet} trên ${P.hang.length} từ</h2><p>${P.biet?'Từ đã biết sẽ quay lại để kiểm tra sau 4 đến 10 ngày. ':''}${la.length?`${la.length} từ dưới đây sẽ gặp trong bài học. Muốn nhớ sớm hơn thì đưa vào lịch ôn từ ngày mai.`:'Không có từ nào lạ.'}</p>${la.length?`<div class="nutnhom"><button class="nut p n" data-a="ltthem">Đưa ${la.length} từ vào lịch ôn</button></div>`:''}
  <ul class="dstu">${la.map(({b,i})=>{const x=w(b,i);return`<li>${loaT(b,i,giong(),'Nghe '+x.en)}<div><b lang="en">${e(x.en)}</b> <span class="ipa">/${e(giong()?x.uk:x.us)}/</span><br>${e(x.vi)}</div></li>`}).join('')}</ul>`,
  {lui:'loc-tu',chan:`<div class="chan hai">${d.chon.length?`<button class="nut" data-a="ltlam">${d.moi.length?'Lọc tiếp':'Hỏi lại từ chưa biết'}</button>`:''}<a class="nut${d.chon.length?' p':''}" href="#tu">Về Từ vựng</a></div>`})}
document.addEventListener('change',ev=>{if(ev.target.id=='ltcd'){nguon.cd=+ev.target.value;ve();$('#ltcd')?.focus({preventScroll:true})}});
return{ve,biet,tienToa,roi:()=>clearTimeout(hen),HD:{ltnguon:n=>{nguon.k=n.dataset.k;ve();$(`[data-a=ltnguon][data-k=${nguon.k}]`)?.focus({preventScroll:true})},ltlam:lam,ltchon:chon,lttiep:tiep,
  ltthem:n=>{const la=c.V()?.la||[];la.forEach(({b,i})=>K.them(b,i));n.disabled=true;n.textContent='Đã đưa vào lịch ôn';bao(`${la.length} từ sẽ được hỏi từ ngày mai`)}}}}
