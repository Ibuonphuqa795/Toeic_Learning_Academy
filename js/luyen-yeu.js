// Luyện đúng chỗ yếu: đo từng kỹ năng qua các câu đã làm, rồi ghép một lượt khoảng 10 phút từ những kỹ năng yếu nhất.
// nang: số câu trong đề thật, kỹ năng ra nhiều câu thì được ưu tiên hơn; lay: số bài mỗi lượt; phut: thời gian một bài
const NHOM=[{k:'p1',p:1,nang:6,lay:3,phut:.6},{k:'p2',p:2,nang:25,lay:4,phut:.5},{k:'p3',p:3,nang:39,lay:1,phut:2.5},{k:'p4',p:4,nang:30,lay:1,phut:2.5},
  ...[['Từ loại',9],['Từ vựng',9],['Thì và thể',4],['Giới từ',4],['Từ nối',3],['Đại từ',2],['So sánh',2]].map(([l,nang])=>({k:l,p:5,l,nang,lay:4,phut:.5})),
  {k:'p6',p:6,nang:16,lay:1,phut:3},{k:'p7',p:7,nang:54,lay:1,phut:4}];
const DU=3;// làm từ ngần này câu trở lên mới dám kết luận
// d câu đúng ở lần làm gần nhất trên t câu đã làm: ít dữ liệu thì kéo về giữa, để một câu sai không thành "rất yếu"
export const mucThuoc=(d,t)=>(d+1.5)/(t+3);
export const diemYeu=(x)=>(1-mucThuoc(x.d,x.t))*Math.sqrt(x.nang);
// chọn ba kỹ năng: một phần nghe, một nhóm Part 5, và phần yếu nhất còn lại. Không chia chỗ thì Part 3, 4, 7 nhiều câu nên chiếm hết mọi lượt
export function chonNhom(ds){const x=[...ds].filter(a=>a.bai).sort((a,b)=>diemYeu(b)-diemYeu(a)),r=[];const them=a=>{if(a&&!r.includes(a)&&r.length<3&&(a.p!=5||r.filter(b=>b.p==5).length<2))r.push(a)};
  them(x.find(a=>a.p<5));them(x.find(a=>a.p==5));for(const a of x)them(a);return r.sort((a,b)=>a.p-b.p)}
