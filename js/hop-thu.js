// Hộp thư ở trang #thu: lời thư nằm trong js/la-thu.js, còn tệp này quyết định lá nào tới lúc nào, rồi vẽ hộp thư, phong bì và lá thư.
// Sổ nhớ thư ở K.kho.d.thu: {mã thư: {n: ngày tới, m: 1 nếu đã mở, s: con số lúc thư tới}}. Riêng lá đầu tiên nhớ ở cd.thu.
import {THU,CHANG,NHAC,NAN} from './la-thu.js';
export const TIM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3C5.400 15.600 3 12.300 3 8.900 3 6.200 5.100 4.200 7.600 4.200c1.800 0 3.400 1 4.400 2.700 1-1.700 2.600-2.700 4.400-2.700C18.900 4.200 21 6.200 21 8.900c0 3.400-2.400 6.700-9 11.400z"/></svg>';
const PHONGBI=`<span class="bi-sau"></span><span class="bi-giay"></span><span class="bi-truoc"></span><span class="bi-nap"></span><span class="bi-dau">${TIM}</span>`;
const nhomCua=Object.fromEntries(Object.entries(NHAC).flatMap(([k,L])=>L.map(x=>[x.id,k]))),NHACS=Object.values(NHAC).flat(),MOI=Object.fromEntries([...CHANG,...NHACS,...NAN].map(x=>[x.id,x]));
const LAILAI=30;// hết thư mới trong nhóm thì lá cũ nhất quay lại, nhưng phải cách ít nhất chừng này ngày

