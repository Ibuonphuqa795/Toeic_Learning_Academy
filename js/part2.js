// Part 2 theo loại câu hỏi: xếp mọi câu Part 2 vào chín loại, rồi luyện 10 câu một loại kèm quy tắc và bẫy của loại đó.
export const LOAI=[
  {k:'ai',ten:'Who, Whose',vd:'Who has the key?',luat:'Chờ nghe <b>tên người, chức danh, phòng ban</b>. Loại câu nói giờ giấc và nơi chốn. "I thought you were" hay "They haven\'t announced it" vẫn đúng.'},
  {k:'khinao',ten:'When, How long, How often',vd:'When will it be ready?',luat:'Phân biệt ba thứ: <b>When</b> hỏi mốc, <b>How long</b> hỏi khoảng, <b>How often</b> hỏi số lần. Đáp án có thể chỉ chỗ xem: "There\'s a timetable over there".'},
  {k:'odau',ten:'Where',vd:'Where should I put this?',luat:'Chờ nghe <b>in, on, at, next to, behind</b>. Where và When nghe rất giống nhau, câu trả lời giờ giấc thường được đặt làm bẫy.'},
  {k:'gi',ten:'What, Which',vd:'Which train goes to the airport?',luat:'Nghe <b>từ đứng ngay sau</b> What hoặc Which: what kind, which floor, what color. Câu Which hay được trả lời bằng <b>The one…</b>'},
  {k:'saothenao',ten:'Why, How',vd:'Why is the door locked?',luat:'Đáp án câu <b>Why</b> thường không có chữ because, chỉ nêu thẳng lý do. Với <b>How</b>, nghe từ kế tiếp: how much, how many, how far.'},
  {k:'cokhong',ten:'Yes/No và câu hỏi đuôi',vd:'You speak French, don\'t you?',luat:'Đáp án đúng thường <b>bỏ luôn Yes, No</b> và nói thẳng sự việc. Câu phủ định như "Isn\'t it open?" thì trả lời y như câu "Is it open?".'},
  {k:'chon',ten:'Câu hỏi chọn A hay B',vd:'Do you want tea or coffee?',luat:'Nghe thấy <b>or</b> thì loại Yes và No. Đáp án là một trong hai, <b>either, both</b>, hoặc một câu ngụ ý chọn bên nào.'},
  {k:'denghi',ten:'Nhờ, mời, gợi ý',vd:'Why don\'t we share a taxi?',luat:'<b>Why don\'t we, How about, Could you</b> không hỏi lý do hay khả năng, mà rủ hoặc nhờ. Loại câu bắt đầu bằng Because. "Would you mind…?" mà đáp <b>Not at all</b> là đồng ý.'},
  {k:'ke',ten:'Câu kể',vd:'The heater isn\'t working.',luat:'Không có từ để hỏi nên phải hiểu cả câu. Đáp án là <b>lời đáp tự nhiên</b>: gợi ý cách giải quyết, hỏi thêm, cảm ơn hoặc đồng tình.'}];
// xếp loại một câu theo mấy từ đầu
export function loaiHoi(cau){const s=cau.toLowerCase().replace(/[’‘]/g,"'").trim(),a=s.match(/[a-z]+/)?.[0];
  if(/^(let's|please|why don't (you|we)|how about|what about|would you (like|mind|be able)|shall i|(can|could) (you|i|we)|would it be possible|do you want me|do you mind)\b/.test(s)&&!/ or /.test(s))return'denghi';
  if(!s.endsWith('?'))return'ke';
  if(/^(when|how (long|soon|often|late|early)|what time|what day)\b/.test(s))return'khinao';
  if(['who','whose','whom'].includes(a))return'ai';if(a=='where')return'odau';if(a=='why'||a=='how')return'saothenao';if(a=='what'||a=='which')return'gi';
  return/ or /.test(s)?'chon':'cokhong'}

