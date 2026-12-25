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

export function part2(c){const{e,ic,K,bang,tron,kho7,mo,dungCau}=c;const MOI=10,DU=5;
const bai=k=>kho7(2).filter(d=>mo(d)&&d.hoi==k),ten=k=>LOAI.find(x=>x.k==k).ten;
const dem=k=>{const ds=bai(k);let d=0,t=0;for(const x of ds){const o=K.kho.d.cau[x.id];if(o){t++;d+=o.d?1:0}}return{k,d,t,n:ds.length}};
const yeu=()=>LOAI.map(x=>dem(x.k)).filter(x=>x.t>=DU&&x.d<x.t).sort((a,b)=>a.d/a.t-b.d/b.t)[0];
// danh sách chín loại trên trang Nghe
const khung=()=>{const y=yeu();return`<div class="nutnhom"><button class="nut n" data-a="p2" data-l="">Trộn 10 câu</button></div>${y?`<p class="mo">Loại đang sai nhiều nhất: <b>${ten(y.k)}</b>.</p>`:''}`+LOAI.map(x=>{const o=dem(x.k);return`<button class="hang" data-a="p2" data-l="${x.k}"><span>${e(x.ten)}<small>đúng ${o.d}/${o.n} câu</small></span>${ic('phat')}</button>`}).join('')};
// câu sai đã tới hạn, câu chưa làm, câu sai chưa tới hạn, rồi câu đúng lâu nhất
const bac=x=>{const o=K.kho.d.cau[x.id];return!o?1:o.k&&o.h<=K.homNay()?0:o.k?2:3},lan=x=>K.kho.d.cau[x.id]?.n||0;
const chay=k=>{const ds=tron(k?bai(k):kho7(2).filter(mo)).map(d=>({p:2,d,b:bac(d),n:lan(d)})).sort((a,b)=>a.b-b.b||a.n-b.n).slice(0,MOI);if(ds.length)c.moLuot(ds,{m:P2,hoi:k,lui:'nghe'})};
const nhan=P=>`${P.yeu.hoi?e(ten(P.yeu.hoi)):'Trộn các loại'}, câu ${P.n+1} trên ${P.bo.length}`;
// luyện một loại thì nhắc quy tắc ở câu đầu; lượt trộn thì không nói trước là loại nào
const nhac=P=>{const x=P.yeu.hoi&&!P.n&&LOAI.find(x=>x.k==P.yeu.hoi);return x?`<p class="luat">${x.luat}</p>`:''};
function het(P){const k=P.yeu.hoi,sai=P.bo.filter(B=>!dungCau(B.qs[0])),d=P.bo.length-sai.length,ds=k?[k]:[...new Set(sai.map(B=>B.d.hoi))];c.vui();
  bang('Part 2',`<h2>Đúng ${d} trên ${P.bo.length} câu</h2>${sai.length?`<p>Câu sai đã vào sổ, ngày mai hỏi lại.</p>`:'<p>Không sai câu nào.</p>'}${sai.length||k?ds.map(k=>{const x=LOAI.find(x=>x.k==k);return`<h3>${e(x.ten)}</h3><p class="luat">${x.luat}</p>`}).join(''):''}${sai.length?`<h3>Câu cần nhớ</h3><ul class="dstu">${sai.map(({d:x})=>`<li><div><span lang="en">${e(x.q[0])}</span><br><b lang="en">${e(x.o[x.a][0])}</b><br><small>${e(x.o[x.a][2])}</small></div></li>`).join('')}</ul>`:''}`,
  {lui:'nghe',chan:`<div class="chan hai"><button class="nut" data-a="p2" data-l="${k}">Thêm 10 câu</button><a class="nut p" href="#nghe">Danh sách</a></div>`})}
const P2={khung,nhan,nhac,het,HD:{p2:n=>chay(n.dataset.l)}};return P2}
