// Hai bé mèo của Quỳnh ở màn hình ga và trong bài học: Phộng (mèo xám) và Mai (mèo vàng trắng).
// Vui khi Quỳnh học, dỗi khi nghỉ một ngày, giận khi nghỉ từ hai ngày. Chỉ để dỗ dành, không chặn bài nào.
import {meo} from './meo.js';
const VE={moi:['mung','vui'],vui:['vui','mung'],an:['an','an'],xong:['mung','yeu'],lanh:['yeu','yeu'],cho:['cho','vui'],doi:['doi','buon'],gian:['gian','doi'],ngu:['ngu','ngu']};
// Hai bé gọi Quỳnh là chị. Mỗi lần về ga một câu khác: chào theo giờ, theo ngày, chuyện ở ga đang ngắm, hoặc một câu vu vơ.
const NOI={
 moi:['Meo! Phộng với Mai đi tàu cùng chị Quỳnh nha.','Lên tàu học 5 từ đầu tiên thôi chị ơi!','Hai đứa em giữ ghế cạnh cửa sổ cho chị rồi nè.'],
 vui:['Hôm nay chị Quỳnh học rồi, tụi em vui quá trời!','Chị học giỏi thế, gãi cằm tụi em đi.','Mai vẫy đuôi khen chị đó, meo!','Hôm nay chị giỏi ghê, Phộng khoe với cả đoàn tàu rồi.','Hoa đăng hôm nay sáng lắm chị ơi!'],
 an:['Cá khô ngon quá! Phộng cảm ơn chị nhiều lắm.','Mai no căng bụng rồi, giờ ngồi học với chị nha!','Phộng để dành cho chị một con cá khô nè. Con bé nhất.'],
 xong:['Xong hết việc hôm nay rồi, tụi em thưởng chị cái ôm!','Chị Quỳnh giỏi nhất nhà luôn. Nghỉ ngơi nha!','Xong bài rồi thì mình ngồi ngắm cảnh thôi chị.'],
 lanh:['Chị Quỳnh về rồi! Tụi em hết giận liền đó.','Ngày mai chị nhớ ghé nữa nha, hai đứa em đợi.'],
 cho:['Tụi em đợi chị Quỳnh lên tàu từ nãy giờ.','Học 5 từ thôi rồi chơi với tụi em nha.','Hôm nay chưa thấy chị thắp hoa đăng nè.','Chị học một xíu thôi, Mai canh giờ cho.'],
 doi:['Hôm qua chị không tới. Mai dỗi rồi đó.','Hứ! Chị học một toa đi rồi tụi em mới cười lại.','Phộng không dỗi đâu. Phộng chỉ quay lưng lại chút thôi.'],
 gian:['Chị bỏ tụi em {n} ngày liền! Giận thật đó.','Vuốt cũng không hết giận đâu. Học đi nè!','Một toa thôi là hai đứa hết giận liền.','{n} ngày rồi đó. Mai ngồi ở sân ga đếm từng ngày luôn.'],
 ngu:['Khò khò… Phộng buồn ngủ rồi, chị Quỳnh ngủ sớm nha.','Khuya rồi chị ơi, Mai cuộn tròn sẵn nè. Mình đi ngủ thôi.','Chị ngủ ngon nha. Từ vựng để sáng dậy tụi em nhắc.','Mắt Phộng díu lại rồi… chị cũng tắt đèn đi nha.','Tụi em chừa một góc gối ấm cho chị đó.']};
