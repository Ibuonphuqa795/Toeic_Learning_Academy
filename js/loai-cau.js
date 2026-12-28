// Part 3, 4 và 7 theo loại câu hỏi: xếp từng câu hỏi vào một loại, đo loại nào hay sai, rồi luyện vài bài có loại đó kèm cách làm.
export const LOAIN=[
  {k:'chinh',ten:'Ý chính và mục đích',vd:'What are the speakers discussing?',luat:'Đáp án nằm ở <b>một, hai câu đầu</b>. Nghe thấy "I\'m calling about", "I\'d like to", "Welcome to" là chuẩn bị chọn. Loại đáp án chỉ nhắc một chi tiết nhỏ.'},
  {k:'ai',ten:'Ai nói, ở đâu',vd:'Where do the speakers most likely work?',luat:'Hiếm khi nói thẳng tên nơi chốn. Gom <b>hai, ba từ cùng nghề</b>: oven, menu, chef là nhà hàng; patient, appointment là phòng khám.'},
  {k:'vande',ten:'Vấn đề và lý do',vd:'What problem does the man mention?',luat:'Chờ nghe <b>but, however, unfortunately, I\'m afraid, because</b>. Điều đứng ngay sau mấy từ này thường là đáp án.'},
  {k:'nho',ten:'Nhờ, gợi ý, đề nghị',vd:'What does the woman suggest?',luat:'Xem câu hỏi nhắc <b>ai</b> thì nghe lời người đó. Tín hiệu: "Could you", "Why don\'t you", "Please", "I can… for you".'},
  {k:'tiep',ten:'Việc sắp làm',vd:'What will the man probably do next?',luat:'Đáp án ở <b>lượt nói cuối</b>, sau "I\'ll", "Let me", "I\'m going to". Đọc trước câu này để còn nghe kịp.'},
  {k:'nguy',ten:'Hàm ý câu nói',vd:'What does the woman mean when she says, "…"?',luat:'Nghĩa đen của câu trích thường là <b>bẫy</b>. Nghe câu ngay trước nó: người kia vừa hỏi hay lo điều gì, câu trích chính là câu trả lời.'},
  {k:'bang',ten:'Nhìn bảng hoặc hình',vd:'Look at the graphic. Which room…?',luat:'Bốn lựa chọn là một cột của bảng, nên tai phải chờ <b>cột còn lại</b>. Lựa chọn là giá tiền thì chờ nghe tên món, và ngược lại.'},
  {k:'chitiet',ten:'Chi tiết',vd:'What did the man do last week?',luat:'Gạch chân trong đầu <b>một từ khóa</b>: tên người, ngày, con số. Đáp án đúng thường nói lại bằng từ khác, còn từ nghe y hệt hay là bẫy.'}];
export const LOAID=[
  {k:'chinh',ten:'Ý chính và mục đích',vd:'What is the purpose of the letter?',luat:'Đọc <b>tựa đề, dòng chủ đề và đoạn đầu</b>. Riêng thư và email, mục đích thật có khi nằm sau câu cảm ơn mở đầu.'},
  {k:'dungsai',ten:'Đúng hay không đúng theo bài',vd:'What is indicated about the hotel?',luat:'Đối chiếu <b>từng lựa chọn</b> với bài, đừng chọn theo trí nhớ. Gặp <b>NOT</b> thì tìm ba điều có trong bài, điều còn lại là đáp án.'},
  {k:'suyra',ten:'Suy luận',vd:'What is suggested about Mr. Lee?',luat:'Gặp <b>suggested, implied, most likely</b>: bài không nói thẳng, nhưng phải chỉ ra được câu làm bằng chứng. Không chỉ được thì đó là đoán.'},
  {k:'nguy',ten:'Hàm ý câu nói',vd:'At 9:15, what does Ms. Kim mean when she writes, "…"?',luat:'Đọc <b>câu ngay trước</b> câu trích. Trong khung chat, câu trích là lời đáp cho tin nhắn đó.'},
  {k:'tunghia',ten:'Từ gần nghĩa',vd:'The word "cover" in paragraph 2 is closest in meaning to',luat:'Đừng chọn nghĩa quen nhất. <b>Thay từng lựa chọn vào câu</b> rồi đọc lại, câu nào giữ nguyên ý thì chọn.'},
  {k:'chen',ten:'Chèn câu vào bài',vd:'In which of the positions marked…?',luat:'Nhìn từ nối về trước trong câu cần chèn: <b>this, they, it, also, however</b>. Câu đứng trước chỗ trống phải có thứ mà từ đó chỉ tới.'},
  {k:'chitiet',ten:'Chi tiết',vd:'What will happen on May 3?',luat:'Lấy <b>tên riêng, ngày, con số</b> trong câu hỏi rồi dò trong bài. Bài đôi, bài ba thì đáp án hay cần ghép hai bài.'}];
