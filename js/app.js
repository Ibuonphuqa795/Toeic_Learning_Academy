import * as K from './kho.js';
import {MOC,moKhoa,phat,dung,tieng,noi,napTruoc} from './am.js';
import {amCanh} from './am-canh.js';
import {sanKhau} from './san-khau.js';
import {THU} from './la-thu.js';
const $=(s,g=document)=>g.querySelector(s),$$=(s,g=document)=>[...g.querySelectorAll(s)];
const E={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'},e=s=>String(s??'').replace(/[&<>"']/g,c=>E[c]);
const tron=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const day=n=>[...Array(n).keys()],m=$('#m');

/* ---------- dữ liệu cố định ---------- */
const GA=[
 {ten:'Phố cổ Hội An',noi:'bên sông Hoài',anh:'hoian',ca:['Hội An bán gấm, bán điều,','Kim Bồng bán vải, Trà Nhiêu bán hàng.'],ke:'Chùa Cầu do thương nhân Nhật dựng từ thế kỷ 17, nay in trên tờ 20.000 đồng. Đêm rằm phố tắt bớt đèn điện, thắp lồng đèn và thả hoa đăng.'},
 {ten:'Cầu Rồng',noi:'Đà Nẵng',anh:'caurong',ca:['Đứng bên ni Hàn, ngó bên tê Hà Thân, nước xanh như tàu lá;','Đứng bên tê Hà Thân, ngó về Hàn, phố xá nghinh ngang.'],ke:'Dài 666 m, đầu rồng hướng ra Biển Đông. Tối cuối tuần rồng phun lửa, và mỗi lần Quỳnh học xong một toa cũng vậy.'},
 {ten:'Cầu Vàng',noi:'Bà Nà, Đà Nẵng',anh:'bana',ca:['Đất Quảng Nam chưa mưa đà thấm,','Rượu hồng đào chưa nhấm đà say.'],ke:'Đôi bàn tay khổng lồ nâng cây cầu dài 150 m, ở độ cao hơn 1.400 m trên Bà Nà.'},
 {ten:'Đèo Hải Vân',noi:'giữa Đà Nẵng và Huế',anh:'haivan',ca:['Chiều chiều mây phủ Hải Vân,','Chim kêu ghềnh đá, gẫm thân thêm buồn.'],ke:'Tàu di sản men vách núi sát biển. Trên đỉnh đèo là Hải Vân Quan, dựng năm 1826.'},
 {ten:'Ngọ Môn',noi:'Hoàng thành Huế',anh:'ngomon',ca:['Ngọ Môn năm cửa chín lầu,','Một lầu vàng, tám lầu xanh, ba cửa thẳng, hai cửa quanh.'],ke:'Cổng chính Hoàng thành, dựng năm 1833. Lầu Ngũ Phụng có chín bộ mái, chỉ mái giữa lợp ngói vàng.'},
 {ten:'Cầu Trường Tiền',noi:'Sông Hương, Huế',anh:'truongtien',ca:['Cầu Trường Tiền sáu vài mười hai nhịp,','Em qua không kịp, tội lắm anh ơi.'],ke:'Sáu nhịp thép cong như sáu vành lược, dài hơn 400 m, bắc qua sông Hương từ năm 1899.'},
 {ten:'Chùa Thiên Mụ',noi:'Đồi Hà Khê, Huế',anh:'thienmu',ca:['Gió đưa cành trúc la đà,','Tiếng chuông Thiên Mụ, canh gà Thọ Xương.'],ke:'Tháp Phước Duyên bảy tầng, cao 21 m, dựng năm 1844 bên sông Hương.'}];
const LOAI={n:'danh từ',v:'động từ',adj:'tính từ',adv:'trạng từ',prep:'giới từ',conj:'từ nối'},loaiVi=p=>p.split(',').map(x=>LOAI[x.trim()]||x).join(', ');
const PH={
 1:{ten:'Part 1, tả ảnh',luat:'Nhìn ảnh trước khi nghe: có người không, đang làm gì, vật nằm ở đâu. Ảnh không có người thì loại câu có người làm việc, và loại gần hết các câu <b>being + V3</b>.'},
 2:{ten:'Part 2, hỏi đáp',luat:'Bắt từ để hỏi ở đầu câu. Câu hỏi <b>Wh-</b> thì loại Yes/No. Đáp án lặp lại một từ nghe giống trong câu hỏi thường là bẫy.'},
 3:{ten:'Part 3, đoạn hội thoại',luat:'Đọc trước cả ba câu hỏi. Đáp án thường xuất hiện theo đúng thứ tự câu hỏi và được nói lại bằng từ khác.'},
 4:{ten:'Part 4, bài nói ngắn',luat:'Hai câu đầu cho biết loại bài: tin nhắn thoại, thông báo hay quảng cáo. Câu hỏi về <b>việc sắp làm</b> nằm ở cuối bài.'},
 5:{ten:'Part 5, hoàn thành câu',luat:'Nhìn hai từ sát chỗ trống trước, xác định cần loại từ nào. Chỉ dịch cả câu khi bốn đáp án cùng loại từ.'},
 6:{ten:'Part 6, hoàn thành đoạn',luat:'Đọc cả câu trước và câu sau chỗ trống. Với câu cần chèn, tìm <b>also, this, however</b> hoặc đại từ nối hai câu.'},
 7:{ten:'Part 7, đọc hiểu',luat:'Đọc câu hỏi trước, tìm từ khóa trong bài. Đáp án đúng nói lại ý trong bài bằng từ khác. Đáp án chép nguyên từ trong bài nhưng sai ý là bẫy.'}};