// Mỗi đáp án sai của Part 2 là một kiểu bẫy. Kiểu nào thì đọc ra từ lời giải thích của đáp án đó.
export const BAY=[
  {k:'am',ten:'Từ nghe na ná',vd:'copier và coffee, walk và work',luat:'Nghe được một âm quen là tay muốn chọn ngay. Chờ <b>nghe hết câu</b>. Đáp án đúng rất ít khi có từ nghe giống từ trong câu hỏi.'},
  {k:'lap',ten:'Lặp lại từ trong câu hỏi',vd:'hỏi “leave the keys”, đáp “I left at six”',luat:'Đề cố tình nhắc lại một từ vừa nghe, có khi với <b>nghĩa khác</b>. Thấy từ lặp lại thì nghi ngờ trước, rồi mới xét nghĩa cả câu.'},
  {k:'khac',ten:'Trả lời cho câu hỏi khác',vd:'hỏi Where, đáp “At nine thirty”',luat:'Giữ <b>từ để hỏi</b> trong đầu cho tới hết câu C. Đọc thầm “where, where” khi nghe ba lựa chọn, câu nào chỉ giờ hay lý do thì loại.'},
  {k:'chude',ten:'Cùng chủ đề nhưng lạc ý',vd:'hỏi về bác sĩ, đáp “Take two pills”',luat:'Hợp chủ đề chưa phải là trả lời. Tự hỏi: <b>nếu ai đó đáp vậy, mình đã biết điều mình hỏi chưa?</b>'},
  {k:'yn',ten:'Yes, No đặt sai chỗ',vd:'hỏi When, đáp “Yes, on Monday”',luat:'Câu mở đầu bằng <b>Who, What, When, Where, Why, How, Which</b> và câu có <b>or</b> thì loại ngay lựa chọn bắt đầu bằng Yes hoặc No.'},
  {k:'vong',ten:'Bỏ lỡ câu trả lời vòng',vd:'hỏi “Is Tom here?”, đáp “His car is outside”',luat:'Đề mới rất hay có đáp án <b>không trả lời thẳng</b>: nói lý do, hỏi ngược lại, hoặc chỉ chỗ xem. Hai câu kia sai rõ thì chọn câu nghe lạ còn lại.'}];