export function luyenYeu(c){const{e,ic,K,bang,tron,PH,NP,kho7,mo,dungCau}=c;
  const ma=(p,d)=>p==1||p==2||p==5?[d.id]:d.q.map((_,j)=>d.id+'.'+j),ten=g=>g.l?`Part 5, ${g.l.toLowerCase()}`:PH[g.p].ten,bai=g=>kho7(g.p).filter(d=>mo(d)&&(!g.l||d.loai==g.l));
  const doNhom=g=>{const ds=bai(g);let d=0,t=0;for(const x of ds)for(const k of ma(g.p,x)){const o=K.kho.d.cau[k];if(o){t++;d+=o.d&&!o.u?1:0}}return{...g,d,t,bai:ds.length}};
  const doHet=()=>NHOM.map(doNhom),daLam=ds=>ds.reduce((s,x)=>s+x.t,0);
  // bài sai đã tới hạn, rồi bài chưa làm, rồi bài sai chưa tới hạn, sau cùng là bài làm đúng lâu nhất
  const bac=(p,x)=>{const o=ma(p,x).map(k=>K.kho.d.cau[k]),n=K.homNay();return o.some(a=>a?.k&&a.h<=n)?0:o.some(a=>!a)?1:o.some(a=>a.k)?2:3},lan=(p,x)=>ma(p,x).reduce((s,k)=>s+(K.kho.d.cau[k]?.n||0),0);
  const lay=(g,n)=>tron(bai(g)).map(d=>({p:g.p,d,g:g.k,b:bac(g.p,d),n:lan(g.p,d)})).sort((a,b)=>a.b-b.b||a.n-b.n).slice(0,n);
  // chưa đủ dữ liệu thì cho một lượt dò: mỗi phần một ít, Part 5 mỗi loại một câu
  const luot=()=>{const ds=doHet();if(daLam(ds)<15)return{do:1,nhom:ds.filter(g=>g.bai&&g.p!=7&&g.p!=6),bai:ds.filter(g=>g.p!=7&&g.p!=6).flatMap(g=>lay(g,g.p==2?3:g.p==1?2:1))};const nhom=chonNhom(ds);return{nhom,bai:nhom.flatMap(g=>lay(g,g.lay))}};
  const phutCua=L=>Math.max(5,Math.round(L.bai.reduce((s,b)=>s+NHOM.find(g=>g.k==b.g).phut,0)));
  const ke=g=>g.map(x=>`<b>${e(ten(x))}</b>`).join(', ');
  // khung trên trang Hôm nay
  const khung=()=>{const L=luot();return`<section class="phan"><h2>Luyện đúng chỗ yếu<small>khoảng ${phutCua(L)} phút</small></h2><p>${L.do?'Làm một lượt dò gồm mỗi phần vài câu, để biết em yếu chỗ nào.':`Đang cần luyện nhất: ${ke(L.nhom)}.`}</p><div class="nutnhom"><button class="nut p n" data-a="lyeu">${L.do?'Làm lượt dò':'Luyện ngay'}</button><a class="nut p n" href="#cho-yeu">Xem từng kỹ năng</a></div></section>`};
  const thanh=ds=>`<div class="thanh">${ds.map(x=>x.t<DU?`<span>${e(ten(x))}</span><i></i><span class="mo">${x.t?`mới ${x.t} câu`:'chưa làm'}</span>`:`<span>${e(ten(x))}</span><i class="${x.d/x.t<.6?'cham':''}"><u style="width:${Math.max(4,Math.round(x.d/x.t*100))}%"></u></i><span>${Math.round(x.d/x.t*100)}%</span>`).join('')}</div>`;
  function ve(){const ds=doHet(),L=luot(),yeu=ds.filter(x=>x.t>=DU).sort((a,b)=>diemYeu(b)-diemYeu(a))[0];
    bang('Chỗ yếu của em',`<p>Tính theo lần làm gần nhất của ${daLam(ds)} câu đã làm. Thanh đỏ là dưới 60 phần trăm.</p><h3>Nghe</h3>${thanh(ds.filter(x=>x.p<5))}<h3>Đọc</h3>${thanh(ds.filter(x=>x.p>4))}
    ${yeu?`<p class="luat"><b>${e(ten(yeu))}.</b> ${yeu.l?NP[yeu.l]:PH[yeu.p].luat}</p>`:''}<p class="mo">Phần ra nhiều câu trong đề thật như Part 7, Part 3 được ưu tiên hơn khi điểm ngang nhau.</p>`,{lui:'hom-nay',chan:`<div class="chan hai"><button class="nut" data-a="lyeu">${L.do?'Làm lượt dò':`Luyện ${phutCua(L)} phút`}</button><a class="nut p" href="#cau-sai">Sổ câu sai</a></div>`})}
  function chay(){const L=luot();if(!L.bai.length)return;c.moLuot(L.bai,{truoc:Object.fromEntries(L.nhom.map(g=>[g.k,[g.d,g.t]])),do:L.do})}
  const nhan=P=>`${P.yeu.do?'Lượt dò':'Luyện chỗ yếu'}, bài ${P.n+1} trên ${P.bo.length}`;
  // lời nhắc quy tắc chỉ hiện ở bài đầu của mỗi kỹ năng
  const nhac=P=>{const B=P.bo[P.n],T=P.bo[P.n-1],k=B=>B.p+(B.d.loai&&B.p==5?B.d.loai:'');return T&&k(T)==k(B)||B.p==1?'':`<p class="luat">${B.p==5?NP[B.d.loai]:PH[B.p].luat}</p>`};
  function het(P){let d=0,t=0;for(const B of P.bo)for(const q of B.qs){t++;d+=dungCau(q)?1:0}const m={};for(const B of P.bo){const k=B.p==5?B.d.loai:'p'+B.p,o=m[k]||=[0,0];for(const q of B.qs){o[1]++;o[0]+=dungCau(q)?1:0}}c.vui();const con=chonNhom(doHet());
    bang(P.yeu.do?'Lượt dò':'Luyện chỗ yếu',`<h2>Đúng ${d} trên ${t} câu</h2><h3>Lượt này</h3><div class="thanh">${Object.entries(m).map(([k,[a,b]])=>`<span>${e(ten(NHOM.find(g=>g.k==k)))}</span><i class="${a/b<.6?'cham':''}"><u style="width:${Math.max(4,Math.round(a/b*100))}%"></u></i><span>${a}/${b}</span>`).join('')}</div><p>Lượt sau sẽ luyện: ${ke(con)}. ${d<t?'Câu sai đã vào sổ, ngày mai hỏi lại.':''}</p>`,{lui:'hom-nay',chan:'<div class="chan hai"><button class="nut" data-a="lyeu">Luyện lượt nữa</button><a class="nut p" href="#cho-yeu">Xem từng kỹ năng</a></div>'})}
  // phần đúng ít nhất trong các phần đưa vào, dùng cho kế hoạch ngày
  const yeuNhat=ps=>{const L=ps.map(p=>doNhom({p,nang:1})).sort((a,b)=>mucThuoc(a.d,a.t)-mucThuoc(b.d,b.t)||a.t-b.t);return L[0]};
  return{khung,ve,het,nhan,nhac,yeuNhat,DU,HD:{lyeu:chay}}}
