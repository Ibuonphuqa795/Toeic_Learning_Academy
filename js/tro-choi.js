// Trò chơi: bảy trò ngắn (gồm Chuyến tàu 2 phút) dùng từ đã học, điểm, ba nhiệm vụ mỗi ngày, tiệm đồ của Phộng & Mai và vé giữ chuỗi ngày học.
// Lưu ở `tc` trong sổ: ngay (điểm từng ngày), kl (kỷ lục từng trò), ve (vé giữ chuỗi đang có), giu (ngày được vé cứu), tieu (điểm đã đổi), ch (truyện đã đọc), do (đồ mèo đã mở), mac (đồ Phộng/Mai đang mặc), an (ngày gần nhất cho ăn cá khô).
// Số đếm trong ngày nằm ở `viec`: tcd điểm, tcl lượt, tcn câu đúng, tcm chuỗi đúng dài nhất, tct về đích, tcx từ xếp đúng, tcg cặp tai thính, tcc truyện, tcs câu đúng hay sai, tcp cặp ghép, tcqua đã mở quà.
import {meo,DO_MEO} from './meo.js';
import {mocChuoi} from './meo-nha.js';
export const TRO={
 nhanh:['Chuyến tàu 2 phút','8 câu trộn đủ kiểu, 2 phút là xong, Phộng với Mai cổ vũ','ga'],
 doi:['Ghép đôi thần tốc','60 giây, nối từ với nghĩa càng nhiều càng tốt','ghep'],
 tai:['Tai thính','75 giây, không thấy chữ, chỉ nghe rồi nối nghĩa','nghe'],
 ds:['Đúng hay sai','60 giây, từ và nghĩa này có khớp không','can'],
 chu:['Xếp chữ','8 từ, nhìn nghĩa rồi xếp từng chữ cái','tu'],
 tim:['Vượt đèo năm tim','15 câu đủ kiểu, câu sai quay lại, hết tim là dừng','tim'],
 chuyen:['Chuyện trên tàu','hội thoại TOEIC hiện từng câu, vừa nghe vừa đoán','bong']};
const VE=200,VE_MAX=2,CA_KHO=25,MUCNGAY=50,QUA=30,GIO={doi:60000,tai:75000,ds:60000};
// nhiệm vụ: mã đếm, số cần, lời, trò mở ra khi bấm
const NVC=[['tcd',60,'Được 60 điểm trò chơi'],['tcn',40,'Trả lời đúng 40 lần'],['tcl',3,'Chơi 3 lượt bất kỳ'],['tcm',12,'Đúng liền 12 lần không sai']],
 NVR=[['tct',1,'Tới đích Vượt đèo năm tim','tim'],['tcx',8,'Xếp đúng 8 từ ở Xếp chữ','chu'],['tcg',15,'Nối 15 cặp ở Tai thính','tai'],['tcc',1,'Đọc hết một truyện','chuyen'],['tcs',25,'Đúng 25 câu ở Đúng hay sai','ds'],['tcp',30,'Nối 30 cặp ở Ghép đôi thần tốc','doi']];
export const nhiemVu=n=>[NVC[n%NVC.length],NVR[n%NVR.length],NVR[(n+2+(n%5>2?1:0))%NVR.length]];
// chia chuỗi chữ cái: từ thường 4 đến 11 chữ, không có dấu cách hay gạch nối
const xepDuoc=s=>/^[a-z]{4,11}$/.test(s);

export function troChoi(c){const{$,$$,e,ic,K,bang,bao,tron,day,w,loaT,giong,tieng,dung,phat,trung,nhieuTu}=c;
const T=()=>K.kho.d.tc,so=()=>K.viecNay(),tong=o=>Object.values(o).reduce((a,b)=>a+b,0),con=()=>Math.max(0,tong(T().ngay)-T().tieu);
let p=null,h=0;
const roi=()=>{clearInterval(h);h=0;if(p){p=null;K.luu()}};
const dang=()=>p&&c.V()?.loai=='tc';

/* ---------- từ để chơi ---------- */
// từ đã học trước, từ hay quên và từ đến hạn được ưu tiên; mới học ít thì mượn thêm từ của các chủ đề sắp tới
function kho(loc=()=>true){const ds=[],n=K.homNay();for(const t of c.TU())for(let i=0;i<15;i++){const o=K.tu(t.id,i);if(o?.b>0){const x=w(t.id,i);if(loc(x))ds.push([Math.random()*(o.h<=n?.25:o.b<3||o.x?.6:1),x])}}
  if(ds.length<40)for(const b of c.sapHoc())for(let i=0;i<15&&ds.length<60;i++)if(!K.daHoc(b,i)){const x=w(b,i);if(loc(x))ds.push([1+Math.random(),x])}
  const co=new Set();return ds.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).filter(x=>!co.has(x.en)&&co.add(x.en))}
const denHan=x=>{const o=K.tu(x.b,x.i);return o?.b>0&&o.h<=K.homNay()};
// từ đến hạn mà nhớ ra trong trò chơi thì tính là một lần ôn
const onLuon=(x,d)=>{if(denHan(x))K.on(x.b,x.i,d)};
const doc=x=>phat('t'+x.b,x.i*4+giong(),x.en,giong()==1);
// từ nghe na ná: cùng chữ đầu, độ dài gần nhau
const naNa=(x,n)=>{const D=(a,b)=>{let d=Math.abs(a.length-b.length);for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!=b[i])d++;return d};const ds=[];for(const t of c.TU())for(let i=0;i<15;i++){const y=t.w[i][0];if(y!=x.en&&y[0]==x.en[0]&&Math.abs(y.length-x.en.length)<3&&!/ /.test(y)==!/ /.test(x.en))ds.push([D(x.en,y)+Math.random()*2,w(t.id,i)])}
  const co=new Set([x.en]),r=[];for(const[,y]of ds.sort((a,b)=>a[0]-b[0])){if(!co.has(y.en)&&!trung(x,y)){co.add(y.en);r.push(y)}if(r.length==n)break}return r.length==n?r:nhieuTu(x,n)};