export function hopThu(c){const{$,m,e,K,GA,tieng}=c;
const so=()=>K.kho.d.thu,nay=()=>K.homNay(),dauMoi=()=>!(K.kho.d.cd.thu>=THU.so),conSo=(T,s)=>T.so?s[T.so]||0:0;
// bốn chủ đề đầu của ga là đủ sáng một ga, cùng cách tính với đường chặng ở trang Từ vựng
const toaGa=g=>c.chuDeGa(g).slice(0,4).reduce((s,b)=>s+Math.min(3,K.kho.d.bai[b]?.toa||0),0),SOGA=GA.filter(G=>!G.sap).length;
const diemThi=()=>K.kho.d.thi.filter(x=>x.tl&&x.tr).map(x=>({d:x.lc+x.rc,n:Math.floor((x.t-new Date(x.t).getTimezoneOffset()*6e4)/864e5)}));
// mỗi chặng đi được bao nhiêu phần: [đã có, cần có]
function tien(id){const d=K.kho.d,toa=Object.values(d.bai).map(x=>x.toa||0),g=id.match(/^ga(\d)$/);
  if(g)return[toaGa(+g[1]),12];if(id=='toa')return[Math.min(1,Math.max(0,...toa)),1];if(id=='chude')return[Math.min(3,Math.max(0,...toa)),3];
  if(id=='het')return[GA.filter((G,i)=>!G.sap&&toaGa(i)>=12).length,SOGA];if(id=='chuoi7')return[Math.min(7,K.chuoi()),7];if(id=='chuoi30')return[Math.min(30,K.chuoi()),30];
  const T=diemThi();if(id=='thi1')return[Math.min(1,T.length),1];if(id=='nghin')return[Math.min(1000,c.tongThuoc()),1000];
  if(id=='len'){const[a,b]=T.slice(-2);return[b&&nay()-b.n<3&&b.d-a.d>=25?1:0,1]}return[0,1]}
const gui=(T,s)=>{const x=conSo(T,s);so()[T.id]={n:nay(),m:0,...(x?{s:x}:{})}};
// lá tiếp theo của một nhóm: lá chưa gửi lần nào, hết thì lá gửi đã lâu nhất
const laKe=(L,cach=LAILAI)=>L.find(T=>!so()[T.id])||L.filter(T=>nay()-so()[T.id].n>=cach).sort((a,b)=>so()[a.id].n-so()[b.id].n)[0];
// Lúc nào thì hỏi thăm. Trả về [nhóm, con số]. Mỗi ngày nhiều nhất một lá, và lá trước phải mở rồi mới gửi lá sau
function canHoi(){const d=K.kho.d,n=nay(),ngay=Object.keys(d.ngay).filter(x=>d.ngay[x]>0&&+x<=n).map(Number);if(!ngay.length)return null;
  const S=so(),toi=(...k)=>Math.max(-1,...k.flatMap(k=>NHAC[k]).map(T=>S[T.id]?.n??-1));if(NHACS.some(T=>S[T.id]&&!S[T.id].m))return null;
  const cuoi=Math.max(...ngay),lau=n-cuoi,T=diemThi(),[a,b]=T.slice(-2);
  if(b&&n-b.n<3&&b.d-a.d<15&&toi('diem')<b.n)return'diem';
  const hoi=toi(...Object.keys(NHAC));if(hoi==n)return null;
  if(lau>=14)return toi('lau')>cuoi?null:'lau';if(lau>=7)return toi('xa')>cuoi?null:'xa';if(lau>=3)return toi('vang')>cuoi?null:'vang';
  if(hoi>=0&&n-hoi<4)return null;
  const dem=(x,y)=>ngay.filter(d=>d>=n-x&&d<=n-y).length;
  if(dem(7,1)<=2&&dem(14,8)>=4&&n-toi('cham')>=14)return'cham';
  if(dem(7,0)>=4&&liLom()>=6&&n-toi('quen')>=14)return'quen';return null}
const liLom=()=>Object.values(K.kho.d.tu).filter(x=>x.b>0&&x.b<=2&&x.x>=3).length;
// Xem có lá nào tới không. Trả về mã lá hỏi thăm vừa tới, '' nếu chỉ có thư chặng, null nếu không có gì
function xet(){const T=diemThi(),[a,b]=T.slice(-2),s={tong:c.tongThuoc(),li:liLom(),diem:b?b.d-a.d:0};let co=null;
  for(const L of CHANG)if(!so()[L.id]){const[x,y]=tien(L.id);if(x>=y){gui(L,s);co=''}}
  // đã đăng nhập mà chưa lấy sổ mới về thì khoan hỏi thăm: có thể Quỳnh vừa học ở máy khác
  if(c.soMoi()){const k=canHoi(),L=k&&laKe(NHAC[k].filter(L=>!L.so||s[L.so]));if(L){gui(L,s);co=L.id}}
  if(co!=null)K.luu();return co}
const chuaMo=()=>[...(dauMoi()?['dau']:[]),...Object.keys(so()).filter(id=>MOI[id]&&!so()[id].m).sort((a,b)=>so()[a].n-so()[b].n)];
const loi=()=>{const n=chuaMo().length;return n>1?`Có ${n} lá thư cho em`:n?'Có thư cho em':'Thư của anh'};
const nut=()=>{const n=chuaMo().length;return`<a class="lathu${n?' moi':''}" href="#thu"><span class="bi nho" aria-hidden="true">${PHONGBI}</span><span>${loi()}<small>${n?'chạm để mở':'đọc lại khi nào nản nhé'}</small></span></a>`};
const thuong=()=>`<a class="loithuong" href="#thu">${TIM}<span>${chuaMo().length?'Có thư mới của anh trong hộp thư. <u>Mở thư</u>':'Điểm nào thì anh cũng thương em. <u>Đọc thư của anh</u>'}</span></a>`;
// dòng báo ở cuối toa
const dong=()=>{const L=chuaMo().filter(x=>x!='dau');return L.length?`<a class="hang thamoi thubao" href="#thu${L.length>1?'':'-'+L[0]}"><span class="bi nho" aria-hidden="true">${PHONGBI}</span><span>${L.length>1?`Có ${L.length} lá thư mới cho em`:'Có thư mới cho em'}<small>anh vừa bỏ vô hộp thư, chạm để mở</small></span></a>`:''};

/* ---------- vẽ ---------- */
const la=id=>id=='dau'?THU:so()[id]&&MOI[id],hong=s=>e(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'),ngayTo=n=>{const d=new Date(n*864e5);return`${d.getUTCDate()}/${d.getUTCMonth()+1}`};
// tên ga trên dấu bưu điện chia hai dòng cho vừa vòng tròn
const haiDong=s=>{const w=e(s).split(' '),k=w.length>>1;return w.slice(0,k).join(' ')+'<br>'+w.slice(k).join(' ')};
function giay(id){const T=la(id),G=T.ga!=null?GA[T.ga]:null,x=so()[id],s=(x?.s||0).toLocaleString('vi-VN'),tb=T.taiBut||(T.tb?[T.tb]:[]),ky=T.ky||['Người lái tàu, thương em,','Anh'];
  const doan=T.doan.map(d=>{const o=typeof d=='string'?{chu:d}:d,t=hong(o.chu.replace('{hoadang}',()=>T.hoaDang(c.tongThuoc())).replace('{so}',s));return`${o.anh?`<figure><img src="img/nen-${G?.anh||'hoian'}.webp" alt="${e(G?.ten||'Hoa đăng trôi trên sông Hoài')}"><figcaption>${e(T.duoiAnh)}</figcaption></figure>`:''}<p${/^<b>[^<]*<\/b>$/.test(t)?' class="to"':''}>${t}</p>`}).join('');
  return`<article class="giay"><div class="tem" aria-hidden="true"><img src="img/nen-${G?.anh||'truongtien'}.webp" alt=""><i>${G?`${haiDong(G.ten)}<br>${ngayTo(x.n)}`:'Hội An<br>Đà Nẵng<br>Huế'}</i></div><h1>${e(T.chao)}</h1>${doan}<p class="ky">${e(ky[0])}<span>${e(ky[1])}${TIM}</span></p>${tb.map((t,i)=>`<p class="tb"><b>Tái bút${i?' lần nữa':''}:</b> ${e(t)}</p>`).join('')}</article>`}
const khung=()=>{document.body.classList.add('ban');c.lang();m.className=''};
const daMo=id=>id=='dau'?!dauMoi():!!so()[id]?.m;
// ma: mã lá muốn đọc; không có thì mở hộp thư, trừ khi chỉ có đúng một lá đang chờ
function ve(ma){khung();if(ma&&!la(ma))ma='';const cho=chuaMo();if(!ma&&cho.length==1)ma=cho[0];
  if(!ma)return veHop();const T=la(ma);
  if(!daMo(ma)){m.innerHTML=`<section class="thu dong"><h1>Có một lá thư cho em</h1><button class="bi" data-a="mothu" data-i="${ma}" aria-label="Mở thư">${PHONGBI}</button><p>Chạm vào phong bì để mở</p></section>`;return}
  const h=K.denHan().length,b=c.baiKe(),con=cho.filter(x=>x!=ma)[0];
  m.innerHTML=`<section class="thu" tabindex="-1">${giay(ma)}<div class="thunut"><a class="nut" href="${h?'#on':b?'#hoc-'+b:'#tu'}">${T.nutHoc||'Dạ, em học một chút'}</a>${con?`<a class="nut p" href="#thu-${con}">Mở lá tiếp theo</a>`:`<a class="nut p" href="#ga">${THU.nutGap}</a>`}<a class="nut p" href="#hop-thu">Hộp thư</a></div></section>`;$('.thu').focus({preventScroll:true})}
function veHop(){khung();const cho=chuaMo(),S=so(),L=[...Object.keys(S).filter(id=>MOI[id]).sort((a,b)=>S[a].m-S[b].m||S[b].n-S[a].n),'dau'];if(dauMoi())L.unshift(L.pop());
  const o=id=>{const T=la(id),x=S[id],moi=!daMo(id);return`<li><a class="thuo${moi?' moi':''}" href="#thu-${id}"><span class="bi nho" aria-hidden="true">${PHONGBI}</span><span><b>${moi?'Thư chưa mở':e(T.ten)}</b><small>${x?`${T.ga!=null&&!moi?e(GA[T.ga].ten)+', ':''}ngày ${ngayTo(x.n)}`:'ngày em lên tàu'}</small></span></a></li>`};
  // vài lá đang ở gần nhất phía trước, để biết đi thêm bao nhiêu nữa thì có thư
  const truoc=CHANG.filter(T=>!S[T.id]&&T.id!='len').map(T=>{const[a,b]=tien(T.id);return{T,a,b,p:a/b}}),thu=T=>/^ga/.test(T.id)?`Thắp sáng ga ${GA[T.ga].ten}`:T.hen,ga=c.gaDang(),xep=truoc.sort((x,y)=>(y.T.id=='ga'+ga)-(x.T.id=='ga'+ga)||y.p-x.p).slice(0,3);
  m.innerHTML=`<section class="thu" tabindex="-1"><div class="hoptrong"><h1>Hộp thư của Quỳnh</h1><p class="hopke">${cho.length?`${cho.length==1?'Một lá':cho.length+' lá'} đang đợi em mở.`:'Đi xong một chặng là có thư mới. Lá cũ thì đọc lại lúc nào cũng được.'}</p>
  <button class="nan" data-a="thunan">${TIM}<span>Hôm nay em hơi nản<small>bấm vô đây, có thư liền</small></span></button>
  <ul class="thuds">${L.map(o).join('')}</ul>${xep.length?`<h2>Thư đang chờ phía trước</h2><ul class="thuds truoc">${xep.map(({T,a,b,p})=>`<li><div class="thuo khoa"><span class="bi nho" aria-hidden="true">${PHONGBI}</span><span><b>${e(thu(T))}</b><small>${b>1?`${a.toLocaleString('vi-VN')}/${b.toLocaleString('vi-VN')} ${/^ga|chude/.test(T.id)?'toa':T.id=='het'?'ga':T.id=='nghin'?'ngọn đèn':'ngày'}`:'chưa tới'}</small>${b>1?`<i><u style="width:${p*100}%"></u></i>`:''}</span></div></li>`).join('')}</ul>`:''}</div></section>`;$('.thu').focus({preventScroll:true})}
const HD={mothu:n=>{if(n.classList.contains('mo'))return;const id=n.dataset.i;n.classList.add('mo');n.parentNode.classList.add('mo');tieng.xong();setTimeout(()=>{if(!n.isConnected)return;if(id=='dau')K.kho.d.cd.thu=THU.so;else if(so()[id])so()[id].m=1;K.luu();ve(id);c.vui()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:1250)},
  thunan:()=>{const s={tong:c.tongThuoc()},L=laKe(NAN.filter(T=>!T.so||s[T.so]),0);gui(L,s);K.luu();c.di('thu-'+L.id)}};
return{HD,xet,ve,veHop,nut,thuong,dong,cho:()=>chuaMo().length,ga:id=>MOI[id]?.ga,vang:id=>/^(vang|xa|lau)$/.test(nhomCua[id])}}