export const loaiCua=p=>p==7?LOAID:LOAIN;
// xếp loại theo lời câu hỏi
export function loaiCau(p,cau){const s=cau.toLowerCase().replace(/[’‘]/g,"'");
  if(/closest in meaning/.test(s))return'tunghia';if(/positions marked/.test(s))return'chen';if(/(says|said|writes|wrote|say|write), "/.test(s))return'nguy';
  if(/\b(main (purpose|topic|idea|subject)|purpose of|mainly (about|discuss\w*|talking)|being (advertised|announced|celebrated|offered|introduced)|what (are|do) the (speakers|writers|man and the woman|man and woman) (mainly )?(discuss|talk|plan|trying|prepar|consider|working on)|calling about|(message|announcement|report|talk|speech|podcast|episode|article|conversation|broadcast|meeting) (mainly )?about|topic of)/.test(s)||/^why (is|was|did) .*\b(calling|letter written|e-mail written|message (sent|left)|memo (written|sent)|article written|(send|write) (the|this|her|his) (e-mail|letter|message|memo|text)|letter sent|e-mail sent|call)\b/.test(s))return'chinh';
  if(p==7){if(/\b(suggested|implied|imply|inferred|probably|likely)\b/.test(s)&&!/^what (is|was) suggested as/.test(s))return'suyra';if(/\bnot\b/.test(cau.replace(/[a-z]+/g,'').toLowerCase())||/\b(indicated|true|stated)\b|^what .*\bmentioned\b/.test(s))return'dungsai';return'chitiet'}
  if(/^look at/.test(s))return'bang';
  if(/^(who (most likely )?(is|are|was)|where (most likely )?(is|are|does|do) (the )?(speakers?|listeners?|man|woman|conversation|talk|announcement|speech|tour|introduction|broadcast)|what (kind|type) of (business|company|organization|store|place)|what (department|industry)|what (most likely )?is the (man|woman|speaker|listener)'s (job|profession|occupation)|what most likely is|who is the (advertisement|podcast|talk|announcement)|what was \w+'s job)/.test(s)&&!/ find /.test(s)||/\b(most likely|do|does) .*work\b/.test(s)&&/^(where|what|who)/.test(s))return'ai';
  if(/\b(ask|asks|asked|suggest|suggests|suggested|offer|offers|recommend|recommends|recommended|request|requests|remind|reminds|reminded|encourage|encouraged|advise|advised|told|tell the \w+ to|warn|instructed|invited|invite|invites|urged|should)\b/.test(s)&&!/^why/.test(s)&&!/suggest(s|ed)? about/.test(s))return'nho';
  if(/^why\b|\b(problem|wrong|concern|concerned|concerns|worried|complain|complaint|cause|caused|causing|difficulty|issue)\b/.test(s))return'vande';
  if(/\b(will|going to|plan to|plans to|planning to|agree to)\b|\bnext\?/.test(s))return'tiep';
  return'chitiet'}


export function loaiCauHoi(c){const{e,ic,K,bang,tron,kho7,mo,dungCau,hetBai}=c;const DU=5,BAI={3:4,7:3};
// quay về đúng trang đã mở mục này: Nghe, Đọc hay kết quả đề
let tu='nghe';addEventListener('hashchange',v=>{const m=/#(nghe|doc|hom-nay|cho-yeu|xem-de-\d+)$/.exec(v.oldURL);if(m&&/#loai-cau$/.test(v.newURL))tu=m[1]},true);
// nhóm 3 là Part 3 và 4, nhóm 7 là Part 7
const phan=g=>g==7?[7]:[3,4],bai=g=>phan(g).flatMap(p=>kho7(p).filter(mo).map(d=>({p,d}))),nho=(d,j)=>K.kho.d.cau[d.id+'.'+j],ten=(g,k)=>loaiCua(g).find(x=>x.k==k).ten;
const cauLoai=({p,d},k)=>d.q.flatMap((q,j)=>loaiCau(p,q[0])==k?[j]:[]);
const demHet=g=>{const m=Object.fromEntries(loaiCua(g).map(x=>[x.k,{k:x.k,d:0,t:0,n:0}]));for(const{p,d}of bai(g))d.q.forEach((q,j)=>{const x=m[loaiCau(p,q[0])],o=nho(d,j);x.n++;if(o){x.t++;x.d+=o.d?1:0}});return Object.values(m)};
const yeu=ds=>ds.filter(x=>x.t>=DU&&x.d<x.t).sort((a,b)=>a.d/a.t-b.d/b.t)[0];
const nhom=(g,ten_)=>{const ds=demHet(g),y=yeu(ds);return`<section class="phan"><h2 class="cach">${ten_}</h2>${y?`<p>Đang sai nhiều nhất: <b>${e(ten(g,y.k))}</b>, đúng ${y.d} trên ${y.t} câu đã làm.</p>`:'<p>Làm vài bài rồi quay lại đây để biết loại nào hay sai.</p>'}${ds.map(x=>`<button class="hang" data-a="lcau" data-g="${g}" data-l="${x.k}"${x.n?'':' disabled'}><span>${e(ten(g,x.k))}<small>${x.t?`đúng ${x.d} trên ${x.t} câu đã làm, có ${x.n} câu`:`${x.n} câu, chưa làm`}</small></span>${ic('phat')}</button>`).join('')}</section>`};
const ve=()=>{const khoa=hetBai();bang('Loại câu hỏi',`<p>Mỗi loại câu hỏi có chỗ để nghe hoặc đọc riêng. Chọn một loại, ứng dụng đưa ra vài bài có loại đó và nhắc cách làm.</p>${khoa?`<p class="mo">Câu của ${khoa} đề chưa thi còn được giữ kín, thi xong sẽ có thêm câu để luyện.</p>`:''}${nhom(3,'Part 3 và 4')}${nhom(7,'Part 7')}`,{lui:tu})};
// có câu sai đến hạn thì lấy trước, rồi câu chưa làm, câu sai chưa đến hạn, sau cùng là câu đúng lâu nhất
const bac=(d,js)=>{const o=js.map(j=>nho(d,j)),n=K.homNay();return o.some(a=>a?.k&&a.h<=n)?0:o.some(a=>!a)?1:o.some(a=>a.k)?2:3},lan=(d,js)=>js.reduce((s,j)=>s+(nho(d,j)?.n||0),0);
const chay=(g,k)=>{const ds=tron(bai(g)).map(x=>({...x,js:cauLoai(x,k)})).filter(x=>x.js.length).map(x=>({p:x.p,d:x.d,lo:k,b:bac(x.d,x.js),n:lan(x.d,x.js)})).sort((a,b)=>a.b-b.b||a.n-b.n).slice(0,BAI[g]);if(ds.length)c.moLuot(ds,{m:M,g,k,lui:'loai-cau'})};
const quyTac=(g,k)=>`<p class="luat"><b>${e(ten(g,k))}.</b> ${loaiCua(g).find(x=>x.k==k).luat}</p>`;
const nhan=P=>`${e(ten(P.yeu.g,P.yeu.k))}, bài ${P.n+1} trên ${P.bo.length}`,nhac=P=>P.n?'':quyTac(P.yeu.g,P.yeu.k);
function het(P){const{g,k}=P.yeu;let d=0,t=0,dk=0,tk=0;const sai=[];for(const B of P.bo)B.qs.forEach((q,j)=>{const x=dungCau(q),l=loaiCau(B.p,B.d.q[j][0])==k;dk+=x?1:0;tk++;if(l){t++;d+=x?1:0;if(!x)sai.push([B.d.q[j],B.d.id+'.'+j])}});c.vui();
  bang('Loại câu hỏi',`<h2>${e(ten(g,k))}: đúng ${d} trên ${t} câu</h2><p>Tính cả các loại khác trong mấy bài này thì đúng ${dk} trên ${tk} câu.${dk<tk?' Câu sai đã vào sổ, ngày mai hỏi lại.':''}</p>${quyTac(g,k)}${sai.length?`<h3>Câu cần nhớ</h3><ul class="dstu">${sai.map(([q,id])=>`<li><div><span lang="en">${e(q[0])}</span><br><b lang="en">${e(q[1][0])}</b><br><small>${e(q[2])}</small>${c.LD.hang(id)}</div></li>`).join('')}</ul>`:''}`,
  {lui:'loai-cau',chan:`<div class="chan hai"><button class="nut" data-a="lcau" data-g="${g}" data-l="${k}">Luyện thêm</button><a class="nut p" href="#loai-cau">Chọn loại khác</a></div>`})}
// tỉ lệ đúng theo loại của một bài thi đã nộp: chỉ hiện loại có câu sai, loại kém nhất trước
const theoDe=bo=>{const m={};for(const B of bo)if(B.p==3||B.p==4||B.p==7)B.qs.forEach((q,j)=>{const g=B.p==7?7:3,k=loaiCau(B.p,B.d.q[j][0]),o=m[g+k]||={g,k,d:0,t:0};o.t++;o.d+=dungCau(q)?1:0});const ds=Object.values(m).filter(x=>x.d<x.t).sort((a,b)=>a.d/a.t-b.d/b.t||b.t-a.t).slice(0,5);
  return ds.length?`<h3>Loại câu hỏi sai nhiều nhất</h3><div class="thanh tltheo">${ds.map(x=>`<span>${x.g==7?'Đọc':'Nghe'}: ${e(ten(x.g,x.k).toLowerCase())}</span><i class="${x.d/x.t<.6?'cham':''}"><u style="width:${Math.max(4,Math.round(x.d/x.t*100))}%"></u></i><span>${x.d}/${x.t}</span>`).join('')}</div><p><a href="#loai-cau">Luyện theo loại câu hỏi</a></p>`:''};
const M={ve,trang:()=>/^(nghe|doc)$/.test(tu)?tu:'',nhan,nhac,het,theoDe,ten:(p,cau)=>ten(p==7?7:3,loaiCau(p,cau)),HD:{lcau:n=>chay(+n.dataset.g,n.dataset.l)}};return M}
