// Hai bé mèo của Quỳnh ở màn hình ga và trong bài học: Phộng (mèo xám) và Mai (mèo vàng trắng).
// Vui khi Quỳnh học, dỗi khi nghỉ một ngày, giận khi nghỉ từ hai ngày. Chỉ để dỗ dành, không chặn bài nào.
import {meo} from './meo.js';
const VE={moi:['mung','vui'],vui:['vui','mung'],an:['an','an'],xong:['mung','yeu'],lanh:['yeu','yeu'],cho:['cho','vui'],doi:['doi','buon'],gian:['gian','doi'],ngu:['ngu','ngu']};
const NOI={
 moi:['Meo! Phộng với Mai đi tàu cùng Quỳnh nha.','Lên tàu học 5 từ đầu tiên thôi nào!'],
 vui:['Hôm nay Quỳnh học rồi, Phộng với Mai vui quá!','Quỳnh học giỏi thế, gãi cằm tụi mình đi.','Mai vẫy đuôi khen Quỳnh đó, meo!'],
 an:['Cá khô ngon quá! Phộng cảm ơn Quỳnh nhiều lắm.','Mai ăn no căng bụng rồi, học tiếp cùng Quỳnh nha!','Gặm cá khô thích ghê, mai Quỳnh lại thưởng nữa nha.'],
 xong:['Xong hết việc hôm nay rồi, Phộng với Mai thưởng cái ôm!','Quỳnh giỏi nhất nhà luôn. Nghỉ ngơi nha!'],
 lanh:['Quỳnh về rồi! Phộng với Mai hết giận liền đó.','Mai nhớ ghé nữa nha, hai đứa mình đợi.'],
 cho:['Phộng với Mai đợi Quỳnh lên tàu từ nãy giờ.','Học 5 từ hoặc làm chuyến 2 phút rồi chơi với tụi mình nha.','Hôm nay chưa thấy Quỳnh thắp hoa đăng nè.'],
 doi:['Hôm qua Quỳnh không tới. Mai dỗi rồi đó.','Hứ! Học một toa đi rồi Phộng với Mai mới cười lại.'],
 gian:['Bỏ Phộng với Mai {n} ngày liền! Giận thật đó.','Vuốt cũng không hết giận đâu. Học đi nè!','Một toa thôi là hai đứa hết giận liền.'],
 ngu:['Khò khò… Phộng buồn ngủ rồi, Quỳnh ngủ sớm nha.','Khuya rồi, Mai cũng cuộn tròn đi ngủ đây. Mai học tiếp nha.']};
const VUOT={
 xam:['Phộng rừ rừ thích lắm, meo~','Phộng tròn ủm đang đợi Quỳnh học thêm đó!','Cảm ơn Quỳnh gãi cằm cho Phộng nha.'],
 cam:['Mai thích được Quỳnh vuốt đầu nhất luôn!','Meo! Mai hết dỗi rồi, Quỳnh học tiếp nhé.','Mai vẫy đuôi tít mù nè!']};
const DUNG=[
 {c:'xam',l:'Phộng vỗ tay khen Quỳnh nè!'},
 {c:'cam',l:'Mai khen Quỳnh giỏi quá!'},
 {c:'xam',l:'Chuẩn luôn em ơi, Phộng khoái chí!'},
 {c:'cam',l:'Nhớ chắc quá rồi, Mai thích lắm!'}];
const LIEN=[
 {c:'xam',l:'Đúng liền {n} câu! Phộng nhảy cẫng luôn!'},
 {c:'cam',l:'{n} câu liền không sai! Mai mắt sáng rực rồi nè!'},
 {c:'xam',l:'Phong độ đỉnh quá, đúng liền {n} câu rồi Quỳnh ơi!'}];
const SAI=[
 {c:'cam',l:'Không sao đâu Quỳnh, Mai nhắc lại nè.'},
 {c:'xam',l:'Phộng ôm một cái, lát gặp lại là nhớ liền!'},
 {c:'cam',l:'Sai một chút càng nhớ lâu em nha.'},
 {c:'xam',l:'Đừng lo, Phộng ngồi đây học cùng Quỳnh mà.'}];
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
  const cau=x=>NOI[x.t][luot%NOI[x.t].length].replace('{n}',x.n);
  const khung=()=>{luot=0;const x=tam(),[a,b]=VE[x.t],mc=mac();return`<div class="meonha" data-tam="${x.t}"><p class="meonoi" role="status">${cau(x)}</p><button data-a="meo" data-con="xam" aria-label="Vuốt Phộng">${meo('xam',a,{id:'nx',vien:1,do:mc.x})}</button><button data-a="meo" data-con="cam" aria-label="Vuốt Mai">${meo('cam',b,{id:'nc',vien:1,do:mc.c})}</button></div>`};
  const cham=n=>{luot++;const x=tam(),con=n.dataset.con,p=$('.meonoi');if(p){if((x.t=='vui'||x.t=='xong'||x.t=='an'||x.t=='lanh')&&con&&luot%2==1)p.textContent=VUOT[con][Math.floor(luot/2)%VUOT[con].length];else p.textContent=cau(x)}n.classList.remove('nhay');void n.offsetWidth;n.classList.add('nhay')};
  const mung=()=>{const mc=mac();return`<div class="meoxong" aria-hidden="true">${meo('xam','mung',{id:'xx',do:mc.x})}${meo('cam','yeu',{id:'xc',do:mc.c})}</div>`};
  const coVu=(ok,lien=0)=>{const mc=mac(),i=demVu++;let o,dang;
    if(ok&&lien>=3){o=LIEN[i%LIEN.length];dang=lien>=5?'yeu':'mung'}
    else if(ok){o=DUNG[i%DUNG.length];dang=i%2?'vui':'mung'}
    else{o=SAI[i%SAI.length];dang=i%2?'buon':'cho'}
    const do_=o.c=='xam'?mc.x:mc.c;
    return`<div class="meocovu" aria-hidden="true">${meo(o.c,dang,{id:'cv'+(i%9),do:do_})}<span>${o.l.replace('{n}',lien)}</span></div>`};
  return{khung,cham,mung,coVu,mac}}