const CHAO={
 sang:['Chào buổi sáng chị Quỳnh! Tụi em rửa mặt xong rồi nè.','Meo! Chị dậy rồi hả, chị ăn sáng chưa?','Buổi sáng đầu óc tỉnh nhất, học 5 từ là nhớ liền chị ơi.','Nắng lên rồi, Mai nằm phơi bụng đợi chị nãy giờ.','Chúc chị Quỳnh một ngày thiệt là vui, meo~','Phộng gọi chị dậy bằng cái mũi ướt nha!'],
 trua:['Chào chị Quỳnh buổi trưa! Chị ăn cơm chưa đó?','Trưa nắng quá, chị nhớ uống nước nha.','Ăn no rồi thì ngủ một xíu, dậy học với tụi em nha.','Phộng ngửi thấy mùi cơm. Chị ăn món gì vậy?','Trưa rồi, chị nghỉ mắt một chút đi.'],
 chieu:['Chào buổi chiều chị Quỳnh! Mình học một toa cho tỉnh ngủ nha.','Chiều rồi, chị có mệt không? Vuốt Phộng một cái là khỏe.','Mai mới ngủ dậy nè, chị học tới đâu rồi?','Nắng chiều đẹp ghê, chị ngó ra cửa sổ tàu kìa.','Chị ơi, chiều nay có cá khô không?'],
 toi:['Chào chị Quỳnh buổi tối! Hôm nay của chị sao rồi?','Tối rồi, chị ăn tối chưa? Tụi em ăn rồi nè.','Tối mát, học một toa rồi mình ngắm cảnh nha chị.','Hôm nay chị vất vả rồi, lại đây tụi em dụi một cái.','Đèn lên rồi, Mai ngồi sát bên chị học nha.','Ôn từ trước khi ngủ là nhớ lâu lắm đó chị.'],
 khuya:['Khuya rồi mà chị Quỳnh còn thức hả? Nhớ ngủ sớm nha.','Chào chị Quỳnh khuya nè. Học một toa nhẹ thôi rồi ngủ nha!','Trăng lên cao rồi, Mai ngáp ba cái luôn đó chị.']};
const THU={0:['Chủ nhật rồi, chị Quỳnh nghỉ cho đã nha. Học một xíu thôi.'],1:['Thứ Hai rồi, tụi em cổ vũ chị nè. Meo meo!'],5:['Thứ Sáu rồi chị ơi, ráng chút nữa là được nghỉ!'],6:['Cuối tuần rồi! Chị học xong thì chơi với tụi em nha.']};
const LE={'1-1':'Chúc mừng năm mới chị Quỳnh! Năm nay điểm cao vút nha.','2-14':'Hôm nay Valentine, tụi em tặng chị hai cái dụi đầu.','3-8':'Mùng 8 tháng 3, chúc chị Quỳnh luôn xinh và luôn vui, meo!','10-20':'20 tháng 10, chúc chị Quỳnh thiệt nhiều hoa và cá khô!','12-24':'Giáng sinh an lành chị Quỳnh ơi! Mai đội mũ đỏ được không?','12-25':'Giáng sinh vui vẻ chị Quỳnh! Phộng nằm trong hộp quà nè.','12-31':'Đêm cuối năm rồi. Cảm ơn chị đã học cùng tụi em, meo~'};
// chuyện ở từng ga, khớp với chỗ hai bé đang đứng trong cảnh
const GA_NOI=[
 ['Tụi em đang ngồi thuyền trên sông Hoài nè, chị thấy không?','Phộng muốn vớt một cái hoa đăng mà sợ ướt chân.','Chị ước gì chưa? Mai ước có cá khô.'],
 ['Rồng phun lửa đẹp ghê, mà Mai trốn sau lưng Phộng nha.','Tụi em chèo thúng ra giữa sông Hàn xem rồng nè chị.','Con rồng kia to hơn Phộng có chút xíu thôi.'],
 ['Hai đứa em ngồi ven đường ngắm cả Đà Nẵng nè chị.','Đèn thành phố nhiều quá, Mai đếm tới bảy là buồn ngủ.','Chị nhìn thấy cầu Rồng ở xa xa không?'],
 ['Chị ơi, Mai leo lên tận đầu ngón tay khổng lồ luôn nè!','Phộng đi dạo trên cầu, Mai ngồi trên cao canh chừng.','Trên này mây ở dưới chân luôn đó chị.'],
 ['Tụi em chèo thuyền thúng ngắm tàu chạy qua đèo nè.','Tàu kìa chị! Tu tu, meo meo!','Phộng say sóng chút xíu thôi, không sao đâu.'],
 ['Tụi em đi dạo trước Ngọ Môn, thấy mình sang hẳn ra.','Ngày xưa chắc Phộng làm quan canh cá.','Lính đi đều ghê, Mai bước theo không kịp.'],
 ['Cầu Trường Tiền sáu vài mười hai nhịp đó chị.','Tụi em ngồi bậc sông Hương hóng gió nè.','Chiều tím ghê, tím hợp với chị Quỳnh luôn.'],
 ['Tụi em đứng dưới chân tháp Phước Duyên nè chị.','Nghe tiếng chuông chùa, Phộng ngồi yên được hẳn năm giây.','Bậc thang cao quá, Mai để dành ngày khác leo.'],
 ['Tụi em trải chiếu trên Bãi Sau rồi, chị ra đây đi!','Biển mặn lắm chị ơi, Phộng mới nếm thử.','Chị thấy tháp Tam Thắng trắng trắng đằng kia không?','Tượng Chúa trên núi dang tay to ghê chị ha.']];
