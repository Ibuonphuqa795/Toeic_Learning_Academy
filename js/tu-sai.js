// Từ trong câu sai: gom những từ có trong kho từ vựng mà chưa học, lấy từ đúng các câu đã làm sai, rồi đưa vào lịch ôn.
const MOI=20,DE=[169,178];// mỗi lượt 20 từ; các chủ đề từ nền tảng (company, open, after…) quá dễ nên bỏ qua
export function tuSai(c){const{$,e,ic,K,bang,bao,w,giong,loaT,kho7}=c;let nay=null;
// chữ cần đọc của một câu kèm độ quan trọng: câu hỏi và lựa chọn 3 điểm, bài nghe hoặc bài đọc 1 điểm
const chuCau=(p,d,j)=>p==1?d.o.map(o=>[o[0],3]):p==2?[[d.q[0],3],...d.o.map(o=>[o[0],3])]:p==5?[[d.cau.replace('___',d.o[0]),3],...d.o.map(o=>[o,3])]:p==6?d.q[j][0].map(o=>[o,3]):[[d.q[j][0],3],...d.q[j][1].map(o=>[o,3])];
const chuBai=(p,d)=>p==3||p==4?d.l.map(l=>l[1]):p==6?d.doan.map(x=>x[0]):p==7?d.bai.flatMap(b=>(b.doan||[]).map(x=>x[0])):[];
// ds: các câu sai {p,d,j,so}; so là số câu trong đề, không có thì thôi
function gom(ds){const m=new Map(),bai=new Set(),ghi=(chu,diem,x)=>{for(const[b,i]of c.tim(chu)){if(K.daHoc(b,i)||b>=DE[0]&&b<=DE[1])continue;const k=b+'.'+i,o=m.get(k)||{b,i,d:0,cau:new Set()};o.d+=diem;o.cau.add(x.so||x.d.id+'.'+x.j);m.set(k,o)}};
  for(const x of ds){for(const[t,d]of chuCau(x.p,x.d,x.j))ghi(t,d,x);if(!bai.has(x.d.id)){bai.add(x.d.id);for(const t of chuBai(x.p,x.d))ghi(t,1,x)}}
  return[...m.values()].sort((a,b)=>b.cau.size-a.cau.size||b.d-a.d||a.b-b.b||a.i-b.i)}
const soSai=()=>{const m=new Map();for(let p=1;p<8;p++)for(const d of kho7(p))m.set(d.id,[p,d]);return K.saiHan().flatMap(({id})=>{const[a,j]=id.split('.'),x=m.get(a);return x?[{p:x[0],d:x[1],j:+j||0}]:[]})};
const nguon=n=>n?c.saiDe(n):soSai();
const dem=n=>gom(nguon(n)).length;
const nut=n=>{const t=dem(n);return t?`<a class="hang" href="#tu-sai${n?'-de-'+n:''}"><span>Từ trong câu sai<small>${t} từ chưa học, xem nghĩa rồi đưa vào lịch ôn</small></span>${ic('tu')}</a>`:''};
const lui=()=>nay.n?'xem-de-'+nay.n:'cau-sai',chan=()=>{const t=nay.ds.length;return t?`<div class="chan"><button class="nut" data-a="tsthem">Đưa ${t} từ vào lịch ôn</button></div>`:`<div class="chan"><a class="nut" href="#${lui()}">Xong</a></div>`};
function ve(n){c.dat(null);const het=gom(nguon(n));nay={n,ds:het.slice(0,MOI),con:Math.max(0,het.length-MOI)};
  if(!het.length)return bang('Từ trong câu sai',`<p>${n?'Từ trong các câu sai của đề này đều đã học.':'Chưa có từ nào. Làm sai câu nào thì từ chưa học trong câu đó sẽ hiện ở đây.'}</p>`,{lui:lui(),chan:chan()});
  bang(`Từ trong câu sai<small>${n?`Đề ${n}, `:''}${het.length} từ chưa học</small>`,`<p class="luat">Sai vì không hiểu từ thì học đúng những từ này trước. Từ gặp ở nhiều câu sai đứng đầu. Từ nào biết rồi thì bấm <b>Đã biết</b>.</p>
  <ul class="dstu tsai">${nay.ds.map(o=>{const x=w(o.b,o.i),so=[...o.cau].filter(s=>typeof s=='number').sort((a,b)=>a-b);return`<li data-t="${o.b}.${o.i}">${loaT(o.b,o.i,giong(),'Nghe '+x.en)}<div><b lang="en">${e(x.en)}</b> <span class="ipa">/${e(giong()?x.uk:x.us)}/</span><br>${e(x.vi)}<br><small>${so.length?`câu ${so.slice(0,4).join(', ')}${so.length>4?` và ${so.length-4} câu nữa`:''}`:`gặp trong ${o.cau.size} câu sai`}</small></div><button class="nut p n" data-a="tsbiet" data-b="${o.b}" data-i="${o.i}" aria-label="Đã biết từ ${e(x.en)}">Đã biết</button></li>`}).join('')}</ul>${nay.con?`<p class="mo">Còn ${nay.con} từ nữa, học xong 20 từ này rồi xem tiếp.</p>`:''}`,{lui:lui(),chan:chan()})}
const HD={tsbiet:n=>{const b=+n.dataset.b,i=+n.dataset.i,li=n.closest('li'),sau=li.nextElementSibling||li.previousElementSibling;K.loc(b,i,true);c.tienToa(b);nay.ds=nay.ds.filter(o=>o.b!=b||o.i!=i);li.remove();$('.bang .chan').outerHTML=chan();($('[data-a=tsbiet]',sau||undefined)||$('.chan .nut'))?.focus({preventScroll:true});if(!nay.ds.length&&nay.con)ve(nay.n)},
  tsthem:()=>{const ds=nay.ds,n=nay.n;ds.forEach(({b,i})=>K.them(b,i));c.vui();const con=dem(n);bao(`${ds.length} từ sẽ được hỏi từ ngày mai`);
    bang('Từ trong câu sai',`<h2>Đã thêm ${ds.length} từ</h2><p>Từ ngày mai, các từ này nằm trong phần Ôn từ của trang Hôm nay.${con?` Còn ${con} từ chưa học, nên để hôm khác cho đỡ dồn.`:''}</p>`,{lui:lui(),chan:`<div class="chan hai"><a class="nut" href="#${lui()}">Xong</a>${con?'<button class="nut p" data-a="tsnua">Xem thêm từ</button>':''}</div>`})},tsnua:()=>ve(nay.n)};
return{ve,nut,HD}}
