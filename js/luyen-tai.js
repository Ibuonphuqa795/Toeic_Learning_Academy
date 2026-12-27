// Luyện tai: nghe số, giờ, giá tiền, ngày, số điện thoại, và phân biệt các cặp từ nghe gần giống nhau.
// Câu có số lấy từ 420 câu đã thu giọng trong data/so-noi.json, mỗi dòng [loại, khuôn câu, hiện, đọc, các lựa chọn sai, nghĩa]. Không mở được tệp đó thì máy tự ghép câu và nhờ giọng có sẵn đọc.
import {docLen,coGiong} from './may-doc.js';
const MOI=10,so=n=>Math.floor(Math.random()*n),mot=a=>a[so(a.length)];
const DV=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],CH=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
export const chuSo=n=>n<20?DV[n]:n<100?CH[Math.floor(n/10)]+(n%10?'-'+DV[n%10]:''):n<1000?DV[Math.floor(n/100)]+' hundred'+(n%100?' and '+chuSo(n%100):''):chuSo(Math.floor(n/1000))+' thousand'+(n%1000?(n%1000<100?' and ':' ')+chuSo(n%1000):'');
const TT={1:'first',2:'second',3:'third',5:'fifth',8:'eighth',9:'ninth',12:'twelfth'},thuTu=n=>TT[n]||(n<20?DV[n]+'th':n%10?CH[Math.floor(n/10)]+'-'+thuTu(n%10):CH[n/10].slice(0,-1)+'ieth');
const THANG=['January','February','March','April','May','June','July','August','September','October','November','December'],hai=n=>String(n).padStart(2,'0'),ngan=n=>n.toLocaleString('en-US');
const teen=()=>so(2)?13+so(7):(3+so(7))*10,doiTeen=n=>n<20?n%10*10:n/10+10;// 13 và 30, 14 và 40
const gio=(h,p)=>`${(h+11)%12+1}:${hai(p)}`;
// Mỗi loại: tên, mẹo, khuôn câu [Anh, Việt], và hàm ra đề {v: hiện, d: đọc, k: các lựa chọn dễ nhầm, n: cách nói tiếng Việt}
export const LOAI={
 teen:['13 hay 30','fifteen, fifty','Số <b>-teen</b> nhấn âm sau và kéo dài: fif-<b>TEEN</b>. Số <b>-ty</b> nhấn âm đầu, đuôi ngắn: <b>FIF</b>-ty.',
  [['The room holds {} people.','Phòng chứa được {} người.'],['The train leaves in {} minutes.','{} phút nữa tàu chạy.'],['We need {} more chairs.','Chúng ta cần thêm {} cái ghế.'],['It is {} miles from here.','Chỗ đó cách đây {} dặm.'],['About {} people applied for the job.','Khoảng {} người nộp đơn.'],['There are {} names on the list.','Trong danh sách có {} tên.'],['She has worked here for {} years.','Cô ấy làm ở đây {} năm rồi.'],['The box weighs {} pounds.','Cái thùng nặng {} pound.']],
  ()=>{const n=teen(),a=n<20?n:n/10+10,b=a+(a<19?1:-1);return{v:n,d:chuSo(n),k:[doiTeen(n),b,b%10*10]}}],
 gio:['Giờ giấc','a quarter to nine','<b>to</b> là còn thiếu, nên lùi một giờ: ten to nine là 8:50. <b>past</b> là đã qua: ten past nine là 9:10. quarter là 15 phút.',
  [['Let\'s meet at {}.','Mình gặp nhau lúc {} nhé.'],['The store closes at {}.','Cửa hàng đóng cửa lúc {}.'],['My flight lands at {}.','Chuyến bay của tôi hạ cánh lúc {}.'],['The meeting was moved to {}.','Cuộc họp dời sang {}.'],['The last bus is at {}.','Chuyến xe buýt cuối lúc {}.'],['Dinner will be served at {}.','Bữa tối dọn ra lúc {}.']],
  ()=>{const h=1+so(12),p=mot([5,10,15,15,20,30,30,40,45,45,50,55]),H=chuSo(h),S=chuSo(h%12+1),q=60-p,ten=x=>x==15?'a quarter':x==5?'five':x==10?'ten':x==20?'twenty':'',noi=so(3);
   const d=p==30?(noi?'half past '+H:H+' thirty'):p<30?(noi?`${ten(p)} past ${H}`:p==5?`${H} oh five`:`${H} ${chuSo(p)}`):(noi?`${ten(q)} to ${S}`:`${H} ${chuSo(p)}`);
   return{v:gio(h,p),d,k:p==30?[gio(h+1,30),gio(h-1,30),gio(h,13)]:noi?[gio(p>30?h+1:h-1,p),gio(p>30?h+1:h-1,q),gio(h,q)]:[gio(h,p==15?50:p==50?15:p==40?14:q),gio(h+1,p),gio(h+1,q)]}}],
 tien:['Giá tiền','eighteen fifty','Người bản xứ hay bỏ chữ dollars và cents: <b>eighteen fifty</b> là $18.50. Nghe đủ hai con số rồi mới chọn.',
  [['That comes to {}.','Tổng cộng là {}.'],['The blue one is {}.','Cái màu xanh giá {}.'],['Lunch was only {}.','Bữa trưa chỉ có {}.'],['Tickets are {} each.','Vé {} một tấm.'],['It used to be {}.','Trước đây giá {}.'],['The repair cost {}.','Tiền sửa hết {}.']],
  ()=>{const a=teen(),c=mot([15,50,14,40,19,90,25,75,99]),D=(x,y)=>`$${x}.${hai(y)}`,x=[13,14,15,16,17,18,19,30,40,50,60,70,80,90].includes(c)?doiTeen(c):c==25?75:c==75?25:95;return{v:D(a,c),d:so(3)?`${chuSo(a)} ${chuSo(c)}`:`${chuSo(a)} dollars and ${chuSo(c)} cents`,k:[D(doiTeen(a),c),D(a,x),D(doiTeen(a),x)]}}],
 ngay:['Ngày tháng','July thirteenth','Ngày đọc bằng số thứ tự: <b>third</b> là 3, <b>thirteenth</b> là 13, <b>thirtieth</b> là 30. Tháng dễ nhầm: June và July, March và May.',
  [['The office will be closed on {}.','Văn phòng đóng cửa vào {}.'],['Your appointment is on {}.','Lịch hẹn của bạn là {}.'],['The sale ends on {}.','Đợt giảm giá hết vào {}.'],['We are moving on {}.','Chúng tôi dọn đi vào {}.'],['Please reply by {}.','Xin trả lời trước {}.']],
  ()=>{const cap=mot([[5,6],[2,4],[8,10],[8,11],[0,5],[2,4],[5,6]]),[t,u]=so(2)?cap:[cap[1],cap[0]],[a,b,c]=tronDay(mot([[13,30,3],[3,13,23],[14,4,24],[15,5,25],[16,6,26],[12,20,2],[21,1,20],[17,7,27],[19,9,29]])),V=(m,n)=>`${THANG[m]} ${n}`;return{v:V(t,a),d:`${THANG[t]} ${thuTu(a)}`,k:[V(t,b),V(u,a),V(t,c)],n:`ngày ${a} tháng ${t+1}`}}],
 dt:['Số điện thoại','five five five, oh one…','Số 0 thường đọc là <b>oh</b>. Đọc nhẩm theo từng nhóm: ba số đầu, rồi bốn số sau.',
  [['You can call us at {}.','Bạn có thể gọi chúng tôi số {}.'],['My number is {}.','Số của tôi là {}.'],['The clinic\'s number is {}.','Số của phòng khám là {}.'],['Please call me back at {}.','Xin gọi lại cho tôi số {}.']],
  // 555-01xx là dải số dành riêng cho ví dụ, không phải số thật của ai
  ()=>{const s=hai(so(100)),[a,b]=s,V=x=>'555-01'+x,doc=x=>[...x].map(c=>c=='0'?'oh':DV[c]).join(' '),k=[...new Set([b+a,a+(+b+5)%10,(+a+5)%10+b,(+a+1)%10+b,a+(+b+4)%10])].filter(x=>x!=s).slice(0,3);return{v:V(s),d:`five five five, ${doc('01'+s)}`,k:k.map(V)}}],
 lon:['Số lớn','two thousand four hundred','Nghe chữ <b>thousand</b> trước để biết số có mấy chữ, rồi mới nghe phần còn lại. <b>twelve hundred</b> là 1,200.',
  [['The hall has {} seats.','Sảnh có {} chỗ ngồi.'],['They sold {} copies.','Họ bán được {} bản.'],['The bridge is {} feet long.','Cây cầu dài {} feet.'],['The town has {} residents.','Thị trấn có {} dân.']],
  ()=>{if(!so(4)){const n=11+so(8);return{v:ngan(n*100),n:ngan(n*100).replace(',','.'),d:chuSo(n)+' hundred',k:[ngan(n*1000),ngan(n*10),ngan((n-10)*100)]}}const a=1+so(9),t=teen(),b=a%9+1,n=so(2)?a*100+t:a*1000+b*100+t,x=n<1000?[a*100+doiTeen(t),a*1000+t,a*1000+doiTeen(t)]:[a*1000+b*100+doiTeen(t),b*1000+a*100+t,b*1000+a*100+doiTeen(t)];return{v:ngan(n),d:chuSo(n),k:x.map(ngan),n:ngan(n).replace(',','.')}}],
 nam:['Năm','nineteen ninety','Năm đọc theo từng cặp số: <b>nineteen | ninety</b> là 1990. Từ 2000 tới 2009 đọc là two thousand and…',
  [['The company was founded in {}.','Công ty thành lập năm {}.'],['This bridge was built in {}.','Cây cầu này xây năm {}.'],['He retired in {}.','Ông ấy nghỉ hưu năm {}.'],['The shop has been here since {}.','Tiệm ở đây từ năm {}.']],
  ()=>{if(!so(4)){const n=1+so(9);return{v:2000+n,d:'two thousand '+(so(2)?'and ':'')+DV[n],k:[2000+n*10,2010+n,1900+n*10]}}const t=teen(),h=so(4)?19:18;return{v:h*100+t,d:`${DV[h]} ${chuSo(t)}`,k:[h*100+doiTeen(t),(37-h)*100+t,(37-h)*100+doiTeen(t)]}}],
 phan:['Phần trăm, phân số','a third, two thirds','<b>a third</b> là 1/3, <b>a quarter</b> là 1/4, <b>three quarters</b> là 3/4. Số phần trăm vẫn dính bẫy fifteen và fifty.',
  [['Sales went up by {}.','Doanh số tăng {}.'],['About {} of the staff work from home.','Khoảng {} nhân viên làm việc ở nhà.'],['We have finished {} of the work.','Chúng tôi xong {} công việc.'],['It uses {} less water.','Nó dùng ít nước hơn {}.']],
  ()=>{if(so(2)){const n=teen(),a=n<20?n:n/10+10,b=a+(a<19?1:-1);return{v:n+'%',d:chuSo(n)+' percent',k:[doiTeen(n)+'%',b+'%',b%10*10+'%']}}const P=[['1/3','a third'],['2/3','two thirds'],['1/4','a quarter'],['3/4','three quarters'],['1/2','half']],i=so(5);return{v:P[i][0],d:P[i][1],k:P.filter((_,j)=>j!=i).map(x=>x[0]).sort(()=>Math.random()-.5).slice(0,3)}}]};