const VUVO=['Chị Quỳnh ơi, chị cười một cái coi. Đẹp quá trời!','Phộng tròn vậy là do lông thôi nha chị.','Mai không có ngủ, Mai đang học bằng cách nhắm mắt.','Hồi nãy Mai giành chỗ của Phộng. Chị xử giùm đi.','Chị mệt thì nghỉ chút, tụi em có chạy đi đâu đâu.','Tiếng Anh gọi mèo là cat, gọi chị Quỳnh là cute.','Một từ hôm nay, một điểm hôm thi. Phộng tính rồi.','Sai cũng được chị ơi, tụi em nhảy hụt hoài à.','Tụi em thương chị Quỳnh nhất nhà. Rồi mới tới cá khô.','Học từng cụm thôi chị, cũng như ăn cá từng miếng vậy.','Chị nhớ ngồi thẳng lưng nha. Phộng thì được nằm.','Có ai nói hôm nay chị dễ thương chưa? Meo, tụi em nói rồi đó.'];
const VUOT={
 xam:['Phộng rừ rừ thích lắm, meo~','Phộng tròn ủm đang đợi chị học thêm đó!','Cảm ơn chị gãi cằm cho Phộng nha.','Bên trái chút nữa chị… đúng chỗ đó đó!','Phộng nằm ngửa rồi nè, gãi bụng đi chị.','Rừ… rừ… Phộng tan chảy rồi.'],
 cam:['Mai thích được chị vuốt đầu nhất luôn!','Meo! Mai hết dỗi rồi, chị học tiếp nhé.','Mai vẫy đuôi tít mù nè!','Tay chị Quỳnh ấm ghê, vuốt nữa đi.','Mai dụi vô tay chị một cái nè.','Nhẹ thôi chị, Mai mới chải lông xong.']};
const DUNG=[
 {c:'xam',l:'Phộng vỗ tay khen chị Quỳnh nè!'},
 {c:'cam',l:'Mai khen chị giỏi quá!'},
 {c:'xam',l:'Chuẩn luôn chị ơi, Phộng khoái chí!'},
 {c:'cam',l:'Chị nhớ chắc quá rồi, Mai thích lắm!'},
 {c:'xam',l:'Dễ ợt với chị luôn á!'},
 {c:'cam',l:'Meo! Trúng phóc!'}];
const LIEN=[
 {c:'xam',l:'Đúng liền {n} câu! Phộng nhảy cẫng luôn!'},
 {c:'cam',l:'{n} câu liền không sai! Mai mắt sáng rực rồi nè!'},
 {c:'xam',l:'Phong độ đỉnh quá, đúng liền {n} câu rồi chị ơi!'},
 {c:'cam',l:'{n} câu rồi! Mai xin chữ ký chị được không?'}];
const SAI=[
 {c:'cam',l:'Không sao đâu chị, Mai nhắc lại nè.'},
 {c:'xam',l:'Phộng ôm chị một cái, lát gặp lại là nhớ liền!'},
 {c:'cam',l:'Sai một chút càng nhớ lâu mà chị.'},
 {c:'xam',l:'Đừng lo, Phộng ngồi đây học cùng chị mà.'},
 {c:'cam',l:'Từ này khó thiệt, Mai cũng từng nhầm đó.'}];
