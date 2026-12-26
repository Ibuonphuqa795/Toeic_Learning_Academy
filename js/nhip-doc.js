// Nhịp đọc Part 6 và 7: bấm giờ ngầm khi luyện từng bài, rồi so với nhịp phòng thi. Chỉ tính lúc trang đang hiện và chỉ ghi lần đầu làm mỗi bài.
const CHUAN={6:34,7:60},SO={6:16,7:54},PHUT={6:9,7:54},GIU=80,XEM=10;// giây mỗi câu, số câu và số phút của phần đó trong đề thật
export function nhipDoc({K}){let da=0,tu=0,moi=false,ra=null;
const goi=()=>{const n=Date.now();if(tu)da+=n-tu;tu=document.hidden?0:n};
document.addEventListener('visibilitychange',goi);
const chu=s=>{s=Math.round(s);const m=Math.floor(s/60),g=s%60;return m?`${m} phút${g?` ${g} giây`:''}`:`${g} giây`};
// lam: bài này chưa làm lần nào, đọc lại bài cũ thì nhanh hơn nên không đưa vào trung bình
function bat(lanDau){da=0;tu=document.hidden?0:Date.now();moi=lanDau;ra=null}
function ket(B,dung){goi();tu=0;const n=B.qs.length,s=Math.round(da/1000),chuan=n*CHUAN[B.p];ra={s,chuan,moi,dung,n};
  // chọn bừa hoặc bỏ máy đó đi làm việc khác thì không phải nhịp đọc thật
  if(moi&&s>=n*8&&s<=n*300){const d=K.kho.d;d.nd=[...(d.nd||[]),{t:Date.now(),p:B.p,q:n,s,d:dung}].slice(-GIU);K.luu()}return s}
function dong(){if(!ra)return'';const{s,chuan,n,dung}=ra,lech=s-chuan,sai=dung/n<.7;
  const y=s<n*8?'':lech>chuan*.15?`Chậm hơn nhịp phòng thi ${chu(lech)}. ${sai?'Đọc câu hỏi trước, rồi chỉ tìm đoạn có ý đó.':'Đúng nhiều rồi, lần sau thử đọc câu hỏi trước để đỡ phải đọc lại cả bài.'}`:sai?'Đủ nhanh nhưng còn sai. Chậm lại ở bước dò đáp án với bài.':'Kịp nhịp phòng thi.';
  return`<p class="luat nhipd">Làm trong <b>${chu(s)}</b>, phòng thi cho khoảng ${chu(chuan)}. ${y}${ra.moi?'':' Bài này đã làm trước đó nên không tính vào nhịp trung bình.'}</p>`}
function khoi(p){const ds=(K.kho.d.nd||[]).filter(x=>x.p==p).slice(-XEM);if(ds.length<3)return'';
  const q=ds.reduce((a,x)=>a+x.q,0),s=ds.reduce((a,x)=>a+x.s,0),d=ds.reduce((a,x)=>a+x.d,0),tb=s/q,ph=Math.round(tb*SO[p]/60),cham=tb>CHUAN[p]*1.15,cao=Math.max(CHUAN[p]*1.6,...ds.map(x=>x.s/x.q));
  return`<div class="nhipk"><h3 class="nho">Nhịp đọc ${ds.length} bài gần đây</h3><div class="nhip nhipdo" style="--ch:${(CHUAN[p]/cao).toFixed(3)}" role="img" aria-label="Số giây mỗi câu ở từng bài: ${ds.map(x=>Math.round(x.s/x.q)).join(', ')}. Nhịp phòng thi ${CHUAN[p]} giây.">${ds.map(x=>`<i${x.s/x.q>CHUAN[p]*1.15?' class="cham"':''} style="height:${Math.max(8,Math.round(x.s/x.q/cao*100))}%"></i>`).join('')}</div>
  <p class="mo">Trung bình <b>${Math.round(tb)} giây mỗi câu</b>, đúng ${d} trên ${q} câu. Vạch ngang là nhịp phòng thi, ${CHUAN[p]} giây. Giữ nhịp này thì Part ${p} trong đề thật hết khoảng <b>${ph} phút</b>, ${cham?`nên rút xuống ${PHUT[p]} phút`:`đạt mức nên giữ là khoảng ${PHUT[p]} phút`}.</p></div>`}
return{bat,ket,dong,khoi,chu}}
