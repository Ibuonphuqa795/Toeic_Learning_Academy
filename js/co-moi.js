// Bảng báo cập nhật: vừa vào bản mới thì nói có gì mới; bản mới tải xong lúc đang dùng thì mời đổi. Ứng dụng máy tính có vỏ mới thì bấm một nút là nó tự tải và tự thay (may-tinh/bo-cai.cjs); vỏ quá cũ chưa biết tự thay thì nhắc cài tay.
// Mỗi lần ra bản: thêm một dòng ở đầu MOI, số bản phải trùng may-tinh/package.json (tools/tep.mjs kiểm tra).
export const MOI=[
['1.74.0',['Thêm nút Nghe lại đoạn có đáp án trong lời giải bài Nghe.','Cải thiện giao diện Từ vựng, Sổ từ, Học từ, Sổ câu sai và Cài đặt trên điện thoại.','Sửa và thu lại giọng 4 câu Nghe (đề 3, 12, 15, 16) và tinh chỉnh trang xem tiến độ.']],
['1.72.4',['Sửa lỗi khi em mở thẳng trang xem tiến độ bằng Safari để trang không tự chuyển về trang chính nữa.']],
['1.72.3',['Có thêm trang xem tiến độ cho tài khoản được cấp quyền. Trang này chỉ để xem, không chỉnh sửa tiến độ.']],
['1.72.2',['Rà lại 20 đề thi thử: sửa 33 chỗ về đáp án, bài đọc và lời giải cho chính xác hơn.']],
['1.72.1',['Tra lại từ điển và sửa thêm cách đọc: download, telecommute, overhead, magazine, saucepan, transaction.']],
['1.72.0',['Sửa cách đọc 280 từ cho đúng từ điển, như excursion, scissors, archipelago.','Thẻ từ có loa và phiên âm riêng cho giọng Mỹ, giọng Anh.','Chấm bài xong thấy ngay câu hỏi, đáp án và ý chính. Trang Hôm nay chỉ rõ việc làm tiếp.']],
['1.71.0',['Nút Em đoán khi luyện bài: câu đoán trúng vẫn tính đúng, nhưng hôm sau tàu hỏi lại.','Câu sai chọn được lý do bằng một chạm. Trang Hôm nay cho biết tuần này em mất điểm vì đâu.']],
['1.70.0',['Các trang Nghe, Đọc, Thi thử có chỉ dẫn nên bắt đầu từ đâu, tên nút rõ hơn.','Bài nghe chỉ mở đáp án khi đã đọc xong câu.','Giấy ghi chú báo khi máy hết chỗ lưu, và không mất dòng viết trùng khi gộp hai máy.']],
['1.69.0',['Sửa giọng đọc: Ms. được đọc là miz chứ không còn đọc rời từng chữ M-S, và không ngắt hơi sau Mr., Mrs., Dr. nữa.','Sổ từ gộp vào Từ vựng: một mục, hai thẻ Học và Sổ từ.','Lật thẻ nhẹ máy hơn để chạy trọn tốc độ màn hình.']],
['1.68.0',['Lật thẻ và vuốt thẻ trên điện thoại mượt hơn.','Trang Từ vựng gọn lại: việc nên làm nằm trên cùng, chủ đề gập theo từng ga.']],
['1.67.0',['Ôn từ bằng thẻ: lật thẻ hai mặt, vuốt để chọn đã nhớ hay chưa nhớ, hoặc làm bài kiểm tra ngắn. Mở ở mục Từ vựng.','Đèn thành phố ở Cầu Rồng và Sơn Trà hết chớp.']],
['1.66.0',['Có giấy ghi chú: bấm nút cây bút trên đầu trang, ghi lúc đang làm bài, mở đọc lại ở trang nào cũng được.','Giấy ghi có tới 20 trang, bấm mũi tên ở dưới để lật, bấm dấu cộng để thêm trang.','Ghi chú tự lưu và theo tài khoản sang máy khác. Đang thi tính giờ thì giấy được cất đi.']],
['1.65.0',['Từ đã nhớ lâu mà trả lời sai thì được hỏi lại ngay ngày mai.','Nút Bài tiếp không còn mở câu của đề chưa thi.','Đề từ Drive: bấm nộp nhiều lần chỉ tính một, xóa tệp nghe vẫn mở lại được bài dở.','Hai máy cùng điền một phiếu mới thì gộp đủ, đổi tài khoản không lẫn bài.']],
['1.64.0',['Đang thi mà bấm nút Quay lại thì được hỏi trước, không mất bài.','Hai máy cùng điền một phiếu trả lời thì được gộp lại, không mất câu nào.','Rời bài nghe là tiếng dừng hẳn, không còn phát chồng sang bài khác.','Sửa đồng hồ phần Đọc, chép chính tả gõ thừa từ, nhập ít đáp án và chép mã sao lưu.']],
['1.63.0',['Đối chiếu lại toàn bộ tranh Part 1: đáp án đều đúng, sửa 6 lời giải tả sai tranh.','Rà bài từ đi chung: sửa 16 chỗ.']],
['1.62.0',['Rà lại lời giải và bản dịch của 20 đề thi thử: sửa 166 chỗ.','Đổi vài phương án để mỗi câu chỉ có một đáp án đúng, thu lại giọng đọc cho khớp.']],
['1.61.0',['Rà lại truyện, họ từ, cụm từ, Part 2 và Part 5: sửa hơn 70 chỗ dịch và giải thích.','Sửa các câu luyện có hai đáp án cùng đúng.']],
['1.60.0',['Rà lại lần nữa 396 chủ đề từ: sửa nghĩa, câu dịch hoặc ghi chú ở gần 200 chỗ.','Sửa câu ví dụ của balance sheet và thu lại giọng đọc.']],
['1.59.0',['Đầu rồng ở Cầu Rồng: mõm cuộn thành tấm thép cong liền, hết loang lổ, và bỏ quả cầu trắng lơ lửng trong miệng.']],
['1.58.0',['Sửa hơn 110 câu dịch chữ by đi với hạn chót: “by Friday” là chậm nhất là thứ Sáu, tính cả thứ Sáu.','Sửa nghĩa và ghi chú của 17 từ trong 24 chủ đề đầu.']],
['1.57.0',['Giải thử lại bộ câu luyện lẻ 680 câu: sửa một câu đọc bị đặt sai đáp án và một câu nghe dễ gây tranh cãi.']],
['1.56.0',['Đề 1 tới 15 đã được giải thử lại trọn 2.910 câu, đáp án khớp hết. Sửa 11 câu còn mơ hồ hoặc bài đọc chưa ăn khớp.']],
['1.55.0',['Rà lại cả 396 chủ đề từ mở rộng, chỉnh hơn 150 từ: nghĩa sát với câu ví dụ hơn, câu dịch tự nhiên hơn.','Những câu cửa miệng như no kidding, so do I giờ ghi là cụm từ, không còn lẫn với danh từ hay trạng từ.']],
['1.54.0',['Giọng đọc mới, tự nhiên hơn hẳn: từ vựng, câu ví dụ, truyện Ghế số 41, luyện tai, ghép câu, dịch theo cụm và bài nghe của mọi đề, không còn giọng máy đều đều.','Đủ 20 đề thi thử: thêm đề 16 tới 20, mỗi đề 200 câu có dịch và giải thích.','Giọng mới tải dần khi nghe. Muốn nghe cả lúc mất mạng thì vào Cài đặt, bấm Tải hết giọng đọc.']],
['1.53.0',['Hộp thư: đi xong mỗi chặng là có một lá thư mới của anh. Xong toa đầu, sáng đèn một ga, đủ chuỗi 7 ngày, thi thử lần đầu… đều có thư riêng.','Nghỉ mấy ngày, học thưa dần hay điểm chưa nhích thì có thư hỏi thăm. Bữa nào nản, bấm Hôm nay em hơi nản trong hộp thư là có thư liền.']],
['1.52.0',['Đổi ga là cảnh mới hiện liền, tan dần qua một màn sương theo chiều tàu chạy, không còn khựng lại chờ tải.']],
['1.51.0',['Thả hoa đăng: cuối ngày, mỗi từ vừa học là một chiếc đèn trên sông Hoài. Nhớ ra nghĩa thì thả đèn trôi đi. Mở ở trang Hôm nay hoặc cuối mỗi toa.','Bán đảo Sơn Trà có trăng treo trên vịnh và trời đầy sao.']],
['1.50.0',['Vũng Tàu trên điện thoại chạy mượt hơn: máy chỉ vẽ những gì trong khung hình, nhẹ gần một nửa mà cảnh vẫn y như cũ.','Điện thoại có đủ mục như máy tính: thêm Hôm nay và Sổ từ ở thanh dưới, tên ga kèm số hoa đăng, vuốt ngang để xem các ga.','Kéo nhẹ ngón tay trên cảnh để nhìn quanh, vuốt mạnh để sang ga khác.']],
['1.49.0',['Truyện dài kỳ Ghế số 41: 84 tập, mỗi toa học xong mở một tập viết bằng đúng 5 từ vừa học. Nghe được, xem bản dịch được, và có cả Phộng với Mai.','Đầu mỗi toa hỏi lại vài từ cũ sắp quên; trả lời sai thì thấy ngay từ đó trong câu ví dụ.','Đầu rồng ở Cầu Rồng nặn lại theo ảnh thật. Mặt nước và nền gạch hết nhấp nháy, thêm biển mây ở Bà Nà, sao băng ở Hội An và Sơn Trà.']],
['1.48.0',['Cầu Rồng dựng lại sát ngoài đời: năm ống thép, đầu rồng nhiều lớp tấm thép, xe cộ và người đứng xem, Cầu Tình Yêu và tượng Cá Chép Hóa Rồng. Phộng và Mai ngồi trên đầu rồng.','Hết mảng tối trên mặt biển Vũng Tàu; bóng nước ở các ga soi đúng chỗ, mây trôi đều và giữ độ nét.']],
['1.47.0',['Mây ở cả chín ga trôi chậm và mượt, không còn giật từng đoạn.','Người đi dạo biết đi theo làn và nhường nhau, không còn xuyên qua người khác, qua nhà hay đồ vật.']],
['1.46.0',['Vũng Tàu có người nằm phơi nắng trên ghế và trên khăn, ngay cạnh những cây dù.','Người tắm biển cử động như thật: bơi sải, nhún theo sóng, té nước, thả phao, trẻ con chạy ở mép nước. Máy không phải làm nặng hơn trước.']],
['1.45.0',['Trang Đọc và trang Nghe gọn hơn: mỗi Part một nút Làm tiếp, danh sách bài và các bài luyện thêm gấp lại, cần thì mở.','Bài đọc Part 6 và 7 có nút Hiện chỗ ngắt cụm: đoạn văn được chia bằng dấu gạch để đọc và dịch theo từng cụm.']],
['1.44.0',['Bài mới Dịch theo cụm: 160 câu tách sẵn thành cụm, chọn nghĩa từng cụm, đọc câu dịch xuôi, rồi ghép các cụm lại thành câu. Mỗi ngày 5 câu.','Trang Hôm nay gọn hẳn: một việc tiếp theo ở trên cùng, danh sách trong ngày ở dưới, mọi mục khác nằm trong Xem thêm.']],
['1.43.0',['Phộng và Mai 3D ra đứng xa trong cảnh, nhỏ như một phần của ga: ngồi thuyền sông Hoài, chèo thúng sông Hàn, ngồi đầu ngón tay Cầu Vàng… Khung cảnh thoáng hẳn.','Hai bé có hơn 110 câu mới: chào chị Quỳnh theo sáng, trưa, chiều, tối, khuya, theo ngày lễ, và chuyện riêng ở từng ga.','Vũng Tàu sát ngoài đời hơn: Tháp Tam Thắng, công viên ven Bãi Sau, tượng Chúa và hải đăng đúng vị trí trên Núi Nhỏ, biển xanh rêu và bãi cát ướt.']],
['1.42.0',['Phộng và Mai 3D có mặt ở cả chín ga: ngồi trên cầu gỗ Hội An, ghềnh đá Hải Vân, tường gạch Ngọ Môn…','Hai bé biết cử động: thở, chớp mắt, vẫy đuôi, giật tai, ngó quanh, nhìn nhau và đi dạo. Chạm vào cảnh thì hai bé nhảy lên.','Vũng Tàu có âm thanh riêng: sóng Bãi Sau, gió, hải âu, ghe máy, chuông xe kem và bản nhạc Nắng Bãi Sau.']],
['1.41.0',['Gỡ giới hạn 30 hình/giây ở chế độ Nhẹ máy và mở khóa nhịp khung tối đa của màn hình (60–120+ hình/giây) ở mọi chế độ, giữ nguyên toàn bộ đồ họa và tính năng.','Tối ưu mạnh GPU cho máy mát và mượt hơn: dùng HDR 32-bit R11G11B10F giảm nửa băng thông bộ nhớ, giãn nhịp cập nhật mây khối, ảnh phản chiếu mặt nước và bóng đổ động, loại bỏ cấp phát bộ nhớ thừa từng khung.','Thêm bộ cài riêng tối ưu cho Mac Intel chạy macOS 12 Monterey trở lên (như MacBook Air Early 2015 dùng Intel HD Graphics 6000) với Electron 43 và tăng tốc phần cứng Apple Metal.','Chỉnh lại góc máy dọc ở ga Vũng Tàu để cả Phộng và Mai 3D hiện trọn trong khoảng thoáng trên iPhone và iPad, không bị khung vé hay bóng thoại che.']],
['1.40.0',['Thêm 975 từ vựng mới trong 65 chủ đề, nâng tổng lên 6.300 từ trong 420 chủ đề.','Hai bé mèo có tên thật: Phộng (mèo xám) và Mai (mèo vàng trắng), đi cùng cổ vũ khi làm bài và có tiệm đổi cá khô cùng 6 món đồ mặc.','Thêm Chuyến tàu 2 phút (8 câu trộn từ vựng và Part 5), thanh mốc chuỗi ngày học 3 · 7 · 14 · 30 ngày ngay trên vé và đường chặng phát sáng ở từng ga.','Làm đẹp thêm chi tiết kiến trúc ở cả tám cảnh cũ, chụp lại ảnh chờ mới, và màn hình dọc ở Vũng Tàu đã thấy cả Phộng lẫn Mai 3D trên lan can.']],
['1.39.1',['Trăng ở phố cổ Hội An sáng lại, không còn bị mây che.','Hai bé mèo 3D ngồi trên lan can ngắm biển Vũng Tàu, xem trên máy tính và iPad ngang.']],
['1.39.0',['Ga cuối: Vũng Tàu, sắp mở. Bãi Sau dựng 3D với sóng, dù che nắng, diều, Núi Nhỏ có tượng Chúa và hải đăng. Bài học sẽ có sau, giờ ngắm cảnh được rồi.','Hai bé mèo Xám và Cam ngồi trên vé ở màn hình ga. Quỳnh học thì vui, nghỉ một ngày thì dỗi, nghỉ từ hai ngày thì giận, học lại một toa là hết giận. Chạm vào để vuốt.','Mây, nước và lá cây ở các cảnh cũ đẹp hơn.']],
['1.38.1',['Cài đặt gọn hơn: đăng nhập Google rồi thì phần sao lưu bằng tay thu lại thành một dòng.']],
['1.38.0',['Ứng dụng Mac và Windows tự cập nhật trọn vẹn: bấm Cập nhật ngay, ứng dụng tải bản mới, thoát rồi tự mở lại.']],
['1.37.0',['Có bản mới là ứng dụng báo ngay, kèm danh sách có gì mới. Xem lại lúc nào cũng được trong Cài đặt.']],
['1.36.0',['Đăng nhập Google ngay từ ứng dụng Mac và Windows, trình duyệt mở ra rồi quay lại là vào luôn.','Mỗi tài khoản một sổ học riêng, hai người dùng chung máy không lẫn nhau.']],
['1.35.0',['Nút Đăng nhập ở đầu trang.','Mục Cài đặt riêng, mở bằng nút bánh răng.']],
['1.34.0',['Đăng nhập Google để điện thoại, iPad và máy tính tự đồng bộ tiến độ.']],
['1.33.0',['Lá thư đầu tiên, và ứng dụng máy tính tự vào bản mới.']]];
const O='chuyentau.ban',O2='chuyentau.bocai',O3='chuyentau.bocai.sau',O4='chuyentau.bocai.xong',TAI='https://github.com/Ibuonphuqa795/Toeic_Learning_Academy/releases/latest';
const so=v=>String(v).split('.').reduce((a,x)=>a*1000+(+x||0),0),lay=k=>{try{return localStorage.getItem(k)}catch(x){return null}},ghi=(k,v)=>{try{localStorage.setItem(k,v)}catch(x){}};
// ảnh ga lần trước có sẵn từ trước khi trang chạy nghĩa là máy này từng mở ứng dụng; người mới tinh thì không báo gì
const TUNG=!!lay('chuyentau.anh');
// chờ lúc rảnh (không giữa bài, không mở Cài đặt) mới hiện; mỗi lúc chỉ một bảng, bảng tới sau xếp hàng
export function coMoi({$,PB,APP,ranh}){const hang=[];let nhip=0,bc=null,thoi=false;
const xet=()=>{clearTimeout(nhip);if(!hang.length)return;if(!$('#moi')&&!document.hidden&&ranh())return hien(hang.shift());nhip=setTimeout(xet,1500)};
const xep=f=>{hang.push(f);xet()};
function hien({t,than,nut,phu,lam,boQua,khoa}){$('#moi')?.remove();const d=document.createElement('dialog');d.id='moi';d.setAttribute('aria-labelledby','moit');d.innerHTML=`<h2 id="moit">${t}</h2><div class="moithan">${than}</div><div class="nutnhom">${nut?`<button class="nut" id="moilam">${nut}</button>`:''}<button class="nut${nut?' p':''}" id="moidong">${phu||'Đã hiểu'}</button></div>`;
  const dong=()=>{if(d.close&&d.open)d.close();d.remove();xet()},bo=()=>{dong();boQua?.()};d.addEventListener('cancel',e=>{e.preventDefault();if(!khoa)bo()});d.addEventListener('click',e=>{if(e.target==d&&!khoa)bo()});document.body.append(d);d.showModal?d.showModal():d.setAttribute('open','');
  $('#moidong').onclick=bo;if(nut)$('#moilam').onclick=()=>{dong();lam()}}
const ds=L=>L.map(([v,x],i)=>`${L.length>1?`<h3>${i?'Bản '+v:'Mới nhất, bản '+v}</h3>`:''}<ul>${x.map(y=>`<li>${y}</li>`).join('')}</ul>`).join('');
const moTai=()=>open(TAI,'_blank','noopener'),CU=m=>`<p class="moicai"><b>Bộ cài trên máy này đã cũ.</b> ${m==2?'Muốn đăng nhập và đồng bộ thì cần tải bộ cài mới và cài lại':'Tải bộ cài mới và cài lại'} một lần cuối. Từ lần sau ứng dụng tự cập nhật, chỉ cần bấm một nút. Tiến độ trên máy vẫn còn.</p>`;
// 2: bộ cài trước 1.34.0, không cho trang gọi ra mạng nên không đồng bộ được. 1: trước 1.38.0, chưa biết tự thay. 0: ổn
const boCaiCu=async()=>{if(!APP)return 0;try{const r=await fetch('data/ban.json'),c=r.headers.get('content-security-policy'),v=r.headers.get('x-bo-cai');if(v){const x=lay(O4);if(x&&so(v)>=so(x)){ghi(O4,'');xep({t:'Ứng dụng đã cập nhật xong',than:`<p>Máy này đang dùng bộ cài ${v}. Tiến độ học vẫn còn nguyên.</p>`,phu:'Học thôi'})}return 0}return!c?0:/googleapis/.test(c)?1:2}catch(x){return 0}};
// vỏ ứng dụng nói gì về bộ cài mới: k là co, tai, cai, loi, hong
const capNhat=()=>{if(!bc?.tu)return moTai();thoi=false;hien({t:'Đang tải bản '+bc.ban,than:`<progress id="moitd" max="100" value="0" aria-label="Đã tải"></progress><p class="mo" id="moichu" role="status">Khoảng ${bc.mb} MB. Xong thì ứng dụng tự thoát rồi mở lại.</p>`,phu:'Thôi',khoa:true,boQua:()=>{thoi=true;location.assign('tau://app/bo-cai-thoi')}});location.assign('tau://app/bo-cai')};
const tuVo=d=>{const td=$('#moitd');if(d.k=='co'){const moi=bc?.ban!=d.ban;bc=d;if(moi&&!td&&Date.now()-(+lay(O3)||0)>864e5)xep({t:'Có bản ứng dụng mới',than:d.tu?`<p>Bản ${d.ban} đã sẵn sàng. Bấm cập nhật là ứng dụng tự tải khoảng ${d.mb} MB, thoát rồi mở lại. Tiến độ học được giữ nguyên.</p>`:`<p>Bản ${d.ban} đã sẵn sàng, nhưng ứng dụng đang nằm ở chỗ không tự thay được. Tải bộ cài rồi kéo vào Applications, từ lần sau nó tự cập nhật.</p>`,nut:d.tu?'Cập nhật ngay':'Tải bộ cài mới',phu:'Để sau',lam:capNhat,boQua:()=>ghi(O3,Date.now())});return}
  if(d.k=='tai'&&td){td.value=d.p;$('#moichu').textContent=`Đã tải ${d.p}% của ${bc.mb} MB.`}
  if(d.k=='cai'&&td){ghi(O4,bc.ban);td.removeAttribute('value');$('#moit').textContent='Đang cài';$('#moichu').textContent='Ứng dụng sắp thoát rồi tự mở lại. Đừng tắt máy.';$('#moidong').hidden=true}
  if(d.k=='loi'&&!thoi||d.k=='hong'){ghi(O4,'');hien({t:'Chưa cập nhật được',than:`<p>${d.k=='hong'?(d.vi=='quyen'?'macOS chưa cho ứng dụng tự thay bộ cài.':'Bản mới không mở lên được nên ứng dụng đã quay về bản cũ.')+' Hãy tải bộ cài và cài tay lần này.':d.vi=='mang'?'Mạng bị ngắt giữa chừng.':'Tải hoặc kiểm tra bộ cài bị lỗi.'} Bản đang dùng và tiến độ học vẫn còn nguyên.</p>`,nut:d.k=='loi'?'Thử lại':'Tải bộ cài mới',phu:'Để sau',lam:d.k=='loi'?capNhat:moTai})}};
if(APP)addEventListener('bo-cai',e=>tuVo(e.detail));
return{
  async batDau(){const cu=lay(O),caiCu=await boCaiCu();ghi(O,PB);
    if(cu!=PB&&(cu||TUNG)&&!(cu&&so(cu)>so(PB))){const L=cu?MOI.filter(([v])=>so(v)>so(cu)).slice(0,3):MOI.slice(0,1);if(caiCu)ghi(O2,Date.now());
      return xep({t:'Đã cập nhật bản '+PB,than:ds(L.length?L:MOI.slice(0,1))+(caiCu?CU(caiCu):'<p class="mo">Tiến độ học vẫn còn nguyên.</p>'),...(caiCu?{nut:'Tải bộ cài mới',phu:'Để sau',lam:moTai}:{phu:'Học thôi'})})}
    if(caiCu&&Date.now()-(+lay(O2)||0)>2592e5){ghi(O2,Date.now());xep({t:'Có bộ cài mới',than:CU(caiCu),nut:'Tải bộ cài mới',phu:'Để sau',lam:moTai})}},
  // k: 'moi' vỏ cũ, phải mở lại ứng dụng; 'vo' cần bộ cài mới; còn lại thì đổi ngay được
  toi(k,doi){if(k=='vo')return xep({t:'Có bộ cài mới',than:'<p>Bản mới cần bộ cài mới. Tải về rồi cài lại một lần, tiến độ trên máy vẫn còn.</p>',nut:'Tải bộ cài mới',phu:'Để sau',lam:moTai});
    if(k=='moi')return xep({t:'Đã tải xong bản mới',than:`<p>Thoát ứng dụng${/Mac/.test(navigator.platform)?' (Cmd + Q)':''} rồi mở lại là dùng bản mới.</p>`});
    xep({t:'Có bản mới',than:'<p>Bản mới đã tải xong. Cập nhật mất vài giây, tiến độ học được giữ nguyên.</p>',nut:'Cập nhật ngay',phu:'Để sau',lam:doi})},
  capNhat,boCaiMoi:()=>bc&&bc.ban,
  xem:()=>hien({t:'Có gì mới',than:ds(MOI),phu:'Đóng'})}}