const VONG=/gián tiếp|khéo|ngụ ý|đính chính|tức là|chỉ chỗ|hỏi (lại|ngược)/i;
export function kieuBay(t){let g=1e9,k='chude';for(const[a,m]of[['yn',/không( bao giờ)? (được )?(trả lời|đáp)( bằng)? "?(Yes|No)\b|Yes\/No/i],['khac',/^trả lời |trả lời (cho|câu) |dành cho/i],['am',/(^|[ ,])âm(?! nhạc| thanh)[ :,]|nghe (gần )?giống|^Bẫy:? [a-z' -]+ và [a-z' -]+/i],['lap',/lặp|Bẫy từ|hai nghĩa|nghĩa khác|một từ|Bẫy nghĩa|([a-z]+) là .*\1 là/i]]){const i=t.search(m);if(i>=0&&i<g){g=i;k=a}}return k}
// các kiểu bẫy có trong một câu, kể cả đáp án đúng nói vòng
export const bayCua=x=>new Set([...x.o.flatMap((o,i)=>i==x.a?[]:[kieuBay(o[2])]),...VONG.test(x.o[x.a][2])?['vong']:[]]);

export function part2(c){const{e,ic,K,bang,tron,kho7,mo,dungCau}=c;const MOI=10,DU=5;
const bai=k=>kho7(2).filter(d=>mo(d)&&d.hoi==k),ten=k=>LOAI.find(x=>x.k==k).ten;
const dem=k=>{const ds=bai(k);let d=0,t=0;for(const x of ds){const o=K.kho.d.cau[x.id];if(o){t++;d+=o.d?1:0}}return{k,d,t,n:ds.length}};
const yeu=()=>LOAI.map(x=>dem(x.k)).filter(x=>x.t>=DU&&x.d<x.t).sort((a,b)=>a.d/a.t-b.d/b.t)[0];
// danh sách chín loại trên trang Nghe
const nut=()=>{const y=yeu();return`<div class="nutnhom"><button class="nut n" data-a="p2" data-l="">Trộn 10 câu</button></div>${nutBay()}${y?`<p class="mo">Loại đang sai nhiều nhất: <b>${ten(y.k)}</b>.</p>`:''}`},loai=()=>LOAI.map(x=>{const o=dem(x.k);return`<button class="hang" data-a="p2" data-l="${x.k}"><span>${e(x.ten)}<small>đúng ${o.d}/${o.n} câu</small></span>${ic('phat')}</button>`}).join('');
// lần sai gần nhất chọn đáp án nào: lấy trong sổ, bài thi cũ chưa ghi thì lấy từ phiếu trả lời của đề
const chonSai=x=>{const o=K.kho.d.cau[x.id];if(!o)return-1;if(o.c!=null)return o.c;const tl=!o.d&&x.de&&K.kho.d.de[x.de]?.kq?.tl;return tl?'ABC'.indexOf(tl[5+x.id.split('-')[1]%1000]):-1};
const bayDinh=(x,i)=>i<0||i==x.a||!x.o[i]?[]:[kieuBay(x.o[i][2]),...VONG.test(x.o[x.a][2])?['vong']:[]];
// m: số câu dính, n: số câu đã làm có kiểu bẫy đó. Xếp theo tỉ lệ, vì kiểu nào đề hay dùng thì đếm số câu lúc nào cũng nhiều
const demBay=()=>{const m={},n={};for(const x of BAY)m[x.k]=n[x.k]=0;let t=0;for(const x of kho7(2)){if(!K.kho.d.cau[x.id])continue;for(const k of bayCua(x))n[k]++;const ds=bayDinh(x,chonSai(x));if(ds.length)t++;for(const k of ds)m[k]++}return{m,n,t}};
const tenBay=k=>BAY.find(x=>x.k==k).ten,thap=k=>{const s=tenBay(k);return k=='yn'?s:s[0].toLowerCase()+s.slice(1)},tiLe=(o,k)=>o.n[k]?o.m[k]/o.n[k]:0;
const xepBay=o=>BAY.filter(x=>x.k!='vong').sort((a,b)=>tiLe(o,b.k)-tiLe(o,a.k)||o.m[b.k]-o.m[a.k]);
const nutBay=()=>{const o=demBay();return`<a class="hang" href="#bay"><span>Bẫy hay dính<small>${o.t>=3?`nhiều nhất: ${e(thap(xepBay(o)[0].k))}`:'sáu kiểu bẫy của Part 2 và cách tránh'}</small></span>${ic('phat')}</a>`};
const veBay=()=>{const o=demBay(),co=o.t>=3,ds=co?[...xepBay(o),BAY.at(-1)]:BAY,lon=Math.max(.01,...xepBay(o).map(x=>tiLe(o,x.k)));
  bang('Bẫy hay dính',`<p>${co?`Đã chọn sai ${o.t} câu Part 2. Dưới đây là mỗi kiểu bẫy đã dính mấy lần, trên số câu đã làm có bẫy đó.`:'Mỗi đáp án sai của Part 2 là một kiểu bẫy. Làm sai vài câu thì trang này sẽ cho biết kiểu nào hay dính nhất.'}</p>${co?`<div class="thanh tltheo">${ds.slice(0,5).map((x,i)=>`<span>${e(x.ten)}</span><i class="${i?'':'cham'}"><u style="width:${Math.round(tiLe(o,x.k)/lon*100)}%"></u></i><span>${o.m[x.k]}/${o.n[x.k]}</span>`).join('')}</div>${o.m.vong?`<p>Trong các câu sai đó, ${o.m.vong} câu có đáp án đúng là <b>câu trả lời vòng</b>, không đáp thẳng vào câu hỏi.</p>`:''}`:''}${ds.map(x=>{const n=kho7(2).filter(d=>mo(d)&&bayCua(d).has(x.k)).length;return`<section class="phan"><h2 class="cach">${e(x.ten)}</h2><p class="mo">Ví dụ: ${e(x.vd)}.</p><p class="luat">${x.luat}</p><div class="nutnhom"><button class="nut n" data-a="p2bay" data-l="${x.k}"${n?'':' disabled'}>Luyện ${Math.min(MOI,n)} câu có bẫy này</button></div></section>`}).join('')}`,{lui:'nghe'})};
const chayBay=k=>{const ds=tron(kho7(2).filter(d=>mo(d)&&bayCua(d).has(k))).map(d=>({p:2,d,b:bac(d)-(bayDinh(d,chonSai(d)).includes(k)&&K.kho.d.cau[d.id]?.k?.5:0),n:lan(d)})).sort((a,b)=>a.b-b.b||a.n-b.n).slice(0,MOI);if(ds.length)c.moLuot(ds,{m:P2,hoi:'',bay:k,lui:'bay'})};
// dòng nhắc kiểu bẫy ngay dưới một câu vừa chọn sai
const nhacBay=(d,i)=>{const ds=bayDinh(d,i);return ds.length?`<p class="mo">Kiểu bẫy: <a href="#bay">${ds.map(k=>e(thap(k))).join('</a>, <a href="#bay">')}</a></p>`:''};
// câu sai đã tới hạn, câu chưa làm, câu sai chưa tới hạn, rồi câu đúng lâu nhất
const bac=x=>{const o=K.kho.d.cau[x.id];return!o?1:o.k&&o.h<=K.homNay()?0:o.k?2:3},lan=x=>K.kho.d.cau[x.id]?.n||0;
const chay=k=>{const ds=tron(k?bai(k):kho7(2).filter(mo)).map(d=>({p:2,d,b:bac(d),n:lan(d)})).sort((a,b)=>a.b-b.b||a.n-b.n).slice(0,MOI);if(ds.length)c.moLuot(ds,{m:P2,hoi:k,lui:'nghe'})};
const nhan=P=>`${P.yeu.bay?e(tenBay(P.yeu.bay)):P.yeu.hoi?e(ten(P.yeu.hoi)):'Trộn các loại'}, câu ${P.n+1} trên ${P.bo.length}`;
// luyện một loại thì nhắc quy tắc ở câu đầu; lượt trộn thì không nói trước là loại nào
const nhac=P=>{const x=P.yeu.bay?!P.n&&BAY.find(x=>x.k==P.yeu.bay):P.yeu.hoi&&!P.n&&LOAI.find(x=>x.k==P.yeu.hoi);return x?`<p class="luat">${x.luat}</p>`:''};
function het(P){const y=P.yeu.bay,k=P.yeu.hoi,sai=P.bo.filter(B=>!dungCau(B.qs[0])),d=P.bo.length-sai.length,ds=y?[]:k?[k]:[...new Set(sai.map(B=>B.d.hoi))];c.vui();
  bang('Part 2',`<h2>Đúng ${d} trên ${P.bo.length} câu</h2>${sai.length?`<p>${y?`Trong đó ${sai.filter(B=>bayDinh(B.d,B.qs[0].c??-1).includes(y)).length} câu dính đúng kiểu “${e(thap(y))}”. `:''}Câu sai đã vào sổ, ngày mai hỏi lại.</p>`:'<p>Không sai câu nào.</p>'}${y?`<p class="luat">${BAY.find(x=>x.k==y).luat}</p>`:''}${sai.length||k?ds.map(k=>{const x=LOAI.find(x=>x.k==k);return`<h3>${e(x.ten)}</h3><p class="luat">${x.luat}</p>`}).join(''):''}${sai.length?`<h3>Câu cần nhớ</h3><ul class="dstu">${sai.map(({d:x})=>`<li><div><span lang="en">${e(x.q[0])}</span><br><b lang="en">${e(x.o[x.a][0])}</b><br><small>${e(x.o[x.a][2])}</small>${c.LD.hang(x.id)}</div></li>`).join('')}</ul>`:''}`,
  {lui:y?'bay':'nghe',chan:`<div class="chan hai"><button class="nut" data-a="${y?'p2bay':'p2'}" data-l="${y||k}">Thêm 10 câu</button><a class="nut p" href="#${y?'bay':'nghe'}">Danh sách</a></div>`})}
// bẫy dính nhiều nhất trong phần Part 2 của một đề đã nộp
const theoDe=bo=>{const m=Object.fromEntries(BAY.map(x=>[x.k,0]));let t=0;for(const B of bo)if(B.p==2){const ds=bayDinh(B.d,B.qs[0].c??-1);if(ds.length)t++;for(const k of ds)m[k]++}const ds=BAY.filter(x=>m[x.k]).sort((a,b)=>m[b.k]-m[a.k]).slice(0,3);return t>1?`<h3>Bẫy Part 2 dính nhiều nhất</h3><p>${ds.map(x=>`${e(x.ten)}: <b>${m[x.k]} câu</b>`).join('<br>')}</p><p><a href="#bay">Cách tránh và luyện thêm</a></p>`:''};
const P2={nut,loai,nhan,nhac,het,veBay,nhacBay,theoDe,HD:{p2:n=>chay(n.dataset.l),p2bay:n=>chayBay(n.dataset.l)}};return P2}