const NP={'Từ loại':'Xem từ sát hai bên chỗ trống. Sau <b>a, the, my</b> cần danh từ; trước danh từ cần tính từ; bổ nghĩa cho động từ cần trạng từ.','Thì và thể':'Tìm mốc thời gian trước. Sau đó hỏi: chủ ngữ tự làm hay bị làm?','Giới từ':'<b>by</b> là hạn chót, <b>until</b> là kéo dài đến lúc đó. <b>in</b> tháng, năm; <b>on</b> ngày; <b>at</b> giờ.','Từ nối':'Sau chỗ trống là chủ ngữ + động từ: chọn liên từ. Chỉ là cụm danh từ: chọn giới từ.','Đại từ':'Trước động từ: <b>they</b>. Trước danh từ: <b>their</b>. Sau động từ, giới từ: <b>them</b>.','So sánh':'Thấy <b>than</b>: so sánh hơn. Thấy <b>the</b> và phạm vi <b>of, in</b>: so sánh nhất.','Từ vựng':'Đọc từ đi liền hai bên chỗ trống để tìm cụm cố định, rồi mới xét nghĩa cả câu.'};
const DR=[['PAGODA Actual 2026','1dKS5NnFqvL1ykzENzrUDFneAweb2s_FU'],['HACKERS 2026','1GFKrGbNy-MQZRzuGvTpTiCmSACnuKf3T'],['MAGIC TOEIC 2026','1Z0X0nL3ONheOqphqr4JRTj0g8J33vH5q'],['YBM 2 2026','1yNdGXwszGdMPse9rkDDibexmyStzJpBA'],['Bộ đề 2025','1VwQ2QpSPJpVIlbROUj83x5GxK89IRPPD'],['Bộ đề 2024','1Cpp1ahRAvtOncb0D1FpmBMK9y5oB9trm'],['Bộ đề 2023','1GnL9qzy3SFALNnxvx_cQuAGDiLtqMye0'],['Bộ đề 2022','1mGvKZGRUPLsmtsEfVTkwQQDpXwU9iLvH'],['Bộ đề 2021','1NqS5zWPsT_CSV39DulFpRjb5rM2hVuNJ'],['Bộ đề 2020','1GsAMcZaqsiHM_W5nJkNluULe9kNsQ4ou'],['Bộ đề 2019','1AyOLOOknr27TGtsbpUidh4Xy-Sf52PWF']];
const IC={loa:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/>',cham:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.6 1.8M9.5 2.8h5"/>',phat:'<path d="M8 5.2v13.6L19 12z" fill="currentColor"/>',dung:'<path d="M8 5v14M16 5v14" stroke-width="3.4"/>',sao:'<path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',lui:'<path d="M14.5 5.5 8 12l6.5 6.5"/>',ga:'<rect x="5" y="3.5" width="14" height="13" rx="3"/><path d="M5 10.5h14M8.5 20l1.7-3.5M15.500 20l-1.700-3.500M9 13.600h.01M15 13.600h.01"/>',tu:'<path d="M4 19 8.500 6h1.200L14 19M5.600 14.500h6.900M17.500 11.500v7.500M20.500 12.500c-3.500-2-6 .2-6 3s2.700 4.800 6 2.700"/>',nghe:'<path d="M4.500 15v-2.500a7.500 7.500 0 0 1 15 0V15"/><rect x="3.500" y="14" width="4" height="6" rx="1.600"/><rect x="16.500" y="14" width="4" height="6" rx="1.600"/>',doc:'<path d="M6 3.500h8.500L19 8v12.500H6z"/><path d="M9 11h7M9 14h7M9 17h4.500"/>',thi:'<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 2M9.500 2.800h5"/>',dungr:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',sair:'<path d="m6.500 6.500 11 11M17.500 6.500l-11 11"/>',tat:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="m16 9.500 5 5M21 9.500l-5 5"/>',nhac:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',xuong:'<path d="m6.500 9.500 5.500 5.500 5.500-5.500"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const NAV=[['ga','Ga tàu','ga'],['tu','Từ vựng','tu'],['nghe','Nghe','nghe'],['doc','Đọc','doc'],['thi','Thi thử','thi'],['so','Sổ từ','tu','rong']];

/* ---------- trạng thái ---------- */
let TU=[],NG={},DO={},sk=null,xem=0,V=null,hen=0;
const w=(b,i)=>{const x=TU[b-1].w[i];return{b,i,en:x[0],pos:x[1],us:x[2],uk:x[3],doc:x[4],vi:x[5],cau:x[6],dich:x[7],ghi:x[8]}};
const thuoc=b=>day(15).filter(i=>K.daHoc(b,i)).length,// ga 1 là Hội An (chủ đề 25 đến 28, thêm sau nên giữ nguyên mã cũ để không mất tiến độ), các ga sau lần lượt 4 chủ đề
 chuDe=g=>day(4).map(k=>g?(g-1)*4+k+1:25+k),gaCua=b=>b>24?0:Math.floor((b-1)/4)+1,thuocGa=g=>chuDe(g).reduce((s,b)=>s+thuoc(b),0),TONG=()=>TU.length*15;
const tongThuoc=()=>GA.reduce((s,_,g)=>s+thuocGa(g),0);
// chủ đề nên học tiếp: ưu tiên chủ đề đang dở, rồi đi tiếp từ ga xa nhất đã học
const baiKe=(g=null)=>{const toa=b=>K.kho.d.bai[b]?.toa||0;if(g!=null)return chuDe(g).find(b=>toa(b)<3)||0;const ds=GA.flatMap((_,i)=>chuDe(i)),do_=ds.find(b=>toa(b)>0&&toa(b)<3);if(do_)return do_;const n=ds.reduce((a,b,i)=>toa(b)?i:a,0);return[...ds.slice(n),...ds.slice(0,n)].find(b=>toa(b)<3)||0};
const gaDang=()=>{const b=baiKe();return b?gaCua(b):0};
const bao=s=>{const o=$('#bao');o.textContent=s;o.classList.add('hien');clearTimeout(hen);hen=setTimeout(()=>o.classList.remove('hien'),3200)};
const canh=g=>{document.body.dataset.ga=g;amCanh.canh(GA[g].anh);veCai();sk?.chon(g);sk?.den(thuocGa(g))};
const bien=s=>new RegExp('(^|[^A-Za-z])('+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![A-Za-z])','i');
const dam=(c,t)=>e(c).replace(bien(e(t)),'$1<mark>$2</mark>');
const khuyet=(c,t)=>e(c).replace(bien(e(t)),'$1<span class="trong">&nbsp;</span>');

/* ---------- khung ---------- */
const nav=r=>{$('#nav').innerHTML=NAV.map(([h,t,i,c])=>`<a href="#${h}" class="${c||''}"${r==h?' aria-current="page"':''}>${ic(i)}<span>${t}</span></a>`).join('')};
const bang=(td,than,o={})=>{m.className=o.lam?'lam':'';m.innerHTML=`<section class="bang"><div class="bdau">${o.lui?`<a class="tron" href="#${o.lui}" aria-label="Quay lại">${ic('lui')}</a>`:''}<h1>${td}</h1>${o.phai||''}</div><div class="than" tabindex="-1">${than}</div>${o.chan||''}</section>`;document.body.classList.add('ban');sk?.ban(true);amCanh.ban(true)};
const loa=(b,i,k,nh,ipa)=>`<button class="loa" data-a="doc" data-b="${b}" data-i="${i}" data-k="${k}">${ic(k==2?'cham':'loa')}<span>${nh}${ipa?`<span class="ipa">/${e(ipa)}/</span>`:''}</span></button>`;
const loaT=(b,i,k,nh)=>`<button class="loa t" data-a="doc" data-b="${b}" data-i="${i}" data-k="${k}" aria-label="${e(nh)}">${ic('loa')}</button>`;
const doc=async(b,i,k,nut)=>{const x=w(b,i);$$('.keu').forEach(n=>n.classList.remove('keu'));nut?.classList.add('keu');await phat('t'+b,i*4+k,k==3?x.cau:x.en,k==1);nut?.classList.remove('keu')};
const giong=()=>K.kho.d.cd.giong?1:0;
const nutSao=(b,i)=>`<button class="tron sao" data-a="sao" data-b="${b}" data-i="${i}" aria-pressed="${!!K.tu(b,i)?.s}" aria-label="Đánh dấu từ ${e(w(b,i).en)}">${ic('sao')}</button>`;
const chiTiet=x=>`<div class="am3">${loa(x.b,x.i,0,'Giọng Mỹ',x.us)}${loa(x.b,x.i,1,'Giọng Anh',x.uk)}${loa(x.b,x.i,2,'Đọc chậm')}</div>
 <p class="docg">Đọc gần giống: <b>${e(x.doc)}</b></p>
 <div class="vd">${loaT(x.b,x.i,3,'Nghe câu ví dụ')}<p lang="en">${dam(x.cau,x.en)}<small lang="vi">${e(x.dich)}</small></p></div>
 <p class="ghi"><b>Cách dùng:</b> ${e(x.ghi)}</p>`;

/* ---------- âm thanh, hình ảnh, tải về máy ---------- */
const APP=location.protocol=='tau:',TIENG=['Nước sông Hoài vỗ mạn thuyền, dế đêm, mái chèo, chuông gió','Sóng sông Hàn, phố đêm xa xa, còi thuyền','Gió núi qua rừng thông, chim hót, chuông chùa Linh Ứng','Sóng vỗ ghềnh đá, ve rừng, chim bìm bịp, đoàn tàu chạy xa','Gió sân chầu, chim sẻ, sáo diều, tiếng cu gáy','Sông Hương chiều tím, dế bờ sông, mái chèo khua','Chim sớm, gió qua rặng tre, chuông Thiên Mụ'];
const gat=(a,ten,phu,b)=>`<button class="gat" role="switch" aria-checked="${b}" data-a="${a}"><span>${ten}<small>${phu}</small></span><i></i></button>`;
function veCai(){const c=K.kho.d.cd,b=c.am!==0,o=$('#cai'),n=$('#amnut'),g=+document.body.dataset.ga||0;n.innerHTML=ic(b?'loa':'tat');n.setAttribute('aria-label',`Âm thanh nền và hình ảnh, ${b?'đang bật':'đang tắt'}`);if(o.hidden)return;const f=document.activeElement?.dataset?.a;
  o.innerHTML=`${gat('batam','Âm thanh '+GA[g].ten,TIENG[g],b)}<label class="keo${b?'':' mo2'}">Âm lượng<input type="range" id="to" min="0" max="100" step="5" value="${c.to??60}"${b?'':' disabled'}></label>${gat('batdan','Tiếng đàn, sáo','Đàn tranh, đàn bầu, đàn nguyệt, sáo trúc, chơi thưa hơn khi đang học',c.dan!==0)}
  <h3>Hình ảnh</h3><div class="loc" role="group" aria-label="Hình ảnh">${['Tự chọn','Đẹp nhất','Nhẹ máy'].map((x,i)=>`<button data-a="hinh" data-i="${i}" aria-pressed="${(c.hinh||0)==i}">${x}</button>`).join('')}</div>${sk?.nhe&&!c.hinh?'<p class="mo">Máy này đang dùng bản nhẹ để chạy mượt.</p>':''}
  ${APP||!('serviceWorker'in navigator)?'':`<h3>Học khi không có mạng</h3><p class="mo">Trên iPad: mở bằng Safari, bấm Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở từ đó và bấm nút dưới.</p><button class="nut p n" data-a="taihet">Tải hết về máy (32 MB)</button><p class="mo">Dùng Mac hoặc Windows? <a href="https://github.com/Ibuonphuqa795/Toeic_Learning_Academy/releases/latest" target="_blank" rel="noopener">Tải ứng dụng</a></p>`}`;
  if(f)$(`[data-a=${f}]`,o)?.focus({preventScroll:true})}
async function taiHet(n){if(n.dataset.x)return;n.dataset.x=1;try{const t=await(await fetch('data/tep.json')).json(),ds=[...t.loi,...t.kho];let i=0,xong=0,hut=0;await navigator.serviceWorker.ready;navigator.storage?.persist?.().catch(()=>{});await Promise.all(day(6).map(async()=>{while(i<ds.length){const f=ds[i++];try{const r=await fetch(f);if(!r.ok)throw 0;await r.arrayBuffer()}catch(x){hut++}n.textContent=`Đang tải ${Math.round(++xong/ds.length*100)}%`}}));n.textContent=hut?`Còn thiếu ${hut} tệp, bấm để tải tiếp`:'Đã tải xong, học được khi mất mạng';if(hut)delete n.dataset.x}catch(x){n.textContent='Chưa tải được. Kiểm tra mạng rồi bấm lại';delete n.dataset.x}}

/* ---------- ga: màn hình đầu ---------- */
function veGa(){const g=xem,G=GA[g],b=baiKe(g),n=thuocGa(g),h=K.denHan().length,ch=K.chuoi(),toa=b?K.kho.d.bai[b]?.toa||0:0;
  document.body.classList.remove('ban');sk?.ban(false);amCanh.ban(false);m.className='';
  m.innerHTML=`<section class="ga"><div class="tua"><p>Ga ${g+1}, ${G.noi}</p><h1${G.ten.length>12?' class="dai"':''}>${G.ten}</h1><p class="ca">${G.ca.map(c=>`<span>${c}</span>`).join('')}</p><p class="ke">${G.ke}</p></div>
  <div class="duoi"><div class="hangve"><div class="ve"><div><small>Vé của Diễm Quỳnh${ch>1?`, đã học ${ch} ngày liền`:''}</small>
   ${b?`<h2>${e(TU[b-1].vi)}</h2>${lo(b,toa)}<a class="nut" href="#hoc-${b}">${toa?`Học tiếp toa ${toa+1}`:'Lên tàu, học 5 từ'}</a>`:`<h2>Đã thắp đủ ${n} hoa đăng ở ga này</h2><a class="nut" href="#tu">Chọn chủ đề khác</a>`}</div>
   <div><div><span class="so">${h}</span><small>từ cần ôn hôm nay</small></div>${h?'<a class="nut p n" href="#on">Ôn ngay</a>':'<a class="nut p n" href="#hanh-trinh">Hành trình</a>'}</div></div>${loiThu()}</div>
  <div class="tuyen" role="group" aria-label="Bảy ga từ Hội An đến Huế">${GA.map((x,i)=>{const t=thuocGa(i);return`<button class="g${t>=60?' q':''}" data-a="ga" data-i="${i}"${i==g?' aria-current="true"':''} aria-label="Ga ${i+1}, ${x.ten}, ${t} trên 60 từ">${x.ten}<small>${t}/60 hoa đăng</small></button>`}).join('')}</div></div></section>`}
const lo=(b,toa)=>`<div class="lo" role="img" aria-label="Đã thuộc ${thuoc(b)} trên 15 từ">${day(15).map(i=>`<i class="${K.daHoc(b,i)?'r':toa!=null&&Math.floor(i/5)==toa?'n':''}"></i>`).join('')}</div>`;

/* ---------- thư ---------- */
const TIM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3C5.400 15.600 3 12.300 3 8.900 3 6.200 5.100 4.200 7.600 4.200c1.800 0 3.400 1 4.400 2.700 1-1.700 2.600-2.700 4.400-2.700C18.900 4.200 21 6.200 21 8.900c0 3.400-2.400 6.700-9 11.400z"/></svg>',
 PHONGBI=`<span class="bi-sau"></span><span class="bi-giay"></span><span class="bi-truoc"></span><span class="bi-nap"></span><span class="bi-dau">${TIM}</span>`;
const loiThu=()=>{const d=K.kho.d.cd.thu;return`<a class="lathu${d?'':' moi'}" href="#thu"><span class="bi nho" aria-hidden="true">${PHONGBI}</span><span>${d?'Thư của anh':'Có thư cho em'}<small>${d?'đọc lại khi nào nản nhé':'chạm để mở'}</small></span></a>`};
const toHong=s=>e(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
function veThu(mo){document.body.classList.add('ban');sk?.ban(true);amCanh.ban(false);m.className='';const c=K.kho.d.cd,n=tongThuoc();
  if(!mo&&!c.thu){m.innerHTML=`<section class="thu dong"><h1>Có một lá thư cho em</h1><button class="bi" data-a="mothu" aria-label="Mở thư">${PHONGBI}</button><p>Chạm vào phong bì để mở</p></section>`;return}
  const h=K.denHan().length,b=baiKe(),doan=THU.doan.map(d=>{const o=typeof d=='string'?{chu:d}:d,t=toHong(o.chu.replace('{hoadang}',THU.hoaDang(n)));return`${o.anh?`<figure><img src="img/nen-hoian.webp" alt="Hoa đăng trôi trên sông Hoài"><figcaption>${e(THU.duoiAnh)}</figcaption></figure>`:''}<p${/^<b>.*<\/b>$/.test(t)?' class="to"':''}>${t}</p>`}).join('');
  m.innerHTML=`<section class="thu" tabindex="-1"><article class="giay"><div class="tem" aria-hidden="true"><img src="img/nen-truongtien.webp" alt=""><i>Hội An<br>Đà Nẵng<br>Huế</i></div><h1>${e(THU.chao)}</h1>${doan}<p class="ky">${e(THU.ky[0])}<span>${e(THU.ky[1])}${TIM}</span></p>${THU.taiBut.map((t,i)=>`<p class="tb"><b>Tái bút${i?' lần nữa':''}:</b> ${e(t)}</p>`).join('')}</article>
  <div class="thunut"><a class="nut" href="${h?'#on':b?'#hoc-'+b:'#tu'}">${THU.nutHoc}</a><a class="nut p" href="#ga">${THU.nutGap}</a></div></section>`;$('.thu').focus({preventScroll:true})}
function moThu(n){if(n.classList.contains('mo'))return;n.classList.add('mo');n.parentNode.classList.add('mo');tieng.xong();setTimeout(()=>{if(!n.isConnected)return;K.kho.d.cd.thu=1;K.luu();veThu(1);sk?.vui()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:1250)}

/* ---------- danh sách từ vựng ---------- */
function veTu(){const h=K.denHan().length;bang('Từ vựng',`<div class="haio"><a class="o" href="#on"><b>${h}</b>từ cần ôn hôm nay</a><a class="o v" href="#so"><b>${tongThuoc()}/${TONG()}</b>từ đã thuộc, mở sổ từ</a></div>
  <p class="luat">Mỗi chủ đề có 3 toa, mỗi toa 5 từ: <b>đoán nghĩa</b> trước, nghe và đọc to theo, rồi tự nhớ lại bằng cách gõ. Từ học xong thắp một hoa đăng ở ga đó.</p>
  ${GA.map((G,g)=>`<div class="nhom"><figure><img src="img/nen-${G.anh}.webp" alt="" loading="lazy"></figure><div><h2>${G.ten}</h2>${chuDe(g).map(b=>{const t=K.kho.d.bai[b]?.toa||0;return`<a class="hang" href="#hoc-${b}"><span>${e(TU[b-1].vi)}<small>${e(TU[b-1].en)}${t>=3?', đã xong':t?`, xong ${t}/3 toa`:''}</small></span>${lo(b)}</a>`}).join('')}</div></div>`).join('')}`)}

/* ---------- bài học chủ động ---------- */
const nghiaTach=s=>s.toLowerCase().split(/[,;()]/).map(x=>x.trim()).filter(Boolean),trung=(a,b)=>{const y=nghiaTach(b.vi);return a.en==b.en||nghiaTach(a.vi).some(p=>y.some(q=>p==q||(p.length>3&&q.includes(p))||(q.length>3&&p.includes(q))))};
const nhieuTu=(x,n)=>{const ra=[],lay=ds=>{for(const y of tron(ds)){if(ra.length>=n)return;if(!trung(x,y)&&!ra.some(z=>trung(z,y)))ra.push(y)}};const cung=day(15).filter(i=>i!=x.i).map(i=>w(x.b,i)),p=x.pos.split(',')[0];lay(cung.filter(y=>y.pos.split(',')[0]==p));if(ra.length<n)lay(TU.flatMap(t=>t.w.map((_,i)=>w(t.id,i))).filter(y=>y.pos.split(',')[0]==p));if(ra.length<n)lay(cung);return ra};
function hocBai(b){const t0=K.kho.d.bai[b]?.toa||0,t=t0>=3?0:t0;batToa(b,t)}
function batToa(b,t){canh(gaCua(b));napTruoc('t'+b);const ids=day(5).map(k=>t*5+k),noi=/adv|conj|prep/,kieu=tron(['go','dien','chep','go','dien']);
  V={loai:'hoc',b,t,sai:new Set(),n:0,kq:null,ds:ids.map(i=>[b,i]),hang:[...ids.map(i=>({k:'doan',b,i})),{k:'ghep'},...tron(ids).map((i,j)=>({k:noi.test(w(b,i).pos)&&kieu[j]=='go'?'dien':kieu[j],b,i}))]};veBuoc()}
function onTap(){const ds=K.denHan().slice(0,20);if(!ds.length){const b=baiKe();bang('Ôn hôm nay',`<h2>Hôm nay chưa có từ nào đến hạn</h2><p>Từ vừa học sẽ quay lại sau 1, 2, 4, 8, 16 rồi 32 ngày. Nhớ được thì khoảng nghỉ dài gấp đôi, quên thì về lại 1 ngày.</p><div class="nutnhom">${b?`<a class="nut" href="#hoc-${b}">Học ${e(TU[b-1].vi)}</a>`:''}<a class="nut p" href="#so">Mở sổ từ</a></div>`,{lui:'ga'});return}
  canh(gaCua(ds[0][0]));V={loai:'on',sai:new Set(),n:0,kq:null,ds,hang:tron(ds).map(([b,i])=>{const o=K.tu(b,i),c=o.b<=1?['nghe','dien']:/adv|conj|prep/.test(w(b,i).pos)?['dien','chep']:['go','chep','dien'];return{k:c[Math.floor(Math.random()*c.length)],b,i}})};veBuoc()}
const DAUH={doan:'Đoán nghĩa trước khi xem',ghep:'Ghép từ với nghĩa',dien:'Điền từ vào câu',go:'Nhìn nghĩa, gõ từ tiếng Anh',chep:'Nghe và gõ lại từ',nghe:'Nghe và chọn nghĩa'};
function khungBuoc(than,chan=''){const P=V,pc=Math.round(P.n/P.hang.length*100),td=P.loai=='on'?`Ôn hôm nay<small>${P.ds.length} từ</small>`:`${e(TU[P.b-1].vi)}<small>Toa ${P.t+1} trên 3</small>`;
  bang(td,than,{lam:1,lui:P.loai=='on'?'ga':'tu',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,chan})}
const luaChon=(ds,o={})=>`<div class="lc ${o.lop||''}">${ds.map((x,i)=>`<button data-a="chon" data-i="${i}"><span class="k">${i+1}</span><span>${x}</span></button>`).join('')}</div>`;
function veBuoc(){dung();const P=V;if(P.n>=P.hang.length)return hetToa();const s=P.hang[P.n];P.kq=null;
  if(s.k=='ghep'){P.g={tr:tron(P.ds),ph:tron(P.ds),a:null,b:null,xong:new Set()};khungBuoc(`<h2>${DAUH.ghep}</h2><p class="mo">Chạm một từ, rồi chạm nghĩa của nó.</p><div class="ghep" style="margin-top:14px"><div>${P.g.tr.map(([b,i])=>`<button class="e" lang="en" data-a="ghep" data-v="a" data-i="${i}">${e(w(b,i).en)}</button>`).join('')}</div><div>${P.g.ph.map(([b,i])=>`<button data-a="ghep" data-v="b" data-i="${i}">${e(w(b,i).vi)}</button>`).join('')}</div></div>`);return}
  const x=w(s.b,s.i);let h='';
  if(s.k=='doan'||s.k=='nghe'){if(!s.o)s.o=tron([x,...nhieuTu(x,3)]);
    h=s.k=='doan'?`<div class="tudau"><div><p class="tu${x.en.length>13?' dai':''}" lang="en">${e(x.en)}</p><p class="loai">${loaiVi(x.pos)}</p></div>${loaT(x.b,x.i,giong(),'Nghe từ này')}</div><p class="cau" lang="en">${dam(x.cau,x.en)}</p><p class="hoi">Theo câu trên, từ này nghĩa là gì?</p>`
     :`<h2>${DAUH.nghe}</h2><button class="loa to" data-a="doc" data-b="${x.b}" data-i="${x.i}" data-k="${giong()}">${ic('loa')}Nghe lại</button><p class="hoi">Từ vừa nghe nghĩa là gì?</p>`;
    h+=luaChon(s.o.map(y=>e(y.vi)))+(s.k=='doan'?`<div class="nutnhom"><button class="nut p n" data-a="chuabiet">Chưa biết, cho xem luôn</button></div>`:'')}
  if(s.k=='dien'){if(!s.o)s.o=tron([x,...nhieuTu(x,3)]);h=`<h2>${DAUH.dien}</h2><p class="cau" lang="en">${khuyet(x.cau,x.en)}</p><p class="mo">${e(x.dich)}</p><div style="height:16px"></div>`+luaChon(s.o.map(y=>`<span lang="en">${e(y.en)}</span>`),{lop:'hai'})}
  if(s.k=='go')h=`<h2>${DAUH.go}</h2><p class="nghia">${e(x.vi)} <span class="loai">(${loaiVi(x.pos)})</span></p><p class="goiy" aria-label="Bắt đầu bằng chữ ${x.en[0]}, ${x.en.length} ký tự">${e(x.en.split('').map((c,i)=>i==0||/[ -]/.test(c)?c:'_').join(''))}</p>`+onhap();
  if(s.k=='chep')h=`<h2>${DAUH.chep}</h2><button class="loa to" data-a="doc" data-b="${x.b}" data-i="${x.i}" data-k="${giong()}">${ic('loa')}Nghe lại</button><div class="nutnhom">${loa(x.b,x.i,giong()?0:1,giong()?'Giọng Mỹ':'Giọng Anh')}${loa(x.b,x.i,2,'Đọc chậm')}</div>`+onhap();
  khungBuoc(h);if(s.k!='go'&&s.k!='dien')doc(x.b,x.i,giong(),$('.loa'));const n=$('#nhap');n?n.focus({preventScroll:true}):$('.than').focus({preventScroll:true})}
const onhap=()=>`<form data-f="go"><label class="an" for="nhap">Gõ từ tiếng Anh</label><input class="nhap" id="nhap" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ từ tiếng Anh"><div class="nutnhom"><button class="nut">Kiểm tra</button><button type="button" class="nut p" data-a="chuabiet">Không nhớ</button></div></form>`;
const chuan=s=>s.trim().toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ');
const lech=(a,b)=>{const d=day(b.length+1);for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!=b[j-1]));p=t}}return d[b.length]};
function traLoi(dungS,o={}){const P=V,s=P.hang[P.n],x=w(s.b,s.i);if(P.kq!=null)return;P.kq=dungS;
  if(s.k=='doan'){const D=$('.than');D.innerHTML=`<div class="tudau"><div><p class="tu${x.en.length>13?' dai':''}" lang="en">${e(x.en)}</p><p class="loai">${loaiVi(x.pos)}</p></div>${nutSao(x.b,x.i)}</div><p class="nghia">${e(x.vi)}</p>${chiTiet(x)}`;D.scrollTop=0;
    chan(o.bo?'':dungS?'d':'s',o.bo?'':dungS?'Đoán đúng':'Chưa đúng, không sao',`Nghe giọng chậm rồi <b>đọc to theo 3 lần</b>.`+(o.chon?` Bạn vừa chọn “${e(o.chon.vi)}”, đó là nghĩa của <b>${e(o.chon.en)}</b>.`:''),'Đã đọc to, tiếp tục');if(dungS)tieng.dung();doc(x.b,x.i,giong(),$('.am3 .loa:nth-child('+(giong()+1)+')'));return}
  if(!dungS){P.sai.add(x.b+'.'+x.i);P.hang.push({k:s.k,b:s.b,i:s.i,lai:1})}
  if(P.loai=='on'&&!s.lai)K.on(x.b,x.i,dungS);
  $$('.lc button').forEach((n,i)=>{n.disabled=true;if(s.o[i].en==x.en)n.classList.add('d');else if(o.i==i)n.classList.add('s')});const ip=$('#nhap');if(ip){ip.disabled=true;$$('form .nut').forEach(n=>n.hidden=true)}
  let g=`<b lang="en">${e(x.en)}</b> <span class="ipa">/${e(giong()?x.uk:x.us)}/</span>: ${e(x.vi)}.`;
  if(s.k=='dien'){const ds=s.o.filter(y=>y.en!=x.en);g+=`<br>Loại ${ds.map(y=>`<b lang="en">${e(y.en)}</b> (${e(y.vi)})`).join(', ')}: không khớp nghĩa câu.`}
  else if(o.go!=null&&!dungS)g+=o.go?`<br>Bạn gõ “${e(o.go)}”${lech(o.go,chuan(x.en))==1?', chỉ lệch một chữ.':'.'}`:'';
  if(!dungS)g+=` Từ này sẽ hỏi lại ở cuối ${P.loai=='on'?'lượt ôn':'toa'}.`;
  dungS?tieng.dung():tieng.sai();chan(dungS?'d':'s',dungS?'Đúng':'Chưa đúng',g,'Tiếp tục');if(s.k!='nghe')setTimeout(()=>{if(V==P&&P.kq!=null)doc(x.b,x.i,giong())},420)}