/* ---------- điểm ---------- */
const them=(n,ma)=>{if(!n)return;const d=K.homNay();T().ngay[d]=(T().ngay[d]||0)+n;K.viec('tcd',n);if(p)p.diem+=n};
function dungMot(ma,n=1){p.dung++;p.lien++;p.max=Math.max(p.max,p.lien);them(n+(p.lien%5==0?2:0));K.viec('tcn');if(ma)K.viec(ma);K.nhip();const v=K.kho.d.viec;v.tcm=Math.max(v.tcm||0,p.max);tieng.dung();lien()}
function saiMot(x){p.sai++;p.lien=0;if(x&&!p.ds.some(y=>y.en==x.en))p.ds.push(x);tieng.sai();lien()}
function lien(){const n=$('#tclien');if(!n)return;n.textContent=p.lien>2?`Liền ${p.lien}`:'';n.classList.remove('nay');if(p.lien>2&&p.lien%5==0){void n.offsetWidth;n.classList.add('nay')}const d=$('#tcdiem');if(d)d.textContent=p.diem}
const dau=(g,o={})=>{dung();clearInterval(h);p={g,dung:0,sai:0,lien:0,max:0,diem:0,ds:[],...o};c.dat({loai:'tc'})};
const tren=giua=>`<div class="tctren"><span class="tcd"><b id="tcdiem">${p.diem}</b> điểm</span><span id="tclien" class="tclien" aria-live="polite"></span>${giua||''}</div>`;
const thanhGio=()=>'<div class="tien tcgio" role="timer" aria-label="Thời gian còn lại"><i id="tcgio" style="width:100%"></i></div>';
// đồng hồ chỉ chạy khi màn hình đang hiện, và chờ lần chạm đầu tiên mới bắt đầu
function batGio(){if(h||!p||p.het)return;let cu=performance.now();const g=GIO[p.g];$('.tcmoi')?.remove();h=setInterval(()=>{const n=performance.now();if(!dang())return roi();if(!document.hidden)p.ms+=Math.min(300,n-cu);cu=n;const i=$('#tcgio');if(i){const k=Math.max(0,1-p.ms/g);i.style.width=k*100+'%';i.classList.toggle('gap',k<.17)}if(p.ms>=g)het()},100)}

/* ---------- tiệm đồ của Phộng & Mai ---------- */
function khungTiem(n){
  const t=T(),do_=t.do||{},mc=t.mac||{x:'',c:''},diem=con(),anNay=t.an===n;
  const dangX=anNay?'an':'vui',dangC=anNay?'an':'mung';
  return`<section class="phan tiem"><h2>Tiệm của Phộng &amp; Mai<small>còn ${diem} điểm</small></h2>
  <p>Học xong toa, ôn từ hay chơi trò đều tích điểm. Dùng điểm thưởng cá khô hoặc đổi đồ mặc cho hai bé.</p>
  <div class="tiem-xem"><div>${meo('xam',dangX,{id:'tx',do:mc.x})}<b>Phộng</b><small>${mc.x?DO_MEO.find(d=>d.id==mc.x)?.ten:'chưa mặc đồ'}</small></div>
  <div>${meo('cam',dangC,{id:'tc',do:mc.c})}<b>Mai</b><small>${mc.c?DO_MEO.find(d=>d.id==mc.c)?.ten:'chưa mặc đồ'}</small></div></div>
  <div class="tiem-ca"><div><b>Thưởng cá khô</b><small>${anNay?'Hôm nay Phộng với Mai đã ăn no rồi, muốn thưởng thêm vẫn được!':'Hai bé sẽ gặm cá khô ngon lành ngay trên vé tàu hôm nay.'}</small></div>
  <button class="nut n${anNay?' p':''}" data-a="tcca"${diem<CA_KHO?' disabled':''}>Đổi ${CA_KHO} điểm</button></div>
  <div class="tiem-luoi">${DO_MEO.map(m=>{const co=!!do_[m.id];return`<div class="tiem-mon${co?' co':''}"><b>${m.ten}</b><small>${m.ta}</small>${co?`<div class="tiem-mac"><button class="mac" data-a="tcmac" data-con="x" data-id="${m.id}" aria-pressed="${mc.x==m.id}">Phộng${mc.x==m.id?' ✓':''}</button><button class="mac" data-a="tcmac" data-con="c" data-id="${m.id}" aria-pressed="${mc.c==m.id}">Mai${mc.c==m.id?' ✓':''}</button></div>`:`<button class="nut p n" data-a="tcmua" data-id="${m.id}"${diem<m.gia?' disabled':''}>Đổi ${m.gia} điểm</button>`}</div>`}).join('')}</div></section>`;
}
function choAn(){if(con()<CA_KHO)return;T().tieu+=CA_KHO;T().an=K.homNay();K.luu();c.vui();giuCho();bao('Phộng với Mai đang gặm cá khô ngon lành!')}
function muaDo(id){const m=DO_MEO.find(x=>x.id==id);if(!m||T().do[id]||con()<m.gia)return;T().tieu+=m.gia;T().do[id]=1;if(!T().mac.x)T().mac.x=id;else if(!T().mac.c)T().mac.c=id;K.luu();c.vui();giuCho();bao(`Đã mở ${m.ten} cho Phộng và Mai!`)}
function macDo(con_,id){if(!T().do[id]||(con_!='x'&&con_!='c'))return;T().mac[con_]=T().mac[con_]==id?'':id;K.luu();tieng.dung();giuCho()}

