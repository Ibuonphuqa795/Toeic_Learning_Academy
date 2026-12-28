import {coMoi} from './co-moi.js';
import {dongBo} from './dong-bo.js';
import * as K from './kho.js';
import {lyDo} from './ly-do.js';
import {kemDung,MOC,moKhoa,phat,dung,tieng,noi,napTruoc} from './am.js';
import {amCanh} from './am-canh.js';
import {sanKhau} from './san-khau.js';
import {hopThu} from './hop-thu.js';
import {giayGhi} from './giay-ghi.js';
import {keHoach,ngaySo,soCau,choTrong} from './ke-hoach.js';
import {phongThi,hoanVi} from './phong-thi.js';
import {GIA,MayNghe,dangKy,coGiong} from './may-doc.js';
import {XA,tep,napXa} from './tieng.js';
import {luyenYeu} from './luyen-yeu.js';
import {part2,loaiHoi} from './part2.js';
import {loaiCauHoi,loaiCau} from './loai-cau.js';
import {deDrive} from './de-drive.js';
import {luyenThem} from './luyen-them.js';
import {ngheTu} from './nghe-tu.js';
import {hoTu} from './ho-tu.js';
import {diChung} from './di-chung.js';
import {locTu} from './loc-tu.js';
import {theTu} from './the-tu.js';
import {tuSai} from './tu-sai.js';
import {nhipDoc} from './nhip-doc.js';
import {luyenTai} from './luyen-tai.js';
import {ngheY} from './nghe-y.js';
import {ghepCau} from './ghep-cau.js';
import {dichCum} from './cum.js';import {thaDen} from './tha-den.js';
import {truyen} from './chuyen.js';import {ngatCum} from './ngat-cum.js';
import {giuBan} from './giu-ban.js';
import {troChoi} from './tro-choi.js';
import {meoNha,mocChuoi} from './meo-nha.js';
const $=(s,g=document)=>g.querySelector(s),$$=(s,g=document)=>[...g.querySelectorAll(s)];
const E={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'},e=s=>String(s??'').replace(/[&<>"']/g,c=>E[c]);
const tron=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const day=n=>[...Array(n).keys()],m=$('#m');

/* ---------- dữ liệu cố định ---------- */
const GA=[
 {ten:'Phố cổ Hội An',noi:'bên sông Hoài',anh:'hoian',ca:['Hội An bán gấm, bán điều,','Kim Bồng bán vải, Trà Nhiêu bán hàng.'],ke:'Chùa Cầu do thương nhân Nhật dựng từ thế kỷ 17, nay in trên tờ 20.000 đồng. Đêm rằm phố tắt bớt đèn điện, thắp lồng đèn và thả hoa đăng.'},
 {ten:'Cầu Rồng',noi:'Đà Nẵng',anh:'caurong',ca:['Đứng bên ni Hàn, ngó bên tê Hà Thân, nước xanh như tàu lá;','Đứng bên tê Hà Thân, ngó về Hàn, phố xá nghinh ngang.'],ke:'Dài 666 m, đầu rồng hướng ra Biển Đông. Tối cuối tuần rồng phun lửa, và mỗi lần Quỳnh học xong một toa cũng vậy.'},
 {ten:'Bán đảo Sơn Trà',noi:'nhìn trọn Đà Nẵng về đêm',anh:'sontra',am:'caurong',ca:['Chiều chiều mây phủ Sơn Trà,','Sóng xô Cửa Đại, trời đà chuyển mưa.'],ke:'Từ khúc cua trên núi nhìn qua vịnh, thấy cầu Thuận Phước, cầu Sông Hàn, Cầu Rồng rồi cầu Trần Thị Lý. Sơn Trà cũng là nhà của voọc chà vá chân nâu.'},
 {ten:'Cầu Vàng',noi:'Bà Nà, Đà Nẵng',anh:'bana',ca:['Đất Quảng Nam chưa mưa đà thấm,','Rượu hồng đào chưa nhấm đà say.'],ke:'Đôi bàn tay khổng lồ nâng cây cầu dài 150 m, ở độ cao hơn 1.400 m trên Bà Nà.'},
 {ten:'Đèo Hải Vân',noi:'giữa Đà Nẵng và Huế',anh:'haivan',ca:['Chiều chiều mây phủ Hải Vân,','Chim kêu ghềnh đá, gẫm thân thêm buồn.'],ke:'Tàu di sản men vách núi sát biển. Trên đỉnh đèo là Hải Vân Quan, dựng năm 1826.'},
 {ten:'Ngọ Môn',noi:'Hoàng thành Huế',anh:'ngomon',ca:['Ngọ Môn năm cửa chín lầu,','Một lầu vàng, tám lầu xanh, ba cửa thẳng, hai cửa quanh.'],ke:'Cổng chính Hoàng thành, dựng năm 1833. Lầu Ngũ Phụng có chín bộ mái, chỉ mái giữa lợp ngói vàng.'},
 {ten:'Cầu Trường Tiền',noi:'Sông Hương, Huế',anh:'truongtien',ca:['Cầu Trường Tiền sáu vài mười hai nhịp,','Em qua không kịp, tội lắm anh ơi.'],ke:'Sáu nhịp thép cong như sáu vành lược, dài hơn 400 m, bắc qua sông Hương từ năm 1899.'},
 {ten:'Chùa Thiên Mụ',noi:'Đồi Hà Khê, Huế',anh:'thienmu',ca:['Gió đưa cành trúc la đà,','Tiếng chuông Thiên Mụ, canh gà Thọ Xương.'],ke:'Tháp Phước Duyên bảy tầng, cao 21 m, dựng năm 1844 bên sông Hương.'},
 // sap: ga chưa mở, chỉ ngắm cảnh, không có từ vựng và không tính vào tổng
 {ten:'Vũng Tàu',noi:'Bãi Sau, nhìn về Núi Nhỏ',anh:'vungtau',am:'vungtau',sap:1,ca:['Ga cuối của chuyến tàu,','nơi biển xanh đang đợi em.'],ke:'Tượng Chúa Kitô Vua cao 32 m dang tay trên Núi Nhỏ, bên cạnh là ngọn hải đăng nhìn ra biển.'}];
const LOAI={n:'danh từ',v:'động từ',adj:'tính từ',adv:'trạng từ',pron:'đại từ',prep:'giới từ',conj:'từ nối',phr:'cụm từ'},loaiVi=p=>p.split(',').map(x=>LOAI[x.trim()]||x).join(', ');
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
const IC={ghi:'<path d="M12 20h9"/><path d="M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',cai:'<circle cx="12" cy="12" r="3"/><path d="M12.200 2h-.400a2 2 0 0 0-2 2v.200a2 2 0 0 1-1 1.700l-.400.300a2 2 0 0 1-2 0l-.200-.100a2 2 0 0 0-2.700.700l-.200.400a2 2 0 0 0 .700 2.700l.200.100a2 2 0 0 1 1 1.700v.500a2 2 0 0 1-1 1.800l-.200.100a2 2 0 0 0-.700 2.700l.200.400a2 2 0 0 0 2.700.700l.200-.100a2 2 0 0 1 2 0l.400.300a2 2 0 0 1 1 1.700v.200a2 2 0 0 0 2 2h.400a2 2 0 0 0 2-2v-.200a2 2 0 0 1 1-1.700l.400-.300a2 2 0 0 1 2 0l.200.100a2 2 0 0 0 2.700-.700l.200-.400a2 2 0 0 0-.700-2.700l-.200-.100a2 2 0 0 1-1-1.700v-.600a2 2 0 0 1 1-1.700l.200-.100a2 2 0 0 0 .700-2.700l-.200-.400a2 2 0 0 0-2.700-.700l-.200.100a2 2 0 0 1-2 0l-.400-.300a2 2 0 0 1-1-1.700V4a2 2 0 0 0-2-2z"/>',nguoi:'<circle cx="12" cy="8.200" r="3.700"/><path d="M4.800 20c.500-4 3.400-6 7.200-6s6.700 2 7.200 6"/>',choi:'<path d="M8 7.500h8a5 5 0 0 1 5 5.200l-.300 3.600a2.300 2.300 0 0 1-4.100 1.200L15 15.500H9l-1.600 2a2.300 2.300 0 0 1-4.100-1.200L3 12.700a5 5 0 0 1 5-5.200z"/><path d="M8.500 10v3.200M6.900 11.600h3.200M15.300 11h.01M17 12.800h.01"/>',ghep:'<rect x="3.500" y="5" width="7" height="5" rx="1.500"/><rect x="13.500" y="14" width="7" height="5" rx="1.500"/><path d="M10.500 7.500h2a3 3 0 0 1 3 3V14"/>',can:'<path d="m3.500 12 3.500 3.500 5.500-6.500M15 9l5.500 6M20.500 9 15 15"/>',tim:'<path d="M12 20C5.500 15.500 3.500 12.300 3.500 9c0-2.600 2-4.500 4.300-4.500 1.800 0 3.300 1 4.200 2.600.900-1.600 2.400-2.600 4.200-2.600 2.300 0 4.300 1.900 4.300 4.500 0 3.300-2 6.500-8.500 11z"/>',bong:'<path d="M4 5.500h11a1.500 1.500 0 0 1 1.500 1.500v5a1.500 1.500 0 0 1-1.500 1.500H8.500L5 16.500v-3H4"/><path d="M19 9.500h1.500v7h-1.300v2.500l-3-2.500H11"/>',so:'<path d="M6 4h11.500a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM5 18.500a2 2 0 0 1 2-1.500h12M9.500 8h5.500M9.500 11.500h3.500"/>',lich:'<rect x="4" y="5.500" width="16" height="15" rx="2.500"/><path d="M4 10h16M8.500 3v4M15.500 3v4M9 15l2.200 2.200L15.500 13"/>',loa:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/>',cham:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.6 1.8M9.5 2.8h5"/>',phat:'<path d="M8 5.2v13.6L19 12z" fill="currentColor"/>',tru:'<path d="M6 12h12"/>',cong:'<path d="M6 12h12M12 6v12"/>',dung:'<path d="M8 5v14M16 5v14" stroke-width="3.4"/>',sao:'<path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',lui:'<path d="M14.5 5.5 8 12l6.5 6.5"/>',ga:'<rect x="5" y="3.5" width="14" height="13" rx="3"/><path d="M5 10.5h14M8.5 20l1.7-3.5M15.500 20l-1.700-3.500M9 13.600h.01M15 13.600h.01"/>',tu:'<path d="M4 19 8.500 6h1.200L14 19M5.600 14.500h6.900M17.500 11.500v7.500M20.500 12.500c-3.500-2-6 .2-6 3s2.700 4.800 6 2.700"/>',nghe:'<path d="M4.500 15v-2.500a7.500 7.500 0 0 1 15 0V15"/><rect x="3.500" y="14" width="4" height="6" rx="1.600"/><rect x="16.500" y="14" width="4" height="6" rx="1.600"/>',doc:'<path d="M6 3.500h8.500L19 8v12.500H6z"/><path d="M9 11h7M9 14h7M9 17h4.500"/>',thi:'<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 2M9.500 2.800h5"/>',dungr:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',sair:'<path d="m6.500 6.500 11 11M17.500 6.500l-11 11"/>',tat:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="m16 9.500 5 5M21 9.500l-5 5"/>',nhac:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',xuong:'<path d="m6.500 9.500 5.500 5.500 5.500-5.500"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const LD=lyDo({e,ic,K});
const NAV=[['ga','Ga tàu','ga'],['hom-nay','Hôm nay','lich'],['tu','Từ vựng','tu'],['nghe','Nghe','nghe'],['doc','Đọc','doc'],['thi','Thi thử','thi']];

/* ---------- trạng thái ---------- */
const MB=63;const MBT=333;const PB='1.74.0';// dung lượng tải hết, tools/tep.mjs tự ghi
const SODE=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];// các đề 200 câu trong data/de-<số>.json
let TU=[],NG={},DO={},DB={},PT=null,DD=null,LT=null,NT=null,HT=null,LO=null,THE=null,LY=null,P2=null,LC=null,TS=null,ND=null,TA=null,NY=null,GC=null,CUM=null,TR=null,TD=null,DC=null,GB=null,TC=null,DBO=null,sk=null,xem=0,V=null,hen=0;
const w=(b,i)=>{const x=TU[b-1].w[i];return{b,i,en:x[0],pos:x[1],us:x[2],uk:x[3],doc:x[4],vi:x[5],cau:x[6],dich:x[7],ghi:x[8]}};
const thuoc=b=>day(15).filter(i=>K.daHoc(b,i)).length,LOI=28,// 28 chủ đề đầu là từ chính, mỗi ga 4 chủ đề. Ga 1 là Hội An (chủ đề 25 đến 28, thêm sau nên giữ nguyên mã cũ để không mất tiến độ)
 ST=2,CU=[0,1,3,4,5,6,7,ST],// ga Sơn Trà thêm sau: chỉ có từ mở rộng, để từ chính của bảy ga cũ giữ nguyên chỗ
 chinh=g=>{const c=CU.indexOf(g);return c>6||c<0?[]:day(4).map(k=>c?(c-1)*4+k+1:25+k)},gaCua=b=>CU[b>LOI?Math.floor((b-LOI-1)/4)%8:b>24?0:Math.floor((b-1)/4)+1],// từ chủ đề 29 là từ mở rộng, cứ 4 chủ đề vào một ga, hết tám ga thì quay lại ga 1
 them=g=>day(TU.length-LOI).map(k=>LOI+1+k).filter(b=>gaCua(b)==g),chuDe=g=>[...chinh(g),...them(g)],dem=ds=>ds.reduce((s,b)=>s+thuoc(b),0),thuocGa=g=>dem(chuDe(g)),TONG=()=>TU.length*15;
const tongThuoc=()=>GA.reduce((s,_,g)=>s+thuocGa(g),0);
// chủ đề nên học tiếp: ưu tiên chủ đề đang dở, rồi đi tiếp từ ga xa nhất đã học. Hết từ chính của mọi ga mới tới từ mở rộng
const baiKe=(g=null)=>{const toa=b=>K.kho.d.bai[b]?.toa||0;if(g!=null)return chuDe(g).find(b=>toa(b)<3)||0;const L=[chinh,them].map(f=>GA.flatMap((_,i)=>f(i))),do_=L.flat().find(b=>toa(b)>0&&toa(b)<3);if(do_)return do_;for(const ds of L){const n=ds.reduce((a,b,i)=>toa(b)?i:a,0),b=[...ds.slice(n),...ds.slice(0,n)].find(b=>toa(b)<3);if(b)return b}return 0};
const gaDang=()=>{const b=baiKe();return b?gaCua(b):0};
const bao=s=>{const o=$('#bao');o.textContent=s;o.classList.add('hien');clearTimeout(hen);hen=setTimeout(()=>o.classList.remove('hien'),3200)};
// bản máy tính báo khi đã tải xong nội dung mới (may-tinh/cap-nhat.cjs)
// Mở ứng dụng luôn vào bản đã lưu cho nhanh. Bản mới tải xong mà đang ở màn hình ga, chưa chạm gì thì vào bản mới luôn; đang làm dở thì để nút cho tự chọn.
let daCham=false;for(const k of['pointerdown','keydown'])addEventListener(k,()=>{daCham=true},{capture:true,once:true});
// Bản máy tính chọn bản lúc mở cửa sổ nên tải lại trang không đổi được gì: vỏ mới gửi 'moi-ngay' thì nhờ vỏ đổi, vỏ cũ gửi 'moi' thì phải mở lại ứng dụng.
addEventListener('ban-moi',e=>{const k=e.detail,ngay=k=='moi-ngay'||!k,doi=()=>k?location.assign('tau://app/doi-ban'):location.reload();if(ngay&&!daCham&&$('.ga')&&!document.hidden&&!$('#moi'))return doi();CM.toi(k,doi)});
// lớp tối phía sau chữ mang màu riêng của từng ga: cho màu cũ tan dần thay vì nhảy màu
const doiBong=()=>{const b=$('#bong'),l=b.cloneNode();for(const x of $$('.bongcu'))x.remove();l.removeAttribute('id');l.className='bongcu';l.style.background=getComputedStyle(b).background;b.before(l);b.classList.remove('doi');void b.offsetWidth;b.classList.add('doi');setTimeout(()=>{l.remove();b.classList.remove('doi')},820)};
const canh=g=>{if($('.ga')&&document.body.dataset.ga!=g)doiBong();document.body.dataset.ga=g;amCanh.canh(GA[g].am||GA[g].anh);try{localStorage['chuyentau.anh']=GA[g].anh}catch(x){}veCai();sk?.chon(g);sk?.den(thuocGa(g))};
const bien=s=>new RegExp('(^|[^A-Za-z])('+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![A-Za-z])','i');
const dam=(c,t)=>e(c).replace(bien(e(t)),'$1<mark>$2</mark>');
const khuyet=(c,t)=>e(c).replace(bien(e(t)),'$1<span class="trong">&nbsp;</span>');