function chan(l,td,g,nut,a='tiep'){$('.chan')?.remove();const d=document.createElement('div');d.className='chan '+l;d.innerHTML=`${td?`<b class="kq">${ic(l=='d'?'dungr':'sair')}${td}</b>`:''}<div class="gt">${g}</div><button class="nut" data-a="${a}">${nut}</button>`;$('.bang').append(d);$('.nut',d).focus({preventScroll:true})}
function ghepCham(n){const P=V,G=P.g,i=+n.dataset.i,v=n.dataset.v;if(n.classList.contains('x'))return;$$(`.ghep button.c[data-v=${v}]`).forEach(x=>x.classList.remove('c'));G[v]=i;n.classList.add('c');if(v=='a')doc(P.b,i,giong());if(G.a==null||G.b==null)return;
  const A=$(`.ghep button[data-v=a][data-i="${G.a}"]`),B=$(`.ghep button[data-v=b][data-i="${G.b}"]`);if(G.a==G.b){for(const x of[A,B]){x.className=(x.dataset.v=='a'?'e ':'')+'x'}G.xong.add(G.a);tieng.dung();if(G.xong.size==5)chan('d','Ghép đủ 5 từ','Giờ thử tự nhớ mà không nhìn gợi ý.','Tiếp tục')}
  else{P.sai.add(P.b+'.'+G.a);tieng.sai();for(const x of[A,B]){x.classList.remove('c');x.classList.add('lech');setTimeout(()=>x.classList.remove('lech'),420)}}G.a=G.b=null}