/* ---------- trang trò chơi ---------- */
function ve(){roi();c.dat(null);const n=K.homNay(),s=so(),nay=T().ngay[n]||0,ch=K.chuoi(),mc=mocChuoi(ch),nv=nhiemVu(n),xong=nv.filter(x=>(s[x[0]]||0)>=x[1]).length,t2=n-((n+3)%7),L=day(7).map(i=>T().ngay[t2+i]||0),cu=day(7).reduce((a,i)=>a+(T().ngay[t2-7+i]||0),0),tuan=tong(L),x=Math.max(MUCNGAY,...L);
  bang('Trò chơi',`<div class="haio"><div class="o"><b>${nay}<small>/${MUCNGAY}</small></b>điểm hôm nay</div><div class="o v"><b>${ch}</b>ngày học liền${T().ve?`, có ${T().ve} vé giữ chuỗi`:''}</div></div>
  <div class="chuoi-hop"><div class="chuoi-moc" role="img" aria-label="Mốc chuỗi ngày học: ${ch} ngày">${mc.hien.map(m=>`<span class="${ch>=m?'d':mc.ke==m?'ke':''}">${m} ngày</span>`).join('')}</div><p class="mo">${ch==0?'Học 5 từ hoặc làm Chuyến tàu 2 phút để thắp ngày đầu tiên.':mc.dat?`Quỳnh vừa chạm mốc ${ch} ngày liền! Phộng với Mai tự hào quá.`:`Còn ${mc.con} ngày nữa là chạm mốc ${mc.ke} ngày liền.`}</p></div>
  <button class="nhanh-the" data-a="tcchoi" data-g="nhanh"><i>${ic('ga')}</i><span><b>Chuyến tàu 2 phút</b><small>8 câu trộn từ vựng &amp; Part 5, có thanh tiến độ, Phộng với Mai cổ vũ từng câu</small></span>${ic('phat')}</button>
  <h2 class="dem">Nhiệm vụ hôm nay</h2><div class="tcnv">${nv.map(([k,can,ten,g])=>{const a=Math.min(can,s[k]||0),x=a>=can;return`<div class="${x?'x':''}"><i>${x?ic('dungr'):''}</i><span>${ten}<span class="tien" role="img" aria-label="${a} trên ${can}"><i style="width:${a/can*100}%"></i></span></span><em>${a}/${can}</em></div>`}).join('')}</div>
  ${s.tcqua?'<p class="mo">Đã mở quà hôm nay. Mai có nhiệm vụ mới.</p>':xong==3?`<button class="nut" style="width:100%" data-a="tcqua">Mở quà, thêm ${QUA} điểm</button>`:`<p class="mo">Xong cả ba thì mở quà ${QUA} điểm.</p>`}
  <h2 class="dem">Chọn trò</h2>${Object.keys(K.kho.d.tu).length?'':'<p>Chưa học từ nào cũng chơi được, tàu lấy từ của mấy toa sắp tới.</p>'}${Object.entries(TRO).filter(([g])=>g!='nhanh').map(([g,x])=>{const k=T().kl[g];return`<button class="hang tcchon" data-a="tcchoi" data-g="${g}"><i>${ic(x[2])}</i><span>${x[0]}<small>${x[1]}${k&&g!='chuyen'&&g!='chu'&&g!='tim'?`. Kỷ lục ${k}`:g=='chuyen'?`. Đã đọc ${Object.keys(T().ch).length}/${truyen().length+Object.keys(T().ch).length}`:''}</small></span>${ic('phat')}</button>`}).join('')}
  ${khungTiem(n)}
  <section class="phan"><h2>Tuần này<small>${tuan} điểm, tuần trước ${cu}</small></h2><div class="tctuan" role="img" aria-label="Điểm từng ngày trong tuần: ${L.join(', ')}">${L.map((v,i)=>`<div class="${t2+i==n?'nay':''}"><b>${v||''}</b><i style="height:${Math.max(3,v/x*64)}px"></i><span>${['T2','T3','T4','T5','T6','T7','CN'][i]}</span></div>`).join('')}</div></section>
  <section class="phan"><h2>Vé giữ chuỗi<small>đang có ${T().ve}/${VE_MAX}</small></h2><p>Lỡ nghỉ một ngày thì một vé tự dùng, chuỗi ngày học không đứt. Em đang có ${con()} điểm chưa đổi.</p><button class="nut p n" data-a="tcve"${T().ve>=VE_MAX||con()<VE?' disabled':''}>Đổi ${VE} điểm lấy 1 vé</button></section>`,{lui:'ga'})}
function qua(){const n=K.homNay(),s=so();if(s.tcqua||!nhiemVu(n).every(x=>(s[x[0]]||0)>=x[1]))return;K.viec('tcqua');them(QUA);K.luu();c.vui();giuCho();bao(`Quà của em: ${QUA} điểm`)}
function muaVe(){if(T().ve>=VE_MAX||con()<VE)return;T().tieu+=VE;T().ve++;K.luu();tieng.dung();giuCho();bao('Đã có thêm một vé giữ chuỗi')}
const giuCho=()=>{const y=$('.than').scrollTop;ve();$('.than').scrollTop=y};
const choi=g=>({nhanh:chuyenNhanh,doi:()=>doi(0),tai:()=>doi(1),ds:dungSai,chu:xepChu,tim:vuotDeo,chuyen:keChuyen})[g]?.();