/* ---------- khung ---------- */
const nav=r=>{if(r=='so')r='tu';$('#nav').innerHTML=NAV.map(([h,t,i,c])=>`<a href="#${h}" class="${c||''}"${r==h?' aria-current="page"':''}>${ic(i)}<span>${t}</span></a>`).join('')};
const bang=(td,than,o={})=>{const cu=$('.bang')?' yen':'';m.className=(o.lam?'lam':'')+(o.rong?' rong':'');m.innerHTML=`<section class="bang${cu}"><div class="bdau">${o.lui?`<a class="tron" href="#${o.lui}" aria-label="Quay lại">${ic('lui')}</a>`:''}<h1>${td}</h1>${o.phai||''}</div>${o.truoc||''}<div class="than" tabindex="-1">${than}</div>${o.chan||''}</section>`;document.body.classList.add('ban');sk?.ban(true);amCanh.ban(true)};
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
const APP=location.protocol=='tau:',TIENG=['Nước sông Hoài vỗ mạn thuyền, dế đêm, mái chèo, chuông gió','Sóng sông Hàn, phố đêm xa xa, còi thuyền','Sóng vỗ, phố đêm xa xa, còi thuyền dưới vịnh','Gió núi qua rừng thông, chim hót, chuông chùa Linh Ứng','Sóng vỗ ghềnh đá, ve rừng, chim bìm bịp, đoàn tàu chạy xa','Gió sân chầu, chim sẻ, sáo diều, tiếng cu gáy','Sông Hương chiều tím, dế bờ sông, mái chèo khua','Chim sớm, gió qua rặng tre, chuông Thiên Mụ','Sóng vỗ bờ, chim biển, gió qua hàng cây'];
const gat=(a,ten,phu,b)=>`<button class="gat" role="switch" aria-checked="${b}" data-a="${a}"><span>${ten}<small>${phu}</small></span><i></i></button>`;
const CM=coMoi({$,PB,APP,ranh:()=>!V&&$('#cai').hidden&&!$('.cho')&&!/^#(lam-|thi-dang|phong-thi|dd-|hoc-|thu$|tha-den$)/.test(location.hash)});
// đo ngay trong bảng cài đặt để biết máy này đang chạy bao nhiêu hình mỗi giây, bằng bản nào
let nhipHen=0;function doNhip(){clearTimeout(nhipHen);if($('#cai').hidden||!sk?.co3d)return;const a=sk.soVe,t=performance.now();nhipHen=setTimeout(()=>{const o=$('#donhip'),s=sk.so_,f=Math.round((sk.soVe-a)/(performance.now()-t)*1000);if(o)o.textContent=`Bản ${PB}, đang chạy ${f} hình/giây, nét ${s.w} × ${s.h}`;doNhip()},1000)}
// phần âm thanh vẽ lại mỗi lần bấm; các phần khác giữ nguyên để không mất mã đang dán hay chỗ đang cuộn
function veCai(){const c=K.kho.d.cd,o=$('#caiam'),g=+document.body.dataset.ga||0;if(!o)return;const f=o.contains(document.activeElement)&&document.activeElement.dataset;
  const N=c.nh??2;o.innerHTML=`<h3>Nhạc</h3><div class="loc" role="group" aria-label="Nhạc">${[[2,'Nhạc êm'],[1,'Đàn và sáo'],[0,'Tắt']].map(([k,t])=>`<button data-a="nhac" data-i="${k}" aria-pressed="${N==k}">${t}</button>`).join('')}</div>${N==2?`<div class="baihat"><span id="baihat">${e(amCanh.baiNhac||'Nhạc theo cảnh')}</span><button class="nut p n" data-a="doibai">Đổi bài</button></div><label class="keo">Âm lượng nhạc<input type="range" id="ton" min="0" max="100" step="5" value="${c.ton??50}"></label>`:`<p class="mo">${N?'Đàn tranh, đàn bầu, sáo trúc điểm vài câu, rồi để yên cho em học.':'Đã tắt nhạc nền.'}</p>`}
  <h3>Tiếng phong cảnh</h3>${gat('batam','Âm thanh '+GA[g].ten,TIENG[g],c.am!==0)}<label class="keo${c.am!==0?'':' mo2'}">Âm lượng<input type="range" id="to" min="0" max="100" step="5" value="${c.to??60}"${c.am!==0?'':' disabled'}></label>`;
  if(f?.a)$(`[data-a=${f.a}]${f.i?`[data-i="${f.i}"]`:''}`,o)?.focus({preventScroll:true})}
const chonNut=(a,ten,ds,k)=>`<div class="loc" role="group" aria-label="${ten}">${ds.map(([i,t])=>`<button data-a="${a}" data-i="${i}" aria-pressed="${k==i}">${t}</button>`).join('')}</div>`;
// đã đăng nhập và đồng bộ được thì sao lưu bằng tay chỉ còn là một dòng, bấm mới mở
const khungLuu=()=>{const gon=K.kho.ok&&DBO.yen(),than=`<div class="ma" id="ma">Đang tạo mã</div><div class="nutnhom"><button class="nut n" data-a="giutep">Tải tệp sao lưu</button><button class="nut p n" data-a="chepma">Sao chép mã</button></div><p class="mo" id="giun">${GB.nhan()}</p>
  <details class="dbmo"><summary>Khôi phục tiến độ</summary><label for="nap">Em dán mã đã lưu hoặc chọn tệp sao lưu. Khôi phục sẽ thay tiến độ ở máy này.<textarea class="hop" id="nap" spellcheck="false"></textarea></label><div class="nutnhom"><button class="nut p n" data-a="chontep">Chọn tệp sao lưu</button><button class="nut n" data-a="napma">Khôi phục từ mã</button></div><input type="file" id="naptep" accept=".txt,text/plain" hidden></details>`;return gon?`<details class="dbmo" data-gon><summary>Sao lưu thêm bằng tay</summary><p>Tiến độ đã tự lưu vào tài khoản Google của em, không cần làm gì ở đây. Muốn giữ thêm một bản riêng thì lưu tệp.</p>${than}</details>`
  :`<h3>Sao lưu tiến độ</h3><p>${K.kho.ok?'Tiến độ lưu ngay trên máy này. Giữ thêm một tệp hoặc một đoạn mã phòng khi đổi máy hay lỡ xóa dữ liệu.':'<b>Trình duyệt đang chặn lưu trữ</b>, nên tiến độ sẽ mất khi đóng trang. Hãy chép mã dưới đây trước khi đóng.'}</p>${than}`};
const dienMa=async()=>{const s=await K.maSaoLuu(),n=$('#ma');if(n)n.textContent=s};
// vừa đăng nhập hay đăng xuất lúc bảng đang mở; đang dán mã dở thì để yên
function doiLuu(){if(DBO.yen())$('.giub')?.remove();const o=$('#saoluu');if(!o||!!$('[data-gon]',o)==(K.kho.ok&&DBO.yen())||$('#nap')?.value||o.contains(document.activeElement))return;o.innerHTML=khungLuu();dienMa()}
function moCai(muc){const c=K.kho.d.cd,o=$('#cai');
  o.innerHTML=`<div class="caidau"><h2>Cài đặt</h2><button class="tron" data-a="caidong" aria-label="Đóng cài đặt"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>${DBO.khung()}
  <h3>Giọng đọc chính</h3>${chonNut('giong','Giọng đọc chính',[[0,'Giọng Mỹ'],[1,'Giọng Anh']],giong())}<details class="dbmo"><summary>Không nghe thấy tiếng?</summary><p>Trên iPhone, gạt tắt chế độ im lặng rồi tăng âm lượng. Nếu vẫn không có tiếng, tải lại trang.</p></details>
  <div id="caiam"></div>
  <h3 id="caihinh">Hình ảnh</h3>${chonNut('hinh','Hình ảnh',[[0,'Tự chọn'],[1,'Đẹp nhất'],[2,'Nhẹ máy']],c.hinh||0)}<p class="mo" id="donhip">Bản ${PB}</p><button class="nut p n" data-a="comoi">Có gì mới</button>${CM.boCaiMoi()?` <button class="nut n" data-a="capbc">Cập nhật ứng dụng lên ${CM.boCaiMoi()}</button>`:''}${sk?.intelCu&&!c.hinh?'<p class="mo">Đã tự động tối ưu cho Intel HD Graphics để chạy mượt và mát máy.</p>':sk?.nhe?'<p class="mo">Chế độ nhẹ máy: giữ đủ chi tiết cảnh và chạy ở nhịp khung tối đa của màn hình.</p>':sk?.bac==2?`<p class="mo">Máy này đang chạy bậc cao nhất, vẽ ${sk.so_.w} × ${sk.so_.h} điểm ảnh${sk.so_.p3?', dải màu rộng P3':''}.</p>`:''}
  <h3>Mỗi ngày học được</h3><div class="loc" role="group" aria-label="Số phút mỗi ngày">${[20,40,60].map(x=>`<button data-a="phut" data-n="${x}" aria-pressed="${(c.phut||40)==x}">${x} phút</button>`).join('')}</div>
  ${APP||!('serviceWorker'in navigator)?'':`<h3>Học khi không có mạng</h3><p class="mo">Trên iPhone, iPad: mở bằng Safari, bấm Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở từ đó và bấm nút dưới.</p><button class="nut p n" data-a="taihet">Tải hết về máy (${MB} MB)</button><p class="mo">Dùng Mac hoặc Windows? <a href="https://github.com/Ibuonphuqa795/Toeic_Learning_Academy/releases/latest" target="_blank" rel="noopener">Tải ứng dụng</a></p>`}
  ${APP||'serviceWorker'in navigator?`${APP?'<h3>Học khi không có mạng</h3>':''}<p class="mo">Giọng đọc của từ vựng, trò chơi và đề 4 tới 20 nằm trên mạng, nghe tới đâu tải tới đó. Muốn nghe cả khi mất mạng thì tải sẵn, nên dùng Wi‑Fi.</p><button class="nut p n" data-a="taihet" data-k="tieng">Tải hết giọng đọc (${MBT} MB)</button>`:''}
  <div id="saoluu">${khungLuu()}</div>`;
  o.hidden=false;$('#amnut').setAttribute('aria-expanded',true);veCai();doNhip();o.focus({preventScroll:true});o.scrollTop=0;if(muc)$(muc)?.scrollIntoView({block:'start'});dienMa()}
let cuVe=null;function dongCai(){const o=$('#cai');if(o.hidden)return;o.hidden=true;o.textContent='';$('#amnut').setAttribute('aria-expanded',false);if(location.hash=='#cai-dat')history.replaceState(null,'','#ga');const f=cuVe;cuVe=null;f?.()}
async function taiHet(n){if(n.dataset.x)return;n.dataset.x=1;const cu=n.textContent;n.textContent='Đang chuẩn bị';
  // ẩn danh hay trình duyệt trong ứng dụng khác không giữ được tệp thì nói ngay, đừng để nút đứng im
  if(!APP&&!await Promise.race([navigator.serviceWorker.ready,new Promise(x=>setTimeout(x,6000))]).catch(()=>0)){bao('Trình duyệt này không giữ được tệp. Hãy mở bằng Safari hay Chrome, không dùng chế độ ẩn danh.');n.textContent=cu;delete n.dataset.x;return}
  try{const t=await(await fetch('data/tep.json')).json(),ds=n.dataset.k?t.tieng:[...t.loi,...t.kho];let i=0,xong=0,hut=0;navigator.storage?.persist?.().catch(()=>{});await Promise.all(day(6).map(async()=>{while(i<ds.length){const f=ds[i++];try{const r=await fetch(f);if(!r.ok)throw 0;await r.arrayBuffer()}catch(x){hut++}n.textContent=`Đang tải ${Math.round(++xong/ds.length*100)}%`}}));if(!APP&&!hut){n.textContent='Đang kiểm lại...';let ds2=ds;for(let k=0;k<3&&ds2.length;k++){if(k)await new Promise(x=>setTimeout(x,1500));const c=[];for(const f of ds2)if(!await caches.match(new URL(f,location.href).href))c.push(f);ds2=c}hut=ds2.length}n.textContent=hut?`Còn thiếu ${hut} tệp, bấm để tải tiếp`:'Đã tải xong, học được khi mất mạng';if(hut)delete n.dataset.x}catch(x){n.textContent='Chưa tải được. Kiểm tra mạng rồi bấm lại';delete n.dataset.x}}

/* ---------- ga: màn hình đầu ---------- */
const MN=meoNha({$,K,viecXong:()=>{const x=homNayCo();return!!x.xong&&!x.ke}});
function veGa(){const g=xem,G=GA[g],b=baiKe(g),n=thuocGa(g),kh=homNayCo(),ch=K.chuoi(),mc=mocChuoi(ch),hocNay=!!K.kho.d.ngay[K.homNay()],toa=b?K.kho.d.bai[b]?.toa||0:0,ke=G.sap?baiKe():0;
  document.body.classList.remove('ban');sk?.ban(false);amCanh.ban(false);m.className='';
  const chuoiThe=`<a class="chuoi-bar${hocNay?'':' chua'}" href="#choi" aria-label="Chuỗi ${ch} ngày học liền, mở Trò chơi và Tiệm của Phộng &amp; Mai"><span class="chuoi-so">${ic('sao')}<b>${ch?`${ch} ngày liền`:'Thắp chuỗi hôm nay'}</b></span><span class="chuoi-moc nho">${mc.hien.map(m=>`<i class="${ch>=m?'d':mc.ke==m?'ke':''}">${m}</i>`).join('')}</span></a>`;
  const H={tua:`<p>Ga ${g+1}, ${G.noi}</p><h1${G.ten.length>10?' class="dai"':''}>${G.ten}</h1><p class="ca">${G.ca.map(c=>`<span>${c}</span>`).join('')}</p><p class="ke">${G.ke}</p>`,
   ve:G.sap?`<div class="ve sap"><div><small>Coming soon</small><h2>Ga Vũng Tàu sắp mở</h2><p>Bài học ở đây đang được soạn. Em cứ ngắm biển trước nhé.</p><a class="nut" href="${ke?'#hoc-'+ke:'#tu'}">${ke?`Học tiếp ở ${GA[gaCua(ke)].ten}`:'Chọn chủ đề'}</a></div></div>`:`<div class="ve"><div>${chuoiThe}
   ${b?`<h2>${e(TU[b-1].vi)}</h2>${lo(b,toa)}<small>Toa ${toa+1}/3, mỗi toa 5 từ</small><a class="nut" href="#hoc-${b}">${toa?`Học tiếp toa ${toa+1}`:`Lên tàu, học ${day(5).filter(i=>!LO.biet(b,i)).length||5} từ`}</a>`:`<h2>Đã thắp đủ ${n} hoa đăng ở ga này</h2><a class="nut" href="#tu">Chọn chủ đề khác</a>`}</div>
   <div><div><span class="so">${kh.xong}/${kh.tong}</span><small>${kh.ke?'việc hôm nay':'xong việc hôm nay'}</small></div><a class="nut p n" href="#hom-nay">${kh.xong&&kh.ke?'Làm tiếp':'Xem việc'}</a></div></div>`,
   thu:HOP.nut(),tuyen:`${GA.map((x,i)=>{const t=thuocGa(i),tg=chuDe(i).length*15;return`<button class="g${dem(chinh(i).length?chinh(i):chuDe(i))>=60?' q':''}" data-a="ga" data-i="${i}" aria-label="Ga ${i+1}, ${x.ten}, ${x.sap?'sắp mở':`${t} trên ${tg} từ`}">${x.ten}<small>${x.sap?'Sắp mở':`${t}/${tg}<span> hoa đăng</span>`}</small></button>`}).join('')}`,meo:MN.khung(g)},S=$('.ga'),dat=()=>{for(const n of $$('.tuyen button.g'))+n.dataset.i==g?n.setAttribute('aria-current','true'):n.removeAttribute('aria-current')},
   cuon=em=>{const t=$('.tuyen'),o=t.children[g];if(t.scrollWidth>t.clientWidth+4)t.scrollTo({left:o.offsetLeft-(t.clientWidth-o.offsetWidth)/2,behavior:em&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'})};
  // đang ở màn hình ga thì chỉ thay phần đổi: xóa cả màn hình rồi dựng lại làm máy khựng đúng lúc cảnh đang chuyển
  if(S?.nho){const N=S.nho,d=S.firstElementChild,k=(c,x)=>{const t=document.createElement('template');t.innerHTML=x;$(c).replaceWith(t.content);return $(c)};
   if(N.tua!=H.tua){const o=S.querySelector('.tua:not(.di)'),n=o.cloneNode(),h=((g-N.g+GA.length)%GA.length)<=GA.length/2?1:-1;for(const x of S.querySelectorAll('.tua.di'))x.remove();n.className='tua vaoga';n.innerHTML=H.tua;o.style.cssText=`left:${o.offsetLeft}px;top:${o.offsetTop}px;width:${o.offsetWidth}px`;S.style.setProperty('--hu',h);o.className='tua di';o.setAttribute('aria-hidden','true');o.after(n);setTimeout(()=>o.remove(),300)}
   if(N.meo!=H.meo){const ph=x=>x.split(/<p class="meonoi"[^>]*>|<\/p>/),a=ph(N.meo),b=ph(H.meo);if(a[0]==b[0]&&a[2]==b[2])$('.meonoi').innerHTML=b[1];else k('.meonha',H.meo)}
   if(N.ve!=H.ve)k('.ve',H.ve).classList.add('doi');
   if(N.thu!=H.thu)k('.lathu',H.thu);if(N.tuyen!=H.tuyen)$('.tuyen').innerHTML=H.tuyen;
   S.nho={...H,g};dat();return cuon(1)}
  m.innerHTML=`<section class="ga"><div class="tua">${H.tua}</div>
  <div class="duoi"><div class="hangve"><div class="vekep">${H.meo}${H.ve}</div>${H.thu}</div>
  <div class="tuyen" role="group" aria-label="Các ga từ Hội An đến Vũng Tàu">${H.tuyen}</div></div></section>`;$('.ga').nho={...H,g};dat();cuon()}
const lo=(b,toa)=>`<div class="lo" role="img" aria-label="Đã thuộc ${thuoc(b)} trên 15 từ">${day(15).map(i=>`<i class="${K.daHoc(b,i)?'r':toa!=null&&Math.floor(i/5)==toa?'n':''}"></i>`).join('')}</div>`;

/* ---------- thư ---------- */
const HOP=hopThu({$,m,e,K,GA,tieng,tongThuoc,baiKe,gaDang,chuDeGa:g=>chinh(g).length?chinh(g):them(g),soMoi:()=>DBO.moi(),di:h=>di(h),lang:()=>{sk?.ban(true);amCanh.ban(false)},vui:()=>sk?.vui()});
// thư hỏi thăm sau mấy ngày nghỉ thì tự đưa phong bì tới, nếu Quỳnh vẫn đang ngắm cảnh ở ga
function xetThu(dua){const id=HOP.xet();if(id==null||!$('.ga'))return;veGa();if(dua&&HOP.vang(id))setTimeout(()=>{if($('.ga')&&$('#cai').hidden&&!$('#moi')&&K.kho.d.thu[id]?.m===0)di('thu-'+id)},2400)}

/* ---------- danh sách từ vựng ---------- */
function duongChang(g){const ds=chinh(g).length?chinh(g):them(g).slice(0,4),ke=baiKe(g),mr=them(g),mrXong=mr.filter(b=>(K.kho.d.bai[b]?.toa||0)>=3).length;
  return`<div class="chang" role="group" aria-label="Đường chặng ở ${GA[g].ten}">${ds.map((b,i)=>{const t=K.kho.d.bai[b]?.toa||0,x=t>=3,dang=b==ke&&!x;return`<a class="chang-o${x?' x':dang?' ke':t?' do':''}" href="#hoc-${b}" title="${e(TU[b-1].vi)}"><i>${x?ic('dungr'):i+1}</i><span>${e(TU[b-1].vi)}</span></a>`}).join('')}</div>${mr.length?`<p class="chang-phu">Từ mở rộng: đã sáng ${mrXong}/${mr.length} chủ đề</p>`:''}`}
const tvThe=k=>{const n=tongThuoc();return`<nav class="tvthe" aria-label="Từ vựng"><a href="#tu"${k=='tu'?' aria-current="page"':''}>${ic('tu')}<span>Học</span></a><a href="#so"${k=='so'?' aria-current="page"':''}>${ic('so')}<span>Sổ từ</span>${n>0?`<b class="tvdem">${n}</b>`:''}</a></nav>`};

function veTu(){
  const h=K.denHan().length,ke=baiKe(),thuoc=tongThuoc(),tong=TONG(),pt=tong?Math.min(100,thuoc*100/tong):0;
  const toa=b=>K.kho.d.bai[b]?.toa||0;
  const keT=ke?toa(ke):0;
  const viec=h>0
    ?{href:'#on',nhan:'Đến lúc ôn lại',ten:`Ôn ${h} từ hôm nay`}
    :ke&&TU[ke-1]
      ?{href:`#hoc-${ke}`,nhan:keT?`Đang học dở · xong ${keT}/3 phần`:'Chủ đề tiếp theo',ten:`Học tiếp: ${e(TU[ke-1].vi)}`}
      :{href:'#the-tu',nhan:'Đã xong các chủ đề',ten:'Ôn bằng thẻ từ'};
  const oKhac=[
    ['#the-tu','ghep','Thẻ từ','Lật và kiểm tra'],
    ['#nghe-tu','nghe','Nghe từ','Tự phát nối tiếp'],
    ['#nhanh','ga','Ôn 2 phút','8 câu ngắn'],
    ['#truyen','tu','Đọc truyện','Ghế số 41 · từng tập'],
    ['#choi','choi','Trò chơi','Tiệm Phộng và Mai'],
    ['#loc-tu','dungr','Lọc từ','Bỏ qua từ đã biết']
  ];
  const gaKe=ke?GA.findIndex((G,g)=>!G.sap&&chuDe(g).includes(ke)):-1;
  const gaMo=gaKe>-1?gaKe:GA.findIndex(G=>!G.sap);
  const hang=b=>{
    const t=toa(b);
    return `<a class="hang" href="#hoc-${b}"><span>${e(TU[b-1].vi)}<small>${e(TU[b-1].en)}${t>=3?', đã xong':t?`, xong ${t}/3 phần`:''}</small></span>${lo(b)}</a>`;
  };
  const gaHtml=GA.map((G,g)=>{
    if(G.sap)return '';
    const ch=chinh(g),mr=them(g),ds=[...ch,...mr];
    const xong=ds.filter(b=>toa(b)>=3).length,mrXong=mr.filter(b=>toa(b)>=3).length;
    return `<details class="tvga"${g===gaMo?' open':''}><summary class="tvga-dau"><img class="tvga-anh" src="img/nen-${e(G.anh)}.webp" alt="" loading="lazy"><span class="tvga-ten"><b>${G.ten}</b><small>đã xong ${xong}/${ds.length} chủ đề</small></span></summary><div class="tvga-than">${duongChang(g)}${ch.map(hang).join('')}${mr.length?`<details class="tvmr"><summary class="tvmr-dau"><span>Từ mở rộng</span><small>${mrXong}/${mr.length}</small></summary><div class="tvmr-than">${mr.map(hang).join('')}</div></details>`:''}</div></details>`;
  }).join('');
  bang('Từ vựng',`${tvThe('tu')}<section class="tvchinh"><p class="tvnhan">${viec.nhan}</p><a class="tvviec" href="${viec.href}"><span>${viec.ten}</span></a><a class="tvso" href="#so"><span class="tvso-hang"><span>Đã thuộc ${thuoc}/${tong} từ</span><span>Xem sổ từ</span></span><span class="tvthanh" aria-hidden="true"><i style="width:${pt.toFixed(1)}%"></i></span></a></section>
  <h2 class="tvtieu">Cách ôn khác</h2>
  <div class="tvluoi">${oKhac.map(([href,icon,ten,phu])=>`<a class="tvo" href="${href}"><span class="tvo-ic" aria-hidden="true">${ic(icon)}</span><b>${ten}</b><small>${e(phu)}</small></a>`).join('')}</div>
  <h2 class="tvtieu">Học theo chủ đề</h2>
  <div class="tvds">${gaHtml}</div>
  <details class="tvluat"><summary>Cách học một chủ đề</summary><p>Mỗi chủ đề có 3 phần gọi là toa, mỗi phần gồm 5 từ. Em <b>đoán nghĩa</b> trước, nghe và đọc to theo, rồi tự nhớ và gõ lại từ. Nên ưu tiên các chủ đề ngoài mục <b>Từ mở rộng</b>.</p></details>`);
}

/* ---------- bài học chủ động ---------- */
const nghiaTach=s=>s.toLowerCase().split(/[,;()]/).map(x=>x.trim()).filter(Boolean),trung=(a,b)=>{const y=nghiaTach(b.vi);return a.en==b.en||nghiaTach(a.vi).some(p=>y.some(q=>p==q||(p.length>3&&q.includes(p))||(q.length>3&&p.includes(q))))};
const nhieuTu=(x,n)=>{const ra=[],lay=ds=>{for(const y of tron(ds)){if(ra.length>=n)return;if(!trung(x,y)&&!ra.some(z=>trung(z,y)))ra.push(y)}};const cung=day(15).filter(i=>i!=x.i).map(i=>w(x.b,i)),p=x.pos.split(',')[0];lay(cung.filter(y=>y.pos.split(',')[0]==p));if(ra.length<n)lay(TU.flatMap(t=>t.w.map((_,i)=>w(t.id,i))).filter(y=>y.pos.split(',')[0]==p));if(ra.length<n)lay(cung);return ra};
function hocBai(b){const t0=K.kho.d.bai[b]?.toa||0,t=t0>=3?0:t0;batToa(b,t)}
// ba từ đã học, chưa tới hạn, còn nhớ yếu nhất: hỏi lại trước khi học từ mới, nhớ lại xen kẽ thì giữ được lâu hơn
const khoiDong=()=>{const n=K.homNay(),L=Object.entries(K.kho.d.tu).filter(([,o])=>o.b>0&&o.b<6&&o.h>n);return L.length<10?[]:tron(tron(L).sort((a,b)=>a[1].b-b[1].b).slice(0,12)).slice(0,3).map(([k],j)=>{const[b,i]=k.split('.').map(Number);return{k:j%2?'nghe':'dien',b,i,khoi:1}}).filter(s=>TU[s.b-1]?.w[s.i])};
function batToa(b,t){canh(gaCua(b));napTruoc('t'+b);TR.nap();const lai=t<(K.kho.d.bai[b]?.toa||0),du=day(5).map(k=>t*5+k),la=du.filter(i=>!LO.biet(b,i)),ids=lai||!la.length?du:la,// học lần đầu thì bỏ qua từ đã lọc là biết rồi
  noi=/adv|conj|prep/,kieu=tron(['go','dien','chep','go','dien']);
  V={loai:'hoc',b,t,lai,sai:new Set(),lien:0,n:0,kq:null,ds:ids.map(i=>[b,i]),hang:[...(lai?[]:khoiDong()),...ids.map(i=>({k:'doan',b,i})),...(ids.length>1?[{k:'ghep'}]:[]),...tron(ids).map((i,j)=>({k:noi.test(w(b,i).pos)&&kieu[j]=='go'?'dien':kieu[j],b,i}))]};veBuoc()}
function onTap(){TR.nap();const ds=K.denHan().slice(0,20);if(!ds.length){const b=baiKe();bang('Ôn hôm nay',`<h2>Hôm nay chưa có từ nào đến hạn</h2><p>Từ vừa học sẽ quay lại sau 1, 2, 4, 8, 16 rồi 32 ngày. Nhớ được thì khoảng nghỉ dài gấp đôi, quên thì về lại 1 ngày.</p><div class="nutnhom">${b?`<a class="nut" href="#hoc-${b}">Học ${e(TU[b-1].vi)}</a>`:''}<a class="nut p" href="#so">Mở sổ từ</a></div>`,{lui:'ga'});return}
  canh(gaCua(ds[0][0]));V={loai:'on',sai:new Set(),lien:0,n:0,kq:null,ds,hang:tron(ds).map(([b,i])=>{const o=K.tu(b,i),c=o.b<=1?['nghe','dien']:/adv|conj|prep|phr/.test(w(b,i).pos)?['dien','chep']:['go','chep','dien'];return{k:c[Math.floor(Math.random()*c.length)],b,i}})};veBuoc()}
const DAUH={doan:'Đoán nghĩa trước khi xem',ghep:'Ghép từ với nghĩa',dien:'Điền từ vào câu',go:'Nhìn nghĩa, gõ từ tiếng Anh',chep:'Nghe và gõ lại từ',nghe:'Nghe và chọn nghĩa'};
function khungBuoc(than,chan=''){const P=V,pc=Math.round(P.n/P.hang.length*100),td=P.loai=='on'?`Ôn hôm nay<small>${P.ds.length} từ</small>`:`${e(TU[P.b-1].vi)}<small>Toa ${P.t+1} trên 3</small>`;
  bang(td,than,{lam:1,lui:P.loai=='on'?'ga':'tu',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,chan})}
const luaChon=(ds,o={})=>`<div class="lc ${o.lop||''}">${ds.map((x,i)=>`<button data-a="chon" data-i="${i}"><span class="k">${i+1}</span><span>${x}</span></button>`).join('')}</div>`;
function veBuoc(){dung();const P=V;if(P.n>=P.hang.length){if(P.loai=='hoc'&&!P.tr&&TR.co(P.b,P.t)){P.tr=1;P.hang.push({k:'tr'})}else return hetToa()}const s=P.hang[P.n];P.kq=null;
  if(s.k=='tr'){TR.bat(P.b,P.t,loi=>chan('d',loi?'Điền xong cả tập':'Điền đúng cả 5 từ','Năm từ vừa học đều nằm trong tập này. Đọc lại một lần cho nhớ.','Xong toa'));khungBuoc(TR.ve());$('.than').focus({preventScroll:true});TR.cuon();return}
  if(s.k=='ghep'){P.g={tr:tron(P.ds),ph:tron(P.ds),a:null,b:null,xong:new Set()};khungBuoc(`<h2>${DAUH.ghep}</h2><p class="mo">Chạm một từ, rồi chạm nghĩa của nó.</p><div class="ghep" style="margin-top:14px"><div>${P.g.tr.map(([b,i])=>`<button class="e" lang="en" data-a="ghep" data-v="a" data-i="${i}">${e(w(b,i).en)}</button>`).join('')}</div><div>${P.g.ph.map(([b,i])=>`<button data-a="ghep" data-v="b" data-i="${i}">${e(w(b,i).vi)}</button>`).join('')}</div></div>`);return}
  const x=w(s.b,s.i);let h='';
  if(s.k=='doan'||s.k=='nghe'){if(!s.o)s.o=tron([x,...nhieuTu(x,3)]);
    h=s.k=='doan'?`<div class="tudau"><div><p class="tu${x.en.length>13?' dai':''}" lang="en">${e(x.en)}</p><p class="loai">${loaiVi(x.pos)}</p></div>${loaT(x.b,x.i,giong(),'Nghe từ này')}</div><p class="cau" lang="en">${dam(x.cau,x.en)}</p><p class="hoi">Theo câu trên, từ này nghĩa là gì?</p>`
     :`<h2>${DAUH.nghe}</h2><button class="loa to" data-a="doc" data-b="${x.b}" data-i="${x.i}" data-k="${giong()}">${ic('loa')}Nghe lại</button><p class="hoi">Từ vừa nghe nghĩa là gì?</p>`;
    h+=luaChon(s.o.map(y=>e(y.vi)))+(s.k=='doan'?`<div class="nutnhom"><button class="nut p n" data-a="chuabiet">Chưa biết, cho xem luôn</button></div>`:'')}
  if(s.k=='dien'){if(!s.o)s.o=tron([x,...nhieuTu(x,3)]);h=`<h2>${DAUH.dien}</h2><p class="cau" lang="en">${khuyet(x.cau,x.en)}</p><p class="mo">${e(x.dich)}</p><div style="height:16px"></div>`+luaChon(s.o.map(y=>`<span lang="en">${e(y.en)}</span>`),{lop:'hai'})}
  if(s.k=='go')h=`<h2>${DAUH.go}</h2><p class="nghia">${e(x.vi)} <span class="loai">(${loaiVi(x.pos)})</span></p><p class="goiy" aria-label="Bắt đầu bằng chữ ${x.en[0]}, ${x.en.length} ký tự">${e(x.en.split('').map((c,i)=>i==0||/[ -]/.test(c)?c:'_').join(''))}</p>`+onhap();
  if(s.k=='chep')h=`<h2>${DAUH.chep}</h2><button class="loa to" data-a="doc" data-b="${x.b}" data-i="${x.i}" data-k="${giong()}">${ic('loa')}Nghe lại</button><div class="nutnhom">${loa(x.b,x.i,giong()?0:1,giong()?'Giọng Mỹ':'Giọng Anh')}${loa(x.b,x.i,2,'Đọc chậm')}</div>`+onhap();
  if(s.khoi)h=`<p class="luat"><b>Khởi động:</b> còn nhớ từ này không?</p>`+h;khungBuoc(h);if(s.k!='go'&&s.k!='dien')doc(x.b,x.i,giong(),$('.loa'));const n=$('#nhap');n?n.focus({preventScroll:true}):$('.than').focus({preventScroll:true})}
const onhap=()=>`<form data-f="go"><label class="an" for="nhap">Gõ từ tiếng Anh</label><input class="nhap" id="nhap" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ từ tiếng Anh"><div class="nutnhom"><button class="nut">Kiểm tra</button><button type="button" class="nut p" data-a="chuabiet">Không nhớ</button></div></form>`;
// gõ entree cho entrée, best seller cho best-seller vẫn là đúng
const chuan=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’`]/g,"'").replace(/[\s-]+/g,' ').trim();
const lech=(a,b)=>{const d=day(b.length+1);for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!=b[j-1]));p=t}}return d[b.length]};
function traLoi(dungS,o={}){const P=V,s=P.hang[P.n],x=w(s.b,s.i);if(P.kq!=null)return;P.kq=dungS;if(!o.bo)P.lien=dungS?(P.lien||0)+1:0;else P.lien=0;
  if(s.k=='doan'){const D=$('.than');D.innerHTML=`<div class="tudau"><div><p class="tu${x.en.length>13?' dai':''}" lang="en">${e(x.en)}</p><p class="loai">${loaiVi(x.pos)}</p></div>${nutSao(x.b,x.i)}</div><p class="nghia">${e(x.vi)}</p>${chiTiet(x)}`;D.scrollTop=0;
    chan(o.bo?'':dungS?'d':'s',o.bo?'':dungS?'Đoán đúng':'Chưa đúng, không sao',`Nghe giọng chậm rồi <b>đọc to theo 3 lần</b>.`+(o.chon?` Bạn vừa chọn “${e(o.chon.vi)}”, đó là nghĩa của <b>${e(o.chon.en)}</b>.`:''),'Đã đọc to, tiếp tục','tiep',o.bo?'':MN.coVu(dungS,P.lien));if(dungS)tieng.dung();doc(x.b,x.i,giong(),$('.am3 .loa:nth-child('+(giong()+1)+')'));return}
  if(!dungS){P.sai.add(x.b+'.'+x.i);P.hang.push({k:s.k,b:s.b,i:s.i,lai:1})}
  if(P.loai=='on'&&!s.lai)K.on(x.b,x.i,dungS);if(s.khoi&&!dungS){K.mai(x.b,x.i);K.luu()}
  $$('.lc button').forEach((n,i)=>{n.disabled=true;if(s.o[i].en==x.en)n.classList.add('d');else if(o.i==i)n.classList.add('s')});const ip=$('#nhap');if(ip){ip.disabled=true;$$('form .nut').forEach(n=>n.hidden=true)}
  let g=`<b lang="en">${e(x.en)}</b> <span class="ipa">/${e(giong()?x.uk:x.us)}/</span>: ${e(x.vi)}.`;
  if(s.k=='dien'){const ds=s.o.filter(y=>y.en!=x.en);g+=`<br>Loại ${ds.map(y=>`<b lang="en">${e(y.en)}</b> (${e(y.vi)})`).join(', ')}: không khớp nghĩa câu.`}
  else if(o.go!=null&&!dungS)g+=o.go?`<br>Bạn gõ “${e(o.go)}”${lech(o.go,chuan(x.en))==1?', chỉ lệch một chữ.':'.'}`:'';
  // trả lời sai thì cho thấy từ nằm trong câu, từ quên nhiều lần thì thêm cách đọc và cách dùng
  if(!dungS){if(s.k!='dien')g+=`<div class="vd">${loaT(x.b,x.i,3,'Nghe câu ví dụ')}<p lang="en">${dam(x.cau,x.en)}<small lang="vi">${e(x.dich)}</small></p></div>`;if((K.tu(x.b,x.i)?.x||0)>2||s.k=='dien')g+=`<p class="cdung"><b>Cách dùng:</b> ${e(x.ghi)}</p>`}
  if(!dungS)g+=` Từ này sẽ hỏi lại ở cuối ${P.loai=='on'?'lượt ôn':'toa'}.`;
  dungS?tieng.dung():tieng.sai();chan(dungS?'d':'s',dungS?'Đúng':'Chưa đúng',g,'Tiếp tục','tiep',MN.coVu(dungS,P.lien));clearTimeout(henDoc);if(s.k!='nghe')henDoc=setTimeout(()=>{if(V==P&&P.kq!=null)doc(x.b,x.i,giong())},420)}
let henDoc=0;
function chan(l,td,g,nut,a='tiep',meo_=''){ $('.chan')?.remove();const d=document.createElement('div');d.className='chan '+l;d.innerHTML=`${meo_}${td?`<b class="kq">${ic(l=='d'?'dungr':'sair')}${td}</b>`:''}<div class="gt">${g}</div><button class="nut" data-a="${a}">${nut}</button>`;$('.bang').append(d);$('.nut',d).focus({preventScroll:true})}
function ghepCham(n){const P=V,G=P.g,i=+n.dataset.i,v=n.dataset.v;if(n.classList.contains('x'))return;$$(`.ghep button.c[data-v=${v}]`).forEach(x=>x.classList.remove('c'));G[v]=i;n.classList.add('c');if(v=='a')doc(P.b,i,giong());if(G.a==null||G.b==null)return;
  const A=$(`.ghep button[data-v=a][data-i="${G.a}"]`),B=$(`.ghep button[data-v=b][data-i="${G.b}"]`);if(G.a==G.b){for(const x of[A,B]){x.className=(x.dataset.v=='a'?'e ':'')+'x'}G.xong.add(G.a);tieng.dung();if(G.xong.size==P.ds.length)chan('d',`Ghép đủ ${P.ds.length} từ`,'Giờ thử tự nhớ mà không nhìn gợi ý.','Tiếp tục')}
  else{P.sai.add(P.b+'.'+G.a);tieng.sai();for(const x of[A,B]){x.classList.remove('c');x.classList.add('lech');setTimeout(()=>x.classList.remove('lech'),420)}}G.a=G.b=null}
function hetToa(){const P=V;dung();if(P.loai=='hoc'){P.ds.forEach(([b,i])=>K.hoc(b,i,P.sai.has(b+'.'+i)));const o=K.kho.d.bai[P.b]||{toa:0};o.toa=Math.max(o.toa,P.t+1);K.kho.d.bai[P.b]=o;K.viec('toa');K.luu();LO.tienToa(P.b)}
  HOP.xet();
  const g=P.loai=='hoc'?gaCua(P.b):xem;sk?.den(thuocGa(sk.dang<0?g:sk.dang));sk?.vui();tieng.xong();const sai=P.ds.filter(([b,i])=>P.sai.has(b+'.'+i)),dg=P.ds.length-sai.length,diemThuong=P.loai=='on'?10:dg==P.ds.length?15:10;K.thuong(diemThuong);
  const ds=`<ul class="dstu">${P.ds.map(([b,i])=>{const x=w(b,i),s=P.sai.has(b+'.'+i);return`<li>${loaT(b,i,giong(),'Nghe '+x.en)}<div><b lang="en">${e(x.en)}</b> <span class="ipa">/${e(giong()?x.uk:x.us)}/</span><br>${e(x.vi)}</div><small>${s?'gặp lại ngày mai':'gặp lại sau '+(K.tu(b,i).h-K.homNay())+' ngày'}</small></li>`}).join('')}</ul>`;
  // truyện: ôn xong thì mời đọc lại tập có từ vừa quên, học xong thì hé tên tập sau
  const quen=P.loai=='on'&&sai.map(([b,i])=>[w(b,i),TR.cua(b,i)]).find(x=>x[1]),hen=P.loai=='hoc'?TR.hen(P.b,P.t):'';
  const thuongDong=`<p class="diemthuong">+${diemThuong} điểm thưởng cho Phộng và Mai · <a href="#choi">Đổi cá khô &amp; đồ mặc</a></p>`;
  if(P.loai=='on'){const con=K.denHan().length;bang('Ôn xong',`${MN.mung()}<h2>Nhớ đúng ngay ${dg} trên ${P.ds.length} từ</h2><p>Từ nhớ được sẽ quay lại sau khoảng nghỉ dài gấp đôi. Từ quên quay lại ngày mai.</p>${thuongDong}${HOP.dong()}${quen?`<a class="hang" href="${quen[1].h}"><span>Gặp lại <b lang="en">${e(quen[0].en)}</b> trong truyện<small>Ghế số 41, tập ${quen[1].k}: ${e(quen[1].ten)}</small></span>${ic('phat')}</a>`:''}${ds}`,{lui:'ga',chan:`<div class="chan hai">${con?'<button class="nut" data-a="onnua">Ôn tiếp</button>':''}<a class="nut ${con?'p':''}" href="#ga">Về ga</a></div>`});V=null;return}
  const N=P.ds.length,sau=P.lai?P.t+1:K.kho.d.bai[P.b]?.toa||0,het=sau>2,ke=het?baiKe():P.b;bang(e(TU[P.b-1].vi),`${MN.mung()}<h2>${het?'Đã xong cả chủ đề, ':''}${het?'thêm':'Thêm'} ${N} hoa đăng ở ${GA[g].ten}</h2><p>${dg==N?`Đúng cả ${N} từ ngay lần đầu.`:`Đúng ngay ${dg} từ. ${sai.length} từ còn lại sẽ quay lại sớm hơn.`} Ga này đã sáng ${thuocGa(g)} trên ${chuDe(g).length*15} hoa đăng.</p>${thuongDong}${HOP.dong()}${TD.dong()}${hen?`<p class="trhen">Truyện “Ghế số 41”, tập sau: <b>${e(hen)}</b>. Học toa tiếp theo để mở.</p>`:''}${ds}`,{lui:'tu',chan:`<div class="chan hai">${ke?`<button class="nut" data-a="toa" data-b="${ke}" data-t="${het?K.kho.d.bai[ke]?.toa||0:sau}">${het?'Học '+e(TU[ke-1].vi):'Lên toa '+(sau+1)}</button>`:''}<a class="nut p" href="#ga">Ngắm cảnh</a></div>`});xem=g;V=null}

/* ---------- sổ từ ---------- */
let loc={k:'',s:'',ds:[],da:0,b:0,cd:false};

function veSo(){
  let cHoc=0,cSai=0,cSao=0,cTat=0;
  for(const t of TU)for(let i=0;i<t.w.length;i++){
    cTat++;
    const o=K.tu(t.id,i);
    if(o?.b)cHoc++;
    if(o?.x)cSai++;
    if(o?.s)cSao++;
  }
  if(!loc.k)loc.k=cHoc?'hoc':'tat';
  const muc=[['hoc','Đã thuộc',cHoc],['sai','Hay sai',cSai],['sao','Đánh dấu',cSao],['tat','Tất cả',cTat]];
  bang('Từ vựng',`${tvThe('so')}<div class="tvtim"><label class="an" for="tim">Tìm từ tiếng Anh hoặc nghĩa tiếng Việt</label><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="hop" id="tim" type="search" value="${e(loc.s)}" placeholder="Tìm từ hoặc nghĩa..." autocomplete="off"></div><div class="tvloc" role="group" aria-label="Lọc từ">${muc.map(([k,t,c])=>`<button type="button" data-a="loc" data-k="${k}" aria-pressed="${loc.k==k}"><span>${t}</span><b>${c}</b></button>`).join('')}</div><button type="button" class="tvon" data-a="onthe">${ic('ghep')}<span>${loc.k=='tat'?'Ôn bằng thẻ từ':`Ôn “${e(muc.find(m=>m[0]==loc.k)?.[1]||'nhóm này')}” bằng thẻ từ`}</span></button><div id="kqtu"></div>`);
  $('.tvloc [aria-pressed="true"]')?.scrollIntoView({inline:'nearest',block:'nearest'});
  dsSo();
}

const boDau=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');

function dsSo(them){
  const BUOC=60,g=giong();
  const dung=lo=>{
    let html='';
    for(const [b,i] of lo){
      if(loc.cd&&b!==loc.b){
        loc.b=b;
        const cd=TU[b-1];
        if(cd)html+=`<h2 class="tvcd"><span>${e(cd.vi)}</span>${cd.en?`<small lang="en">${e(cd.en)}</small>`:''}</h2>`;
      }
      const x=w(b,i),o=K.tu(b,i);
      html+=`<details class="w" data-w="${x.b}.${x.i}"><summary>${loaT(x.b,x.i,g,'Nghe '+x.en)}<div><b lang="en">${e(x.en)}</b> <span class="ipa">/${e(g?x.uk:x.us)}/</span><br>${e(x.vi)}<small>${loc.k=='sai'&&o?.x?`, sai ${o.x} lần`:''}</small></div>${ic('xuong')}</summary></details>`;
    }
    return html;
  };
  if(them){
    const el=$('#tvlist');
    if(!el||loc.da>=loc.ds.length)return;
    const lo=loc.ds.slice(loc.da,loc.da+BUOC);
    el.insertAdjacentHTML('beforeend',dung(lo));
    loc.da+=lo.length;
    const con=loc.ds.length-loc.da,xem=$('#tvxem');
    if(xem){
      if(con>0){
        xem.querySelector('button').textContent=`Xem thêm ${Math.min(BUOC,con)} từ`;
        xem.querySelector('.tvtien').textContent=`Đang hiện ${loc.da}/${loc.ds.length} từ`;
      }else xem.remove();
    }
    return;
  }
  const q=boDau(loc.s.trim()),ds=[];
  for(const t of TU)for(let i=0;i<t.w.length;i++){
    if(q){
      const x=w(t.id,i);
      if(boDau(x.en).includes(q)||boDau(x.vi).includes(q))ds.push([t.id,i]);
    }else{
      const o=K.tu(t.id,i);
      if(loc.k=='tat'||(loc.k=='hoc'&&o?.b)||(loc.k=='sai'&&o?.x)||(loc.k=='sao'&&o?.s))ds.push([t.id,i]);
    }
  }
  if(loc.k=='sai'&&!q)ds.sort((a,b)=>(K.tu(b[0],b[1])?.x||0)-(K.tu(a[0],a[1])?.x||0));
  loc.ds=ds;loc.da=0;loc.b=0;loc.cd=loc.k=='tat'&&!q;
  const kq=$('#kqtu');
  if(!ds.length){
    const ke=baiKe(),di=ke&&TU[ke-1]?`#hoc-${ke}`:'#tu';
    const tb=q
      ?['Không có từ nào khớp',`Không thấy từ khớp với “${e(loc.s.trim())}”. Em thử gõ ngắn hơn, kiểm tra chính tả hoặc xem tất cả từ.`,'Đi học từ mới',1]
      :loc.k=='sao'
        ?['Chưa đánh dấu từ nào','Bấm ngôi sao trên thẻ từ lúc học hoặc xem nghĩa để lưu từ khó vào đây.','Đi học ngay',0]
        :loc.k=='sai'
          ?['Chưa có từ nào hay sai','Khi làm nhầm lúc học hoặc ôn, từ đó sẽ tự gom vào đây để ôn lại.','Đi học tiếp',0]
          :['Chưa có từ đã thuộc','Khi em học xong một phần, các từ vừa học sẽ hiện ở đây.','Bắt đầu học',0];
    kq.innerHTML=`<div class="tvtrong"><b>${tb[0]}</b><p>${tb[1]}</p><div class="tvtrong-nut"><a class="nut n" href="${di}">${tb[2]}</a>${tb[3]?'<button type="button" class="nut n p" data-a="loc" data-k="tat">Xem tất cả từ</button>':''}</div></div>`;
    return;
  }
  const lo=ds.slice(0,BUOC);
  loc.da=lo.length;
  const con=ds.length-loc.da;
  kq.innerHTML=`<p class="mo tvdemtu">${ds.length} từ · Chạm vào từ để xem thêm cách đọc và ví dụ.</p><div id="tvlist" class="tvlist">${dung(lo)}</div>${con>0?`<div id="tvxem" class="tvxem"><p class="mo tvtien">Đang hiện ${loc.da}/${ds.length} từ</p><button type="button" class="nut n p" data-a="soxem">Xem thêm ${Math.min(BUOC,con)} từ</button></div>`:''}`;
}

/* ---------- bộ câu hỏi dùng chung cho Part 1 đến 7 ---------- */
const kho7=p=>p<5?NG['p'+p]:DO['p'+p],CC='ABCD';
// câu của đề 200 câu chưa thi thì không đem trộn vào bài luyện, để lần thi đầu còn mới nguyên
const mo=d=>!d.de||PT.daThi(d.de,+d.id[1]),khoMo=p=>kho7(p).filter(mo);
const taoBo=(p,d,thu)=>{const qs=p==1||p==2?[{o:d.o.map(x=>x[0]),r:d.a}]:p==5?[{o:d.o,r:0,h:d.cau}]:p==6?d.q.map(q=>({o:q[0],r:0,gt:q[1],gs:q[2]})):d.q.map(q=>({h:q[0],o:q[1],r:0,gt:q[2]}));return{p,d,qs:qs.map((q,j)=>({...q,p:p<3?day(q.o.length):thu||/^\[\d\]$/.test(q.o[0])?hoanVi(q.o,d.id+'.'+j):tron(day(q.o.length)),c:null})),xong:false}};
const idCau=(B,j)=>B.qs.length>1||B.p==3||B.p==4||B.p>5?B.d.id+'.'+j:B.d.id;
const dungCau=q=>q.c!=null&&q.p[q.c]==q.r;
const nutChon=(B,j,an)=>{const q=B.qs[j],x=B.xong;return`<div class="lc${an?' chu':q.o.every(o=>o.length<18)?' hai':''}${x?' gd-lc':''}"${an?` style="--n:${q.o.length}"`:''}>${q.p.map((g,i)=>{const l=x?(g==q.r?'d':i==q.c?'s':''):i==q.c?'c':'';return`<button data-a="tl"${B.k!=null?` data-k="${B.k}"`:''} data-j="${j}" data-i="${i}" class="${l}"${x?` disabled aria-label="${e(CC[i]+(an?'':'. '+q.o[g])+(i==q.c?', bạn chọn':'')+(g==q.r?', đáp án đúng':i==q.c?', đáp án sai':''))}"`:''} aria-pressed="${i==q.c}">${an?CC[i]:`<span class="k">${CC[i]}</span><span lang="en">${e(q.o[g])}</span>`}</button>`}).join('')}</div>${!x&&V?.loai=='bai'?`<div data-ld-j="${j}">${LD.nutDoan(!!q.doan)}</div>`:''}`};
const bangSo=b=>b?`<div class="cuon"><table><thead><tr>${b.cot.map(c=>`<th>${e(c)}</th>`).join('')}</tr></thead><tbody>${b.dong.map(r=>`<tr>${r.map(c=>`<td>${e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
const loaiQ=(B,j)=>B.lo&&!B.xong&&loaiCau(B.p,B.d.q[j][0])==B.lo?'<p class="loai">Loại đang luyện</p>':'',tenLoai=(B,j)=>`<p class="mo">Loại câu: <a href="#loai-cau">${e(LC.ten(B.p,B.d.q[j][0]).toLowerCase())}</a></p>`;
const maynghe=thi=>thi=='de'?'':`<div class="may">${thi?'':`<button class="pl" data-a="pl" aria-label="Phát hoặc dừng">${ic('phat')}</button><button data-a="lui5" aria-label="Lùi 5 giây">−5s</button>`}<div class="vach" aria-hidden="true"><i></i></div>${thi?'<button class="pl" data-a="pl" aria-label="Phát" hidden>'+ic('phat')+'</button><span id="tt">Đang phát</span>':'<button data-a="td" aria-label="Đổi tốc độ">1×</button>'}</div>`;
const gdRong=matchMedia('(min-width:901px)'),gdThem=(h,nhan='Xem thêm giải thích')=>h?`<details class="gd-them"${gdRong.matches?' open':''}><summary lang="vi">${nhan}</summary>${h}</details>`:'';
const mocDapAn=(id,k)=>{const m=MOC[id],a=m?.[k*2],z=m?.[k*2+1];return Number.isFinite(a)&&Number.isFinite(z)&&a>=0&&z>a?{a:a/100,z:z/100,k}:null};
function doanDapAn(B,q){const{p,d}=B;let k;
  if(p==1)k=d.a*2+1;else if(p==2)k=d.a*2+2;
  else if(p==3||p==4){const sach=s=>String(s??'').toLowerCase().replace(/[’‘]/g,"'").replace(/[“”"]/g,'').replace(/[.,!?;:…]/g,' ').replace(/\s+/g,' ').trim().replace(/^'|'$/g,'').trim(),g=sach((q.gt||'').split(':')[0]);
    if(!/^[a-z0-9' -]+$/.test(g)||g.split(' ').length<3)return null;
    const ds=d.l.map((l,i)=>(' '+sach(l[1])+' ').includes(' '+g+' ')?i:-1).filter(i=>i>=0);if(ds.length!=1)return null;k=ds[0]}
  else return null;
  return mocDapAn(d.id,k)?k:null}
const nutDapAn=(B,q,thi)=>thi||V?.loai!='bai'||!B.xong||q.c==null||dungCau(q)||doanDapAn(B,q)==null?'':`<button type="button" class="nut p n" data-a="nghedapan" data-j="${B.qs.indexOf(q)}">${ic('loa')}Nghe lại đoạn có đáp án</button>`;
function noiDung(B,thi,dau=''){const{p,d,qs,xong}=B,so=j=>(B.so||1)+j,cot=(a,b)=>`<div class="cot">${dau}${a}</div><div class="cot">${b}</div>`,gt=(q,h,them='')=>{const j=qs.indexOf(q),dg=dungCau(q);return`<div class="gth gd-y ${dg?'d':'s'}" data-gd-j="${j}" tabindex="-1" role="group" aria-label="Kết quả câu ${so(j)}"><p class="gd-kq"><b>${dg?'Đúng.':q.c==null?'Chưa trả lời.':'Bạn chọn '+CC[q.c]+'.'}</b> Đáp án đúng là ${CC[q.p.indexOf(q.r)]}.</p>${h}${nutDapAn(B,q,thi)}</div>${!dg?LD.hang(idCau(B,j)):''}${gdThem(them,`Xem thêm giải thích câu ${so(j)}`)}`};let h='';
  if(p==1){h=`<figure class="anhp${xong?' be':''}"><img src="img/${e(d.anh)}.webp" alt="Ảnh câu hỏi Part 1"></figure>${maynghe(thi)}`+nutChon(B,0,1)}
  if(p==2)h=maynghe(thi)+(xong?`<p class="hoi gd-hoi" lang="en">${e(d.q[0])}</p>`:`<p class="hoi">Nghe câu hỏi và ba câu trả lời, rồi chọn</p>`)+nutChon(B,0,1);
  if(xong&&p<3){const q=qs[0],o=d.o[d.a];h+=gt(q,`<p lang="en"><b>${LT.gach(e(o[0]))}</b></p><p>${e(o[1])}</p><p><b>Vì sao đúng:</b> ${e(o[2])}</p>`,(p==2&&q.c!=null&&!dungCau(q)?P2.nhacBay(d,q.c):'')+`<ul class="loi">${p==2?`<li>${dongLoa(d.id,0,d.q[0])}<div><b lang="en">${LT.gach(e(d.q[0]))}</b><small>${e(d.q[1])}</small></div></li>`:''}${d.o.map((o,i)=>`<li class="${i==d.a?'d':''}">${dongLoa(d.id,p==1?i*2+1:i*2+2,o[0])}<div><b>${CC[i]}.</b> <span lang="en">${LT.gach(e(o[0]))}</span><small>${e(o[1])}</small><p class="w">${e(o[2])}</p></div></li>`).join('')}</ul>`)}
  if(p==3||p==4){h=maynghe(thi)+(d.bang?`<div class="bai"><h3 lang="en">${e(d.bang.ten)}</h3>${bangSo(d.bang)}</div>`:'')+qs.map((q,j)=>`<div class="ch">${loaiQ(B,j)}<p class="de" lang="en">${so(j)}. ${e(q.h)}</p>${nutChon(B,j)}${xong?gt(q,`<p><b>Vì sao đúng:</b> ${e(q.gt)}</p>`,tenLoai(B,j)):''}</div>`).join('');
    if(xong)h=cot(h,gdThem(`<h3>Lời thoại</h3><p class="mo">Chạm loa để nghe lại từng câu, rồi đọc theo.</p><ul class="loi">${d.l.map((l,i)=>`<li data-l="${i}">${dongLoa(d.id,i,l[1])}<div><b>${{W:'Nữ',M:'Nam',W2:'Nữ 2',M2:'Nam 2'}[l[0]]||e(l[0])}:</b> <span lang="en">${LT.gach(e(l[1]))}</span><small>${e(l[2])}</small></div></li>`).join('')}</ul>`,'Lời thoại và nghe lại'))}
  if(p==5){const q=qs[0];h=`<p class="loai">${e(d.loai)}</p><p class="cau" lang="en">${xong?LT.gach(e(d.cau).replace('___',`<span class="trong">${e(d.o[0])}</span>`)):e(d.cau).replace('___','<span class="trong">&nbsp;</span>')}</p><div style="height:14px"></div>${nutChon(B,0)}`+(xong?gt(q,`<p><b>Vì sao ${e(d.o[0])}:</b> ${e(d.dung)}</p>`,`<p><b>Vì sao loại các đáp án khác:</b> ${e(d.sai)}</p><p class="mo">Quy tắc nhanh: ${NP[d.loai]||''}</p><p class="mo"><b>Dịch:</b> ${e(d.dich)}</p>`):'')}
  if(p==6)h=cot((thi?'':nutNgat())+baiDoc(d,xong,t=>e(t).replace(/\((\d)\)/g,(_,n)=>{const q=qs[n-1],c=xong?q.o[0]:q.c!=null?q.o[q.p[q.c]]:'';return`<span class="cr">(${n}) ${c?e(c):'______'}</span>`}),!thi),qs.map((q,j)=>`<div class="ch"><p class="de">${B.so?`Câu ${so(j)}, chỗ`:'Chỗ'} trống (${j+1})</p>${nutChon(B,j)}${xong?gt(q,`<p><b>Vì sao đúng:</b> ${e(q.gt)}</p>`,`<p><b>Vì sao loại:</b> ${e(q.gs)}</p>`):''}</div>`).join(''));
  if(p==7)h=cot((thi?'':nutNgat())+d.bai.map(b=>baiDoc(b,xong,e,!thi)).join(''),qs.map((q,j)=>`<div class="ch">${loaiQ(B,j)}<p class="de" lang="en">${so(j)}. ${e(q.h)}</p>${nutChon(B,j)}${xong?gt(q,`<p><b>Vì sao đúng:</b> ${e(q.gt)}</p>`,tenLoai(B,j)):''}</div>`).join(''));
  return h.startsWith('<div class="cot">')?h:dau+h}
const haiCot=B=>B.p>5||B.xong&&B.p>2&&B.p<5,cuonCu=()=>[$('.than'),...$$('.cot')].map(n=>n?.scrollTop||0),cuonLai=a=>[$('.than'),...$$('.cot')].forEach((n,i)=>{if(n)n.scrollTop=a[i]||0});
// nút hiện chỗ ngắt cụm, chỉ có khi luyện và khi xem lại, trong phòng thi thì không
let ngat=false;try{ngat=localStorage['chuyentau.ngat']=='1'}catch(x){}document.documentElement.classList.toggle('ngat-cum',ngat);
const nutNgat=()=>`<div class="ngatd"><button class="nut p n" data-a="ngat" aria-pressed="${ngat}">${ngat?'Ẩn':'Hiện'} chỗ ngắt cụm</button><p class="mo">Đọc tới dấu gạch thì dừng, hiểu xong cụm đó rồi mới đọc tiếp.</p></div>`;
const dongLoa=(id,k,c)=>`<button class="loa t" data-a="doan" data-id="${e(id)}" data-k="${k}" data-c="${e(c)}" aria-label="Nghe lại câu này">${ic('loa')}</button>`;
const baiDoc=(b,dich,f,ng)=>`<article class="bai" lang="en">${b.tieu?`<h3>${e(b.tieu)}</h3>`:''}${b.dau?`<dl>${b.dau.map(([a,c])=>`<dt>${e(a)}</dt><dd>${e(c)}</dd>`).join('')}</dl>`:''}${bangSo(b.bang)}${(b.doan||[]).map(([en,vi])=>`<p>${(ng?ngatCum:x=>x)(dich?LT.gach(f(en)):f(en))}${dich?`<span class="dich" lang="vi">${e(vi)}</span>`:''}</p>`).join('')}</article>`;
// máy phát bài nghe
const au=new MayNghe();let auId='',thiNghe=false;
// tệp của đề 200 câu có thêm lời dẫn ở đầu và câu hỏi đọc ở cuối, khi luyện chỉ nghe đoạn giữa
let doan=null,hDoan=0;const DAI={};
const tua=t=>{if(au.readyState)au.currentTime=t;else{const id=auId,d=doan;au.addEventListener('loadedmetadata',()=>{if(auId==id&&doan===d)au.currentTime=t},{once:true})}};
const khoang=(a,z)=>{doan=a||z!=null?{a:a||0,z}:null;clearTimeout(hDoan);if(doan){if(Math.abs(au.currentTime-doan.a)>.3||!au.readyState)tua(doan.a)}else if(au.currentTime)tua(0)};
const napAu=id=>{if(auId!=id){au.src=tep(id);auId=id}au.playbackRate=1;const n=DAI[id],M=MOC[id];doan=n&&M?{a:Math.max(0,M[0]/100-.08),z:M[n*2-1]/100+.15}:null;if(doan)tua(doan.a)};
const canhDoan=()=>{clearTimeout(hDoan);if(!doan||doan.z==null||au.paused||doan.k!=null&&au.mayDoc)return;const con=doan.z-au.currentTime;if(con<=(doan.k!=null?0:.02)){au.pause();au.dispatchEvent(new Event('ended'))}else if(con<.6)hDoan=setTimeout(canhDoan,con*1000/au.playbackRate)};au.addEventListener('timeupdate',canhDoan);au.addEventListener('playing',canhDoan);
const phatAu=()=>{dung();if(doan&&(au.currentTime<doan.a-.2||doan.z!=null&&au.currentTime>=doan.z-.1))tua(doan.a);au.play(doan?.k).catch(()=>{if(au.error&&XA.has(auId))return;const n=$('.may .pl');if(n){n.hidden=false}const t=$('#tt');if(t)t.textContent='Bấm nút để nghe'})};
au.addEventListener('timeupdate',()=>{const v=$('.may .vach i');if(v&&au.duration){const a=doan?.a||0,z=doan?.z??au.duration;v.style.width=Math.min(100,Math.max(0,(au.currentTime-a)/(z-a)*100))+'%'}});
for(const s of['play','pause','ended'])au.addEventListener(s,()=>{amCanh.cam(!au.paused&&!au.ended||V?.loai=='thi'||V?.loai=='de');const n=$('.may .pl');if(n)n.innerHTML=ic(au.paused?'phat':'dung');const t=$('#tt');if(t){t.textContent=s=='ended'?'Đã phát xong':au.paused?'Tạm dừng':'Đang phát';if(s=='play')n.hidden=true}});
au.addEventListener('error',()=>{if(!auId||V?.loai=='de')return;const id=auId,k=doan?.k;if(k!=null&&(V?.loai!='bai'||V.bo[V.n]?.d.id!=id||!V.bo[V.n]?.xong))return;if(au.error&&thay(id)){if(k!=null)return ngheDapAn(id,k);napAu(id);phatAu();return}const t=$('.may');if(t&&au.error)bao(au.mayDoc?'Giọng đọc của máy bị ngắt. Bấm nút phát để nghe tiếp.':'Không tải được tệp nghe. Kiểm tra mạng rồi mở lại câu này.')});
const imAu=()=>{au.pause();dung()};
function ngheDapAn(id,k){const D=mocDapAn(id,k);if(!D)return bao('Chưa có mốc để em nghe lại đoạn này.');au.pause();if(auId!=id||au.mayDoc!=GIA.has(id)){auId='';napAu(id)}clearTimeout(hDoan);doan=D;tua(D.a);phatAu()}

// bài nghe chưa có tệp thu: xếp lời theo đúng thứ tự phòng thi (lời dẫn, bài, câu hỏi) để giọng của máy đọc
const G8=['W:us','M:uk','M:us','W:uk','W:us2','M:uk2','M:us2','W:uk2'];
function docMay(p,x){const n=+x.id.split('-')[1]%1000,so=PT.DAU[p]+(p>2?(n-1)*3:n-1),d=[];
  if(p==1)x.o.forEach((o,i)=>d.push({t:CC[i]+'.',v:G8[n%4],n:.15,k:i*2},{t:o[0],v:G8[n%4],n:.75,k:i*2+1}));
  else if(p==2){const v=G8[(n+3)%4];d.push({t:x.q[0],v:G8[n%4],n:.85,k:0});x.o.forEach((o,i)=>d.push({t:CC[i]+'.',v,n:.13,k:i*2+1},{t:o[0],v,n:.65,k:i*2+2}))}
  else{const L=x.l.length;d.push({t:`Questions ${so} through ${so+2} refer to the following ${p==3?'conversation'+(Object.keys(x.v||{}).length>2?' with three speakers':''):x.loai}${x.bang?' and graphic':''}.`,v:'M:us',n:.6,k:L});x.l.forEach((l,i)=>d.push({t:l[1],v:l[0][0]+':'+(x.v?.[l[0]]||'us')+(l[0][1]||''),n:p==3?.32:.42,k:i}));x.q.forEach((q,j)=>d.push({t:`Number ${so+j}. ${q[0]}`,v:'M:us',n:.2,k:L+1+j}))}
  dangKy(x.id,d,MOC)}
// không tải được giọng thu sẵn (mất mạng) thì nhờ giọng của máy đọc bài đó, có mạng lại thì trả về như cũ
const BAI=new Map(),THAY=new Map(),thay=id=>{const b=BAI.get(id);if(!b||!XA.has(id))return false;XA.delete(id);THAY.set(id,MOC[id]);docMay(...b);if(auId==id)auId='';return true};
addEventListener('online',()=>{if(V?.loai=='de')return;for(const[id,m]of THAY){MOC[id]=m;GIA.delete(id);XA.add(id);if(auId==id&&au.paused)auId=''}THAY.clear()});
const coTieng=(p,x)=>{if(!MOC[x.id])docMay(p,x);else if(XA.has(x.id))BAI.set(x.id,[p,x])};

/* ---------- mục lục Nghe, Đọc ---------- */
const trangThai=(p,d)=>{const n=p==1||p==2||p==5?[d.id]:d.q.map((_,j)=>d.id+'.'+j),a=n.map(k=>K.kho.d.cau[k]).filter(Boolean);return a.length<n.length?'':a.every(x=>x.d)?'d':a.some(x=>x.d)?'l':'s'};
const demDung=p=>{let t=0,d=0;for(const x of kho7(p)){const n=p==1||p==2||p==5?[x.id]:x.q.map((_,j)=>x.id+'.'+j);for(const k of n){t++;if(K.kho.d.cau[k]?.d)d++}}return[d,t]};
// cẩm nang: ngữ pháp Part 5 và mẹo từng phần, mỗi mục có nút luyện ngay
let CN=null;async function veCamNang(){V=null;const h=location.hash;try{CN??=await fetch('data/cam-nang.json').then(x=>x.json())}catch(x){return bao('Chưa mở được cẩm nang. Kiểm tra mạng rồi thử lại.')}if(location.hash!=h)return;const muc=(t,than)=>`<details class="cn"><summary>${e(t)}</summary><div>${than}</div></details>`,ds=a=>`<ul>${a.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`;
  bang('Cẩm nang<small>Mở một mục, đọc quy tắc, rồi luyện ngay</small>',`<h2>Mẹo từng phần</h2>${CN.meo.map(x=>muc(x.t,ds(x.y))).join('')}<h2 class="cach">Ngữ pháp Part 5 và 6</h2>${CN.np.map(x=>muc(x.t,`<p><b>${e(x.luat)}</b></p>${ds(x.dau)}<p class="luat"><b>Bẫy:</b> ${e(x.bay)}</p>${x.vd.map(([a,b,c])=>`<p class="cvd"><span lang="en">${e(a)}</span><small>${e(b)} (${e(c)})</small></p>`).join('')}<button class="nut p n" data-a="p5" data-l="${e(x.l)}">Luyện nhóm ${e(x.l.toLowerCase())}</button>${x.l=='Từ loại'?'<a class="nut p n" href="#ho-tu">Luyện họ từ</a>':''}`)).join('')}`,{lui:'doc'})}
// mục đang mở thì vẫn mở khi làm xong một bài rồi quay lại
const dangMo=new Set(),moGap=k=>` data-gap="${k}"${dangMo.has(k)?' open':''}`,gap=(k,t,nho,than)=>`<details class="cn them"${moGap(k)}><summary><span>${t}<small>${nho}</small></span></summary><div>${than}</div></details>`;document.addEventListener('toggle',ev=>{const k=ev.target.dataset?.gap;if(k)ev.target.open?dangMo.add(k):dangMo.delete(k)},true);
function veMuc(nghe){const ps=nghe?[1,2,3,4]:[5,6,7],h=(ma,ten,nho,hinh='phat')=>`<a class="hang" href="#${ma}"><span>${ten}<small>${nho}</small></span>${ic(hinh)}</a>`,ke=p=>kho7(p).findIndex(d=>mo(d)&&!trangThai(p,d)),
  them=nghe?h('nghe-tu','Nghe từ rảnh tay','từ vựng đọc nối tiếp, không cần chạm màn hình','nghe')+h('nghe-y','Nghe hiểu ý',NY.nhan())+h('luyen-tai','Luyện tai',TA.nhan())+h('chep','Chép chính tả','nghe từng câu rồi gõ lại, cách nhanh nhất để hết nghe sót từ')+h('loai-cau','Luyện dạng câu Part 3–4','ý chính, ý ẩn, nhìn bảng, việc sắp làm')
  :h('cam-nang','Cẩm nang','17 điểm ngữ pháp và mẹo làm từng phần','tu')+h('ho-tu','Họ từ','chọn đúng dạng từ (như decide / decision), hay gặp nhất ở Part 5')+h('di-chung','Từ đi chung',DC.nhan())+h('dong-nghia','Cụm đồng nghĩa',`120 cặp hay đổi cách nói ở Part 7, đã nhớ ${LT.demDN()}`)+h('ghep-cau','Ghép câu',GC.nhan())+h('loai-cau','Luyện dạng câu Part 7','suy luận, từ gần nghĩa, chèn câu vào đoạn');
  bang(nghe?'Nghe':'Đọc',(nghe?'<p class="mo">Mới học nên bắt đầu từ Part 1 và Part 2, câu ngắn dễ vào nhịp hơn.</p>':'<p class="mo">Đọc còn chậm thì tập Dịch theo cụm trước khi vào Part 5–7.</p>'+h('dich-cum','Dịch theo cụm',CUM.nhan()))+ps.map(p=>{const[d,t]=demDung(p),ds=kho7(p);let x=`<section class="phan"><h2>${PH[p].ten}<small>đúng ${d}/${t} câu</small></h2><p>${PH[p].luat}</p>`;
    if(p==5)return x+`<div class="nutnhom"><button class="nut n" data-a="p5">Luyện 10 câu (không bấm giờ)</button><button class="nut p n" data-a="thi" data-k="p5">Bấm giờ 20 câu (8 phút)</button></div>`+gap('p5','Luyện từng loại','từ loại, thì, giới từ, từ nối',Object.keys(NP).map(l=>{const c=ds.filter(x=>x.loai==l&&mo(x)),g=c.filter(x=>K.kho.d.cau[x.id]?.d).length;return`<button class="hang" data-a="p5" data-l="${e(l)}"><span>${e(l)}<small>đúng ${g}/${c.length} câu</small></span>${ic('phat')}</button>`}).join(''))+'</section>';
    const luoi=[0,...SODE].map(n=>{const o=ds.map((x,i)=>(x.de||0)!=n?'':`<a class="${trangThai(p,x)}" href="#p${p}-${i+1}" aria-label="${PH[p].ten}, bài ${i+1}">${i+1}</a>`).join('');return o&&(n?`<h3 class="nho">Trong đề ${n} · <a href="#de-${n}">mở cả đề</a></h3>`:'')+`<div class="so10">${o}</div>`}).join(''),k=ke(p),xong=ds.filter(d=>trangThai(p,d)).length;
    if(p==2)x+=P2.nut()+gap('p2','Luyện từng loại câu hỏi','who, when, where, how và các loại khác',P2.loai());else if(k>=0)x+=`<div class="nutnhom"><a class="nut n" href="#p${p}-${k+1}">${xong?'Làm tiếp':'Bắt đầu'} bài ${k+1}</a></div>`;
    return x+(p>5?ND.khoi(p):'')+gap('b'+p,'Chọn theo số bài',`đã làm ${xong} trên ${ds.length} bài`,luoi+'<p class="mo" style="margin-top:14px">Xanh: đúng hết · Vàng: đúng một phần · Đỏ: làm lại.</p><a class="hang" href="#cau-sai"><span>Mở sổ câu sai<small>câu làm sai tự lưu vào đây</small></span>'+ic('doc')+'</a>')+'</section>'}).join('')+`<section class="phan">${gap(nghe?'tn':'td','Bài luyện thêm',nghe?'nghe rảnh tay, nghe hiểu ý, luyện tai, chép chính tả, loại câu hỏi':'cẩm nang, họ từ, từ đi chung, đồng nghĩa, ghép câu, loại câu hỏi',them)}</section>`)}
function moBai(p,i){const ds=kho7(p),d=ds[i];if(!d)return di(p<5?'nghe':'doc');V={loai:'bai',p,i,dau:true,bo:[taoBo(p,d)],n:0};if(p>5)ND.bat(!trangThai(p,d)&&!d.q.some((_,j)=>K.kho.d.cau[d.id+'.'+j]));veBai();if(p<5){napAu(d.id);phatAu()}}
function moP5(l,n){const ds=n?DB[n].p5:khoMo(5),moi=x=>{const o=K.kho.d.cau[x.id];return o?o.d&&!o.u?2:0:1};const c=n?ds:l?tron(ds.filter(x=>x.loai==l)).sort((a,b)=>moi(a)-moi(b)).slice(0,15):tron(ds).sort((a,b)=>moi(a)-moi(b)).slice(0,10);V={loai:'bai',p:5,l,de:n,bo:c.map(x=>taoBo(5,x)),n:n?Math.max(0,ds.findIndex(x=>!trangThai(5,x))):0};veBai()}
// P.p là phần đang luyện; P.tron là lượt làm lại câu sai, trộn nhiều phần
function gdCuonCham(B,j){const n=$(`.gd-y[data-gd-j="${j}"]`);if(!n)return;const q=B.qs[j],a=$(`[data-a=tl][data-j="${j}"][data-i="${q.c??q.p.indexOf(q.r)}"]`),cot=n.closest('.cot'),v=cot&&getComputedStyle(cot).overflowY=='auto'?cot:$('.than');
  n.focus({preventScroll:true});const r=v.getBoundingClientRect(),g=n.getBoundingClientRect(),tren=r.top+8,duoi=r.bottom-8,co=duoi-tren;let t=Math.min(a?.getBoundingClientRect().top??g.top,g.top),b=g.bottom;
  const hoi=n.closest('.ch')?.querySelector('.de')||$('.gd-hoi,.cau,.anhp',v),dau=hoi?.getBoundingClientRect().top;if(dau!=null&&dau<t&&b-dau<=co)t=dau;
  if(b-t>co)t=g.top;if(b-t>co)b=t+co;const y=t<tren?t-tren:b>duoi?b-duoi:0;if(y)v.scrollTo({top:v.scrollTop+y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
function veBai(j){const P=V,B=P.bo[P.n],p=B.p,day_=P.p==5||P.tron,n=P.tron?0:kho7(p).length,xong=B.xong,cuoi=day_?P.n>=P.bo.length-1:P.i>=n-1,tl=B.qs.filter(q=>q.c!=null).length,ve=P.yeu?P.yeu.lui||'hom-nay':P.tron?'cau-sai':P.de||B.d.de?'de-'+(P.de||B.d.de):p<5?'nghe':'doc';
  let c='';if(xong)c=`<div class="chan hai">${cuoi?(day_?`<button class="nut" data-a="${P.tron?'hetsai':'hetp5'}">Xem kết quả</button>`:''):`<button class="nut" data-a="baike">${P.tron?'Tiếp tục':day_?'Câu tiếp':'Bài tiếp'}</button>`}<a class="nut p" href="#${ve}">${P.yeu?'Dừng ở đây':'Danh sách'}</a></div>`;else if(B.qs.length>1)c=`<div class="chan"><button class="nut" data-a="ktra"${tl<B.qs.length?' disabled':''}>${tl<B.qs.length?`Đã chọn ${tl}/${B.qs.length} câu`:'Kiểm tra'}</button></div>`;
  const cu=cuonCu(),dau=!xong&&P.yeu?(P.yeu.m||LY).nhac(P):xong||P.n||p==1||P.tron?'':`<p class="luat">${P.p==5&&P.l?NP[P.l]:PH[p].luat}</p>`;bang(`${PH[p].ten}<small>${P.yeu?(P.yeu.m||LY).nhan(P):P.tron?`Làm lại câu sai, bài ${P.n+1} trên ${P.bo.length}`:day_?`${P.l?e(P.l)+', câu':'Câu'} ${P.n+1} trên ${P.bo.length}`:`Bài ${P.i+1} trên ${n}${B.d.ten&&p!=3&&p!=4?', '+e(B.d.ten):''}`}</small>`,xong&&p>5&&!P.tron?noiDung(B,false,dau).replace('<div class="ch">',ND.dong()+'<div class="ch">'):noiDung(B,false,dau),{lam:1,rong:haiCot(B),lui:ve,chan:c});m.classList.add('gd-bai');if(!P.dau||j!=null)cuonLai(cu);else if(xong&&p>5)($('.nhipd')||$('.ch')).scrollIntoView({block:'start'});P.dau=false;if(j!=null)gdCuonCham(B,j);if(p<5&&au.duration)$('.may .pl').innerHTML=ic(au.paused?'phat':'dung')}
function chamBo(B){B.xong=true;B.qs.forEach((q,j)=>K.cau(idCau(B,j),dungCau(q),B.p==2?q.c:null,!!q.doan));K.viec(V?.tron&&!V.yeu?'sai':B.p<5?'nghe':B.p==5?'p5':'doc');K.luu()}
function chonTL(j,i,k){if(k!=null&&V?.loai=='de')return PT.chon(+k,j,i);const P=V,B=P.bo[P.n];if(B.xong)return;const q=B.qs[j];q.c=P.loai=='thi'&&q.c==i?null:i;if(P.loai=='bai'){if(B.qs.length==1){if(B.p<5)au.pause();chamBo(B);dungCau(q)?(tieng.dung(),sk?.vui()):tieng.sai();return veBai(j)}veBai();($('[data-a=ktra]:not(:disabled)')||$(`[data-a=tl][data-j="${j}"][data-i="${i}"]`))?.focus({preventScroll:true})}else if(P.loai=='thi')veThi(true);else veBai()}

/* ---------- đề ngắn tính giờ ---------- */
// co: số bài lấy ở từng phần; nghe, doc: số phút tối đa. Phần Nghe tự sang câu như phòng thi nên thường xong sớm hơn.
const DE={ngan:{ten:'Đề ngắn',co:{1:3,2:8,3:2,4:2,5:14,6:1,7:3},nghe:10,doc:20},dai:{ten:'Đề nửa',co:{1:3,2:12,3:6,4:5,5:15,6:2,7:7},nghe:19,doc:37},p5:{ten:'Part 5 tốc độ',co:{5:20},doc:8},doc:{ten:'Đọc hiểu tính giờ',co:{6:2,7:4},doc:18}};
const QL=[[0,5],[10,15],[20,65],[30,120],[40,180],[50,240],[60,295],[70,350],[80,405],[90,460],[97,495],[100,495]],QR=[[0,5],[20,40],[30,90],[40,145],[50,200],[60,255],[70,310],[80,370],[90,435],[97,485],[100,495]];
const quy=(b,p)=>{for(let i=1;i<b.length;i++)if(p<=b[i][0]){const[a,x]=b[i-1],[c,y]=b[i];return Math.round((x+(y-x)*(p-a)/(c-a))/5)*5}return 495};
const dongThi=x=>`<tr><td>${new Date(x.t).toLocaleDateString('vi-VN',{day:'numeric',month:'numeric'})}</td><td>${e(x.ten)}</td>${x.tl&&x.tr?`<td>${x.lc}</td><td>${x.rc}</td><td><b>${x.lc+x.rc}</b></td>`:`<td colspan="3">đúng ${x.dl+x.dr} trên ${x.tl+x.tr} câu</td>`}</tr>`;
function trangThi(){const L=K.kho.d.thi;bang('Thi thử',`<section class="phan"><h2>Đề ngắn<small>nên làm trước · khoảng 27 phút</small></h2><p>23 câu Nghe và khoảng 28 câu Đọc, đủ 7 phần. Tiếng tự phát một lần như phòng thi, nộp bài mới chấm.</p><button class="nut" data-a="thi" data-k="ngan">Bắt đầu đề ngắn</button></section>
  <section class="phan"><h2>Đề nửa<small>khoảng 50 phút</small></h2><p>48 câu Nghe và gần 50 câu Đọc, bằng nửa đề thật. Hợp để đo sức mỗi tuần một lần.</p><button class="nut p" data-a="thi" data-k="dai">Bắt đầu đề nửa</button></section>
  <section class="phan"><h2>Đề 200 câu<small>gần 2 giờ</small></h2><p>Câu hỏi, ảnh và tiếng có sẵn ở đây. Bài nghe tự phát như phòng thi, nộp xong có giải thích từng câu.</p>${PT.danhSach()}</section>
  <section class="phan"><h2>Luyện tốc độ</h2><p>Phần Đọc hay thiếu giờ. Làm nhanh câu ngắn (Part 5) để dành giờ cho bài đọc dài (Part 7).</p><div class="nutnhom"><button class="nut p" data-a="thi" data-k="p5">Part 5: 20 câu, 8 phút</button><button class="nut p" data-a="thi" data-k="doc">Part 6 và 7: 6 bài, 18 phút</button></div></section>
  <section class="phan"><h2>Đề của em trong Drive<small>không bắt buộc</small></h2><p>Có tệp PDF và audio đã tải về thì nạp vào đây một lần. Ứng dụng tự đọc đáp án, tự phát audio và tự chấm.</p><a class="nut p" href="#de-drive">Mở đề trong Drive</a></section>
  <section class="phan"><h2>Kết quả đã lưu</h2>${L.length?`${bieuDo()}<div class="cuon"><table><thead><tr><th>Ngày</th><th>Đề</th><th>Nghe</th><th>Đọc</th><th>Tổng</th></tr></thead><tbody>${[...L].reverse().slice(0,20).map(dongThi).join('')}</tbody></table></div><p class="mo">Điểm quy đổi chỉ là ước tính.</p>`:'<p>Chưa có lần thi nào. Nên làm một đề ngắn trước để biết phần nào yếu nhất.</p>'}</section>`)}
// đường điểm qua các lần thi, kèm vạch mục tiêu
function bieuDo(){const L=K.kho.d.thi.filter(x=>x.tl&&x.tr).slice(-10).map(x=>x.lc+x.rc),mt=K.kho.d.cd.mt||0;if(L.length<2)return'';const W=600,H=170,lo=Math.max(10,Math.min(...L,mt||990)-60),hi=Math.min(990,Math.max(...L,mt)+60),X=i=>34+i*(W-68)/(L.length-1),Y=v=>H-26-(v-lo)/(hi-lo)*(H-56);
  return`<svg class="bieu" viewBox="0 0 ${W} ${H}" role="img" aria-label="Điểm ước tính qua ${L.length} lần thi: ${L.join(', ')}">${mt?`<path d="M20 ${Y(mt)}H${W-20}" class="mt"/><text x="${W-20}" y="${Y(mt)-7}" text-anchor="end" class="mtc">mục tiêu ${mt}</text>`:''}<polyline points="${L.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>${L.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="5"/>${i==0||i==L.length-1?`<text x="${X(i)}" y="${Y(v)+22}" text-anchor="middle">${v}</text>`:''}`).join('')}</svg>`}
let gio=0,tuSang=0;
function batThi(kieu='ngan'){const D=DE[kieu]||DE.ngan,uu=p=>tron(khoMo(p)).sort((a,b)=>(trangThai(p,a)?1:0)-(trangThai(p,b)?1:0));let bo=[];for(const p of[1,2,3,4,5,6])bo.push(...uu(p).slice(0,D.co[p]||0).map(d=>taoBo(p,d)));
  {const n=D.co[7]||0,doi=n?1:0,ba=n>4?1:0,L=uu(7),c=[...L.filter(d=>d.bai.length<2).slice(0,n-doi-ba),...L.filter(d=>ba?d.bai.length==2:d.bai.length>1).slice(0,doi),...L.filter(d=>d.bai.length>2).slice(0,ba)];bo.push(...c.map(d=>taoBo(7,d)))}
  const nghe=bo.filter(b=>b.p<5).length;V={loai:'thi',kieu,ten:D.ten,D,bo,n:0,nghe,het:Date.now()+(nghe?D.nghe:D.doc)*6e4,bat:Date.now(),ph:nghe?'nghe':'doc'};thiNghe=!!nghe;clearInterval(gio);clearTimeout(tuSang);gio=setInterval(tichTac,500);amCanh.cam(true);veThi();if(nghe)ngheThi()}
const ngheThi=()=>{clearTimeout(tuSang);const B=V.bo[V.n];if(B.p<5){napAu(B.d.id);au.currentTime=0;phatAu()}else imAu()};
// nghe xong thì có 5 giây cho mỗi câu Part 1, 2 và 8 giây cho mỗi câu Part 3, 4, rồi tự sang bài sau như phòng thi thật
au.addEventListener('ended',()=>{const P=V;if(P?.loai!='thi'||P.ph!='nghe')return;const B=P.bo[P.n];clearTimeout(tuSang);const ms=(B.p<3?5:8*B.qs.length)*1000,t=$('#tt');if(t)t.textContent=`Tự sang câu sau ${ms/1000} giây`;tuSang=setTimeout(()=>{if(V==P&&P.ph=='nghe'&&P.bo[P.n]==B)HD.thitiep()},ms)});
function tichTac(){const P=V;if(P?.loai!='thi'&&P?.loai!='phong'){clearInterval(gio);return}if(!P.het)return;const s=Math.max(0,Math.ceil((P.het-Date.now())/1000)),o=$('#dh');if(o){o.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');o.classList.toggle('g',s<60)}if(s==0){if(P.loai=='phong')return hetGioPhong();if(P.ph=='nghe')sangDoc();else hetThi()}}
function sangDoc(){const P=V;P.ph='doc';P.n=P.nghe;P.het=Date.now()+P.D.doc*6e4;clearTimeout(tuSang);imAu();bao(`Hết phần Nghe. ${P.D.doc} phút cho phần Đọc bắt đầu.`);veThi()}
function veThi(giu){const P=V,B=P.bo[P.n],cuoi=P.n==P.bo.length-1,truoc=P.bo.slice(0,P.n).reduce((s,b)=>s+b.qs.length,0),tong=P.bo.reduce((s,b)=>s+b.qs.length,0),cu=giu?cuonCu():[];
  if(giu&&B.p<5){// giữ nguyên máy phát, chỉ vẽ lại lựa chọn
    $$('.lc').forEach((n,j)=>{$$('button',n).forEach((b,i)=>{const c=B.qs[j].c==i;b.classList.toggle('c',c);b.setAttribute('aria-pressed',c)})});return}
  bang(`${PH[B.p].ten}<small>Câu ${truoc+1}${B.qs.length>1?' đến '+(truoc+B.qs.length):''} trên ${tong}</small>`,noiDung(B,true),{lam:1,rong:haiCot(B),phai:'<span class="dh" id="dh" role="timer"></span>',chan:`<div class="chan hai">${P.ph=='doc'&&P.n>P.nghe?'<button class="nut p" data-a="thitruoc">Câu trước</button>':''}<button class="nut" data-a="thitiep">${cuoi?'Nộp bài':P.ph=='nghe'&&P.n==P.nghe-1?'Sang phần Đọc':'Câu tiếp'}</button></div>`});cuonLai(cu);tichTac()}
function hetThi(){const P=V;clearInterval(gio);clearTimeout(tuSang);P.giay=Math.round((Date.now()-P.bat)/1000);setTimeout(()=>{if(V?.loai!='thi'||!thiNghe)amCanh.cam(false)},400);imAu();thiNghe=false;P.bo.forEach(chamBo);const dem=f=>{let d=0,t=0;for(const b of P.bo)if(f(b.p))for(const q of b.qs){t++;if(dungCau(q))d++}return[d,t]};const[dl,tl]=dem(p=>p<5),[dr,tr]=dem(p=>p>4),lc=tl?quy(QL,dl/tl*100):0,rc=tl?quy(QR,dr/tr*100):0;
  K.kho.d.thi.push({t:Date.now(),lc,rc,dl,tl,dr,tr,ten:P.ten});K.viec('thi');K.luu();P.loai='kq';P.r={lc,rc,dr,tr,tl,ph:day(7).map(i=>[i+1,...dem(p=>p==i+1)]).filter(x=>x[2])};sk?.vui();tieng.xong();veKQ()}
function veKQ(){const P=V,r=P.r,yeu=[...r.ph].sort((a,b)=>a[1]/a[2]-b[1]/b[2])[0],sai=P.bo.map((b,i)=>[b,i]).filter(([b])=>b.qs.some(q=>!dungCau(q)));
  const lo5={};P.bo.filter(b=>b.p==5&&!dungCau(b.qs[0])).forEach(b=>lo5[b.d.loai]=(lo5[b.d.loai]||0)+1);const l5=Object.entries(lo5).sort((a,b)=>b[1]-a[1]);
  bang('Kết quả '+P.ten.toLowerCase().replace('part','Part'),`${r.tl?`<div class="diem"><div>Tổng ước tính<b>${r.lc+r.rc}</b></div><div>Nghe<b>${r.lc}</b></div><div>Đọc<b>${r.rc}</b></div></div><p class="mo">Quy từ tỉ lệ đúng của ${P.bo.reduce((s,b)=>s+b.qs.length,0)} câu nên có thể lệch nhiều. Dùng để so các lần thi với nhau, không thay điểm thật.</p>`:`<div class="diem"><div>Đúng<b>${r.dr}/${r.tr}</b></div><div>Đã dùng<b>${Math.floor(P.giay/60)}:${String(P.giay%60).padStart(2,'0')}</b></div><div>Mỗi câu<b>${Math.round(P.giay/r.tr)}s</b></div></div><p class="mo">Nhịp của đề này là ${Math.round(P.D.doc*60/r.tr)} giây mỗi câu.</p>`}${(HOP.xet(),HOP.thuong())}
  <h3>Đúng theo từng phần</h3><div class="thanh">${r.ph.map(([p,d,t])=>`<span>Part ${p}</span><i><u style="width:${d/t*100}%"></u></i><span>${d}/${t}</span>`).join('')}</div>
  <p class="luat">${yeu[1]==yeu[2]?'<b>Đúng hết.</b> Lần sau thử một đề khác để gặp câu mới.':`<b>Nên luyện trước:</b> ${PH[yeu[0]].ten}. ${PH[yeu[0]].luat}`}${l5.length?`<br><b>Ngữ pháp hay sai:</b> ${l5.map(([a,b])=>`${e(a)} (${b} câu)`).join(', ')}.`:''}</p>
  ${sai.length?`<h3>Xem lại ${sai.length} bài có câu sai</h3><div class="so10">${sai.map(([b,i])=>`<button class="s" data-a="lai" data-i="${i}" aria-label="Xem lại bài ${i+1}, Part ${b.p}">P${b.p}</button>`).join('')}</div>`:'<h3>Không sai câu nào.</h3>'}`,{lui:'thi',chan:`<div class="chan hai">${sai.length?'<a class="nut" href="#cau-sai">Mở sổ câu sai</a>':'<a class="nut" href="#ga">Về ga</a>'}<a class="nut p" href="#hom-nay">Việc hôm nay</a></div>`})}
function xemLai(i){const P=V,B=P.bo[i];if(B.p<5)napAu(B.d.id);bang(`${PH[B.p].ten}<small>Xem lại bài thi</small>`,noiDung(B),{lam:1,rong:haiCot(B),phai:'',chan:'<div class="chan"><button class="nut" data-a="vekq">Về bảng kết quả</button></div>'})}

/* ---------- phòng thi 200 câu với đề trong Drive ---------- */
const PHAN=[['Part 1',1,6],['Part 2',7,31],['Part 3',32,70],['Part 4',71,100],['Part 5',101,130],['Part 6',131,146],['Part 7',147,200]];
const dr=()=>{const o=K.kho.d.drive;o.tl??={};o.key??={};o.bo??=5;if(!DR[o.bo])o.bo=5;o.de??=1;return o};
function vePhong(){const o=dr();V={loai:'phong',nhap:V?.loai=='phong'?V.nhap:false,het:o.het||0};clearInterval(gio);gio=setInterval(tichTac,500);const nk=Object.keys(o.key).length,na=Object.keys(o.tl).length,N=V.nhap,cham=o.cham&&!N,cot=o.pha?`<span class="dh" id="dh" role="timer"></span>`:'';
  const cu=$('.phieu')?$('.than').scrollTop:0;
  bang(`Phòng thi 200 câu<small>${o.pha=='nghe'?'Đang thi phần Nghe':o.pha=='doc'?'Đang thi phần Đọc':'Phiếu trả lời cho đề trong Drive'}</small>`,`
  ${o.pha?'':`<div class="luoi"><label for="bode">Bộ đề<select class="hop" id="bode">${DR.map((x,i)=>`<option value="${i}"${i==o.bo?' selected':''}>${x[0]}</option>`).join('')}</select></label><label for="sode">Số đề<select class="hop" id="sode">${day(10).map(i=>`<option${i+1==o.de?' selected':''}>${i+1}</option>`).join('')}</select></label></div>
  <p class="mo">Bước 1: mở đề và tệp nghe trên Drive. Bước 2: quay lại đây bấm giờ rồi tô đáp án (hết 45 phút Nghe tự sang 75 phút Đọc).</p>
  <div class="nutnhom"><a class="nut p" id="modrive" target="_blank" rel="noopener" href="https://drive.google.com/drive/folders/${DR[o.bo][1]}">1. Mở thư mục đề</a><button class="nut" data-a="tinhgio">2. Bấm giờ 45 phút Nghe</button></div>`}
  ${o.pha?`<div class="nutnhom">${o.pha=='nghe'?'<button class="nut n" data-a="sangdoc">Xong phần Nghe, sang Đọc</button>':''}<button class="nut p n" data-a="dunggio">Dừng đồng hồ</button></div>`:''}
  <div class="loc" role="group" aria-label="Chế độ phiếu"><button data-a="mophieu" data-n="0" aria-pressed="${!N}">Bài làm (${na}/200)</button><button data-a="mophieu" data-n="1" aria-pressed="${N}">Nhập đáp án (${nk}/200)</button></div>
  ${N?`<p>Mở ảnh đáp án (KEY) trong thư mục đề, chạm từng ô để nhập, hoặc dán chuỗi đáp án vào hai khung dưới. Nhận cả dạng <b>1A 2C 3B</b> và dạng <b>ACBDA</b> liền nhau.</p><div class="luoi" style="margin-top:10px"><label for="kl">Đáp án câu 1 đến 100<textarea class="hop" id="kl"></textarea></label><label for="kr">Đáp án câu 101 đến 200<textarea class="hop" id="kr"></textarea></label></div><div class="nutnhom"><button class="nut n" data-a="dankey">Nhận đáp án đã dán</button></div>`:''}
  ${cham?ketQuaPhong(o):''}
  <div class="phieu">${PHAN.map(([t,a,b])=>`<h3>${t}, câu ${a} đến ${b}</h3>`+day(b-a+1).map(i=>{const q=a+i,n=t=='Part 2'?3:4,s=N?o.key[q]:o.tl[q];return`<div><span>${q}</span>${CC.slice(0,n).split('').map(c=>`<button data-a="to" data-q="${q}" data-c="${c}" class="${cham&&o.key[q]?(o.key[q]==c?'d':s==c?'s':''):s==c?'c':''}" aria-pressed="${s==c}" aria-label="Câu ${q}, ${c}"><u>${c}</u></button>`).join('')}</div>`}).join('')).join('')}</div>
  <div class="nutnhom"><button class="nut" data-a="champhong">Chấm bài</button><button class="nut p" data-a="xoaphieu">Xóa phiếu, làm đề mới</button></div>`,{lui:'thi',phai:cot});$('.than').scrollTop=cu;tichTac()}
const soPhong=o=>PHAN.map(([t,a,b])=>{let d=0,k=0;for(let q=a;q<=b;q++)if(o.key[q]){k++;if(o.key[q]==o.tl[q])d++}return[t,d,k,b-a+1]});
function ketQuaPhong(o){const s=soPhong(o),g=(a,b)=>s.slice(a,b).reduce((x,y)=>[x[0]+y[1],x[1]+y[2]],[0,0]),[dl,tl]=g(0,4),[dd,td]=g(4,7);return`<div class="diem"><div>Tổng ước tính<b>${(tl?quy(QL,dl/tl*100):0)+(td?quy(QR,dd/td*100):0)}</b></div><div>Nghe ${dl}/${tl}<b>${tl?quy(QL,dl/tl*100):'-'}</b></div><div>Đọc ${dd}/${td}<b>${td?quy(QR,dd/td*100):'-'}</b></div></div><div class="thanh">${s.filter(x=>x[2]).map(([t,d,k])=>`<span>${t}</span><i><u style="width:${d/k*100}%"></u></i><span>${d}/${k}</span>`).join('')}</div><p class="mo">Mỗi đề có bảng quy đổi riêng nên điểm có thể lệch vài chục. Câu chưa có đáp án thì chưa được tính.</p>`}
function hetGioPhong(){const o=dr(),h=(o.het||Date.now())+75*6e4;if(o.pha=='nghe'&&h>Date.now()){o.pha='doc';o.het=h;bao('Hết 45 phút Nghe. Bắt đầu 75 phút Đọc.')}else{o.pha=null;o.het=0;bao('Hết giờ. Mở phần Đáp án để nhập key rồi chấm.')}K.luu();vePhong()}
const tachKey=(s,dau)=>{const r={},p=[...s.toUpperCase().matchAll(/(\d{1,3})\s*[.:)\-]?\s*\(?([ABCD])(?![A-Z])/g)];if(p.length&&(p.length>=3||p.length==(s.toUpperCase().match(/[ABCD]/g)||[]).length))p.forEach(([,n,c])=>{n=+n;if(dau==101&&n<=100)n+=100;if(n>=1&&n<=200)r[n]=c});else(s.toUpperCase().match(/[ABCD]/g)||[]).slice(0,100).forEach((c,i)=>r[dau+i]=c);return r};

/* ---------- việc hôm nay ---------- */
// kế hoạch ngày chỉ tính từ chính; học hết từ chính rồi mới tính từ mở rộng
const toaCon=f=>TU.filter(f).reduce((s,t)=>s+3-Math.min(3,K.kho.d.bai[t.id]?.toa||0),0),conChinh=()=>toaCon(t=>t.id<=LOI),conToa=()=>conChinh()||toaCon(t=>t.id>LOI),conNgay=()=>{const n=ngaySo(K.kho.d.cd.thi);return n==null?null:n-K.homNay()};
const homNayCo=()=>keHoach({han:K.denHan().length,sai:boSai().filter(x=>x.den).length,conToa:conToa(),viec:K.viecNay(),con:conNgay(),phut:K.kho.d.cd.phut});
const baiMoi=p=>{const L=kho7(p),i=L.findIndex(d=>mo(d)&&!trangThai(p,d));if(i>=0)return i;const j=L.findIndex(d=>mo(d)&&trangThai(p,d)!='d');if(j>=0)return j;const M=L.map((d,i)=>i).filter(i=>mo(L[i]));return M.length?M[Math.floor(Math.random()*M.length)]:0};
const VIEC={on:x=>['Ôn từ đến hạn',`${x.can} từ sắp quên, ôn đúng lúc này thì nhớ lâu nhất`,'href="#on"'],
 toa:()=>{const b=baiKe();return['Học từ mới',b?`${e(TU[b-1].vi)}, toa ${(K.kho.d.bai[b]?.toa||0)+1} (5 từ)`:'đã học hết',`href="#${b?'hoc-'+b:'so'}"`]},
 cum:x=>['Dịch theo cụm',`${x.can} câu: hiểu từng cụm rồi ghép thành câu`,'data-a="cmlam" data-n="-1"'],
 sai:()=>['Làm lại câu sai','những câu đã sai, hỏi lại sau 1, 3 rồi 7 ngày','data-a="lamsai"'],
 nghe:()=>{const{p,t}=LY.yeuNhat([1,2,3,4]);return['Nghe',PH[p].ten+(t>=LY.DU?', phần đang đúng ít nhất':''),`href="#p${p}-${baiMoi(p)+1}"`]},
 p5:x=>['Điền từ vào câu (Part 5)',`${x.can} câu ngắn trộn nhiều dạng, ưu tiên câu chưa làm và câu sai`,'data-a="p5"'],
 doc:()=>{const{p}=LY.yeuNhat([6,7]);return['Đọc đoạn văn',PH[p].ten,`href="#p${p}-${baiMoi(p)+1}"`]},
 chep:()=>['Chép chính tả','nghe rồi gõ lại từng câu','href="#chep"']};

function veHomNay(){const h=homNayCo(),c=K.kho.d.cd,con=conNgay(),L=K.kho.d.thi.filter(x=>x.tl&&x.tr),cuoi=L[L.length-1],lau=cuoi?Math.floor((Date.now()-cuoi.t)/864e5):null,ns=boSai().length;
  // việc chưa xong đầu tiên ở trên, mỗi việc chỉ hiện một lần
  const viec=(x,lop)=>{const[t,p,a]=VIEC[x.k](x),the=a.startsWith('href')?'a':'button';return lop=='ke'?`<section class="keto gd-lamtiep"><small>Làm tiếp · khoảng ${x.phut} phút</small><h2>${t}</h2><p>${p}</p><${the} class="nut" ${a}>${x.lam?'Làm tiếp':'Bắt đầu'}</${the}></section>`:`<${the} class="${lop}" ${a}><i aria-hidden="true">${x.xong?ic('dungr'):''}</i><span>${t}</span><em>${x.xong?'Xong':`${x.phut} phút`}</em></${the}>`},[ke,...sau]=h.ds.filter(x=>!x.xong),roi=h.ds.filter(x=>x.xong);
  bang(`Hôm nay${con>0?`<small>còn ${con} ngày tới ngày thi</small>`:con===0?'<small>là ngày thi, bình tĩnh nhé</small>':''}`,`${ke?viec(ke,'ke'):'<section class="keto gd-lamtiep gd-het"><h2>Đã xong việc hôm nay</h2><p>Em có thể nghỉ ngơi hoặc nghe lại vài từ đã học.</p><a class="nut n" href="#nghe-tu">Nghe từ rảnh tay</a></section>'}
  ${sau.length?`<h3 class="nho dem">Còn ${sau.length} việc · khoảng ${sau.reduce((s,x)=>s+x.phut,0)} phút</h3><div class="viec gon gd-viec">${sau.map(x=>viec(x,'')).join('')}</div>`:''}
  ${roi.length?`<details class="gd-roi"${moGap('hn-roi')}><summary>Đã xong ${roi.length} việc</summary><div class="viec gon gd-viec">${roi.map(x=>viec(x,'x')).join('')}</div></details>`:''}
  ${TD.dong()}
  ${LD.tongKet()}
  ${GB.khung()}
  <details class="cn them"${moGap('hn')}><summary><span>Xem thêm<small>ngày thi, luyện chỗ yếu, trò chơi, sổ câu sai</small></span></summary><div>
  <div class="haio"><div class="o"><b>${con==null?'Chưa đặt':con<0?'Đã thi':con==0?'Hôm nay':con}</b>${con==null?'ngày thi, chọn ở dưới':con<0?'đặt ngày thi mới ở dưới':con==0?'là ngày thi. Bình tĩnh nhé!':'ngày nữa tới ngày thi'}</div><div class="o v"><b>${cuoi?cuoi.lc+cuoi.rc:'?'}${c.mt?`<small>/${c.mt}</small>`:''}</b>${cuoi?`điểm ước tính, ${lau?lau+' ngày trước':'hôm nay'}`:'điểm hiện tại, làm đề ngắn để biết'}</div></div>
  <a class="hang" href="#choi"><span>Trò chơi<small>${TC.nhan()}</small></span>${ic('choi')}</a>
  ${LY.khung()}
  ${con===null||con>2?`<section class="phan"><h2>Đo sức tuần này${cuoi?`<small>lần gần nhất ${lau?lau+' ngày trước':'hôm nay'}</small>`:''}</h2><p>${!cuoi?'Chưa có lần thi nào. Làm một đề ngắn 27 phút để biết phần nào yếu nhất.':lau>=7?'Đã hơn một tuần. Làm một đề để xem tiến bộ tới đâu.':'Mỗi tuần một đề là đủ, thời gian còn lại dành để ôn.'}</p><a class="nut ${cuoi&&lau<7?'p ':''}n" href="#thi">Chọn đề</a></section>`:''}
  <section class="phan"><h2>Mục tiêu</h2><div class="luoi"><label for="ngaythi">Ngày thi<input class="hop" type="date" id="ngaythi" value="${e(c.thi||'')}"></label><label for="diemmt">Điểm mong muốn<select class="hop" id="diemmt"><option value="0">Chưa đặt</option>${[450,500,550,600,650,700,750,800,850,900,950].map(x=>`<option${x==c.mt?' selected':''}>${x}</option>`).join('')}</select></label></div>
  <p style="margin:14px 0 0;font-weight:500">Mỗi ngày học được</p><div class="loc" role="group" aria-label="Số phút mỗi ngày">${[20,40,60].map(x=>`<button data-a="phut" data-n="${x}" aria-pressed="${(c.phut||40)==x}">${x} phút</button>`).join('')}</div><p class="mo">${conToa()?`Còn ${conToa()} toa ${conChinh()?'cơ bản':'mở rộng'} (mỗi toa 5 từ). ${con==null||con<0?'Chọn ngày thi ở trên để tàu tự chia số toa mỗi ngày.':con<=3?'Ba ngày cuối chỉ ôn lại, không thêm từ mới.':'Tàu đã chia số toa mỗi ngày để kịp xong trước ngày thi 1 tuần.'}`:'Đã học hết từ trong ứng dụng, giờ chỉ cần ôn.'}</p></section>
  <a class="hang" href="#cau-sai"><span>Sổ câu sai<small>${ns?ns+' bài đang chờ hỏi lại':'chưa có câu nào'}</small></span>${ic('doc')}</a><a class="hang" href="#hanh-trinh"><span>Hành trình<small>nhịp học, độ nhớ, điểm qua các lần thi</small></span>${ic('ga')}</a><button class="hang" data-a="cai"><span>Cài đặt<small>đồng bộ nhiều máy, giọng đọc, âm thanh, hình ảnh, sao lưu</small></span>${ic('cai')}</button></div></details>`,{lui:'ga'})}

/* ---------- sổ câu sai ---------- */
const canhPhan=p=>{if(innerWidth>900)canh(p<5?4:5)};
// gom câu sai theo bài, vì câu của Part 3, 4, 6, 7 phải làm lại cùng bài đọc hoặc đoạn nghe
function boSai(){const m=new Map();for(const x of K.saiHan()){const p=+x.id[1],id=x.id.replace(/\.\d+$/,''),d=kho7(p)?.find(d=>d.id==id);if(!d)continue;const o=m.get(id)||{p,d,id,n:0,doan:0,sai:[],h:1e9,den:false},q=K.kho.d.cau[x.id];o.n++;if(q.u===1)o.doan++;else if(!q.d)o.sai.push(x.id);o.h=Math.min(o.h,x.h);o.den||=x.den;m.set(id,o)}return[...m.values()].sort((a,b)=>a.h-b.h||a.p-b.p)}
const moSai=(ds,yeu)=>{if(!ds.length)return;V={loai:'bai',tron:1,yeu,dau:true,p:0,bo:ds.map(x=>({...taoBo(x.p,x.d),lo:x.lo})),n:0};canhPhan(V.bo[0].p);if(V.bo[0].p<5){napAu(V.bo[0].d.id);phatAu()}else imAu();veBai()};
const tenSai=x=>x.p==5?e(x.d.cau).replace('___','<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>'):x.p==2?e(x.d.q[0]):x.p==1?e(x.d.o[x.d.a][0]):x.p<5?e(x.d.q[0][0]):e(x.d.ten);
function veSai(){const ds=boSai(),den=ds.filter(x=>x.den),n=K.homNay();
  bang('Sổ câu sai',ds.length?`<p class="luat">Câu sai và câu đoán trúng được hỏi lại sau <b>1, 3 rồi 7 ngày</b>. Nhớ đúng đủ ba lần thì rời sổ, sai hoặc đoán lại thì đếm lại từ đầu. Trước khi chọn, thử nói thành lời <b>vì sao loại</b> ba đáp án kia.</p>
  ${den.length?`<button class="nut" style="width:100%" data-a="lamsai">Làm lại ${Math.min(10,den.length)} bài đến hạn</button>`:`<p><b>Hôm nay chưa có bài nào đến hạn.</b> Bài gần nhất quay lại sau ${ds[0].h-n} ngày.</p>`}${TS.nut()}
  ${[1,2,3,4,5,6,7].map(p=>[p,ds.filter(x=>x.p==p)]).filter(x=>x[1].length).map(([p,L])=>`<h3>${PH[p].ten}</h3>${L.map(x=>`<button class="hang" data-a="sai1" data-id="${x.id}"><span lang="${x.p>5?'vi':'en'}">${tenSai(x)}<small lang="vi">${p==5?e(x.d.loai)+', ':''}${x.doan?`${x.n>x.doan?`${x.n-x.doan} câu ôn, `:''}${x.doan>1?x.doan+' câu ':''}đoán trúng, `:x.n>1?x.n+' câu, ':''}${x.den?'đến hạn hôm nay':x.h-n==1?'hỏi lại ngày mai':`hỏi lại sau ${x.h-n} ngày`}</small></span>${ic('phat')}</button>${x.n==1&&x.sai.length?LD.hang(x.sai[0]):''}`).join('')}`).join('')}`
  :`<h2>Chưa có câu sai nào</h2><p>Mọi câu làm sai ở phần Nghe, Đọc và Thi thử sẽ tự vào đây, rồi được hỏi lại sau 1, 3 và 7 ngày.</p><div class="nutnhom"><button class="nut" data-a="p5">Làm 10 câu Part 5</button><a class="nut p" href="#thi">Làm đề ngắn</a></div>`,{lui:'hom-nay'})}

/* ---------- chép chính tả ---------- */
const ac=new Audio();let acMo=false,dungLuc=0,chepId='',chepUrl='';ac.addEventListener('timeupdate',()=>{if(dungLuc&&ac.currentTime>=dungLuc){dungLuc=0;ac.pause()}});for(const s of['pause','ended'])ac.addEventListener(s,()=>{noi(false);$$('.keu').forEach(n=>n.classList.remove('keu'))});
let chepL=0;const imChep=()=>{chepL++;dungLuc=0;if(!ac.paused)ac.pause()};
// đọc chậm mà không đổi cao độ: phát đúng đoạn cần nghe ở tốc độ 0,72
kemDung.push(imChep);async function docCham(x,nut){dung();const l=chepL,m=MOC[x[0]];if(!m)return phat(...x.slice(0,3));
  // Safari trên iPad chỉ cho phát khi lệnh phát đầu tiên nằm ngay trong cú chạm, nên phát câm một lần trước khi tải
  if(!acMo){acMo=true;ac.muted=true;ac.src=tep(x[0]);ac.play().catch(()=>{})}
  try{if(chepId!=x[0]){const r=await fetch(tep(x[0]));if(!r.ok)throw 0;const b=await r.blob();if(l!=chepL)return;if(chepUrl)URL.revokeObjectURL(chepUrl);chepUrl=URL.createObjectURL(b);chepId=x[0];ac.pause();ac.muted=false;ac.src=chepUrl;await new Promise((a,z)=>{ac.onloadedmetadata=a;ac.onerror=z})}if(l!=chepL)return;ac.preservesPitch=true;ac.currentTime=Math.max(0,m[x[1]*2]/100-.02);ac.playbackRate=.72;dungLuc=m[x[1]*2+1]/100+.08;noi(true);nut?.classList.add('keu');await ac.play()}catch(q){if(l!=chepL)return;chepId='';noi(false);phat(x[0],x[1],x[2])}}
const docCau=async(x,nut)=>{imChep();$$('.keu').forEach(n=>n.classList.remove('keu'));nut?.classList.add('keu');await phat(x[0],x[1],x[2]);nut?.classList.remove('keu')};
function moChep(){const D=K.kho.d.chep,hop=x=>{const n=x[2].split(' ').length;return MOC[x[0]]&&!GIA.has(x[0])&&n>=4&&n<=15&&!/\d/.test(x[2])},xep=L=>tron(L.filter(hop)).sort((a,b)=>(D[a[0]+'.'+a[1]]||0)-(D[b[0]+'.'+b[1]]||0));
  const ng=xep([...khoMo(2).map(d=>[d.id,0,...d.q]),...[...khoMo(3),...khoMo(4)].flatMap(d=>d.l.map((l,i)=>[d.id,i,l[1],l[2]]))]),tu=xep(TU.flatMap(t=>t.w.map((x,i)=>K.daHoc(t.id,i)?['t'+t.id,i*4+3,x[6],x[7]]:null).filter(Boolean)));
  const b=tu.slice(0,2);V={loai:'chep',ds:tron([...ng.slice(0,5-b.length),...b]),n:0,dung:0,tong:0,kq:null};veChep();docCau(V.ds[0],$('.loa'))}
function veChep(){const P=V,x=P.ds[P.n],ca=K.kho.d.cd.chep==1,pc=Math.round(P.n/P.ds.length*100);if(P.lo?.x!=x)P.lo={x,o:choTrong(x[2])};const tu=x[2].split(/\s+/).filter(Boolean),k=P.kq,dau=t=>t.match(/^([^A-Za-z]*)(.*?)([^A-Za-z]*)$/);
  bang(`Chép chính tả<small>Câu ${P.n+1} trên ${P.ds.length}</small>`,`${P.n||k?'':'<p class="luat">Nghe cả câu một lần trước khi gõ. Chỗ nào không nghe ra thì để ý <b>từ nối âm</b> và <b>đuôi &#8209;s, &#8209;ed</b>, vì đó là nơi Part 2 hay gài bẫy.</p>'}
  <div class="nghe2"><button class="loa to" data-a="nghechep">${ic('loa')}Nghe lại</button><button class="loa to" data-a="chamchep">${ic('cham')}Nghe chậm</button></div>
  ${k?`<p class="cau kqchep" lang="en">${k.ra.map((w,i)=>`<span class="${w.ok?(ca||P.lo.o.includes(i)?'d':''):'s'}">${e(w.t)}</span>`).join(' ')}</p><p class="mo">${e(x[3])}</p>${k.dung==k.tong?'':`<p class="ghi"><b>Từ gạch chân đỏ</b> là từ nghe sót hoặc gõ khác. Bấm Nghe chậm, để ý đúng chỗ đó, rồi đọc to theo một lần.</p>`}`
  :`<div class="loc" role="group" aria-label="Cách chép"><button data-a="kieuchep" data-n="0" aria-pressed="${!ca}">Điền từ thiếu</button><button data-a="kieuchep" data-n="1" aria-pressed="${ca}">Chép cả câu</button></div><form data-f="chep">${ca?`<label class="an" for="nhap">Gõ cả câu vừa nghe</label><textarea class="nhap ca" id="nhap" lang="en" rows="2" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ cả câu vừa nghe"></textarea>`:`<p class="cau dien" lang="en">${tu.map((t,i)=>{if(!P.lo.o.includes(i))return e(t);const[,a,g,z]=dau(t);return`${e(a)}<input class="lotrong" data-i="${i}" style="width:${g.length+2}ch" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Từ thứ ${i+1}, ${g.length} chữ">${e(z)}`}).join(' ')}</p>`}<div class="nutnhom"><button class="nut">Kiểm tra</button></div></form><p class="mo phimtat">Phím ↓ nghe lại, ↑ nghe chậm.</p>`}`,
  {lam:1,lui:'nghe',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,chan:k?`<div class="chan ${k.het?'d':'s'}"><b class="kq">${ic(k.het?'dungr':'sair')}${k.het?'Đúng hết':`Đúng ${k.dung} trên ${k.tong} ${ca?'từ':'chỗ trống'}${k.thua?.length?`, gõ thừa ${k.thua.length} từ`:''}`}</b><div class="gt"></div><button class="nut" data-a="cheptiep">${P.n==P.ds.length-1?'Xem kết quả':'Câu tiếp'}</button></div>`:''});
  const n=k?$('.chan .nut'):$('.lotrong,#nhap');n?.focus({preventScroll:true})}
function chamChep(){const P=V,x=P.ds[P.n];if(P.kq)return;const tu=x[2].split(/\s+/).filter(Boolean);let k;
  if($('#nhap'))k=soCau($('#nhap').value,x[2]);else{const ra=tu.map(t=>({t,ok:true}));let d=0;for(const n of $$('.lotrong')){const i=+n.dataset.i,o=soCau(n.value,tu[i]);ra[i].ok=o.dung==o.tong&&!o.thua.length;if(ra[i].ok)d++}k={ra,dung:d,tong:P.lo.o.length}}
  P.kq=k;P.dung+=k.dung;P.tong+=k.tong;K.kho.d.chep[x[0]+'.'+x[1]]=1;K.viec('chep');K.nhip();K.luu();k.het=k.dung==k.tong&&!k.thua?.length;k.het?tieng.dung():tieng.sai();veChep();setTimeout(()=>{if(V==P&&P.kq==k)docCau(x,$('.loa'))},450)}
function hetChep(){const P=V;sk?.vui();tieng.xong();imChep();dung();bang('Chép chính tả',`<h2>Nghe đúng ${P.dung} trên ${P.tong} từ</h2><p>Đọc to lại từng câu dưới đây một lần. Đọc được đúng nhịp thì lần sau nghe sẽ ra.</p><ul class="loi">${P.ds.map((x,i)=>`<li><button class="loa t" data-a="docchep" data-i="${i}" aria-label="Nghe lại câu này">${ic('loa')}</button><div><span lang="en">${e(x[2])}</span><small>${e(x[3])}</small></div></li>`).join('')}</ul>`,{lui:'nghe',chan:'<div class="chan hai"><button class="nut" data-a="chepnua">Thêm 5 câu</button><a class="nut p" href="#hom-nay">Việc hôm nay</a></div>'})}

/* ---------- hành trình ---------- */
function veHanh(){const t=tongThuoc(),ch=K.chuoi(),hp=[['Mới học',1,1],['Đang nhớ',2,3],['Nhớ khá',4,5],['Nhớ lâu',6,6]].map(([n,a,b])=>[n,Object.values(K.kho.d.tu).filter(x=>x.b>=a&&x.b<=b).length]),c=Object.entries(NP).map(([l])=>{const ds=DO.p5.filter(x=>x.loai==l&&K.kho.d.cau[x.id]);return[l,ds.filter(x=>K.kho.d.cau[x.id].d).length,ds.length]}).filter(x=>x[2]);
  bang('Hành trình của Quỳnh',`<div class="diem"><div>Hoa đăng đã thắp<b>${t}</b>trên ${TONG()} từ</div><div>Học liền<b>${ch}</b>ngày</div><div>Câu đã đúng<b>${Object.entries(K.kho.d.cau).filter(([k,x])=>k[0]=='p'&&x.d).length}</b>trên ${[1,2,3,4,5,6,7].reduce((s,p)=>s+demDung(p)[1],0)}</div></div>
  <h3>14 ngày gần đây</h3><div class="nhip" role="img" aria-label="Số lượt học mỗi ngày trong 14 ngày">${(()=>{const n=K.homNay(),L=day(14).map(i=>K.kho.d.ngay[n-13+i]||0),x=Math.max(20,...L);return L.map((v,i)=>`<i${v?'':' class="k"'} style="height:${v?Math.max(12,v/x*100):6}%" title="${v} lượt"></i>`).join('')})()}</div>${bieuDo()?`<h3>Điểm ước tính qua các lần thi</h3>${bieuDo()}`:''}
  <h3>Độ nhớ của từ đã học</h3><div class="thanh">${hp.map(([n,k])=>`<span>${n}</span><i><u style="width:${t?k/t*100:0}%"></u></i><span>${k}</span>`).join('')}</div>
  ${c.length?`<h3>Ngữ pháp Part 5</h3><div class="thanh">${c.map(([l,d,k])=>`<span>${e(l)}</span><i><u style="width:${d/k*100}%"></u></i><span>${d}/${k}</span>`).join('')}</div>`:''}
  <a class="hang" href="#cau-sai"><span>Sổ câu sai<small>${boSai().length} bài đang chờ hỏi lại</small></span>${ic('doc')}</a>
  <button class="hang" data-a="cai"><span>Cài đặt<small>đồng bộ nhiều máy, giọng đọc, âm thanh, hình ảnh, sao lưu</small></span>${ic('cai')}</button>`,{lui:'hom-nay'})}

/* ---------- điều hướng ---------- */
const di=h=>{if(location.hash=='#'+h)duong();else location.hash=h};
function duong(){const r=(location.hash.slice(1)||'ga'),P=V;clearTimeout(tuSang);PT.roi();DD.roi();NT.roi();LO.roi();THE.roi();TA.roi();NY.roi();TC.roi();TR.roi();if(P?.loai=='thi'&&!r.startsWith('thi-dang')){clearInterval(gio);thiNghe=false}imAu();imChep();V=null;let x;const hn='hom-nay',goc=/^(hoc-|on$|nghe-tu|loc-tu|the-tu|truyen)/.test(r)?'tu':/^(hom-nay|cau-sai|cho-yeu|hanh-trinh|tu-sai$|tha-den$)/.test(r)?hn:r=='choi'?'':r=='chep'||r=='bay'||r=='luyen-tai'||r=='nghe-y'?'nghe':/^p[1-4]-/.test(r)?'nghe':/^p[5-7]/.test(r)?'doc':/^(phong|thi|de-|dd-|lam-d|xem-de|luyen-de|tu-sai-de)/.test(r)?'thi':r=='cam-nang'||r=='dong-nghia'||r=='ho-tu'||r=='di-chung'||r=='ghep-cau'?'doc':r=='loai-cau'?LC.trang()||hn:r;nav(goc);$('#choinut').toggleAttribute('aria-current',r=='choi');dongCai();amCanh.cam(r=='phong-thi'&&K.kho.d.drive?.pha=='nghe');
  if(x=r.match(/^hoc-(\d+)$/)){const b=+x[1];if(b>=1&&b<=TU.length){xem=gaCua(b);return hocBai(b)}}
  if(x=r.match(/^p([1-467])-(\d+)$/)){canhPhan(+x[1]);if(sk&&sk.dang<0)canh(xem);return moBai(+x[1],x[2]-1)}
  if(x=r.match(/^truyen-(\d+)-([0-2])$/)){canh(gaCua(+x[1]));return TR.doc(+x[1],+x[2])}
  if(r=='cam-nang'){if(innerWidth>900)canh(6);return veCamNang()}
  if(r=='de-drive'||(x=r.match(/^(?:lam-)?dd-(\d+-\d+)$/))){if(innerWidth>900)canh(7);else if(sk&&sk.dang<0)canh(xem);return x?DD.veDe(x[1]):DD.veKho()}
  if(x=r.match(/^tu-sai(?:-de-(\d+))?$/)){if(!x[1]||DB[x[1]]){if(sk&&sk.dang<0)canh(xem);return TS.ve(x[1]?+x[1]:0)}}
  if(x=r.match(/^(lam-|xem-|luyen-)?de-(\d+)$/)){const n=+x[2];if(DB[n]){if(innerWidth>900)canh(7);else if(sk&&sk.dang<0)canh(xem);return x[1]=='xem-'?PT.xemDe(n):PT.veDe(n)}}
  if(x=r.match(/^(hop-)?thu(?:-([a-z]+\d*))?$/)){const g=HOP.ga(x[2]);if(g!=null)canh(g);else if(innerWidth>900)canh(0);else if(sk&&sk.dang<0)canh(xem);HOP.xet();return x[1]?HOP.veHop():HOP.ve(x[2])}
  if(x=r.match(/^ga-([1-9])$/)){xem=+x[1]-1;nav('ga');canh(xem);return veGa()}
  {const g={nghe:4,chep:4,bay:4,'nghe-y':4,doc:5,'dong-nghia':5,'ho-tu':5,'di-chung':5,'ghep-cau':5,'dich-cum':5,'cau-sai':5,'cho-yeu':5,'loai-cau':5,thi:7,'phong-thi':7,'nghe-tu':6,'loc-tu':6,'the-tu':6,'hanh-trinh':6}[r];if(g!=null&&innerWidth>900)canh(g);else if(sk&&sk.dang<0||r=='tu'||r=='so')canh(xem)}
  ({'hom-nay':veHomNay,'cau-sai':veSai,'cho-yeu':()=>LY.ve(),'loai-cau':()=>LC.ve(),bay:()=>P2.veBay(),chep:moChep,'dong-nghia':()=>LT.mo(),'ho-tu':()=>HT.ve(),'di-chung':()=>DC.ve(),'luyen-tai':()=>TA.ve(),'nghe-y':()=>NY.ve(),'ghep-cau':()=>GC.ve(),'dich-cum':()=>CUM.ve(),'nghe-tu':()=>NT.mo(),'tha-den':()=>TD.ve(),truyen:()=>TR.trang(),'loc-tu':()=>LO.ve(),'the-tu':()=>THE.ve(),tu:veTu,on:onTap,so:veSo,nghe:()=>veMuc(1),doc:()=>veMuc(0),thi:trangThi,'phong-thi':vePhong,'hanh-trinh':veHanh,choi:()=>TC.ve(),nhanh:()=>TC.nhanh()}[r]||(()=>{nav('ga');canh(xem);veGa()}))();if(r=='cai-dat')moCai()}
const HD={ngat:n=>{ngat=!ngat;try{localStorage['chuyentau.ngat']=ngat?'1':'0'}catch(x){}document.documentElement.classList.toggle('ngat-cum',ngat);n.setAttribute('aria-pressed',ngat);n.textContent=(ngat?'Ẩn':'Hiện')+' chỗ ngắt cụm'},
  meo:n=>MN.cham(n),ga:n=>{xem=+n.dataset.i;canh(xem);veGa()},cai:()=>{$('#cai').hidden?moCai():dongCai()},comoi:()=>CM.xem(),capbc:()=>CM.capNhat(),caidong:()=>{dongCai();$('#amnut').focus({preventScroll:true})},
  batam:()=>{const c=K.kho.d.cd;c.am=c.am===0?1:0;K.luu();amCanh.dat({bat:c.am});veCai()},nhac:n=>{const c=K.kho.d.cd;c.nh=+n.dataset.i;if(c.nh==1)c.am=1;K.luu();amCanh.dat({nhac:c.nh,bat:c.am});veCai()},doibai:()=>amCanh.sau().then(veCai),hinh:n=>{K.kho.d.cd.hinh=+n.dataset.i;K.luu();try{sessionStorage.setItem('mocai','#caihinh')}catch(x){}location.reload()},taihet:taiHet,
  doc:n=>doc(+n.dataset.b,+n.dataset.i,+n.dataset.k,n),doan:async n=>{if(n.classList.contains('ld-doan')){if(V?.loai!='bai')return;const B=V.bo[V.n],q=B?.qs[+n.closest('[data-ld-j]')?.dataset.ldJ];if(q&&!B.xong){q.doan=!q.doan;n.setAttribute('aria-pressed',q.doan)}return}au.pause();$$('.keu').forEach(x=>x.classList.remove('keu'));n.classList.add('keu');await phat(n.dataset.id,+n.dataset.k,n.dataset.c);n.classList.remove('keu')},
  lydo:n=>{const h=n.closest('.ld-hang');if(!h)return;K.datLyDo(n.dataset.id,n.dataset.k);const k=K.lyDoCua(n.dataset.id);for(const b of $$('button[data-a=lydo]',h))b.setAttribute('aria-pressed',b.dataset.k==k)},
  sao:n=>{const s=K.sao(+n.dataset.b,+n.dataset.i);n.setAttribute('aria-pressed',s);bao(s?'Đã đánh dấu, xem lại ở Từ vựng, mục Sổ từ':'Đã bỏ đánh dấu')},
  chon:n=>{const s=V.hang[V.n],y=s.o[+n.dataset.i],dg=y.en==w(s.b,s.i).en;traLoi(dg,{i:+n.dataset.i,chon:dg?null:y})},chuabiet:()=>traLoi(false,{bo:1}),ghep:ghepCham,tiep:()=>{V.n++;veBuoc()},
  toa:n=>{const b=+n.dataset.b;if(b!=+location.hash.split('-')[1])history.replaceState(null,'','#hoc-'+b);xem=gaCua(b);batToa(b,+n.dataset.t)},onnua:onTap,
  loc:n=>{loc.k=n.dataset.k;loc.s='';veSo()},soxem:()=>dsSo(1),onthe:()=>{if(loc.k!='tat'){K.kho.d.cd.the={...K.kho.d.cd.the,nguon:loc.k};K.luu()}location.hash='#the-tu'},
  nghedapan:n=>{const B=V?.loai=='bai'?V.bo[V.n]:null,q=B?.qs[+n.dataset.j];if(!B?.xong||!q||q.c==null||dungCau(q))return;const k=doanDapAn(B,q);if(k!=null)ngheDapAn(B.d.id,k)},
  pl:()=>{if(au.paused){if(doan?.k!=null&&V?.loai=='bai'){const r=au.playbackRate;napAu(V.bo[V.n].d.id);au.playbackRate=r;if(!doan)tua(0)}else if(au.ended)au.currentTime=0;phatAu()}else au.pause()},lui5:()=>{au.currentTime=Math.max(doan?.a||0,au.currentTime-5)},td:n=>{const r=au.playbackRate==1?.8:au.playbackRate<1?1.2:1;au.playbackRate=r;n.textContent=r==1?'1×':String(r).replace('.',',')+'×'},
  p5:n=>{history.replaceState(null,'','#doc');moP5(n.dataset.l)},tl:n=>chonTL(+n.dataset.j,+n.dataset.i,n.dataset.k),dep5:n=>{history.replaceState(null,'','#luyen-de-'+n.dataset.n);moP5(null,+n.dataset.n)},ktra:()=>{const B=V.bo[V.n];au.pause();chamBo(B);const d=B.qs.filter(dungCau).length,s=B.p>5&&!V.tron?ND.ket(B,d):0;d==B.qs.length?(tieng.xong(),sk?.vui()):tieng.sai();V.dau=true;veBai(Math.max(0,B.qs.findIndex(q=>!dungCau(q))));bao(`Đúng ${d} trên ${B.qs.length} câu${s?`, trong ${ND.chu(s)}`:''}`)},
  baike:()=>{if(V.p==5||V.tron){V.n++;V.dau=true;const B=V.bo[V.n];if(V.tron)canhPhan(B.p);if(B.p<5){napAu(B.d.id);phatAu()}else imAu();veBai();cuonLai([])}else{const L=kho7(V.p);let j=V.i+1;while(j<L.length&&!mo(L[j]))j++;di(j<L.length?`p${V.p}-${j+1}`:V.p<5?'nghe':'doc')}},
  hetp5:()=>{const P=V;if(P.de)P.bo=P.bo.filter(b=>b.xong);const d=P.bo.filter(b=>dungCau(b.qs[0])).length;sk?.vui();tieng.xong();bang('Part 5',`<h2>Đúng ${d} trên ${P.bo.length} câu</h2><p>${d==P.bo.length?'Không sai câu nào.':'Đọc lại lý do của các câu sai, rồi làm lại nhóm này. Câu sai sẽ được xếp lên đầu.'}</p><ul class="dstu">${P.bo.filter(b=>!dungCau(b.qs[0])).map(b=>`<li><div><span lang="en">${e(b.d.cau).replace('___',`<b>${e(b.d.o[0])}</b>`)}</span><br><small>${e(b.d.dung)}</small>${LD.hang(idCau(b,0))}</div></li>`).join('')}</ul>`,{lui:P.de?'de-'+P.de:'doc',chan:P.de?`<div class="chan"><a class="nut" href="#de-${P.de}">Về đề ${P.de}</a></div>`:`<div class="chan hai"><button class="nut" data-a="p5"${P.l?` data-l="${e(P.l)}"`:''}>Làm lại</button><a class="nut p" href="#doc">Danh sách</a></div>`})},
  hetsai:()=>{const P=V;if(P.yeu){imAu();V=null;return(P.yeu.m||LY).het(P)}const d=P.bo.filter(b=>b.qs.every(dungCau)).length,con=boSai().filter(x=>x.den).length;imAu();sk?.vui();tieng.xong();bang('Sổ câu sai',`<h2>Đúng ${d} trên ${P.bo.length} bài</h2><p>${d==P.bo.length?'Đúng hết rồi. Các câu đã nhớ sẽ quay lại sau khoảng nghỉ dài hơn.':'Bài còn sai sẽ hỏi lại ngày mai. Đọc lại lý do loại trong phần giải thích trước khi nghỉ.'}${P.bo.some(b=>b.qs.some(q=>dungCau(q)&&q.doan))?' Các câu đoán trúng sẽ hỏi lại ngày mai.':''}</p>`,{lui:'cau-sai',chan:`<div class="chan hai">${con?'<button class="nut" data-a="lamsai">Làm tiếp</button>':'<a class="nut" href="#hom-nay">Việc hôm nay</a>'}<a class="nut p" href="#cau-sai">Mở sổ</a></div>`});V=null},
  lamsai:()=>moSai(boSai().filter(x=>x.den).slice(0,10)),sai1:n=>moSai(boSai().filter(x=>x.id==n.dataset.id)),phut:n=>{K.kho.d.cd.phut=+n.dataset.n;K.luu();$$('[data-a=phut]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.n==n.dataset.n));if(location.hash=='#hom-nay'){const c=$('.than').scrollTop;veHomNay();$('.than').scrollTop=c}},
  nghechep:n=>docCau(V.ds[V.n],n),chamchep:n=>docCham(V.ds[V.n],n),docchep:n=>docCau(V.ds[+n.dataset.i],n),kieuchep:n=>{K.kho.d.cd.chep=+n.dataset.n;K.luu();veChep()},cheptiep:()=>{const P=V;if(P.n==P.ds.length-1)return hetChep();P.n++;P.kq=null;veChep();docCau(P.ds[P.n],$('.loa'))},chepnua:moChep,
  thi:n=>batThi(n.dataset.k),thitiep:()=>{clearTimeout(tuSang);const P=V;if(P.n==P.bo.length-1)return hetThi();if(P.ph=='nghe'&&P.n==P.nghe-1)return sangDoc();P.n++;veThi();if(P.ph=='nghe')ngheThi()},thitruoc:()=>{V.n--;veThi()},lai:n=>xemLai(+n.dataset.i),vekq:()=>{imAu();veKQ()},
  tinhgio:()=>{const o=dr();o.pha='nghe';o.het=Date.now()+45*6e4;o.cham=0;K.luu();vePhong()},sangdoc:()=>{const o=dr();o.pha='doc';o.het=Date.now()+75*6e4;K.luu();vePhong()},dunggio:()=>{const o=dr();o.pha=null;o.het=0;K.luu();vePhong()},mophieu:n=>{V.nhap=n.dataset.n=='1';vePhong()},
  to:n=>{const o=dr(),q=n.dataset.q,k=V.nhap?o.key:o.tl;if(k[q]==n.dataset.c)delete k[q];else k[q]=n.dataset.c;if(!V.nhap&&o.cham)o.cham=0;K.luu();for(const b of n.parentNode.querySelectorAll('button')){const c=k[q]==b.dataset.c;b.className=c?'c':'';b.setAttribute('aria-pressed',c)}},
  dankey:()=>{const o=dr(),a={...tachKey($('#kl').value,1),...tachKey($('#kr').value,101)},n=Object.keys(a).length;if(!n)return bao('Chưa thấy đáp án nào. Dán dạng 1A 2C 3B hoặc ACBDA.');Object.assign(o.key,a);K.luu();vePhong();bao(`Đã nhận ${n} đáp án`)},
  champhong:()=>{const o=dr();if(!Object.keys(o.key).length){V.nhap=true;vePhong();return bao('Nhập đáp án trước rồi mới chấm được.')}o.cham=1;o.pha=null;o.het=0;V.nhap=false;const s=soPhong(o),g=(a,b,i)=>s.slice(a,b).reduce((x,y)=>x+y[i],0),dl=g(0,4,1),tl=g(0,4,2),dd=g(4,7,1),td=g(4,7,2);K.kho.d.thi.push({t:Date.now(),lc:tl?quy(QL,dl/tl*100):0,rc:td?quy(QR,dd/td*100):0,dl,tl,dr:dd,tr:td,ten:DR[o.bo][0]+', đề '+o.de});K.luu();sk?.vui();tieng.xong();vePhong();$('.diem').scrollIntoView({block:'center'})},
  xoaphieu:n=>{if(n.dataset.x!='1'){n.dataset.x='1';n.textContent='Bấm lần nữa để xóa';return}const o=dr();K.kho.d.drive={bo:o.bo,de:o.de,m:Date.now()};K.luu();vePhong();bao('Đã xóa phiếu')},
  giong:n=>{K.kho.d.cd.giong=+n.dataset.i;K.luu();$$('[data-a=giong]').forEach(x=>x.setAttribute('aria-pressed',x==n))},
  chepma:async()=>{const t=await K.maSaoLuu();$('#ma').textContent=t;try{await navigator.clipboard.writeText(t);GB.daGiu();bao('Đã chép mã. Dán vào tin nhắn hoặc ghi chú để giữ.')}catch(x){const r=document.createRange();r.selectNodeContents($('#ma'));const s=getSelection();s.removeAllRanges();s.addRange(r);bao('Trình duyệt không cho chép tự động. Mã đã được bôi đen, hãy chép bằng tay.')}},
  napma:async n=>{const v=$('#nap').value;if(!v.trim())return bao('Dán mã vào khung trước đã.');if(V?.loai=='thi')return bao('Nộp bài thi xong rồi hãy nạp tiến độ.');if(n.dataset.x!='1'){n.dataset.x='1';n.textContent='Bấm lần nữa để thay';return}try{await K.napMa(v);xem=gaDang();dongCai();duong();bao('Đã nạp tiến độ')}catch(x){bao('Mã không đọc được. Kiểm tra lại đã chép đủ chưa.')}}};
PT=phongThi({GIA,XA,tep,thay,coGiong,$,$$,e,ic,K,MOC,DB,PH,au,napAu,khoang,amCanh,bang,bao,taoBo,noiDung,nutChon,haiCot,cuonCu,cuonLai,dungCau,idCau,quy,QL,QR,trangThai,kho7,V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()},loiThuong:()=>(HOP.xet(),HOP.thuong()),theoLoai:bo=>LC.theoDe(bo)+P2.theoDe(bo),tuSai:n=>TS.nut(n)});Object.assign(HD,PT.HD);
DD=deDrive({$,$$,e,ic,K,DR,dr,amCanh,bang,bao,quy,QL,QR,imAu,V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,DD.HD);
LY=luyenYeu({e,ic,K,bang,tron,PH,NP,kho7,mo,dungCau,moLuot:(ds,yeu)=>moSai(ds,yeu),vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,LY.HD);
P2=part2({e,ic,K,LD,bang,tron,kho7,mo,dungCau,moLuot:(ds,yeu)=>moSai(ds,yeu),vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,P2.HD);
LC=loaiCauHoi({e,ic,K,LD,bang,tron,kho7,mo,dungCau,hetBai:()=>SODE.filter(n=>!PT.daThi(n,3)&&!PT.daThi(n,7)).length,moLuot:(ds,yeu)=>moSai(ds,yeu),vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,LC.HD);
LT=luyenThem({$,$$,e,ic,K,bang,bao,tron,day,w,loaT,giong,nutSao,loaiVi,tieng,phat,TU:()=>TU,V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,LT.HD);
NT=ngheTu({$,e,ic,K,bang,bao,tron,day,w,giong,nutSao,loaiVi,gat,phat,dung,noi,TU:()=>TU,V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,NT.HD);
THE=theTu({$,e,ic,K,bang,bao,tron,day,w,giong,nutSao,loaiVi,gat,phat,dung,loaT,nhuong:b=>sk?.nhuong?.(b),TU:()=>TU,V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,THE.HD);
LO=locTu({$,e,ic,K,bang,bao,tron,day,w,giong,loaiVi,loaT,nhieuTu,tieng,LOI,TU:()=>TU,V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,LO.HD);
TS=tuSai({$,e,ic,K,bang,bao,w,giong,loaT,kho7,tim:t=>LT.tim(t),tienToa:b=>LO.tienToa(b),saiDe:n=>PT.saiDe(n),dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,TS.HD);
ND=nhipDoc({K});
TA=luyenTai({$,e,ic,K,bang,bao,tieng,dung,noi,phat,docCham,napTruoc,coThu:id=>!!MOC[id]&&!GIA.has(id),V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,TA.HD);
NY=ngheY({$,e,ic,K,bang,bao,tron,tieng,dung,noi,phat,docCham,khoMo,TU:()=>TU,coThu:id=>!!MOC[id]&&!GIA.has(id),gach:h=>LT.gach(h),dongTra:()=>LT.dong(),V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,NY.HD);
CUM=dichCum({$,e,ic,K,bang,bao,tron,tieng,dung,phat,V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,CUM.HD);
TR=truyen({$,$$,e,ic,K,bang,bao,tron,tieng,dung,phat,chuDe:b=>TU[b-1].vi,ga:b=>GA[gaCua(b)].ten});Object.assign(HD,TR.HD);
TD=thaDen({$,e,ic,K,w,dam,loaT,giong,tieng,doc,V:()=>V,dat:v=>{V=v},moCanh:()=>{xem=0;canh(0);document.body.classList.remove('ban');sk?.ban(false);amCanh.ban(false)},chieu:(...p)=>sk?.chieu(...p),khung:h=>{m.className='';m.innerHTML=h},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,TD.HD);
GC=ghepCau({$,e,ic,K,bang,bao,tieng,dung,phat,V:()=>V,dat:v=>{V=v},TU:()=>TU,cauP5:()=>kho7(5).filter(x=>!x.de),vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,GC.HD);
TC=troChoi({$,$$,e,ic,K,MN,bang,bao,tron,day,w,loaT,giong,tieng,dung,phat,trung,nhieuTu,dam,khuyet,khoMo,TU:()=>TU,cauP5:()=>kho7(5).filter(mo),sapHoc:()=>{const b=baiKe();return b?[b,...day(6).map(k=>b+k+1).filter(x=>x<=TU.length)]:[]},V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,TC.HD);
$('#ghinut').innerHTML=ic('ghi');
const GN=giayGhi({$,ic,bao,doc:()=>K.kho.d.gn.t,luu:K.ghiChu,thi:()=>V?.loai=='thi'||V?.loai=='de'||V?.loai=='dd'&&!!V.thi||V?.loai=='phong'&&!!K.kho.d.drive?.pha});Object.assign(HD,GN.HD);
new MutationObserver(GN.xet).observe(m,{childList:true});for(const s of['so-luu','storage'])addEventListener(s,GN.moi);
GB=giuBan({$,e,ic,K,bao,tongThuoc,yen:()=>DBO.yen()});Object.assign(HD,GB.HD);
// có tiến độ từ máy khác về: vẽ lại những trang chỉ để xem, còn bài đang làm thì để yên
DBO=dongBo({truocDoi:()=>{GN.doiSo();THE.roi()},xong:()=>xetThu(1),$,e,ic,K,bao,APP,doiLuu,veLai:function veLai(ep){const r=location.hash.slice(1)||'ga';const mo=!$('#cai').hidden;if(ep&&V){const s=K.xuat();PT.roi();DD.roi();clearInterval(gio);clearTimeout(tuSang);thiNghe=false;V=null;K.thay(JSON.parse(s));history.replaceState(null,'','#ga');if(mo)cuVe=duong;else duong();return}if(mo){cuVe??=()=>veLai();return}if(V){if(V.loai=='phong'&&!$('#kl')?.value&&!$('#kr')?.value)vePhong();return}if(r=='ga'){if($('.ga')){xem=gaDang();canh(xem);veGa()}}else if(/^(hom-nay|tu|choi|hanh-trinh|cau-sai|thi)$/.test(r)){const o=$('.than'),y=o?.scrollTop;duong();if(o&&$('.than'))$('.than').scrollTop=y}}});Object.assign(HD,DBO.HD,HOP.HD);
DC=diChung({$,e,ic,K,bang,bao,tron,tieng,V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,DC.HD);
HT=hoTu({$,e,ic,K,bang,bao,tron,day,loaiVi,tieng,V:()=>V,dat:v=>{V=v},vui:()=>{sk?.vui();tieng.xong()}});Object.assign(HD,HT.HD);
document.addEventListener('click',ev=>{const n=ev.target.closest('[data-a]');if(n&&!n.disabled&&(V||!/^(baike|tl|ktra|tra|hetp5|hetsai)$/.test(n.dataset.a))){// trang mới còn đang tải thì bỏ qua nút của bài cũ
if(n.closest('summary'))ev.preventDefault();HD[n.dataset.a]?.(n)}});
// đưa chuột tới hoặc vừa chạm vào một ga là dựng sẵn cảnh đó
for(const s of['pointerover','pointerdown','focusin'])document.addEventListener(s,ev=>{const n=ev.target.closest?.('.tuyen [data-a=ga]');if(n)sk?.moi(+n.dataset.i)},{passive:true});
// trình duyệt chỉ cho phát tiếng sau một lần chạm hoặc gõ phím
for(const s of['click','keydown','touchend'])document.addEventListener(s,()=>{moKhoa();setTimeout(amCanh.xet,60);setTimeout(amCanh.xet,500)},true);
document.addEventListener('pointerdown',ev=>{if(!ev.target.closest('#cai,#amnut,#tknut,#bao,#moi'))dongCai()});
let thoat=0;
// nút Quay lại của trình duyệt cũng phải hỏi như bấm liên kết, không thì mất trắng bài thi
const quaTrang=ev=>{if(V?.loai=='thi'&&Date.now()-thoat>6000){thoat=Date.now();history.pushState(null,'',new URL(ev.oldURL).hash||'#ga');return bao('Đang thi. Bấm lần nữa để thoát, bài làm sẽ mất.')}duong()};
document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(!a)return;if(V?.loai=='thi'&&Date.now()-thoat>6000){ev.preventDefault();thoat=Date.now();return bao('Đang thi. Bấm lần nữa để thoát, bài làm sẽ mất.')}if(a.getAttribute('href')==(location.hash||'#ga')){ev.preventDefault();duong()}});
document.addEventListener('click',ev=>{if(ev.target.matches('.ga,.duoi'))sk?.vui()});// chạm vào cảnh thì rồng phun lửa
document.addEventListener('submit',ev=>{ev.preventDefault();if(ev.target.dataset.f=='chep'){const o=$$('.lotrong'),i=o.indexOf(document.activeElement);if(i>=0&&i<o.length-1&&!o[i+1].value)return o[i+1].focus();return chamChep()}if(ev.target.dataset.f=='go'){const v=chuan($('#nhap').value);if(!v)return $('#nhap').focus();const s=V.hang[V.n];traLoi(v==chuan(w(s.b,s.i).en),{go:v})}});
document.addEventListener('input',ev=>{if(ev.target.id=='to'){K.kho.d.cd.to=+ev.target.value;amCanh.dat({to:ev.target.value/100});clearTimeout(ev.target.h);ev.target.h=setTimeout(K.luu,300)}if(ev.target.id=='ton'){K.kho.d.cd.ton=+ev.target.value;amCanh.dat({toNhac:ev.target.value/100});clearTimeout(ev.target.h);ev.target.h=setTimeout(K.luu,300)}if(ev.target.id=='tim'){loc.s=ev.target.value;dsSo()}});
let doiDe=0;document.addEventListener('change',ev=>{const o=dr();if(ev.target.id=='ngaythi'||ev.target.id=='diemmt'){const c=K.kho.d.cd;if(ev.target.id=='ngaythi')c.thi=ev.target.value;else c.mt=+ev.target.value;K.luu();const y=$('.than').scrollTop;veHomNay();$('.than').scrollTop=y}if((ev.target.id=='bode'||ev.target.id=='sode')&&Object.keys({...o.tl,...o.key}).length&&Date.now()-doiDe>15000){doiDe=Date.now();if(ev.target.id=='bode')ev.target.value=o.bo;else ev.target.value=o.de;return bao(`Phiếu đang ghi bài của ${DR[o.bo][0]}, đề ${o.de}. Làm đề mới thì bấm “Xóa phiếu, làm đề mới” trước. Chỉ chọn nhầm số đề thì chọn lại lần nữa.`)}if(ev.target.id=='bode'){o.bo=+ev.target.value;$('#modrive').href='https://drive.google.com/drive/folders/'+DR[o.bo][1];K.luu()}if(ev.target.id=='sode'){o.de=+ev.target.value;K.luu()}});
document.addEventListener('toggle',ev=>{const n=ev.target;if(n.matches?.('details.w')&&n.open&&!$('.am3',n)){const[b,i]=n.dataset.w.split('.').map(Number),x=w(b,i);n.insertAdjacentHTML('beforeend',`<div class="tudau"><p class="loai">${loaiVi(x.pos)}, chủ đề ${e(TU[b-1].vi)}</p>${nutSao(b,i)}</div>${chiTiet(x)}`)}},true);
// phím tắt khi làm bài: 1 đến 4 hoặc A đến D để chọn câu đang chờ, Enter để đi tiếp, dấu cách để phát hoặc dừng, mũi tên trái để lùi 5 giây
document.addEventListener('keydown',ev=>{if((ev.key=='Enter'||ev.key==' ')&&ev.target.closest('summary'))return;if(V?.loai=='the'){if($('#cai').hidden&&!$('#moi'))THE.phim(ev);return}if(V?.loai=='dd'){if(!ev.target.matches('input,textarea,select')&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&!(ev.key==' '&&ev.target.closest('button'))&&DD.phim(ev))ev.preventDefault();return}if(V?.loai=='de'){if(!ev.target.matches('input,textarea,select')&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&PT.phim(ev))ev.preventDefault();return}if(V?.loai=='chep'&&(ev.key=='ArrowDown'||ev.key=='ArrowUp')&&!ev.target.matches('textarea')){ev.preventDefault();$(`[data-a=${ev.key=='ArrowDown'?'nghechep':'chamchep'}]`)?.click();return}if(V?.loai=='chep'&&ev.key=='Enter'&&ev.target.matches('textarea')){ev.preventDefault();chamChep();return}
  if(ev.target.matches('input,textarea,select')||ev.ctrlKey||ev.metaKey||ev.altKey||V?.loai!='bai'&&V?.loai!='thi')return;const k=ev.key.toLowerCase(),i='1234'.indexOf(k)>=0?+k-1:k.length==1?'abcd'.indexOf(k):-1,B=V.bo[V.n];
  if(i>=0&&!B.xong){let j=B.qs.findIndex(q=>q.c==null);if(j<0)j=B.qs.length-1;const n=$(`[data-a=tl][data-j="${j}"][data-i="${i}"]`);if(n){n.click();if(!B.xong){const ke=V.loai=='bai'?B.qs.findIndex(q=>q.c==null):Math.min(j+1,B.qs.length-1);if(ke>=0){const t=$(`[data-a=tl][data-j="${ke}"]`);if(V.loai=='bai')t?.focus({preventScroll:true});t?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}}}}
  else if(k=='enter'&&!ev.target.matches('button,a')){ev.preventDefault();$('.chan .nut:not(.p):not(:disabled)')?.click()}
  else if(V.loai=='bai'&&B.p<5&&k==' '&&!ev.target.matches('button,a')){ev.preventDefault();HD.pl()}else if(V.loai=='bai'&&B.p<5&&k=='arrowleft')HD.lui5()});
document.addEventListener('keydown',ev=>{if(ev.target.matches('input,textarea,select')||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=ev.key;
  if($('#moi'))return;if(!$('#cai').hidden){if(k=='Escape')HD.caidong();return}
  if(V?.loai=='tc'){if(TC.phim(ev))ev.preventDefault();return}
  if((V?.loai=='gc'||V?.loai=='cum')&&k=='Backspace'){ev.preventDefault();(V.loai=='gc'?GC:CUM).lui();return}
  if(/^[1-4]$/.test(k)&&(V?.loai=='hoc'||V?.loai=='on'||V?.loai=='dn'||V?.loai=='ht'||V?.loai=='dc'||V?.loai=='lt'||V?.loai=='tai'||V?.loai=='ny')){$$('.lc button')[k-1]?.click();return}
  if(k==' '&&(V?.loai=='hoc'||V?.loai=='on'||V?.loai=='dn'||V?.loai=='ht'||V?.loai=='dc'||V?.loai=='lt'||V?.loai=='tai'||V?.loai=='ny')&&!ev.target.matches('button,a')){ev.preventDefault();$('.loa')?.click()}
  if((k=='ArrowRight'||k=='ArrowLeft')&&$('.ga')){xem=(xem+(k=='ArrowRight'?1:GA.length-1))%GA.length;canh(xem);veGa()}});
{let x0=null,y0=0;m.addEventListener('touchstart',t=>{x0=$('.ga')&&!t.target.closest('.tuyen')&&t.touches.length<2?t.touches[0].clientX:null;y0=t.touches[0].clientY},{passive:true});
// kéo ngón tay thì góc nhìn nghiêng theo như rê chuột trên máy tính, buông ra thì về chỗ cũ
m.addEventListener('touchmove',t=>{if(x0!=null)sk?.nghieng((x0-t.touches[0].clientX)/innerWidth*2.6,(t.touches[0].clientY-y0)/innerHeight*2)},{passive:true});for(const k of['touchend','touchcancel'])m.addEventListener(k,()=>sk?.nghieng(0,0),{passive:true});
m.addEventListener('touchend',t=>{if(x0==null)return;const d=t.changedTouches[0].clientX-x0;if(Math.abs(d)>60&&Math.abs(t.changedTouches[0].clientY-y0)<60&&$('.ga')){xem=(xem+(d<0?1:GA.length-1))%GA.length;canh(xem);veGa()}x0=null},{passive:true})}

addEventListener('pagehide',()=>{PT.luu();DD.luu()});if(!APP)addEventListener('beforeunload',ev=>{if(V?.loai=='thi')ev.preventDefault()});else if(/Mac/.test(navigator.platform))document.documentElement.classList.add('macapp');
(async()=>{try{const lay=async f=>{const r=await fetch('data/'+f+'.json');if(!r.ok)throw Error(f);return r.json()};const[[a,b,c,d,f,them,xa],de]=await Promise.all([['tu','nghe','doc','moc','p2-them','them','moc-xa'],SODE.map(n=>'de-'+n)].map(l=>Promise.all(l.map(lay))));TU=a;NG=b;DO=c;Object.assign(MOC,d);napXa(xa,MOC);for(const x of f){NG.p2.push(x);coTieng(2,x)}for(const p of[3,4,7])for(const x of them['p'+p]){kho7(p).push(x);if(p<5){DAI[x.id]=x.l.length;coTieng(p,x)}}
  de.forEach((D,i)=>{DB[SODE[i]]=D;for(let p=1;p<8;p++)for(const x of D['p'+p]){x.de=SODE[i];kho7(p).push(x);if(p==3||p==4)DAI[x.id]=x.l.length;if(p<5)coTieng(p,x)}});for(const x of NG.p2)x.hoi=loaiHoi(x.q[0])}
  catch(x){$('.cho h1').textContent='Tàu chưa vào ga được';$('#cho').textContent='Không tải được dữ liệu bài học. Kiểm tra mạng rồi tải lại trang.';return}
  {const c=K.kho.d.cd;amCanh.dat({bat:c.am??1,to:(c.to??60)/100,nhac:c.nh??2,toNhac:(c.ton??50)/100})}amCanh.doi=()=>{const o=$('#baihat');if(o)o.textContent=amCanh.baiNhac};window.__am=()=>amCanh.tinh;window.__sk=()=>sk?.so_;if(APP){moKhoa();setTimeout(amCanh.xet,400)}
  xem=gaDang();try{sk=sanKhau($('#canh'),$('#anhnen'),b=>document.body.classList.toggle('dungcanh',b),K.kho.d.cd.hinh||0)}catch(x){sk=null}addEventListener('hashchange',quaTrang);veCai();$('#amnut').innerHTML=ic('cai');$('#choinut').innerHTML=ic('choi');TC.giu();duong();GB.xin();DBO.batDau();xetThu(1);if(!/[?&]kiem=1/.test(location.search))setTimeout(()=>CM.batDau(),1200);
  try{const x=sessionStorage.getItem('mocai');if(x){sessionStorage.removeItem('mocai');moCai(x)}}catch(x){}
  // lần đầu mở ứng dụng, chưa học gì: ngắm cảnh một chút rồi đưa phong bì tới. Lỡ bấm sang chỗ khác trước đó thì để lần mở sau
  {const c=K.kho.d.cd;if(!c.thu&&!c.chao&&!tongThuoc()&&!location.hash&&!/[?&]kiem=1/.test(location.search))setTimeout(()=>{if(!$('.ga')||location.hash&&location.hash!='#ga'||!$('#cai').hidden)return;c.chao=1;K.luu();location.hash='thu'},2600)}})();
