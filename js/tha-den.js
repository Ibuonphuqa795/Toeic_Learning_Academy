// Thả hoa đăng: cuối ngày nhớ lại những từ vừa học hôm nay, mỗi từ là một chiếc đèn giấy trên sông Hoài.
// Tự nhớ nghĩa trước rồi mới xem; nhớ được thì thả đèn trôi đi, chưa nhớ thì đọc câu ví dụ, đèn ở lại hỏi thêm một lần.
export function thaDen(c){const{$,e,ic,K,w,dam,loaT,giong,tieng}=c;
const TOI=7,MAU=['vang','hong','tim','xanh','cam'];
const CA=[['Đèn trôi theo nước sông Hoài,','Chữ nào đã nhớ, nhớ hoài trong tim.'],['Sông khuya chở ánh đèn trôi,','Chở luôn mấy chữ em ngồi học xong.'],['Đêm nay thả ngọn đèn hoa,','Mai về gặp lại, chữ đà quen tên.']];
// từ hay quên đứng trước, mỗi tối nhiều nhất bảy chiếc cho nhẹ nhàng
const chon=()=>K.vuaHoc().sort((a,b)=>b[2]-a[2]).slice(0,TOI).map(([b,i])=>({b,i}));
const so=()=>Math.min(TOI,K.vuaHoc().length),co=()=>so()>=3;
const dong=()=>co()?`<a class="hang thamoi" href="#tha-den"><span>Thả hoa đăng<small>${K.viecNay().tha?'đã thả hôm nay, muốn thì thả thêm lượt nữa':`trước khi ngủ, nhớ lại ${so()} từ học hôm nay, khoảng một phút`}</small></span>${ic('phat')}</a>`:'';
const dau=()=>`<div class="thadau"><a class="tron" href="#hom-nay" aria-label="Quay lại">${ic('lui')}</a><div><h1>Thả hoa đăng</h1><p id="thadem"></p></div></div>`;
function ve(){const ds=chon();c.moCanh();
  if(ds.length<3){c.khung(`<section class="tha">${dau()}<div class="thaduoi"><div class="thathe"><h2>Chưa đủ đèn để thả</h2><p>Mỗi từ học hôm nay là một chiếc đèn. Học xong một toa rồi quay lại đây nhé.</p></div><div class="thanut"><a class="nut" href="#tu">Chọn chủ đề</a></div></div></section>`);return}
  c.dat({loai:'tha',hang:ds,n:0,tong:ds.length,nho:0,tha:0,mo:false});c.khung(`<section class="tha">${dau()}<div class="thaca" id="thaca" role="status"></div><div class="thasong" id="thasong" aria-hidden="true"></div><div class="thaduoi"><div id="thaden"></div><div class="thathe" id="thathe" tabindex="-1" aria-live="polite"></div><div class="thanut" id="thanut"></div></div></section>`);buoc()}
function buoc(){const P=c.V(),q=P.hang[P.n];if(!q)return het();P.mo=false;const x=w(q.b,q.i);
  $('#thadem').textContent=q.lai?'Hỏi lại chiếc đèn ban nãy':`Còn ${P.tong-P.tha} chiếc đèn trên bến`;
  $('#thaden').innerHTML=`<div class="den ${MAU[(q.b+q.i)%5]}"><p lang="en"${x.en.length>12?' class="dai"':''}>${e(x.en)}</p><i></i></div>`;
  $('#thathe').innerHTML='<p>Từ này nghĩa là gì? Nhớ thầm rồi hãy xem.</p>';
  $('#thanut').innerHTML='<button class="nut" data-a="thaxem">Xem nghĩa</button>';$('#thanut .nut').focus({preventScroll:true});c.doc(q.b,q.i,giong())}
function xem(){const P=c.V(),q=P.hang[P.n],x=w(q.b,q.i);if(P.mo)return;P.mo=true;
  $('#thathe').innerHTML=`<h2>${e(x.vi)}</h2><div class="thacau">${loaT(q.b,q.i,3,'Nghe câu ví dụ')}<p lang="en">${dam(x.cau,x.en)}<small lang="vi">${e(x.dich)}</small></p></div>`;
  $('#thanut').innerHTML='<button class="nut p" data-a="thaquen">Chưa nhớ</button><button class="nut" data-a="thanho">Nhớ rồi, thả đèn</button>';$('#thanut .nut:last-child').focus({preventScroll:true})}
function nho(){const P=c.V(),q=P.hang[P.n];if(!P.mo)return;P.mo=false;if(!q.lai)P.nho++;tieng.dung();troi()}
// chỗ đậu trên mặt sông trong cảnh Hội An (đơn vị mét của cảnh), tránh ba chiếc thuyền; xa trước gần sau
const DAU=[[-3.6,9.5],[-1.4,12.4],[-4.4,14.6],[-2.4,17],[-5.2,18.6],[-3.6,21],[-1.2,20.6],[-5.6,8.6],[-2.2,7.4]];
// lấy những chỗ còn thấy được phía trên nút bấm. Tấm thẻ che tạm vài chiếc, thả xong thì thẻ cất đi nên thấy hết; chưa có cảnh 3D thì rải trên khúc sông của ảnh nền
function choDau(k){const duoi=$('#thathe').getBoundingClientRect().bottom,ds=DAU.map(([x,z])=>c.chieu(x,.3,z)).filter(p=>p&&p[0]>40&&p[0]<innerWidth-30&&p[1]<duoi-16);
  return ds.length?[...ds[k%ds.length].slice(0,2),Math.max(17,ds[k%ds.length][2]*.62)]:[innerWidth*(.5+.2*Math.sin(k*2.4)),Math.min(duoi-30,innerHeight*(.64+.04*(k%3))),20]}
// đèn trên bến trôi ra xa, nhỏ dần rồi ở lại trên sông thành một đốm sáng
function troi(){const P=c.V(),d=$('#thaden .den'),S=$('#thasong'),o=d.getBoundingClientRect(),s=S.getBoundingClientRect(),[x,y,ca]=choDau(P.tha++),n=d.cloneNode(true),ty=ca/o.height;
  n.className+=' troi';n.style.cssText=`left:${o.left-s.left}px;top:${o.top-s.top}px;width:${o.width}px;--x:${x-o.left-o.width/2}px;--y:${y-o.top-o.height/2}px;--t:${ty*o.height/o.width},${ty};--d:${P.tha*.7%2}s`;S.append(n);d.remove();P.n++;setTimeout(()=>{if(c.V()==P)buoc()},700);$('#thathe').innerHTML='<p>Đèn đang trôi ra giữa sông.</p>';$('#thanut').textContent=''}
function quen(){const P=c.V(),q=P.hang[P.n];if(!P.mo)return;P.mo=false;
  if(q.lai){P.n++;return troi0(q)}// lần thứ hai vẫn quên thì thôi, mai gặp lại, không giữ em thức khuya
  K.mai(q.b,q.i);K.luu();P.hang.push({b:q.b,i:q.i,lai:1});P.n++;buoc()}
function troi0(){const P=c.V();P.tha++;P.sot=(P.sot||0)+1;buoc()}
function het(){const P=c.V(),dau_=!K.viecNay().tha,L=CA[K.homNay()%CA.length];K.viec('tha',P.tong);if(dau_)K.thuong(5);K.luu();c.vui();$('#thaden').textContent='';$('#thadem').textContent=(P.nho==P.tong?`Nhớ ngay cả ${P.tong} từ`:`Nhớ ngay ${P.nho} trên ${P.tong} từ, từ còn quên mai gặp lại`)+(dau_?', thêm 5 điểm thưởng':'');
  $('#thaca').innerHTML=`<p>${L.map(s=>`<span>${s}</span>`).join('')}</p>`;
  $('#thathe').hidden=true;$('#thanut').innerHTML='<a class="nut" href="#ga">Về ga</a>';$('#thanut .nut').focus({preventScroll:true});c.dat(null)}
return{ve,co,dong,HD:{thaxem:xem,thanho:nho,thaquen:quen}}}