/* ---------- kết thúc một lượt ---------- */
function het(){if(!p||p.het)return;clearInterval(h);h=0;p.het=true;dung();const g=p.g,kl=T().kl[g]||0,dem={nhanh:p.dung,doi:p.dung,tai:p.dung,ds:p.dung,chu:p.dung,tim:p.hong?0:p.tim,chuyen:p.dung}[g],moi=dem>kl&&/doi|tai|ds/.test(g);if(dem>kl)T().kl[g]=dem;K.viec('tcl');
  if(g=='nhanh'){them(15)}
  if(g=='tim'&&!p.hong){K.viec('tct');them(5+p.tim)}if(g=='chuyen'){K.viec('tcc');T().ch[p.d.id]=1;them(5)}K.luu();p.hong||!p.dung?tieng.xong():c.vui();
  const td={nhanh:'Xong chuyến tàu 2 phút!',doi:`Nối được ${p.dung} cặp`,tai:`Nối được ${p.dung} cặp`,ds:`Đúng ${p.dung} câu`,chu:`Xếp đúng ngay ${p.ngay} trên ${p.tongTu} từ`,tim:p.hong?'Hết tim giữa đèo':`Tới đích, còn ${p.tim} tim`,chuyen:'Hết truyện'}[g],ds=p.ds.slice(0,12);
  bang(TRO[g][0],`${!p.hong&&p.dung&&c.MN?c.MN.mung():''}<div class="tchet"><h2>${td}</h2>${moi?`<p class="tcmoikl">Kỷ lục mới${kl?`, lần trước ${kl}`:''}</p>`:''}<div class="tcba"><div><b>+${p.diem}</b>điểm</div><div><b>${p.max}</b>đúng liền</div><div><b>${p.dung+p.sai?Math.round(p.dung/(p.dung+p.sai)*100):0}%</b>chính xác</div></div></div>${p.hong?'<p>Câu nào sai thì xem lại bên dưới, rồi đi lại chuyến khác.</p>':''}
  ${ds.length?`<h3>Từ vừa nhầm</h3><ul class="dstu">${ds.map(x=>`<li>${loaT(x.b,x.i,giong(),'Nghe '+x.en)}<div><b lang="en">${e(x.en)}</b> <span class="ipa">/${e(giong()?x.uk:x.us)}/</span><br><small>${e(x.vi)}</small></div></li>`).join('')}</ul><button class="nut p n" data-a="tcon">Ôn lại ${ds.length} từ này vào ngày mai</button>`:g=='chuyen'?'':'<p>Không nhầm từ nào. Giỏi quá!</p>'}`,{lui:'choi',chan:`<div class="chan hai"><button class="nut" data-a="tcchoi" data-g="${g}">${g=='chuyen'?'Truyện khác':g=='nhanh'?'Chuyến nữa':'Chơi nữa'}</button><a class="nut p" href="#choi">${g=='nhanh'?'Tiệm của Phộng & Mai':'Trò khác'}</a></div>`});$('.chan .nut')?.focus({preventScroll:true})}
function hen(n){if(!p)return;for(const x of p.ds.slice(0,12))K.mai(x.b,x.i);K.luu();n.disabled=true;n.textContent='Đã hẹn ôn vào ngày mai'}

/* ---------- ghép đôi, tai thính ---------- */
function doi(nghe){const ds=kho(x=>x.vi.length<44);if(ds.length<8)return bao('Học vài từ trước đã, rồi quay lại chơi.');dau(nghe?'tai':'doi',{nghe,ms:0,kho:ds,k:0,tr:Array(5).fill(null),ph:Array(5).fill(null),a:null,b:null});
  bang(TRO[p.g][0],`${tren()}<div class="ghep tcghep${nghe?' nghe':''}"><div>${day(5).map(i=>`<button class="e" lang="en" data-a="tcdoi" data-v="a" data-i="${i}"></button>`).join('')}</div><div>${day(5).map(i=>`<button data-a="tcdoi" data-v="b" data-i="${i}"></button>`).join('')}</div></div><p class="mo tcmoi">Đồng hồ chạy từ lần chạm đầu tiên.</p>`,{lam:1,lui:'choi',phai:thanhGio()});lap()}
const oDoi=(v,i)=>$(`.tcghep [data-v="${v}"][data-i="${i}"]`);
function tuKe(){const co=[...p.tr,...p.ph].filter(Boolean);for(let g=0;g<p.kho.length;g++){if(p.k>=p.kho.length){p.k=0;p.kho=tron(p.kho)}const x=p.kho[p.k++];if(!co.some(y=>y.en==x.en||trung(x,y)))return x}return null}
function lap(){const a=day(5).filter(i=>!p.tr[i]),b=tron(day(5).filter(i=>!p.ph[i]));for(let j=0;j<a.length;j++){const x=tuKe();if(!x)break;p.tr[a[j]]=x;p.ph[b[j]]=x}
  for(const i of day(5)){const A=oDoi('a',i),B=oDoi('b',i),x=p.tr[i],y=p.ph[i];if(!A)return;for(const[n,o]of[[A,x],[B,y]]){n.disabled=!o;n.classList.toggle('trongo',!o)}if(x){A.innerHTML=p.nghe?ic('loa'):e(x.en);A.classList.toggle('dai',x.en.length>11);A.setAttribute('aria-label',p.nghe?'Nghe từ số '+(i+1):x.en)}if(y)B.textContent=y.vi}}
function chamDoi(n){if(!dang()||p.het)return;const v=n.dataset.v,i=+n.dataset.i;if(!(v=='a'?p.tr:p.ph)[i])return;batGio();if(p[v]===i){if(v=='a'&&p.nghe){doc(p.tr[i]);return}p[v]=null;n.classList.remove('c');return}
  if(p[v]!=null)oDoi(v,p[v]).classList.remove('c');p[v]=i;n.classList.add('c');if(v=='a'&&p.nghe)doc(p.tr[i]);if(p.a==null||p.b==null)return;
  const A=oDoi('a',p.a),B=oDoi('b',p.b),x=p.tr[p.a],ok=x===p.ph[p.b],ia=p.a,ib=p.b,P=p;p.a=p.b=null;A.classList.remove('c');B.classList.remove('c');
  if(ok){dungMot(p.nghe?'tcg':'tcp');P.tr[ia]=P.ph[ib]=null;for(const n of[A,B]){n.disabled=true;n.classList.add('x')}setTimeout(()=>{if(p!==P||P.het)return;for(const n of[A,B])n.classList.remove('x');for(const[n,L,i]of[[A,P.tr,ia],[B,P.ph,ib]])if(!L[i])n.classList.add('trongo');if(P.tr.filter(Boolean).length<4)lap()},320)}
  else{saiMot(x);for(const n of[A,B]){n.classList.add('sai');setTimeout(()=>n.classList.remove('sai'),420)}}}