function hetToa(){const P=V;dung();if(P.loai=='hoc'){P.ds.forEach(([b,i])=>K.hoc(b,i,P.sai.has(b+'.'+i)));const o=K.kho.d.bai[P.b]||{toa:0};o.toa=Math.max(o.toa,P.t+1);K.kho.d.bai[P.b]=o;K.luu()}
  const g=P.loai=='hoc'?gaCua(P.b):xem;sk?.den(thuocGa(sk.dang<0?g:sk.dang));sk?.vui();tieng.xong();const sai=P.ds.filter(([b,i])=>P.sai.has(b+'.'+i)),dg=P.ds.length-sai.length;
  const ds=`<ul class="dstu">${P.ds.map(([b,i])=>{const x=w(b,i),s=P.sai.has(b+'.'+i);return`<li>${loaT(b,i,giong(),'Nghe '+x.en)}<div><b lang="en">${e(x.en)}</b> <span class="ipa">/${e(giong()?x.uk:x.us)}/</span><br>${e(x.vi)}</div><small>${s?'gặp lại ngày mai':'gặp lại sau '+(K.tu(b,i).h-K.homNay())+' ngày'}</small></li>`}).join('')}</ul>`;
  if(P.loai=='on'){const con=K.denHan().length;bang('Ôn xong',`<h2>Nhớ đúng ngay ${dg} trên ${P.ds.length} từ</h2><p>Từ nhớ được sẽ quay lại sau khoảng nghỉ dài gấp đôi. Từ quên quay lại ngày mai.</p>${ds}`,{lui:'ga',chan:`<div class="chan hai">${con?'<button class="nut" data-a="onnua">Ôn tiếp</button>':''}<a class="nut ${con?'p':''}" href="#ga">Về ga</a></div>`});V=null;return}
  const het=P.t>=2,ke=het?baiKe():P.b;bang(e(TU[P.b-1].vi),`<h2>${het?'Đã xong cả chủ đề, ':''}${het?'thêm':'Thêm'} 5 hoa đăng ở ${GA[g].ten}</h2><p>${dg==5?'Đúng cả 5 từ ngay lần đầu.':`Đúng ngay ${dg} từ. ${sai.length} từ còn lại sẽ quay lại sớm hơn.`} Ga này đã sáng ${thuocGa(g)} trên 60 hoa đăng.</p>${ds}`,{lui:'tu',chan:`<div class="chan hai">${ke?`<button class="nut" data-a="toa" data-b="${ke}" data-t="${het?K.kho.d.bai[ke]?.toa||0:P.t+1}">${het?'Học '+e(TU[ke-1].vi):'Lên toa '+(P.t+2)}</button>`:''}<a class="nut p" href="#ga">Ngắm cảnh</a></div>`});xem=g;V=null}

/* ---------- sổ từ ---------- */
let loc={k:'hoc',s:''};
function veSo(){if(loc.k=='hoc'&&!tongThuoc())loc.k='tat';bang('Sổ từ',`<label for="tim">Tìm từ tiếng Anh hoặc nghĩa tiếng Việt<input class="hop" id="tim" type="search" value="${e(loc.s)}" autocomplete="off"></label><div class="loc" role="group" aria-label="Lọc từ">${[['hoc','Đã thuộc'],['sai','Hay sai'],['sao','Đánh dấu'],['tat','Tất cả '+TONG()]].map(([k,t])=>`<button data-a="loc" data-k="${k}" aria-pressed="${loc.k==k}">${t}</button>`).join('')}</div><div id="kqtu"></div>`,{lui:'tu'});dsSo()}
const boDau=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
function dsSo(){const q=boDau(loc.s.trim()),ds=TU.flatMap(t=>t.w.map((_,i)=>w(t.id,i))).filter(x=>{if(q)return boDau(x.en).includes(q)||boDau(x.vi).includes(q);const o=K.tu(x.b,x.i);return loc.k=='tat'||(loc.k=='hoc'&&o?.b)||(loc.k=='sai'&&o?.x)||(loc.k=='sao'&&o?.s)});if(loc.k=='sai'&&!q)ds.sort((a,b)=>K.tu(b.b,b.i).x-K.tu(a.b,a.i).x);
  $('#kqtu').innerHTML=ds.length?`<p class="mo">${ds.length} từ. Chạm vào từ để xem đủ phiên âm, cách đọc và ví dụ.</p>`+ds.map(x=>{const o=K.tu(x.b,x.i);return`<details class="w" data-w="${x.b}.${x.i}"><summary>${loaT(x.b,x.i,giong(),'Nghe '+x.en)}<div><b lang="en">${e(x.en)}</b> <span class="ipa">/${e(giong()?x.uk:x.us)}/</span><br>${e(x.vi)}<small>${loc.k=='sai'&&o?.x?`, sai ${o.x} lần`:''}</small></div>${ic('xuong')}</summary></details>`}).join(''):`<p>${q?'Không có từ nào khớp. Thử gõ ít chữ hơn.':loc.k=='sao'?'Chưa đánh dấu từ nào. Bấm ngôi sao trên thẻ từ để lưu vào đây.':loc.k=='sai'?'Chưa có từ nào làm sai.':'Học xong một toa thì từ sẽ hiện ở đây.'}</p>`}