function tronDay(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=so(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
export function raDe(l){const[,,,K,f]=LOAI[l],r=f(),v=String(r.v),k=[...new Set(r.k.map(String))].filter(x=>x!=v).slice(0,3),[a,b]=mot(K);return{l,v,o:tronDay([v,...k]),en:a,vi:b.replace('{}',r.n||v),doc:a.replace('{}',r.d),d:r.d}}

export function luyenTai(c){const{$,e,ic,K,bang,bao,tieng,dung,noi}=c;let CAP=null,SO=null;
const nap=async(f='tai')=>{const r=await fetch(`data/${f}.json`);if(!r.ok)throw Error(f);return r.json()};
const soTai=()=>K.kho.d.tai,ghi=(k,d)=>{const o=soTai()[k]||[0,0];soTai()[k]=[o[0]+(d?1:0),o[1]+1];K.viec('tai');K.nhip();K.luu()};
const tong=f=>Object.entries(soTai()).filter(([k])=>f(k)).reduce((s,[,o])=>[s[0]+o[0],s[1]+o[1]],[0,0]);
const chuDem=([d,t],khong)=>t?`đúng ${d}/${t} lần`:khong;
/* ---------- giọng ---------- */
const GIONG=['W:us','M:us','W:uk','M:uk'];let ma=0;
// am: [tệp, đoạn thứ mấy] của câu đã thu sẵn
function doc(chu,v,nhanh=1,am){if(am&&c.coThu(am[0])){ma++;return nhanh<1?c.docCham([...am,chu]):c.phat(...am,chu)}dung();const m=++ma,S=window.speechSynthesis;if(!S)return bao('Máy này không có giọng đọc.');noi(true);let h=0,xong=false,bd=false;const ket=()=>{if(xong)return;xong=true;clearTimeout(h);noi(false)};const u=doc.u=docLen(chu,v,nhanh);
  u.onstart=()=>{bd=true};u.onend=ket;u.onerror=ket;h=setTimeout(()=>{if(m==ma&&!bd)bao('Chưa nghe thấy tiếng? Kiểm tra âm lượng, hoặc tải thêm giọng tiếng Anh cho máy.');ket()},7000);S.speak(u)}
const loa=(chu,v,ten,am)=>`<button class="loa t" data-a="tainoi" data-c="${e(chu)}" data-v="${v}" data-m="${am||''}" aria-label="${e(ten)}">${ic('loa')}</button>`;
/* ---------- trang chọn ---------- */
async function ve(){const h=location.hash;try{CAP??=await nap()}catch(x){return bao('Chưa mở được phần này. Kiểm tra mạng rồi thử lại.')}if(location.hash!=h)return;c.dat(null);
  const ts=tong(k=>LOAI[k]),tc=tong(k=>/^c\d/.test(k)),hay=CAP.map((x,i)=>[i,soTai()['c'+i]]).filter(([,o])=>o&&o[1]>o[0]).sort((a,b)=>b[1][1]-b[1][0]-(a[1][1]-a[1][0])).slice(0,8);
  bang('Luyện tai',`<p class="luat" id="taikg" hidden>Máy chưa có giọng đọc tiếng Anh nên phần này có thể không ra tiếng.</p><section class="phan"><h2>Số và giờ<small>${chuDem(ts,'chưa luyện')}</small></h2><p>Nghe một câu có số, chọn đúng con số vừa nghe. Part 3 và 4 hay hỏi giờ, giá và ngày.</p><button class="nut" style="width:100%" data-a="tailam" data-k="so">Luyện 10 câu trộn</button>
  ${Object.entries(LOAI).map(([k,x])=>`<button class="hang" data-a="tailam" data-k="${k}"><span>${x[0]}<small>${soTai()[k]?chuDem(soTai()[k]):`<span lang="en">${x[1]}</span>`}</small></span>${ic('phat')}</button>`).join('')}</section>
  <section class="phan"><h2>Từ nghe giống nhau<small>${chuDem(tc,CAP.length+' nhóm')}</small></h2><p><span lang="en">walk</span> hay <span lang="en">work</span>, <span lang="en">copy</span> hay <span lang="en">coffee</span>. Câu nào đặt từ nào vào cũng hợp nghĩa, nên phải nghe thật kỹ. Đây là bẫy quen của Part 1 và Part 2.</p><button class="nut" style="width:100%" data-a="tailam" data-k="cap">Luyện 10 câu</button>
  ${hay.length?`<h3>Hay nghe nhầm</h3><ul class="dstu">${hay.map(([i,o])=>`<li><div><b lang="en">${CAP[i][2].map(x=>e(x[0])).join(', ')}</b><br><small>nhầm ${o[1]-o[0]} trên ${o[1]} lần. ${e(CAP[i][3])}</small></div></li>`).join('')}</ul>`:''}</section>`,{lui:'nghe'});
  // danh sách giọng của máy thường tới trễ, chờ một lát rồi mới dám nói là thiếu giọng
  coGiong();setTimeout(()=>{const n=$('#taikg');if(n&&!c.coThu('so-0')&&!coGiong())n.hidden=false},2500)}
/* ---------- lượt luyện ---------- */
const cho=(ten,n,moi)=>[ten+'-'+Math.floor(n/moi),n%moi],amCap=(i,j)=>cho('cap',CAP.slice(0,i).reduce((s,x)=>s+x[2].length,0)+j,16);
const deSo=l=>{const L=SO.map((x,i)=>i).filter(i=>SO[i][0]==l),i=mot(L),[,k,v,d,sai,vi]=SO[i],en=LOAI[l][3][k][0];return{l,v,o:tronDay([v,...sai]),en,vi,doc:en.replace('{}',d),d,am:cho('so',i,20)}};
const deCap=i=>{const[en,vi,T,meo]=CAP[i],j=so(T.length);return{i,am:amCap(i,j),l:'c'+i,v:T[j][0],o:tronDay(T.map(x=>x[0])),en,doc:en.replace('___',T[j][0]),meo,T,vi:vi.replace('___',T[j][1])}};
// nhóm hay nhầm trước, rồi nhóm chưa gặp, sau cùng là nhóm đã nghe đúng
const chonCap=()=>{const bac=i=>{const o=soTai()['c'+i];return!o?1:o[0]*2<=o[1]?0:o[0]<o[1]?1.5:2+o[1]};return tronDay(CAP.map((_,i)=>i)).sort((a,b)=>bac(a)-bac(b)).slice(0,MOI)};
let luotLam=0;
async function lam(k){const h=location.hash,l=++luotLam;if(k=='cap')try{CAP??=await nap()}catch(x){return bao('Chưa mở được phần này. Kiểm tra mạng rồi thử lại.')}else try{SO??=await nap('so-noi')}catch(x){}if(location.hash!=h||l!=luotLam)return;
  const L=Object.keys(LOAI),co=new Set(),ds=[];if(k=='cap')ds.push(...tronDay(chonCap()).map(deCap));else{const th=tronDay([...L,...L]);for(let i=0,g=0;ds.length<MOI&&g<200;g++){const q=(SO?deSo:raDe)(k=='so'?th[i%th.length]:k);if(co.has(q.v)||q.o.length<3)continue;co.add(q.v);ds.push(q);i++}}
  for(const q of ds)q.g=mot(GIONG);c.dat({loai:'tai',k,ds,n:0,dung:0,kq:null,sai:[]});veCau();nghe()}
const P=()=>{const v=c.V();return v?.loai=='tai'?v:null};
const nghe=(cham)=>{const p=P(),q=p?.ds[p.n];if(!q)return;doc(q.doc,q.g,cham?.7:1,q.am);const s=p.ds[p.n+1]?.am;if(s)setTimeout(()=>c.napTruoc(s[0]),1500)};
const dien=(q,v)=>e(q.en).replace(/\{\}|___/,`<b>${e(v)}</b>`);
function veCau(){const p=P(),q=p.ds[p.n],xong=p.kq!=null,d=q.o[p.kq]==q.v,cap=!!q.T,pc=Math.round(p.n/p.ds.length*100);
  bang(`${cap?'Nghe từ':LOAI[q.l][0]}<small>Câu ${p.n+1} trên ${p.ds.length}</small>`,`<div class="nghe2"><button class="loa to" data-a="tainghe" data-n="0">${ic('loa')}Nghe lại</button><button class="loa to" data-a="tainghe" data-n="1">${ic('loa')}Nghe chậm</button></div>
  <div class="vd" style="border:0;margin:0 0 12px;padding:0"><p class="cau" lang="en">${xong?dien(q,q.v):e(q.en).replace(/\{\}|___/,'<span class="trong">&nbsp;</span>')}${xong?`<small lang="vi">${e(q.vi)}</small>`:''}</p></div>
  <div class="lc${cap?'':' hai'}">${q.o.map((x,n)=>`<button data-a="taichon" data-i="${n}"${xong?' disabled':''} class="${xong?x==q.v?'d':p.kq==n?'s':'':''}"><span class="k">${n+1}</span><span lang="en">${e(x)}</span></button>`).join('')}</div>
  ${xong?cap?`<h3 class="nho">Nghe lần lượt để so</h3><ul class="dstu">${q.T.map(([t,vi],j)=>`<li><div><b lang="en">${e(t)}</b><br><small>${e(vi)}</small></div>${loa(q.en.replace('___',t),q.g,'Nghe câu có từ '+t,amCap(q.i,j))}</li>`).join('')}</ul>`:`<p class="mo" style="margin-top:14px">Máy đọc là: <b lang="en">${e(q.d)}</b></p>`:''}`,
  {lam:1,lui:'luyen-tai',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,chan:xong?`<div class="chan ${d?'d':'s'}"><b class="kq">${ic(d?'dungr':'sair')}${d?'Đúng':'Chưa đúng'}</b><div class="gt">${cap?e(q.meo):LOAI[q.l][2]}</div><button class="nut" data-a="taitiep">${p.n+1<p.ds.length?'Tiếp tục':'Xem kết quả'}</button></div>`:''});
  $(xong?'.chan .nut':'.than')?.focus({preventScroll:true})}
function chon(i){const p=P(),q=p?.ds[p.n];if(!q||p.kq!=null)return;p.kq=i;const d=q.o[i]==q.v;ghi(q.l,d);if(d)p.dung++;else p.sai.push([q,q.o[i]]);dung();d?tieng.dung():tieng.sai();veCau()}
function tiep(){const p=P();if(!p||p.kq==null)return;if(++p.n>=p.ds.length)return het();p.kq=null;veCau();nghe()}
function het(){const p=P();dung();c.vui();const n=p.ds.length;bang('Luyện tai',`<h2>Nghe đúng ${p.dung} trên ${n} câu</h2>${p.sai.length?`<p>Bấm loa nghe lại từng câu đã nhầm.</p><ul class="dstu">${p.sai.map(([q,s])=>`<li><div><span lang="en">${dien(q,q.v)}</span><br><small>em chọn <span lang="en">${e(s)}</span></small></div>${loa(q.doc,q.g,'Nghe lại câu này',q.am)}</li>`).join('')}</ul>`:'<p>Không nhầm câu nào.</p>'}`,{lui:'luyen-tai',chan:`<div class="chan hai"><button class="nut" data-a="tailam" data-k="${p.k}">Thêm 10 câu</button><a class="nut p" href="#luyen-tai">Chọn phần khác</a></div>`});c.dat(null)}
// trang Nghe: đã luyện được bao nhiêu
const nhan=()=>{const[d,t]=tong(k=>k[0]!='y');return t?`số, giờ, giá và từ nghe giống nhau, đúng ${Math.round(d/t*100)}%`:'fifteen hay fifty, walk hay work: số, giờ, giá và từ nghe giống nhau'};
return{ve,nhan,roi:()=>{ma++},HD:{tailam:n=>lam(n.dataset.k),taichon:n=>chon(+n.dataset.i),taitiep:tiep,tainghe:n=>nghe(+n.dataset.n),tainoi:n=>{const m=n.dataset.m.split(',');doc(n.dataset.c,n.dataset.v,1,m[1]&&[m[0],+m[1]])}}}}