/* ---------- đúng hay sai ---------- */
function dungSai(){const ds=kho();if(ds.length<8)return bao('Học vài từ trước đã, rồi quay lại chơi.');dau('ds',{ms:0,kho:ds,k:0});bang(TRO.ds[0],`${tren()}<div class="tcthe" id="tcthe"></div><p class="mo tcmoi">Đồng hồ chạy từ lần chạm đầu tiên. Quẹt thẻ sang phải là đúng, sang trái là sai.</p>`,{lam:1,lui:'choi',phai:thanhGio(),chan:`<div class="chan hai tcds"><button class="nut s" data-a="tcds" data-d="0">${ic('sair')}Sai</button><button class="nut d" data-a="tcds" data-d="1">${ic('dungr')}Đúng</button></div>`});the();
  const t=$('#tcthe');let x0=null;t.addEventListener('pointerdown',v=>{x0=v.clientX;try{t.setPointerCapture(v.pointerId)}catch(z){}});t.addEventListener('pointermove',v=>{if(x0==null)return;const d=v.clientX-x0;t.style.transform=`translateX(${d}px) rotate(${d/24}deg)`});for(const k of['pointerup','pointercancel'])t.addEventListener(k,v=>{if(x0==null)return;const d=v.clientX-x0;x0=null;t.style.transform='';if(k=='pointerup'&&Math.abs(d)>70)traDS(d>0)})}
function the(){if(p.k>=p.kho.length){p.k=0;p.kho=tron(p.kho)}const x=p.kho[p.k++];p.x=x;p.that=Math.random()<.5;p.y=p.that?x:nhieuTu(x,1)[0]||x;if(p.y===x)p.that=true;$('#tcthe').innerHTML=`<p class="tu${x.en.length>13?' dai':''}" lang="en">${e(x.en)}</p><p class="nghia">${e(p.y.vi)}</p>`}
function traDS(d){if(!dang()||p.het||p.cho)return;batGio();const ok=d==p.that,x=p.x,t=$('#tcthe'),P=p;ok?dungMot('tcs'):saiMot(x);t.classList.add(ok?'d':'s');if(!ok)t.querySelector('.nghia').innerHTML=`${e(x.en)}: <b>${e(x.vi)}</b>`;p.cho=1;setTimeout(()=>{P.cho=0;if(p!==P||P.het)return;t.classList.remove('d','s');the()},ok?220:1300)}

/* ---------- xếp chữ ---------- */
function xepChu(){const ds=kho(x=>xepDuoc(x.en)).slice(0,8);if(ds.length<4)return bao('Học vài từ trước đã, rồi quay lại chơi.');dau('chu',{ngay:0,tongTu:ds.length,hang:ds.map(x=>({x})),n:0});chuMoi()}
function chuMoi(){const q=p.hang[p.n];p.kq=null;p.loi=0;p.goi=0;p.o=[];const c_=[...q.x.en];let v=tron(day(c_.length));for(let g=0;g<20&&v.map(i=>c_[i]).join('')==q.x.en;g++)v=tron(v);p.v=v;veChu()}
const oChu=(i,tra)=>{const het=p.o.includes(i);return`<button class="manh chu${!tra&&het?' manh-het':''}" data-a="${tra?'tcbo':'tcchu'}" data-i="${i}"${!tra&&het?' disabled aria-hidden="true"':''}>${e(p.hang[p.n].x.en[i])}</button>`};
const oTrong=()=>{const n=p.hang[p.n].x.en.length;return day(n).map(j=>p.o[j]!=null?oChu(p.o[j],1):'<span class="otrong"></span>').join('')};
function veChu(){const x=p.hang[p.n].x,pc=Math.round(p.n/p.hang.length*100),xong=p.kq!=null;
  bang(`${TRO.chu[0]}<small>Từ ${Math.min(p.n+1,p.hang.length)} trên ${p.hang.length}</small>`,`${tren()}<p class="gcvi tcvi"><span>${e(x.vi)}</span><button class="loa t" data-a="tcdoc" aria-label="Nghe từ này">${ic('loa')}</button></p>${xong?`<p class="tu tcxong" lang="en">${e(x.en)}</p><p class="ipa">/${e(giong()?x.uk:x.us)}/</p><div class="vd"><p lang="en">${c.dam(x.cau,x.en)}<small lang="vi">${e(x.dich)}</small></p></div>`:`<p class="cau" lang="en">${c.khuyet(x.cau,x.en)}</p><div class="tcchu" id="tcchu" role="group" aria-label="Từ đang xếp">${oTrong()}</div><div class="gckho tckho" id="tckho" role="group" aria-label="Các chữ còn lại">${p.v.map(i=>oChu(i)).join('')}</div>`}`,{lam:1,lui:'choi',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,
   chan:xong?`<div class="chan ${p.kq?'d':'s'}"><b class="kq">${ic(p.kq?'dungr':'sair')}${p.kq?'Đúng':p.goi?'Có dùng gợi ý, lát nữa hỏi lại':'Lát nữa hỏi lại từ này'}</b><button class="nut" data-a="tctiep">Tiếp tục</button></div>`:`<div class="chan hai"><button class="nut p" data-a="tcgoi">Gợi ý một chữ</button><button class="nut p" data-a="tcxoa">Xóa hết</button></div>`});if(xong)$('.chan .nut')?.focus({preventScroll:true})}
