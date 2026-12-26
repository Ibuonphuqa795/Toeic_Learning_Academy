// Hai bé mèo của Quỳnh ở màn hình ga: vui khi Quỳnh học, dỗi khi nghỉ một ngày, giận khi nghỉ từ hai ngày. Chỉ để dỗ dành, không chặn bài nào.
import {meo} from './meo.js';
const VE={moi:['mung','vui'],vui:['vui','mung'],xong:['mung','yeu'],lanh:['yeu','yeu'],cho:['cho','vui'],doi:['doi','buon'],gian:['gian','doi'],ngu:['ngu','ngu']};
const NOI={
 moi:['Meo! Hai đứa mình đi tàu cùng Quỳnh nha.','Lên tàu học 5 từ đầu tiên thôi nào.'],
 vui:['Hôm nay Quỳnh học rồi, giỏi quá!','Quỳnh học mà tụi mình cũng vui lây.','Gãi cằm nữa đi, meo.'],
 xong:['Xong hết việc hôm nay rồi, nghỉ thôi!','Quỳnh giỏi nhất nhà. Meo!'],
 lanh:['Quỳnh về rồi! Hết giận rồi đó.','Mai nhớ ghé nữa nha, tụi mình đợi.'],
 cho:['Tụi mình đợi Quỳnh học từ nãy giờ.','Học 5 từ thôi, rồi chơi với mèo nha.','Hôm nay chưa thấy Quỳnh lên tàu.'],
 doi:['Hôm qua Quỳnh không tới. Dỗi rồi.','Hứ. Học một toa đi rồi tính.'],
 gian:['Bỏ mèo {n} ngày liền! Giận thật đó.','Vuốt cũng không hết giận đâu. Học đi!','Một toa thôi là mèo hết giận liền.'],
 ngu:['Khò khò. Quỳnh ngủ sớm nha.','Khuya rồi, mai học tiếp nha.']};
export function meoNha({$,K,viecXong}){let luot=0;
  // số ngày nghỉ tính theo ngày có học thật, vé giữ chuỗi không tính
  const tam=()=>{const h=K.homNay(),L=Object.entries(K.kho.d.ngay).filter(([k,n])=>n>0&&+k<=h).map(([k])=>+k).sort((a,b)=>b-a),gio=new Date().getHours(),khuya=gio>=22||gio<5;
    if(!L.length)return{t:'moi',n:0};if(L[0]==h){if(khuya)return{t:'ngu',n:0};return{t:L.length>1&&h-L[1]>1?'lanh':viecXong()?'xong':'vui',n:0}}
    const n=h-L[0]-1;return{t:n>1?'gian':n==1?'doi':khuya?'ngu':'cho',n}};
  const cau=x=>NOI[x.t][luot%NOI[x.t].length].replace('{n}',x.n);
  const khung=()=>{luot=0;const x=tam(),[a,b]=VE[x.t];return`<div class="meonha" data-tam="${x.t}"><p class="meonoi" role="status">${cau(x)}</p><button data-a="meo" aria-label="Vuốt Mèo Xám">${meo('xam',a,{id:'nx',vien:1})}</button><button data-a="meo" aria-label="Vuốt Mèo Cam">${meo('cam',b,{id:'nc',vien:1})}</button></div>`};
  const cham=n=>{luot++;const p=$('.meonoi');if(p)p.textContent=cau(tam());n.classList.remove('nhay');void n.offsetWidth;n.classList.add('nhay')};
  const mung=()=>`<div class="meoxong" aria-hidden="true">${meo('xam','mung',{id:'xx'})}${meo('cam','yeu',{id:'xc'})}</div>`;
  return{khung,cham,mung}}