/* ---------- bộ câu hỏi dùng chung cho Part 1 đến 7 ---------- */
const kho7=p=>p<5?NG['p'+p]:DO['p'+p],CC='ABCD';
const taoBo=(p,d)=>{const qs=p==1||p==2?[{o:d.o.map(x=>x[0]),r:d.a}]:p==5?[{o:d.o,r:0,h:d.cau}]:p==6?d.q.map(q=>({o:q[0],r:0,gt:q[1],gs:q[2]})):d.q.map(q=>({h:q[0],o:q[1],r:0,gt:q[2]}));return{p,d,qs:qs.map(q=>({...q,p:p<3?day(q.o.length):tron(day(q.o.length)),c:null})),xong:false}};
const idCau=(B,j)=>B.qs.length>1||B.p==3||B.p==4||B.p>5?B.d.id+'.'+j:B.d.id;
const dungCau=q=>q.c!=null&&q.p[q.c]==q.r;
const nutChon=(B,j,an)=>{const q=B.qs[j],x=B.xong;return`<div class="lc${an?' chu':q.o.every(o=>o.length<18)?' hai':''}"${an?` style="--n:${q.o.length}"`:''}>${q.p.map((g,i)=>{const l=x?(g==q.r?'d':i==q.c?'s':''):i==q.c?'c':'';return`<button data-a="tl" data-j="${j}" data-i="${i}" class="${l}"${x?' disabled':''} aria-pressed="${i==q.c}">${an?CC[i]:`<span class="k">${CC[i]}</span><span lang="en">${e(q.o[g])}</span>`}</button>`}).join('')}</div>`};
const bangSo=b=>b?`<div class="cuon"><table><thead><tr>${b.cot.map(c=>`<th>${e(c)}</th>`).join('')}</tr></thead><tbody>${b.dong.map(r=>`<tr>${r.map(c=>`<td>${e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
const gt=(q,h)=>`<div class="gth ${dungCau(q)?'d':'s'}">${h}</div>`;
const maynghe=(thi)=>`<div class="may">${thi?'':`<button class="pl" data-a="pl" aria-label="Phát hoặc dừng">${ic('phat')}</button><button data-a="lui5" aria-label="Lùi 5 giây">−5s</button>`}<div class="vach" aria-hidden="true"><i></i></div>${thi?'<button class="pl" data-a="pl" aria-label="Phát" hidden>'+ic('phat')+'</button><span id="tt">Đang phát</span>':'<button data-a="td" aria-label="Đổi tốc độ">1×</button>'}</div>`;
function noiDung(B,thi){const{p,d,qs,xong}=B;let h='';
  if(p==1){h=`<figure class="anhp${xong?' be':''}"><img src="img/${e(d.anh)}.webp" alt="Ảnh câu hỏi Part 1"></figure>${maynghe(thi)}`+(xong?'':nutChon(B,0,1))}
  if(p==2)h=maynghe(thi)+(xong?'':`<p class="hoi">Nghe câu hỏi và ba câu trả lời, rồi chọn</p>`+nutChon(B,0,1));
  if(xong&&p<3){const q=qs[0];h+=gt(q,dungCau(q)?'<p><b>Đúng.</b></p>':`<p><b>${q.c==null?'Chưa trả lời.':'Bạn chọn '+CC[q.c]+'.'}</b> Đáp án đúng là ${CC[q.r]}.</p>`)+`<ul class="loi" style="margin-top:10px">${p==2?`<li>${dongLoa(d.id,0,d.q[0])}<div><b lang="en">${e(d.q[0])}</b><small>${e(d.q[1])}</small></div></li>`:''}${d.o.map((o,i)=>`<li class="${i==d.a?'d':''}">${dongLoa(d.id,p==1?i*2+1:i*2+2,o[0])}<div><b>${CC[i]}.</b> <span lang="en">${e(o[0])}</span><small>${e(o[1])}</small><p class="w">${e(o[2])}</p></div></li>`).join('')}</ul>`}
  if(p==3||p==4){h=maynghe(thi)+(d.bang?`<div class="bai"><h3 lang="en">${e(d.bang.ten)}</h3>${bangSo(d.bang)}</div>`:'')+qs.map((q,j)=>`<div class="ch"><p class="de" lang="en">${j+1}. ${e(q.h)}</p>${nutChon(B,j)}${xong?gt(q,`<p>${e(q.gt)}</p>`):''}</div>`).join('');
    if(xong)h+=`<h3>Lời thoại</h3><p class="mo">Chạm loa để nghe lại từng câu, rồi đọc theo.</p><ul class="loi">${d.l.map((l,i)=>`<li data-l="${i}">${dongLoa(d.id,i,l[1])}<div><b>${{W:'Nữ',M:'Nam',W2:'Nữ 2',M2:'Nam 2'}[l[0]]||e(l[0])}:</b> <span lang="en">${e(l[1])}</span><small>${e(l[2])}</small></div></li>`).join('')}</ul>`}
  if(p==5){const q=qs[0];h=`<p class="loai">${e(d.loai)}</p><p class="cau" lang="en">${e(d.cau).replace('___',xong?`<span class="trong">${e(d.o[0])}</span>`:'<span class="trong">&nbsp;</span>')}</p>${xong?`<p class="mo">${e(d.dich)}</p>`:''}<div style="height:14px"></div>${nutChon(B,0)}`+(xong?gt(q,`<p><b>Vì sao ${e(d.o[0])}:</b> ${e(d.dung)}</p><p><b>Vì sao loại các đáp án khác:</b> ${e(d.sai)}</p><p class="mo">Quy tắc nhanh: ${NP[d.loai]||''}</p>`):'')}
  if(p==6){h=baiDoc(d,xong,t=>e(t).replace(/\((\d)\)/g,(_,n)=>{const q=qs[n-1],c=xong?q.o[0]:q.c!=null?q.o[q.p[q.c]]:'';return`<span class="cr">(${n}) ${c?e(c):'______'}</span>`}))+qs.map((q,j)=>`<div class="ch"><p class="de">Chỗ trống (${j+1})</p>${nutChon(B,j)}${xong?gt(q,`<p><b>Vì sao đúng:</b> ${e(q.gt)}</p><p><b>Vì sao loại:</b> ${e(q.gs)}</p>`):''}</div>`).join('')}
  if(p==7)h=d.bai.map(b=>baiDoc(b,xong,e)).join('')+qs.map((q,j)=>`<div class="ch"><p class="de" lang="en">${j+1}. ${e(q.h)}</p>${nutChon(B,j)}${xong?gt(q,`<p>${e(q.gt)}</p>`):''}</div>`).join('');
  return h}
const dongLoa=(id,k,c)=>`<button class="loa t" data-a="doan" data-id="${e(id)}" data-k="${k}" data-c="${e(c)}" aria-label="Nghe lại câu này">${ic('loa')}</button>`;
const baiDoc=(b,dich,f)=>`<article class="bai" lang="en">${b.tieu?`<h3>${e(b.tieu)}</h3>`:''}${b.dau?`<dl>${b.dau.map(([a,c])=>`<dt>${e(a)}</dt><dd>${e(c)}</dd>`).join('')}</dl>`:''}${bangSo(b.bang)}${(b.doan||[]).map(([en,vi])=>`<p>${f(en)}${dich?`<span class="dich" lang="vi">${e(vi)}</span>`:''}</p>`).join('')}</article>`;
// máy phát bài nghe
const au=new Audio();au.preload='auto';let auId='',thiNghe=false;
const napAu=id=>{if(auId!=id){au.src='audio/'+id+'.mp3';auId=id}au.playbackRate=1};
const phatAu=()=>{dung();au.play().catch(()=>{const n=$('.may .pl');if(n){n.hidden=false}const t=$('#tt');if(t)t.textContent='Bấm nút để nghe'})};
au.addEventListener('timeupdate',()=>{const v=$('.may .vach i');if(v&&au.duration)v.style.width=au.currentTime/au.duration*100+'%'});
for(const s of['play','pause','ended'])au.addEventListener(s,()=>{amCanh.cam(!au.paused&&!au.ended||V?.loai=='thi');const n=$('.may .pl');if(n)n.innerHTML=ic(au.paused?'phat':'dung');const t=$('#tt');if(t){t.textContent=s=='ended'?'Đã phát xong':au.paused?'Tạm dừng':'Đang phát';if(s=='play')n.hidden=true}});
au.addEventListener('error',()=>{if(!auId)return;const t=$('.may');if(t&&au.error)bao('Không tải được tệp nghe. Kiểm tra mạng rồi mở lại câu này.')});
const imAu=()=>{au.pause();dung()};

/* ---------- mục lục Nghe, Đọc ---------- */
const trangThai=(p,d)=>{const n=p==1||p==2||p==5?[d.id]:d.q.map((_,j)=>d.id+'.'+j),a=n.map(k=>K.kho.d.cau[k]).filter(Boolean);return a.length<n.length?'':a.every(x=>x.d)?'d':a.some(x=>x.d)?'l':'s'};
const demDung=p=>{let t=0,d=0;for(const x of kho7(p)){const n=p==1||p==2||p==5?[x.id]:x.q.map((_,j)=>x.id+'.'+j);for(const k of n){t++;if(K.kho.d.cau[k]?.d)d++}}return[d,t]};
function veMuc(nghe){const ps=nghe?[1,2,3,4]:[5,6,7],ke=ps.filter(p=>p!=5).flatMap(p=>kho7(p).map((d,i)=>[p,i,trangThai(p,d)])).find(x=>!x[2]);bang(nghe?'Nghe':'Đọc',(ke&&nghe?`<a class="nut" style="width:100%;margin-bottom:18px" href="#p${ke[0]}-${ke[1]+1}">Làm tiếp ${PH[ke[0]].ten}, bài ${ke[1]+1}</a>`:'')+ps.map(p=>{const[d,t]=demDung(p),ds=kho7(p);let h=`<section class="phan"><h2>${PH[p].ten}<small>đúng ${d}/${t} câu</small></h2><p>${PH[p].luat}</p>`;
    if(p==5){h+=Object.keys(NP).map(l=>{const c=ds.filter(x=>x.loai==l),g=c.filter(x=>K.kho.d.cau[x.id]?.d).length;return`<button class="hang" data-a="p5" data-l="${e(l)}"><span>${e(l)}<small>đúng ${g}/${c.length} câu</small></span>${ic('phat')}</button>`}).join('')+`<div class="nutnhom"><button class="nut" data-a="p5">Trộn 10 câu</button></div>`}
    else h+=`<div class="so10">${ds.map((x,i)=>`<a class="${trangThai(p,x)}" href="#p${p}-${i+1}" aria-label="${PH[p].ten}, bài ${i+1}">${i+1}</a>`).join('')}</div>`;return h+'</section>'}).join('')+`<p class="mo" style="margin-top:14px">Ô xanh là đúng hết, ô vàng là đúng một phần, ô đỏ là cần làm lại.</p>`)}
function moBai(p,i){const ds=kho7(p),d=ds[i];if(!d)return di(p<5?'nghe':'doc');V={loai:'bai',p,i,bo:[taoBo(p,d)],n:0};veBai();if(p<5){napAu(d.id);phatAu()}}
function moP5(l){const ds=DO.p5,moi=x=>{const o=K.kho.d.cau[x.id];return o?o.d?2:0:1};const c=l?tron(ds.filter(x=>x.loai==l)).sort((a,b)=>moi(a)-moi(b)):tron(ds).sort((a,b)=>moi(a)-moi(b)).slice(0,10);V={loai:'bai',p:5,l,bo:c.map(x=>taoBo(5,x)),n:0};veBai()}
function veBai(){const P=V,B=P.bo[P.n],n=kho7(P.p).length,tu5=P.p==5;const xong=B.xong,cuoi=tu5?P.n>=P.bo.length-1:P.i>=n-1,tl=B.qs.filter(q=>q.c!=null).length;
  let c='';if(xong)c=`<div class="chan hai">${cuoi?(tu5?`<button class="nut" data-a="hetp5">Xem kết quả</button>`:''):`<button class="nut" data-a="baike">${tu5?'Câu tiếp':'Bài tiếp'}</button>`}<a class="nut p" href="#${P.p<5?'nghe':'doc'}">Danh sách</a></div>`;else if(B.qs.length>1)c=`<div class="chan"><button class="nut" data-a="ktra"${tl<B.qs.length?' disabled':''}>${tl<B.qs.length?`Đã chọn ${tl}/${B.qs.length} câu`:'Kiểm tra'}</button></div>`;
  const cu=$('.than')?.scrollTop||0;bang(`${PH[P.p].ten}<small>${tu5?`${P.l?e(P.l)+', câu':'Câu'} ${P.n+1} trên ${P.bo.length}`:`Bài ${P.i+1} trên ${n}${B.d.ten&&P.p!=3&&P.p!=4?', '+e(B.d.ten):''}`}</small>`,(xong||P.n||P.p==1?'':`<p class="luat">${tu5&&P.l?NP[P.l]:PH[P.p].luat}</p>`)+noiDung(B),{lam:1,lui:P.p<5?'nghe':'doc',chan:c});if(!P.dau)$('.than').scrollTop=cu;else if(xong&&P.p>5)$('.ch').scrollIntoView({block:'start'});P.dau=false;if(P.p<5&&au.duration)$('.may .pl').innerHTML=ic(au.paused?'phat':'dung')}
function chamBo(B){B.xong=true;B.qs.forEach((q,j)=>K.cau(idCau(B,j),dungCau(q)))}
function chonTL(j,i){const P=V,B=P.bo[P.n];if(B.xong)return;const q=B.qs[j];q.c=P.loai=='thi'&&q.c==i?null:i;if(P.loai=='bai'&&B.qs.length==1){if(P.p<5)au.pause();chamBo(B);dungCau(q)?(tieng.dung(),sk?.vui()):tieng.sai();P.dau=true;return veBai()}P.loai=='thi'?veThi(true):veBai()}

/* ---------- đề ngắn tính giờ ---------- */
const CO={1:3,2:8,3:2,4:2,5:14,6:1,7:3};
const QL=[[0,5],[10,15],[20,65],[30,120],[40,180],[50,240],[60,295],[70,350],[80,405],[90,460],[97,495],[100,495]],QR=[[0,5],[20,40],[30,90],[40,145],[50,200],[60,255],[70,310],[80,370],[90,435],[97,485],[100,495]];
const quy=(b,p)=>{for(let i=1;i<b.length;i++)if(p<=b[i][0]){const[a,x]=b[i-1],[c,y]=b[i];return Math.round((x+(y-x)*(p-a)/(c-a))/5)*5}return 495};
function trangThi(){const L=K.kho.d.thi;bang('Thi thử',`<section class="phan"><h2>Đề ngắn<small>khoảng 32 phút</small></h2><p>23 câu Nghe trong 12 phút, khoảng 28 câu Đọc trong 20 phút, đủ bảy phần, nhịp thời gian như đề thật. Trong lúc thi không báo đúng sai và mỗi đoạn nghe chỉ phát một lần.</p><button class="nut" data-a="thi">Bắt đầu đề ngắn</button></section>
  <section class="phan"><h2>Phòng thi 200 câu<small>2 giờ</small></h2><p>Mở đề gốc trong thư mục Drive, tô đáp án vào phiếu 200 câu ở đây. Có đồng hồ 45 phút Nghe và 75 phút Đọc, tự chấm và quy ra điểm.</p><a class="nut" href="#phong-thi">Vào phòng thi</a></section>
  <section class="phan"><h2>Kết quả đã lưu</h2>${L.length?`<div class="cuon"><table><thead><tr><th>Ngày</th><th>Đề</th><th>Nghe</th><th>Đọc</th><th>Tổng</th></tr></thead><tbody>${[...L].reverse().slice(0,20).map(x=>`<tr><td>${new Date(x.t).toLocaleDateString('vi-VN',{day:'numeric',month:'numeric'})}</td><td>${e(x.ten)}</td><td>${x.lc}</td><td>${x.rc}</td><td><b>${x.lc+x.rc}</b></td></tr>`).join('')}</tbody></table></div><p class="mo">Điểm quy đổi chỉ là ước tính.</p>`:'<p>Chưa có lần thi nào. Nên làm một đề ngắn trước để biết phần nào yếu nhất.</p>'}</section>`)}
let gio=0;
function batThi(){const uu=p=>tron(kho7(p)).sort((a,b)=>(trangThai(p,a)?1:0)-(trangThai(p,b)?1:0));let bo=[];for(const p of[1,2,3,4,5,6]){bo.push(...uu(p).slice(0,CO[p]).map(d=>taoBo(p,d)))}const don=uu(7).filter(d=>d.bai.length<2).slice(0,2),doi=uu(7).filter(d=>d.bai.length>1).slice(0,1);bo.push(...[...don,...doi].map(d=>taoBo(7,d)));
  V={loai:'thi',bo,n:0,nghe:bo.filter(b=>b.p<5).length,het:Date.now()+12*6e4,ph:'nghe'};thiNghe=true;clearInterval(gio);gio=setInterval(tichTac,500);amCanh.cam(true);veThi();ngheThi()}
const ngheThi=()=>{const B=V.bo[V.n];if(B.p<5){napAu(B.d.id);au.currentTime=0;phatAu()}else imAu()};
function tichTac(){const P=V;if(P?.loai!='thi'&&P?.loai!='phong'){clearInterval(gio);return}if(!P.het)return;const s=Math.max(0,Math.ceil((P.het-Date.now())/1000)),o=$('#dh');if(o){o.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');o.classList.toggle('g',s<60)}if(s==0){if(P.loai=='phong')return hetGioPhong();if(P.ph=='nghe')sangDoc();else hetThi()}}
function sangDoc(){const P=V;P.ph='doc';P.n=P.nghe;P.het=Date.now()+20*6e4;imAu();bao('Hết phần Nghe. 20 phút cho phần Đọc bắt đầu.');veThi()}
function veThi(giu){const P=V,B=P.bo[P.n],cuoi=P.n==P.bo.length-1,truoc=P.bo.slice(0,P.n).reduce((s,b)=>s+b.qs.length,0),tong=P.bo.reduce((s,b)=>s+b.qs.length,0),cu=giu?$('.than')?.scrollTop||0:0;
  if(giu&&B.p<5){// giữ nguyên máy phát, chỉ vẽ lại lựa chọn
    $$('.lc').forEach((n,j)=>{$$('button',n).forEach((b,i)=>{const c=B.qs[j].c==i;b.classList.toggle('c',c);b.setAttribute('aria-pressed',c)})});return}
  bang(`${PH[B.p].ten}<small>Câu ${truoc+1}${B.qs.length>1?' đến '+(truoc+B.qs.length):''} trên ${tong}</small>`,noiDung(B,true),{lam:1,phai:'<span class="dh" id="dh" role="timer"></span>',chan:`<div class="chan hai">${P.ph=='doc'&&P.n>P.nghe?'<button class="nut p" data-a="thitruoc">Câu trước</button>':''}<button class="nut" data-a="thitiep">${cuoi?'Nộp bài':P.ph=='nghe'&&P.n==P.nghe-1?'Sang phần Đọc':'Câu tiếp'}</button></div>`});$('.than').scrollTop=cu;tichTac()}
function hetThi(){const P=V;clearInterval(gio);setTimeout(()=>{if(V?.loai!='thi'||!thiNghe)amCanh.cam(false)},400);imAu();thiNghe=false;P.bo.forEach(chamBo);const dem=f=>{let d=0,t=0;for(const b of P.bo)if(f(b.p))for(const q of b.qs){t++;if(dungCau(q))d++}return[d,t]};const[dl,tl]=dem(p=>p<5),[dr,tr]=dem(p=>p>4),lc=quy(QL,dl/tl*100),rc=quy(QR,dr/tr*100);
  K.kho.d.thi.push({t:Date.now(),lc,rc,dl,tl,dr,tr,ten:'Đề ngắn'});K.luu();P.loai='kq';P.r={lc,rc,ph:day(7).map(i=>[i+1,...dem(p=>p==i+1)])};sk?.vui();tieng.xong();veKQ()}
function veKQ(){const P=V,r=P.r,yeu=[...r.ph].sort((a,b)=>a[1]/a[2]-b[1]/b[2])[0],sai=P.bo.map((b,i)=>[b,i]).filter(([b])=>b.qs.some(q=>!dungCau(q)));
  const lo5={};P.bo.filter(b=>b.p==5&&!dungCau(b.qs[0])).forEach(b=>lo5[b.d.loai]=(lo5[b.d.loai]||0)+1);const l5=Object.entries(lo5).sort((a,b)=>b[1]-a[1]);
  bang('Kết quả đề ngắn',`<div class="diem"><div>Tổng ước tính<b>${r.lc+r.rc}</b></div><div>Nghe<b>${r.lc}</b></div><div>Đọc<b>${r.rc}</b></div></div><p class="mo">Quy từ tỉ lệ đúng của ${P.bo.reduce((s,b)=>s+b.qs.length,0)} câu nên có thể lệch nhiều. Dùng để so các lần thi với nhau, không thay điểm thật.</p><a class="loithuong" href="#thu">${TIM}<span>Điểm nào thì anh cũng thương em. <u>Đọc thư của anh</u></span></a>
  <h3>Đúng theo từng phần</h3><div class="thanh">${r.ph.map(([p,d,t])=>`<span>Part ${p}</span><i><u style="width:${d/t*100}%"></u></i><span>${d}/${t}</span>`).join('')}</div>
  <p class="luat"><b>Nên luyện trước:</b> ${PH[yeu[0]].ten}. ${PH[yeu[0]].luat}${l5.length?`<br><b>Ngữ pháp hay sai:</b> ${l5.map(([a,b])=>`${e(a)} (${b} câu)`).join(', ')}.`:''}</p>
  ${sai.length?`<h3>Xem lại ${sai.length} bài có câu sai</h3><div class="so10">${sai.map(([b,i])=>`<button class="s" data-a="lai" data-i="${i}" aria-label="Xem lại bài ${i+1}, Part ${b.p}">P${b.p}</button>`).join('')}</div>`:'<h3>Không sai câu nào.</h3>'}`,{lui:'thi',chan:'<div class="chan hai"><a class="nut" href="#ga">Về ga</a><a class="nut p" href="#thi">Thi lại sau</a></div>'})}
function xemLai(i){const P=V,B=P.bo[i];if(B.p<5)napAu(B.d.id);bang(`${PH[B.p].ten}<small>Xem lại bài thi</small>`,noiDung(B),{lam:1,phai:'',chan:'<div class="chan"><button class="nut" data-a="vekq">Về bảng kết quả</button></div>'})}

/* ---------- phòng thi 200 câu với đề trong Drive ---------- */
const PHAN=[['Part 1',1,6],['Part 2',7,31],['Part 3',32,70],['Part 4',71,100],['Part 5',101,130],['Part 6',131,146],['Part 7',147,200]];
const dr=()=>{const o=K.kho.d.drive;o.tl??={};o.key??={};o.bo??=5;o.de??=1;return o};
function vePhong(){const o=dr();V={loai:'phong',nhap:V?.loai=='phong'?V.nhap:false,het:o.het||0};clearInterval(gio);gio=setInterval(tichTac,500);const nk=Object.keys(o.key).length,na=Object.keys(o.tl).length,N=V.nhap,cham=o.cham&&!N,cot=o.pha?`<span class="dh" id="dh" role="timer"></span>`:'';
  const cu=$('.phieu')?$('.than').scrollTop:0;
  bang(`Phòng thi 200 câu<small>${o.pha=='nghe'?'Đang thi phần Nghe':o.pha=='doc'?'Đang thi phần Đọc':'Phiếu trả lời cho đề trong Drive'}</small>`,`
  ${o.pha?'':`<div class="luoi"><label for="bode">Bộ đề<select class="hop" id="bode">${DR.map((x,i)=>`<option value="${i}"${i==o.bo?' selected':''}>${x[0]}</option>`).join('')}</select></label><label for="sode">Số đề<select class="hop" id="sode">${day(10).map(i=>`<option${i+1==o.de?' selected':''}>${i+1}</option>`).join('')}</select></label></div>
  <div class="nutnhom"><a class="nut p" id="modrive" target="_blank" rel="noopener" href="https://drive.google.com/drive/folders/${DR[o.bo][1]}">Mở thư mục đề</a><button class="nut" data-a="tinhgio">Bấm giờ 45 phút Nghe</button></div>
  <p class="mo">Mở đề và tệp nghe trong Drive ở tab khác, rồi quay lại đây tô đáp án. Đồng hồ tự chuyển sang 75 phút Đọc khi hết phần Nghe.</p>`}
  ${o.pha?`<div class="nutnhom">${o.pha=='nghe'?'<button class="nut n" data-a="sangdoc">Xong phần Nghe, sang Đọc</button>':''}<button class="nut p n" data-a="dunggio">Dừng đồng hồ</button></div>`:''}
  <div class="loc" role="group" aria-label="Chế độ phiếu"><button data-a="mophieu" data-n="0" aria-pressed="${!N}">Bài làm (${na}/200)</button><button data-a="mophieu" data-n="1" aria-pressed="${N}">Đáp án (${nk}/200)</button></div>
  ${N?`<p>Nhìn ảnh KEY trong thư mục đề, chạm vào ô để nhập đáp án, hoặc dán chuỗi đáp án vào hai khung dưới. Nhận cả dạng <b>1A 2C 3B</b> và dạng <b>ACBDA</b> liền nhau.</p><div class="luoi" style="margin-top:10px"><label for="kl">Đáp án câu 1 đến 100<textarea class="hop" id="kl"></textarea></label><label for="kr">Đáp án câu 101 đến 200<textarea class="hop" id="kr"></textarea></label></div><div class="nutnhom"><button class="nut n" data-a="dankey">Nhận đáp án đã dán</button></div>`:''}
  ${cham?ketQuaPhong(o):''}
  <div class="phieu">${PHAN.map(([t,a,b])=>`<h3>${t}, câu ${a} đến ${b}</h3>`+day(b-a+1).map(i=>{const q=a+i,n=t=='Part 2'?3:4,s=N?o.key[q]:o.tl[q];return`<div><span>${q}</span>${CC.slice(0,n).split('').map(c=>`<button data-a="to" data-q="${q}" data-c="${c}" class="${cham&&o.key[q]?(o.key[q]==c?'d':s==c?'s':''):s==c?'c':''}" aria-pressed="${s==c}" aria-label="Câu ${q}, ${c}"><u>${c}</u></button>`).join('')}</div>`}).join('')).join('')}</div>
  <div class="nutnhom"><button class="nut" data-a="champhong">Chấm bài</button><button class="nut p" data-a="xoaphieu">Xóa phiếu, làm đề mới</button></div>`,{lui:'thi',phai:cot});$('.than').scrollTop=cu;tichTac()}
const soPhong=o=>PHAN.map(([t,a,b])=>{let d=0,k=0;for(let q=a;q<=b;q++)if(o.key[q]){k++;if(o.key[q]==o.tl[q])d++}return[t,d,k,b-a+1]});
function ketQuaPhong(o){const s=soPhong(o),g=(a,b)=>s.slice(a,b).reduce((x,y)=>[x[0]+y[1],x[1]+y[2]],[0,0]),[dl,tl]=g(0,4),[dd,td]=g(4,7);return`<div class="diem"><div>Tổng ước tính<b>${(tl?quy(QL,dl/tl*100):0)+(td?quy(QR,dd/td*100):0)}</b></div><div>Nghe ${dl}/${tl}<b>${tl?quy(QL,dl/tl*100):'-'}</b></div><div>Đọc ${dd}/${td}<b>${td?quy(QR,dd/td*100):'-'}</b></div></div><div class="thanh">${s.filter(x=>x[2]).map(([t,d,k])=>`<span>${t}</span><i><u style="width:${d/k*100}%"></u></i><span>${d}/${k}</span>`).join('')}</div><p class="mo">Mỗi đề có bảng quy đổi riêng nên điểm có thể lệch vài chục. Câu chưa có đáp án thì chưa được tính.</p>`}
function hetGioPhong(){const o=dr();if(o.pha=='nghe'){o.pha='doc';o.het=Date.now()+75*6e4;bao('Hết 45 phút Nghe. Bắt đầu 75 phút Đọc.')}else{o.pha=null;o.het=0;bao('Hết giờ. Mở phần Đáp án để nhập key rồi chấm.')}K.luu();vePhong()}
const tachKey=(s,dau)=>{const r={},p=[...s.toUpperCase().matchAll(/(\d{1,3})\s*[.:)\-]?\s*\(?([ABCD])(?![A-Z])/g)];if(p.length>=3)p.forEach(([,n,c])=>{n=+n;if(dau==101&&n<=100)n+=100;if(n>=1&&n<=200)r[n]=c});else(s.toUpperCase().match(/[ABCD]/g)||[]).slice(0,100).forEach((c,i)=>r[dau+i]=c);return r};

/* ---------- hành trình và sao lưu ---------- */
async function veHanh(){const t=tongThuoc(),ch=K.chuoi(),hp=[['Mới học',1,1],['Đang nhớ',2,3],['Nhớ khá',4,5],['Nhớ lâu',6,6]].map(([n,a,b])=>[n,Object.values(K.kho.d.tu).filter(x=>x.b>=a&&x.b<=b).length]),c=Object.entries(NP).map(([l])=>{const ds=DO.p5.filter(x=>x.loai==l&&K.kho.d.cau[x.id]);return[l,ds.filter(x=>K.kho.d.cau[x.id].d).length,ds.length]}).filter(x=>x[2]);
  bang('Hành trình của Quỳnh',`<div class="diem"><div>Hoa đăng đã thắp<b>${t}</b>trên ${TONG()} từ</div><div>Học liền<b>${ch}</b>ngày</div><div>Câu đã đúng<b>${Object.values(K.kho.d.cau).filter(x=>x.d).length}</b>trên 168</div></div>
  <h3>Độ nhớ của từ đã học</h3><div class="thanh">${hp.map(([n,k])=>`<span>${n}</span><i><u style="width:${t?k/t*100:0}%"></u></i><span>${k}</span>`).join('')}</div>
  ${c.length?`<h3>Ngữ pháp Part 5</h3><div class="thanh">${c.map(([l,d,k])=>`<span>${e(l)}</span><i><u style="width:${d/k*100}%"></u></i><span>${d}/${k}</span>`).join('')}</div>`:''}
  <h3>Giọng đọc chính</h3><div class="loc" role="group" aria-label="Giọng đọc chính">${['Mỹ','Anh'].map((x,i)=>`<button data-a="giong" data-i="${i}" aria-pressed="${giong()==i}">Giọng ${x}</button>`).join('')}</div>
  <h3>Mang tiến độ sang máy khác</h3><p>${K.kho.ok?'Tiến độ lưu trong trình duyệt này. Xóa dữ liệu trình duyệt hoặc đổi máy thì cần mã dưới đây.':'<b>Trình duyệt đang chặn lưu trữ</b>, nên tiến độ sẽ mất khi đóng trang. Hãy chép mã dưới đây trước khi đóng.'}</p><div class="ma" id="ma">Đang tạo mã</div><div class="nutnhom"><button class="nut n" data-a="chepma">Chép mã</button></div>
  <label for="nap">Dán mã từ máy khác<textarea class="hop" id="nap" spellcheck="false"></textarea></label><div class="nutnhom"><button class="nut p n" data-a="napma">Thay tiến độ ở máy này</button></div>
  <h3>Không nghe thấy tiếng?</h3><p>Trên iPhone, gạt tắt chế độ im lặng rồi tăng âm lượng. Nếu vẫn không có tiếng, tải lại trang.</p>`,{lui:'ga'});const o=$('#ma');const s=await K.maSaoLuu();if(o)o.textContent=s}

/* ---------- điều hướng ---------- */
const di=h=>{if(location.hash=='#'+h)duong();else location.hash=h};
function duong(){const r=(location.hash.slice(1)||'ga'),P=V;if(P?.loai=='thi'&&!r.startsWith('thi-dang')){clearInterval(gio);thiNghe=false}imAu();V=null;let x;const goc=/^(hoc|on)/.test(r)?'tu':/^p[1-4]-/.test(r)?'nghe':/^p[5-7]/.test(r)?'doc':/^(phong|thi)/.test(r)?'thi':r;nav(goc);$('#cai').hidden=true;$('#amnut').setAttribute('aria-expanded',false);amCanh.cam(r=='phong-thi'&&K.kho.d.drive?.pha=='nghe');
  if(x=r.match(/^hoc-(\d+)$/)){const b=+x[1];if(b>=1&&b<=TU.length){xem=gaCua(b);return hocBai(b)}}
  if(x=r.match(/^p([1-467])-(\d+)$/))return moBai(+x[1],x[2]-1);
  {const g={nghe:3,doc:4,thi:6,'phong-thi':6,so:5,'hanh-trinh':5,thu:0}[r];if(g!=null&&innerWidth>900)canh(g);else if(sk&&sk.dang<0||r=='tu')canh(xem)}
  ({tu:veTu,on:onTap,so:veSo,nghe:()=>veMuc(1),doc:()=>veMuc(0),thi:trangThi,'phong-thi':vePhong,'hanh-trinh':veHanh,thu:()=>veThu()}[r]||(()=>{nav('ga');canh(xem);veGa()}))()}
const HD={
  ga:n=>{xem=+n.dataset.i;canh(xem);veGa()},mothu:moThu,cai:()=>{const c=$('#cai'),m=c.hidden;c.hidden=!m;$('#amnut').setAttribute('aria-expanded',m);if(m){veCai();c.focus({preventScroll:true})}},
  batam:()=>{const c=K.kho.d.cd;c.am=c.am===0?1:0;K.luu();amCanh.dat({bat:c.am});veCai()},batdan:()=>{const c=K.kho.d.cd;c.dan=c.dan===0?1:0;K.luu();amCanh.dat({dan:c.dan});veCai()},hinh:n=>{K.kho.d.cd.hinh=+n.dataset.i;K.luu();location.reload()},taihet:taiHet,
  doc:n=>doc(+n.dataset.b,+n.dataset.i,+n.dataset.k,n),doan:async n=>{au.pause();$$('.keu').forEach(x=>x.classList.remove('keu'));n.classList.add('keu');await phat(n.dataset.id,+n.dataset.k,n.dataset.c);n.classList.remove('keu')},
  sao:n=>{const s=K.sao(+n.dataset.b,+n.dataset.i);n.setAttribute('aria-pressed',s);bao(s?'Đã đánh dấu, xem lại trong Sổ từ':'Đã bỏ đánh dấu')},
  chon:n=>{const s=V.hang[V.n],y=s.o[+n.dataset.i],dg=y.en==w(s.b,s.i).en;traLoi(dg,{i:+n.dataset.i,chon:dg?null:y})},chuabiet:()=>traLoi(false,{bo:1}),ghep:ghepCham,tiep:()=>{V.n++;veBuoc()},
  toa:n=>{const b=+n.dataset.b;if(b!=+location.hash.split('-')[1])history.replaceState(null,'','#hoc-'+b);xem=gaCua(b);batToa(b,+n.dataset.t)},onnua:onTap,
  loc:n=>{loc.k=n.dataset.k;loc.s='';veSo()},
  pl:()=>{if(au.paused){if(au.ended)au.currentTime=0;phatAu()}else au.pause()},lui5:()=>{au.currentTime=Math.max(0,au.currentTime-5)},td:n=>{const r=au.playbackRate==1?.8:1;au.playbackRate=r;n.textContent=r==1?'1×':'0,8×'},
  p5:n=>{history.replaceState(null,'','#doc');moP5(n.dataset.l)},tl:n=>chonTL(+n.dataset.j,+n.dataset.i),ktra:()=>{const B=V.bo[V.n];au.pause();chamBo(B);const d=B.qs.filter(dungCau).length;d==B.qs.length?(tieng.xong(),sk?.vui()):tieng.sai();V.dau=true;veBai();bao(`Đúng ${d} trên ${B.qs.length} câu`)},
  baike:()=>{if(V.p==5){V.n++;V.dau=true;veBai();$('.than').scrollTop=0}else di(`p${V.p}-${V.i+2}`)},
  hetp5:()=>{const P=V,d=P.bo.filter(b=>dungCau(b.qs[0])).length;sk?.vui();tieng.xong();bang('Part 5',`<h2>Đúng ${d} trên ${P.bo.length} câu</h2><p>${d==P.bo.length?'Không sai câu nào.':'Đọc lại lý do của các câu sai, rồi làm lại nhóm này. Câu sai sẽ được xếp lên đầu.'}</p><ul class="dstu">${P.bo.filter(b=>!dungCau(b.qs[0])).map(b=>`<li><div><span lang="en">${e(b.d.cau).replace('___',`<b>${e(b.d.o[0])}</b>`)}</span><br><small>${e(b.d.dung)}</small></div></li>`).join('')}</ul>`,{lui:'doc',chan:`<div class="chan hai"><button class="nut" data-a="p5"${P.l?` data-l="${e(P.l)}"`:''}>Làm lại</button><a class="nut p" href="#doc">Danh sách</a></div>`})},
  thi:batThi,thitiep:()=>{const P=V;if(P.n==P.bo.length-1)return hetThi();if(P.ph=='nghe'&&P.n==P.nghe-1)return sangDoc();P.n++;veThi();if(P.ph=='nghe')ngheThi()},thitruoc:()=>{V.n--;veThi()},lai:n=>xemLai(+n.dataset.i),vekq:()=>{imAu();veKQ()},
  tinhgio:()=>{const o=dr();o.pha='nghe';o.het=Date.now()+45*6e4;o.cham=0;K.luu();vePhong()},sangdoc:()=>{const o=dr();o.pha='doc';o.het=Date.now()+75*6e4;K.luu();vePhong()},dunggio:()=>{const o=dr();o.pha=null;o.het=0;K.luu();vePhong()},mophieu:n=>{V.nhap=n.dataset.n=='1';vePhong()},
  to:n=>{const o=dr(),q=n.dataset.q,k=V.nhap?o.key:o.tl;if(k[q]==n.dataset.c)delete k[q];else k[q]=n.dataset.c;if(!V.nhap&&o.cham)o.cham=0;K.luu();for(const b of n.parentNode.querySelectorAll('button')){const c=k[q]==b.dataset.c;b.className=c?'c':'';b.setAttribute('aria-pressed',c)}},
  dankey:()=>{const o=dr(),a={...tachKey($('#kl').value,1),...tachKey($('#kr').value,101)},n=Object.keys(a).length;if(!n)return bao('Chưa thấy đáp án nào. Dán dạng 1A 2C 3B hoặc ACBDA.');Object.assign(o.key,a);K.luu();vePhong();bao(`Đã nhận ${n} đáp án`)},
  champhong:()=>{const o=dr();if(!Object.keys(o.key).length){V.nhap=true;vePhong();return bao('Nhập đáp án trước rồi mới chấm được.')}o.cham=1;o.pha=null;o.het=0;V.nhap=false;const s=soPhong(o),g=(a,b,i)=>s.slice(a,b).reduce((x,y)=>x+y[i],0),dl=g(0,4,1),tl=g(0,4,2),dd=g(4,7,1),td=g(4,7,2);K.kho.d.thi.push({t:Date.now(),lc:tl?quy(QL,dl/tl*100):0,rc:td?quy(QR,dd/td*100):0,dl,tl,dr:dd,tr:td,ten:DR[o.bo][0]+', đề '+o.de});K.luu();sk?.vui();tieng.xong();vePhong();$('.diem').scrollIntoView({block:'center'})},
  xoaphieu:n=>{if(n.dataset.x!='1'){n.dataset.x='1';n.textContent='Bấm lần nữa để xóa';return}const o=dr();K.kho.d.drive={bo:o.bo,de:o.de};K.luu();vePhong();bao('Đã xóa phiếu')},
  giong:n=>{K.kho.d.cd.giong=+n.dataset.i;K.luu();$$('[data-a=giong]').forEach(x=>x.setAttribute('aria-pressed',x==n))},
  chepma:async()=>{const t=$('#ma').textContent;try{await navigator.clipboard.writeText(t);bao('Đã chép mã. Dán vào tin nhắn hoặc ghi chú để giữ.')}catch(x){const r=document.createRange();r.selectNodeContents($('#ma'));const s=getSelection();s.removeAllRanges();s.addRange(r);bao('Trình duyệt không cho chép tự động. Mã đã được bôi đen, hãy chép bằng tay.')}},
  napma:async n=>{const v=$('#nap').value;if(!v.trim())return bao('Dán mã vào khung trước đã.');if(n.dataset.x!='1'){n.dataset.x='1';n.textContent='Bấm lần nữa để thay';return}try{await K.napMa(v);xem=gaDang();await veHanh();canh(xem);bao('Đã nạp tiến độ')}catch(x){bao('Mã không đọc được. Kiểm tra lại đã chép đủ chưa.')}}};
document.addEventListener('click',ev=>{const n=ev.target.closest('[data-a]');if(n&&!n.disabled){if(n.closest('summary'))ev.preventDefault();HD[n.dataset.a]?.(n)}});
// đưa chuột tới hoặc vừa chạm vào một ga là dựng sẵn cảnh đó
for(const s of['pointerover','pointerdown','focusin'])document.addEventListener(s,ev=>{const n=ev.target.closest?.('.tuyen [data-a=ga]');if(n)sk?.moi(+n.dataset.i)},{passive:true});
// trình duyệt chỉ cho phát tiếng sau một lần chạm hoặc gõ phím
for(const s of['click','keydown','touchend'])document.addEventListener(s,()=>{moKhoa();setTimeout(amCanh.xet,60);setTimeout(amCanh.xet,500)},true);
document.addEventListener('pointerdown',ev=>{const c=$('#cai');if(!c.hidden&&!ev.target.closest('#cai,#amnut')){c.hidden=true;$('#amnut').setAttribute('aria-expanded',false)}});
let thoat=0;document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(!a)return;if(V?.loai=='thi'&&Date.now()-thoat>6000){ev.preventDefault();thoat=Date.now();return bao('Đang thi. Bấm lần nữa để thoát, bài làm sẽ mất.')}if(a.getAttribute('href')==(location.hash||'#ga')){ev.preventDefault();duong()}});
document.addEventListener('click',ev=>{if(ev.target.matches('.ga,.duoi'))sk?.vui()});// chạm vào cảnh thì rồng phun lửa
document.addEventListener('submit',ev=>{ev.preventDefault();if(ev.target.dataset.f=='go'){const v=chuan($('#nhap').value);if(!v)return $('#nhap').focus();const s=V.hang[V.n];traLoi(v==chuan(w(s.b,s.i).en),{go:v})}});
document.addEventListener('input',ev=>{if(ev.target.id=='to'){K.kho.d.cd.to=+ev.target.value;amCanh.dat({to:ev.target.value/100});clearTimeout(ev.target.h);ev.target.h=setTimeout(K.luu,300)}if(ev.target.id=='tim'){loc.s=ev.target.value;dsSo()}});
document.addEventListener('change',ev=>{const o=dr();if(ev.target.id=='bode'){o.bo=+ev.target.value;$('#modrive').href='https://drive.google.com/drive/folders/'+DR[o.bo][1];K.luu()}if(ev.target.id=='sode'){o.de=+ev.target.value;K.luu()}});
document.addEventListener('toggle',ev=>{const n=ev.target;if(n.matches?.('details.w')&&n.open&&!$('.am3',n)){const[b,i]=n.dataset.w.split('.').map(Number),x=w(b,i);n.insertAdjacentHTML('beforeend',`<div class="tudau"><p class="loai">${loaiVi(x.pos)}, chủ đề ${e(TU[b-1].vi)}</p>${nutSao(b,i)}</div>${chiTiet(x)}`)}},true);
document.addEventListener('keydown',ev=>{if(ev.target.matches('input,textarea,select')||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=ev.key;
  if(k=='Escape'&&!$('#cai').hidden){$('#cai').hidden=true;$('#amnut').setAttribute('aria-expanded',false);$('#amnut').focus();return}
  if(/^[1-4]$/.test(k)&&(V?.loai=='hoc'||V?.loai=='on')){$$('.lc button')[k-1]?.click();return}
  if(k==' '&&(V?.loai=='hoc'||V?.loai=='on')&&!ev.target.matches('button,a')){ev.preventDefault();$('.loa')?.click()}
  if((k=='ArrowRight'||k=='ArrowLeft')&&$('.ga')){xem=(xem+(k=='ArrowRight'?1:GA.length-1))%GA.length;canh(xem);veGa()}});
{let x0=null,y0=0;m.addEventListener('touchstart',t=>{x0=$('.ga')?t.touches[0].clientX:null;y0=t.touches[0].clientY},{passive:true});m.addEventListener('touchend',t=>{if(x0==null)return;const d=t.changedTouches[0].clientX-x0;if(Math.abs(d)>60&&Math.abs(t.changedTouches[0].clientY-y0)<60&&$('.ga')){xem=(xem+(d<0?1:GA.length-1))%GA.length;canh(xem);veGa()}x0=null},{passive:true})}

(async()=>{try{const lay=async f=>{const r=await fetch('data/'+f+'.json');if(!r.ok)throw Error(f);return r.json()};const[a,b,c,d]=await Promise.all(['tu','nghe','doc','moc'].map(lay));TU=a;NG=b;DO=c;Object.assign(MOC,d)}
  catch(x){$('.cho h1').textContent='Tàu chưa vào ga được';$('#cho').textContent='Không tải được dữ liệu bài học. Kiểm tra mạng rồi tải lại trang.';return}
  {const c=K.kho.d.cd;amCanh.dat({bat:c.am??1,to:(c.to??60)/100,dan:c.dan??1})}window.__am=()=>amCanh.tinh;window.__sk=()=>sk?.so_;if(APP){moKhoa();setTimeout(amCanh.xet,400)}
  xem=gaDang();try{sk=sanKhau($('#canh'),$('#anhnen'),b=>document.body.classList.toggle('dungcanh',b),K.kho.d.cd.hinh||0)}catch(x){sk=null}addEventListener('hashchange',duong);duong()})();