const khayChu=()=>{$('#tcchu').innerHTML=oTrong();$('#tckho').innerHTML=p.v.map(i=>oChu(i)).join('')};
function datChu(i){if(!dang()||p.g!='chu'||p.kq!=null||p.o.includes(i))return;const s=p.hang[p.n].x.en;p.o.push(i);khayChu();if(p.o.length<s.length)return;if(p.o.map(j=>s[j]).join('')==s)return xongChu();
  p.loi++;p.lien=0;lien();tieng.sai();const P=p,n=$('#tcchu');n.classList.add('sai');setTimeout(()=>{if(p!==P||P.kq!=null)return;n.classList.remove('sai');let k=0;while(k<P.o.length&&s[P.o[k]]==s[k])k++;P.o=P.o.slice(0,k);khayChu()},520)}
function boChu(i){if(p?.kq!=null||!p||p.o.length==p.hang[p.n].x.en.length)return;p.o=i==null?p.o.slice(0,-1):p.o.filter(j=>j!=i);khayChu()}
function goiChu(){if(!dang()||p.kq!=null)return;const s=p.hang[p.n].x.en;if(p.o.length==s.length)return;let k=0;while(k<p.o.length&&s[p.o[k]]==s[k])k++;p.o=p.o.slice(0,k);const i=p.v.find(j=>s[j]==s[k]&&!p.o.includes(j));p.goi++;datChu(i)}
function xongChu(){const q=p.hang[p.n],ok=!p.loi&&!p.goi;p.kq=ok;if(!q.lai)onLuon(q.x,ok);if(ok){if(!q.lai)p.ngay++;dungMot('tcx',2)}else{if(!q.lai){p.sai++;p.ds.push(q.x)}p.lien=0;if(p.hang.length<16)p.hang.push({x:q.x,lai:1});tieng.dung()}K.luu();veChu();doc(q.x)}

/* ---------- chuyến tàu 2 phút & vượt đèo năm tim ---------- */
function chuyenNhanh(){const ds=kho().slice(0,6);if(ds.length<6)return bao('Học vài từ trước đã, rồi quay lại chơi.');const kieu=tron(['nghia','nguoc','nghe','dien','nghia','dien']),n5=tron(c.cauP5()).slice(0,2);
  dau('nhanh',{xong:0,hang:tron([...ds.map((x,i)=>({k:kieu[i],x})),...n5.map(q=>({k:'p5',q}))]),n:0});p.tongCau=p.hang.length;buoc()}
function vuotDeo(){const ds=kho().slice(0,12);if(ds.length<8)return bao('Học vài từ trước đã, rồi quay lại chơi.');const kieu=tron(day(ds.length).map(i=>['nghia','nguoc','nghe','dien'][i%4])),n5=tron(c.cauP5()).slice(0,3);
  dau('tim',{tim:5,xong:0,hang:tron([...ds.map((x,i)=>({k:kieu[i],x})),...n5.map(q=>({k:'p5',q}))]),n:0});p.tongCau=p.hang.length;buoc()}
function buoc(){const s=p.hang[p.n],x=s.x;p.kq=null;p.meo=null;if(!s.o)s.o=s.k=='p5'?tron([0,1,2,3]):tron([x,...(s.k=='nghe'?naNa(x,3):nhieuTu(x,3))]);veBuoc();if(s.k=='nghe')doc(x)}
const TIM_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3C5.4 15.6 3 12.3 3 8.900 3 6.200 5.100 4.200 7.600 4.200c1.800 0 3.400 1 4.400 2.700 1-1.700 2.600-2.700 4.400-2.700C18.900 4.200 21 6.200 21 8.900c0 3.400-2.400 6.700-9 11.400z"/></svg>';
function veBuoc(){const s=p.hang[p.n],x=s.x,d=p.kq!=null,pc=Math.round(p.xong/p.tongCau*100),dg=i=>s.k=='p5'?s.o[i]==0:s.o[i]===x,coTim=p.g=='tim';
  const hoi={nghia:()=>`<div class="tudau"><p class="tu${x.en.length>13?' dai':''}" lang="en">${e(x.en)}</p>${loaT(x.b,x.i,giong(),'Nghe từ này')}</div><p class="hoi">Từ này nghĩa là gì?</p>`,nguoc:()=>`<p class="tcnghia">${e(x.vi)}</p><p class="hoi">Tiếng Anh là từ nào?</p>`,nghe:()=>`<button class="loa to" data-a="tcdoc">${ic('loa')}Nghe lại</button><p class="hoi">Em nghe được từ nào?</p>`,dien:()=>`<p class="cau" lang="en">${c.khuyet(x.cau,x.en)}</p><p class="mo">${e(x.dich)}</p><p class="hoi">Từ nào vào chỗ trống?</p>`,p5:()=>`<p class="cau" lang="en">${e(s.q.cau).replace('___','<span class="trong">&nbsp;</span>')}</p><p class="hoi">Câu Part 5: ${e(s.q.loai.toLowerCase())}</p>`}[s.k]();
  const ten=o=>s.k=='p5'?`<span lang="en">${e(s.q.o[o])}</span>`:s.k=='nghia'?e(o.vi):`<span lang="en">${e(o.en)}</span>`;
  const giua=coTim?`<span class="tctim" role="img" aria-label="Còn ${p.tim} tim">${day(5).map(i=>`<i class="${i<p.tim?'':'mat'}">${TIM_}</i>`).join('')}</span>`:`<span class="tcso">${p.xong}/${p.tongCau} câu</span>`;
  bang(`${TRO[p.g][0]}`,`${tren(giua)}${s.lai?'<p class="tclai">Câu này hỏi lại</p>':''}${hoi}<div class="lc${s.k=='nghia'?'':' hai'}">${s.o.map((o,i)=>`<button data-a="tcchon" data-i="${i}"${d?' disabled':''} class="${d?dg(i)?'d':i==p.kq?'s':'':''}"><span class="k">${i+1}</span><span>${ten(o)}</span></button>`).join('')}</div>`,{lam:1,lui:'choi',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,
   chan:d?`<div class="chan ${dg(p.kq)?'d':'s'}">${p.meo||''}<b class="kq">${ic(dg(p.kq)?'dungr':'sair')}${dg(p.kq)?'Đúng':!coTim||p.tim?'Chưa đúng, lát nữa hỏi lại':'Hết tim'}</b><div class="gt">${s.k=='p5'?`${e(s.q.dung)}<br><span class="mo">${e(s.q.dich)}</span>`:`<b lang="en">${e(x.en)}</b>: ${e(x.vi)}. ${e(x.ghi)}`}</div><button class="nut" data-a="tctiep">Tiếp tục</button></div>`:''});if(d)$('.chan .nut')?.focus({preventScroll:true})}