export const buoi=g=>g>=22||g<5?'khuya':g<11?'sang':g<13?'trua':g<18?'chieu':'toi';
export const MOC_CHUOI=[3,7,14,30,60,100];
export function mocChuoi(ch){
  const ke=MOC_CHUOI.find(m=>m>ch)||100;
  const dat=MOC_CHUOI.includes(ch);
  return{ch,ke,con:Math.max(0,ke-ch),dat,hien:[3,7,14,30]};
}
export function meoNha({$,K,viecXong}){let luot=0,demVu=0;
  const mac=()=>K.kho.d.tc?.mac||{x:'',c:''};
  // số ngày nghỉ tính theo ngày có học thật, vé giữ chuỗi không tính
  const tam=()=>{const h=K.homNay(),L=Object.entries(K.kho.d.ngay).filter(([k,n])=>n>0&&+k<=h).map(([k])=>+k).sort((a,b)=>b-a),gio=new Date().getHours(),khuya=gio>=22||gio<5,anNay=K.kho.d.tc?.an===h;
    if(!L.length)return{t:anNay&&!khuya?'an':'moi',n:0};
    if(L[0]==h){if(khuya)return{t:'ngu',n:0};if(anNay)return{t:'an',n:0};return{t:L.length>1&&h-L[1]>1?'lanh':viecXong()?'xong':'vui',n:0}}
    const n=h-L[0]-1;return{t:n>1?'gian':n==1?'doi':khuya?'ngu':anNay?'an':'cho',n}};
  // xếp sẵn các câu của lần về ga này: câu đầu hợp hoàn cảnh nhất, câu sau xen kẽ, và ưu tiên câu lâu chưa nói
  let ds=[],coNoi=[],gaNay=0;
  const lay=(a,n=1)=>{const v=l=>coNoi.lastIndexOf(l);return[...a].map(l=>[v(l)+Math.random()*3,l]).sort((p,q)=>p[0]-q[0]).slice(0,n).map(p=>p[1])};
  const xep=x=>{const d=new Date(),b=buoi(d.getHours()),le=LE[d.getMonth()+1+'-'+d.getDate()],tt=NOI[x.t],hon=x.t=='doi'||x.t=='gian';if(x.t=='ngu')return lay(tt,tt.length);
    const chao=[...CHAO[b]||[],...THU[d.getDay()]||[]],ga=GA_NOI[gaNay]||[],k=hon?[...lay(tt,2)]:[le&&!coNoi.includes(le)?le:!coNoi.length?lay(CHAO[b]||tt)[0]:lay([...lay(chao,2),...lay(tt),...lay(ga)].filter(Boolean))[0]];
    return[...k,...lay([...ga,...tt].filter(l=>!k.includes(l)),2),...lay([...VUVO,...chao].filter(l=>!k.includes(l)),4)].filter(Boolean)};
  const cau=x=>{if(!ds.length)ds=xep(x);const l=ds.shift();coNoi.push(l);if(coNoi.length>40)coNoi.shift();return l.replace('{n}',x.n)};
  const khung=(ga=0)=>{luot=0;ds=[];gaNay=ga;const x=tam(),[a,b]=VE[x.t],mc=mac();return`<div class="meonha" data-tam="${x.t}"><p class="meonoi" role="status">${cau(x)}</p><button data-a="meo" data-con="xam" aria-label="Vuốt Phộng">${meo('xam',a,{id:'nx',vien:1,do:mc.x})}</button><button data-a="meo" data-con="cam" aria-label="Vuốt Mai">${meo('cam',b,{id:'nc',vien:1,do:mc.c})}</button></div>`};
  const cham=n=>{luot++;const x=tam(),con=n.dataset.con,p=$('.meonoi');if(p){if(x.t!='doi'&&x.t!='gian'&&x.t!='ngu'&&con&&luot%2==1){const l=lay(VUOT[con])[0];coNoi.push(l);p.textContent=l}else p.textContent=cau(x)}n.classList.remove('nhay');void n.offsetWidth;n.classList.add('nhay')};
  const mung=()=>{const mc=mac();return`<div class="meoxong" aria-hidden="true">${meo('xam','mung',{id:'xx',do:mc.x})}${meo('cam','yeu',{id:'xc',do:mc.c})}</div>`};
  const coVu=(ok,lien=0)=>{const mc=mac(),i=demVu++;let o,dang;
    if(ok&&lien>=3){o=LIEN[i%LIEN.length];dang=lien>=5?'yeu':'mung'}
    else if(ok){o=DUNG[i%DUNG.length];dang=i%2?'vui':'mung'}
    else{o=SAI[i%SAI.length];dang=i%2?'buon':'cho'}
    const do_=o.c=='xam'?mc.x:mc.c;
    return`<div class="meocovu" aria-hidden="true">${meo(o.c,dang,{id:'cv'+(i%9),do:do_})}<span>${o.l.replace('{n}',lien)}</span></div>`};
  return{khung,cham,mung,coVu,mac}}