function chonTim(i){if(!dang()||(p.g!='tim'&&p.g!='nhanh')||p.kq!=null)return;const s=p.hang[p.n],ok=s.k=='p5'?s.o[i]==0:s.o[i]===s.x;p.kq=i;if(!s.lai){if(s.k=='p5')K.cau(s.q.id,ok,s.o[i]);else onLuon(s.x,ok)}
  if(ok){p.xong++;dungMot(null,s.lai?1:2)}else{saiMot(s.x);if(p.g=='tim')p.tim--;p.hang.push({...s,o:null,lai:1})}
  p.meo=c.MN?c.MN.coVu(ok,p.lien):'';veBuoc();lien();if(s.x&&s.k!='nghe')doc(s.x)}
function tiep(){if(!dang()||p.het)return;dung();if(p.g=='chuyen')return tiepTruyen();if(p.kq==null)return;if(p.g=='tim'&&!p.tim){p.hong=true;return het()}if(++p.n>=p.hang.length)return het();p.g=='chu'?chuMoi():buoc()}

/* ---------- chuyện trên tàu ---------- */
const truyen=()=>c.khoMo(3).filter(d=>!d.bang&&!d.g&&!T().ch[d.id]);
const TU_=/[A-Za-z]{5,}/g,BO=/^(about|there|their|would|could|should|which|where|these|those|we'll|really|please|right|thank|thanks|hello|going)$/i;
function keChuyen(){let ds=truyen();if(!ds.length){T().ch={};ds=truyen()}const d=ds[Math.floor(Math.random()*ds.length)];if(!d)return bao('Chưa có truyện nào.');
  const L=d.l,n=L.length,tuCau=i=>(L[i][1].match(TU_)||[]).filter((x,j)=>!BO.test(x)&&!(/^[A-Z]/.test(x)&&!L[i][1].startsWith(x))).map(x=>x.toLowerCase()),het_=[...new Set(day(n).flatMap(tuCau))],B=[],cho=tron(day(n).slice(1).filter(i=>tuCau(i).length)).slice(0,Math.max(2,Math.floor(n/3))),con_=day(n).slice(1).filter(i=>!cho.includes(i)&&L[i][2].length>18),ng=con_[Math.floor(Math.random()*con_.length)];
  for(const i of day(n)){let t=null;if(cho.includes(i)){const co=tuCau(i),x=co.sort((a,b)=>b.length-a.length)[0],sai=tron(het_.filter(y=>!co.includes(y)&&y!=x)).sort((a,b)=>Math.abs(a.length-x.length)-Math.abs(b.length-x.length)).slice(0,2);if(sai.length==2)t={x,o:tron([x,...sai])}}if(i===ng){const dai=L[i][2].length,o=tron(c.khoMo(3)).filter(x=>x!==d).slice(0,12).flatMap(x=>x.l.map(l=>l[2])).sort((a,b)=>Math.abs(a.length-dai)-Math.abs(b.length-dai)).slice(0,2);B.push({k:'nghia',i,dg:L[i][2],o:tron([L[i][2],...o])})}// nghĩa sai lấy từ truyện khác, và bản dịch chỉ hiện sau khi trả lời
    else B.push({k:'loi',i,t})}
  d.q.forEach((q,j)=>B.push({k:'hoi',j,dg:q[1][0],o:tron(q[1])}));dau('chuyen',{d,b:B,n:0,xem:[]});p.kq=null;mocTruyen();docLoi()}
const nguoi=d=>[...new Set(d.l.map(l=>l[0]))],TENN={W:'Cô',M:'Anh',W2:'Cô thứ hai',M2:'Anh thứ hai'};
const cauLoi=(i,t,mo)=>{const l=p.d.l[i],phai=nguoi(p.d).indexOf(l[0])%2,s=e(l[1]);return`<div class="tcloi${phai?' ph':''}"><small>${TENN[l[0]]||'Người nói'}</small><p lang="en">${t&&!mo?s.replace(new RegExp('\\b'+t.x+'\\b','i'),'<span class="trong">&nbsp;</span>'):t?s.replace(new RegExp('\\b('+t.x+')\\b','i'),'<mark>$1</mark>'):s}</p><button class="loa t" data-a="tcloi" data-i="${i}" aria-label="Nghe lại câu này">${ic('loa')}</button>${mo?`<p class="mo">${e(l[2])}</p>`:''}</div>`};
const nutChon=(s,en)=>`<div class="lc">${s.o.map((o,i)=>`<button data-a="tcke" data-i="${i}"><span class="k">${i+1}</span><span${en?' lang="en"':''}>${e(o)}</span></button>`).join('')}</div>`;
function mocTruyen(){const s=p.b[p.n],pc=Math.round(p.n/p.b.length*100),cho=s.k!='loi'||s.t;
  bang(`${TRO.chuyen[0]}<small>${e(p.d.ten)}</small>`,`${tren()}<div class="tctruyen">${p.xem.join('')}${s.k=='loi'?cauLoi(s.i,s.t,!s.t):s.k=='nghia'?cauLoi(s.i,null,false):''}</div>${s.k=='loi'&&s.t?`<p class="hoi">Nghe, rồi chọn từ còn thiếu</p>${nutChon(s.t,1)}`:s.k=='nghia'?`<p class="hoi">Câu vừa rồi nghĩa là gì?</p>${nutChon(s)}`:s.k=='hoi'?`<p class="hoi" lang="en">${e(p.d.q[s.j][0])}</p>${nutChon(s,1)}`:''}`,{lam:1,lui:'choi',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,chan:cho?'':`<div class="chan"><button class="nut" data-a="tctiep">Tiếp</button></div>`});cuon();if(!cho)$('.chan .nut')?.focus({preventScroll:true})}
const cuon=()=>requestAnimationFrame(()=>{const t=$('.than');if(!t)return;const o=$('.tctruyen');t.scrollTop=Math.max(0,Math.min(t.scrollHeight,(o?.lastElementChild?.offsetTop||0)-t.offsetTop-12))});
function docLoi(i=p.b[p.n].i??null){if(i!=null)phat(p.d.id,i,p.d.l[i][1])}
function chonKe(i){if(!dang()||p.g!='chuyen'||p.kq!=null)return;const s=p.b[p.n],q=s.t||s,dg=s.t?s.t.x:s.dg,ok=q.o[i]==dg;p.kq=ok;ok?dungMot(null,2):saiMot();$$('.lc button').forEach((n,j)=>{n.disabled=true;if(q.o[j]==dg)n.classList.add('d');else if(j==i)n.classList.add('s')});
  const them_=s.k=='hoi'?e(p.d.q[s.j][2]):s.k=='nghia'?'':`${e(p.d.l[s.i][2])}`;$('.bang .chan')?.remove();$('.bang').insertAdjacentHTML('beforeend',`<div class="chan ${ok?'d':'s'}"><b class="kq">${ic(ok?'dungr':'sair')}${ok?'Đúng':`Đáp án: <span${s.k=='nghia'?'':' lang="en"'}>${e(dg)}</span>`}</b>${them_?`<div class="gt">${them_}</div>`:''}<button class="nut" data-a="tctiep">Tiếp</button></div>`);$('.chan .nut').focus({preventScroll:true})}
function tiepTruyen(){const s=p.b[p.n];if((s.k!='loi'||s.t)&&p.kq==null)return;if(s.k!='hoi')p.xem.push(cauLoi(s.i,s.t,1));p.kq=null;if(++p.n>=p.b.length)return het();mocTruyen();docLoi()}

/* ---------- bàn phím ---------- */
function phim(ev){if(!dang()||p.het)return false;const k=ev.key,n=+k;
  if(p.g=='ds'&&(k=='ArrowLeft'||k=='ArrowRight')){traDS(k=='ArrowRight');return true}
  if((p.g=='doi'||p.g=='tai')&&n>0&&n<6){const o=oDoi(p.a==null?'a':'b',n-1);if(o&&!o.disabled)chamDoi(o);return true}
  if(p.g=='chu'&&p.kq==null){if(k=='Backspace'){boChu();return true}if(/^[a-z]$/i.test(k)){const s=p.hang[p.n].x.en,i=p.v.find(j=>s[j]==k.toLowerCase()&&!p.o.includes(j));if(i!=null)datChu(i);return true}}
  if((p.g=='tim'||p.g=='nhanh'||p.g=='chuyen')&&n>0&&n<5){$$('.lc button:not(:disabled)')[n-1]?.click();return true}
  if(k==' '&&!ev.target.matches('button,a')){$('.bang .loa')?.click();return true}return false}
const nhan=()=>{const d=T().ngay[K.homNay()]||0,nv=nhiemVu(K.homNay()).filter(x=>(so()[x[0]]||0)>=x[1]).length;return d?`hôm nay ${d} điểm, xong ${nv}/3 nhiệm vụ · Tiệm của Phộng & Mai`:'chuyến 2 phút, sáu trò ngắn, nhiệm vụ ngày và tiệm đồ của Phộng & Mai'};
const giu=()=>{const n=K.giuChuoi();if(n)setTimeout(()=>bao(`Đã dùng ${n} vé giữ chuỗi, chuỗi ${K.chuoi()} ngày của em vẫn còn`),2500)};
return{ve,roi,phim,nhan,giu,nhanh:chuyenNhanh,HD:{tcchoi:n=>choi(n.dataset.g),tcqua:qua,tcve:muaVe,tcca:choAn,tcmua:n=>muaDo(n.dataset.id),tcmac:n=>macDo(n.dataset.con,n.dataset.id),tcdoi:chamDoi,tcds:n=>traDS(n.dataset.d=='1'),tcchu:n=>datChu(+n.dataset.i),tcbo:n=>boChu(+n.dataset.i),tcgoi:goiChu,tcxoa:()=>{if(p&&p.kq==null&&p.o.length<p.hang[p.n].x.en.length){p.o=[];khayChu()}},tcdoc:()=>{const x=p?.hang?.[p.n]?.x;if(x)doc(x)},tcchon:n=>chonTim(+n.dataset.i),tctiep:tiep,tcke:n=>chonKe(+n.dataset.i),tcloi:n=>{dung();docLoi(+n.dataset.i)},tcon:hen}}}
