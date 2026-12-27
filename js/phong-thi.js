// Phòng thi 200 câu: câu hỏi hiện ngay trong ứng dụng, phần Nghe tự chạy như phòng thi, phần Đọc tính 75 phút.
// Bài đang làm được ghi lại liên tục nên đóng máy giữa chừng vẫn làm tiếp được.
const PHUT=75,CHU='ABCD',day=n=>[...Array(n).keys()];
export const CAU=[0,6,25,39,30,30,16,54],DAU=[0,1,7,32,71,101,131,147];// số câu và câu đầu tiên của từng phần
// thứ tự lựa chọn cố định theo mã câu: lần nào mở lại cũng thấy đúng A, B, C, D cũ
export function hoanVi(o,ma){if(o.every(x=>/^\[\d\]$/.test(x)))return day(o.length).sort((a,b)=>o[a]<o[b]?-1:1);
  let h=2166136261;for(const c of ma)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const p=day(o.length);for(let i=p.length-1;i>0;i--){h=Math.imul(h^h>>>15,2246822519)>>>0;h=(h^h>>>13)>>>0;const j=h%(i+1);[p[i],p[j]]=[p[j],p[i]]}return p}
export function phongThi(T){
  const{$,$$,e,ic,K,MOC,DB,PH,au,napAu,khoang,amCanh,bang,bao,taoBo,noiDung,nutChon,haiCot,cuonCu,cuonLai,dungCau,idCau,quy,QL,QR,trangThai,cc}=T;
  const V=()=>T.V(),so=n=>K.kho.d.de[n]||={},phan=q=>{let p=7;while(DAU[p]>q)p--;return p};
  // dựng cả đề: bo là từng bài, man là từng màn hình (Part 5 mỗi màn 10 câu)
  function dung(n){const D=DB[n],bo=[],man=[];let q=1;for(let p=1;p<8;p++)D['p'+p].forEach((d,i)=>{const B=taoBo(p,d,1);B.so=q;B.k=bo.length;q+=B.qs.length;bo.push(B);if(p==5&&i%10)man.at(-1).push(B);else man.push([B])});return{bo,man}}
  const nap=(bo,tl)=>{for(const B of bo)B.qs.forEach((x,j)=>{const c=CHU.indexOf(tl[B.so+j-1]||'-');x.c=c<0?null:c})},goi=bo=>{let s='';for(const B of bo)for(const x of B.qs)s+=x.c==null?'-':CHU[x.c];return s};
  // các bước phát của phần Nghe: lời dẫn, bài nghe, rồi từng câu hỏi được đọc lên kèm thời gian trả lời
  function buocNghe(man){const r=[];let p=0;man.forEach((m,i)=>{const B=m[0];if(B.p>4)return;if(B.p!=p){p=B.p;r.push({id:'dan-'+p,a:0,z:null,nghi:1.2,man:i})}const id=B.d.id,M=MOC[id]||[];
      if(p<3)r.push({id,a:0,z:null,nghi:5,man:i,q:B.so});else{const L=B.d.l.length,t=k=>M[k]/100;r.push({id,a:0,z:M.length?t(L*2-1)+.12:null,nghi:.5,man:i,q:B.so,ba:1});B.d.q.forEach((x,j)=>{const k=(L+1+j)*2;if(M.length>k+1)r.push({id,a:t(k)-.05,z:t(k+1)+.05,nghi:/graphic/.test(x[0])?12:8,man:i,q:B.so+j})})}});
    r.push({id:'dan-5',a:0,z:null,nghi:1,man:man.findIndex(m=>m[0].p==5)-1,het:1});return r}
  const dai=s=>(s.z??((MOC[s.id]||[0,800]).at(-1)/100+.4))-s.a+s.nghi,conNghe=P=>P.buoc.slice(P.b).reduce((t,s)=>t+dai(s),0)-Math.max(0,P.nghi?dai(P.buoc[P.b])-Math.max(0,(P.hen-Date.now())/1000):au.currentTime-(P.buoc[P.b]?.a||0));
  const tron=o=>Object.fromEntries(Object.entries(o).map(([a,b])=>[a,Math.round(b)]));
  // nhịp phần Đọc: tới câu q thì nên còn bao nhiêu phút (Part 5 trong 12 phút, Part 6 trong 9 phút, Part 7 mỗi câu 1 phút)
  const nenCon=q=>q<131?75-(q-101)*.4:q<147?63-(q-131)*9/16:201-q,cham=P=>Math.round(nenCon(P.man[P.xem][0].so)-P.con/60),loiNhip=P=>{const n=cham(P);return n>1?`đang chậm ${n} phút so với nhịp nên giữ`:n<-1?`nhanh hơn nhịp ${-n} phút`:'đúng nhịp'};
  // vào Part 6, Part 7 và nhóm bài đôi, bài ba thì báo một lần
  const MOCN=[131,147,176];function baoNhip(P){const q=P.man[P.xem][0].so,k=MOCN.filter(x=>q>=x).length;if(k<=P.moc)return;P.moc=k;bao(`Còn ${Math.floor(P.con/60)} phút, ${loiNhip(P)}.${cham(P)>1?' Câu khó thì chọn đại rồi đi tiếp.':''}`)}
  const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

  /* ---------- trang của từng đề ---------- */
  const thanhPhan=n=>day(7).map(i=>{const p=i+1,ds=DB[n]['p'+p];let d=0,t=0;for(const x of ds)for(const k of p<3||p==5?[x.id]:x.q.map((_,j)=>x.id+'.'+j)){t++;if(K.kho.d.cau[k]?.d)d++}return[p,d,t]});
  const tomTat=n=>{const o=so(n);return o.dang?`đang làm dở, ${o.dang.ph=='nghe'?'phần Nghe':'phần Đọc'}`:o.kq?(o.kq.lc&&o.kq.rc?`${o.kq.lc+o.kq.rc} điểm ước tính`:`đúng ${o.kq.dl+o.kq.dr} trên ${o.kq.tl2+o.kq.tr2} câu`)+`, ngày ${new Date(o.kq.t).toLocaleDateString('vi-VN',{day:'numeric',month:'numeric'})}`:'chưa làm'};
  const danhSach=()=>`<div class="dsde">${Object.keys(DB).map(n=>{const o=so(n);return`<a href="#de-${n}" class="${o.dang?'dang':o.kq?'xong':''}"><b>Đề ${n}</b><span>${tomTat(n)}</span></a>`}).join('')}</div>`;
  function veDe(n){const o=so(n),d=o.dang,D=DB[n];
    bang(`Đề ${n}<small>200 câu, 45 phút Nghe và 75 phút Đọc</small>`,`${d?`<section class="phan"><h2>Đang làm dở<small>${d.ph=='nghe'?'phần Nghe, câu '+(d.q||1):'phần Đọc, còn '+mmss(d.con)}</small></h2><p>Đã trả lời ${[...d.tl].filter(c=>c!='-').length} câu. ${d.ph=='nghe'?'Bài nghe phát tiếp từ đúng câu đang dở.':'Đồng hồ chỉ chạy khi đang mở bài.'}</p><div class="nutnhom"><button class="nut" data-a="detiep" data-n="${n}">Làm tiếp</button><button class="nut p" data-a="debo" data-n="${n}">Bỏ bài này</button></div></section>`
      :`<section class="phan"><h2>Thi như thật<small>gần 2 giờ</small></h2><p>Bấm một lần rồi làm một mạch: bài nghe tự phát, tự sang câu, không nghe lại được. Hết phần Nghe thì đồng hồ 75 phút phần Đọc tự chạy. Nộp bài xong mới biết đúng sai.</p>${D.p3.some(x=>T.GIA.has(x.id))?`<p class="luat">Bài nghe của đề này do <b>giọng của máy</b> đọc, có đủ giọng Mỹ và Anh nếu máy đã cài. <span id="thieugiong"${T.coGiong()?' hidden':' data-cho'}></span>Giữ màn hình sáng trong lúc nghe.</p>`:''}<button class="nut" data-a="debat" data-n="${n}" data-k="ca">Bắt đầu thi</button><div class="nutnhom"><button class="nut p n" data-a="debat" data-n="${n}" data-k="nghe">Chỉ phần Nghe</button><button class="nut p n" data-a="debat" data-n="${n}" data-k="doc">Chỉ phần Đọc</button></div></section>`}
    ${o.kq?`<a class="hang" href="#xem-de-${n}"><span>Kết quả lần gần nhất<small>${tomTat(n)}, xem lại từng câu có giải thích</small></span>${ic('thi')}</a>`:''}
    <section class="phan"><h2>Luyện từng phần</h2><p>Chọn xong biết đúng sai ngay, có dịch và lý do loại. ${o.kq?'':'Muốn đo điểm thật thì thi trước rồi hãy luyện.'}</p>${thanhPhan(n).map(([p,x,t])=>{const L=T.kho7(p),i0=L.indexOf(D['p'+p][0]),k=D['p'+p].findIndex(y=>!trangThai(p,y));return`<${p==5?`button data-a="dep5" data-n="${n}"`:`a href="#p${p}-${i0+(k<0?0:k)+1}"`} class="hang"><span>${PH[p].ten}<small>${t} câu, đúng ${x}</small></span>${ic('phat')}</${p==5?'button':'a'}>`}).join('')}</section>`,{lui:'thi'});xetGiong()}

  // danh sách giọng nạp chậm trên iPhone và iPad, nên đợi hai giây rồi mới kết luận là máy thiếu giọng
  const xetGiong=()=>{const o=$('#thieugiong[data-cho]');if(!o)return;T.coGiong();setTimeout(()=>{if(!o.isConnected||T.coGiong())return;o.innerHTML='<b>Máy này chưa thấy giọng tiếng Anh nào</b>, hãy tải thêm trong phần cài đặt giọng đọc của máy. '},2000)};

  /* ---------- vào thi ---------- */
  function vao(n,kieu,d){const{bo,man}=dung(n),ph=d?d.ph:kieu=='doc'?'doc':'nghe',P={loai:'de',n,kieu,bo,man,buoc:buocNghe(man),b:0,xem:0,ph,co:new Set(d?.co||[]),con:d?.con??PHUT*60,tg:d?.tg||{},tb:d?.tb||{},luc:Date.now(),nghi:0,hen:0};
    if(d)nap(bo,d.tl);P.dau5=man.findIndex(m=>m[0].p==5);P.xem=ph=='doc'?Math.max(P.dau5,d?.xem||0):0;if(ph=='nghe'&&d){const q=d.q||0;P.b=q>100?P.buoc.length-1:Math.max(0,P.buoc.findIndex(s=>s.q==q));const s=P.buoc[P.b];while(P.b>0&&P.buoc[P.b-1].man==s.man&&P.buoc[P.b-1].id==s.id)P.b--;
      if(P.b>0&&!s.het&&!P.buoc[P.b-1].q)P.b--;/* câu đầu của một phần thì nghe lại cả lời hướng dẫn, có nút bỏ qua */P.xem=P.buoc[P.b].man}
    P.moc=MOCN.filter(x=>P.man[P.xem][0].so>=x).length;T.dat(P);history.replaceState(null,'',`#lam-de-${n}`);amCanh.cam(true);clearInterval(vao.h);vao.h=setInterval(nhip,500);luu();ve();if(ph=='nghe')phat();else au.pause()}
  // q là câu đang nghe; đang đọc lời hướng dẫn thì là câu sắp nghe, 101 là đã nghe hết
  const luu=()=>{const P=V();if(P?.loai!='de')return;so(P.n).dang={kieu:P.kieu,ph:P.ph,tl:goi(P.bo),q:P.buoc.slice(P.b).find(s=>s.q)?.q||101,co:[...P.co],con:Math.round(P.con),tg:P.tg,tb:tron(P.tb),xem:P.xem};K.luu()};
  function nhip(){const P=V();if(P?.loai!='de'){clearInterval(vao.h);return}const t=Date.now(),dt=Math.min(2,(t-P.luc)/1000);P.luc=t;
    if(P.ph=='doc'&&!document.hidden){P.con-=dt;const{p,so:q}=P.man[P.xem][0];P.tg[p]=(P.tg[p]||0)+dt;P.tb[q]=(P.tb[q]||0)+dt;if(P.con<=0)return nop()}
    const o=$('#dh');if(o){o.textContent=mmss(P.ph=='doc'?P.con:conNghe(P));o.classList.toggle('g',P.ph=='doc'&&P.con<300)}
    if(P.nghi&&t>=P.hen)tiepBuoc();else if(P.nghi){const n=Math.ceil((P.hen-t)/1000),x=$('#dn small');if(x&&n>1)x.textContent=`trả lời, ${n} giây`}
    if((P.dem=(P.dem||0)+1)%10==0)luu()}
  // phát một bước; hết bước thì chờ số giây trả lời rồi sang bước kế
  function phat(){const P=V(),s=P.buoc[P.b];if(!s)return sangDoc();P.nghi=0;P.loi=0;napAu(s.id);khoang(s.a,s.z);au.play().catch(()=>{const P2=V();if(P2!=P||!au.paused||P.buoc[P.b]!=s||au.error&&T.XA.has(s.id))return;P.can=1;thanhNghe()});thanhNghe();
    // tải trước ba bài kế để không phải chờ giữa các câu; bài nào không tải được thì đổi sang giọng máy ngay từ lúc này
    [...new Set(P.buoc.slice(P.b+1,P.b+20).map(x=>x.id))].filter(x=>x!=s.id&&!T.GIA.has(x)).slice(0,3).forEach(id=>fetch(T.tep(id)).then(r=>r.ok||r.status<400||Promise.reject()).catch(()=>{if(V()==P)doiGiong(P,id)}))}
  // các bước giữ nguyên thứ tự, chỉ mốc giây của bài đó đổi theo giọng máy
  function doiGiong(P,id){if(!T.thay(id))return false;const dang=P.buoc[P.b];P.buoc=buocNghe(P.man);if(dang.id!=id)P.buoc[P.b]=dang;return true}
  function xongBuoc(){const P=V();if(P?.loai!='de'||P.ph!='nghe'||P.nghi)return;const s=P.buoc[P.b];P.nghi=1;P.hen=Date.now()+s.nghi*1000;thanhNghe()}
  // màn hình chỉ tự sang theo audio khi đang ở đúng câu vừa nghe; đang tự xem câu khác thì để yên, phím tắt vẫn ghi đúng câu trên màn hình
  function tiepBuoc(){const P=V(),cu=P.buoc[P.b];P.nghi=0;P.b++;const s=P.buoc[P.b];if(!s)return sangDoc();const theo=s.man!=cu.man&&P.xem==cu.man;if(theo)P.xem=s.man;phat();if(theo)ve()}
  function sangDoc(){const P=V();au.pause();if(P.kieu=='nghe')return nop();P.ph='doc';P.xem=P.dau5;P.con=PHUT*60;P.luc=Date.now();luu();ve();bao('Bắt đầu 75 phút phần Đọc')}
  function nop(){const P=V();clearInterval(vao.h);au.pause();let tl=goi(P.bo),kieu=P.kieu;const o=so(P.n),cu=o.kq;let r=tinh(P.n,tl,P.kieu,P.bo);const nay=r,t=Date.now();
    P.bo.forEach(B=>B.qs.forEach((q,j)=>{if(q.c!=null)K.cau(idCau(B,j),dungCau(q),B.p==2?q.c:null)}));
    // chỉ thi một nửa mà nửa kia đã có kết quả thì ghép lại cho đủ đề, không ghi đè mất
    let tg=P.tg,tb=P.tb,ghep={};if(P.kieu!='ca'&&cu&&(cu.kieu||'ca')!=P.kieu){const n=P.kieu=='nghe';tl=n?tl.slice(0,100)+cu.tl.slice(100):cu.tl.slice(0,100)+tl.slice(100);kieu='ca';nap(P.bo,tl);r=tinh(P.n,tl,kieu,P.bo);if(n){tg=cu.tg||{};tb=cu.tb||{}}ghep={tn:n?t:cu.tn||cu.t,td:n?cu.td||cu.t:t}}
    o.kq={t,tl,kieu,lc:r.lc,rc:r.rc,dl:r.dl,dr:r.dr,tl2:r.tl2,tr2:r.tr2,tg:tron(tg),tb:tron(tb),...ghep};delete o.dang;
    K.kho.d.thi.push({t,lc:nay.lc,rc:nay.rc,dl:nay.dl,tl:nay.tl2,dr:nay.dr,tr:nay.tr2,ten:`Đề ${P.n}${P.kieu=='ca'?'':P.kieu=='nghe'?', phần Nghe':', phần Đọc'}`});if(ghep.tn)K.kho.d.thi.push({t:t+1,lc:r.lc,rc:r.rc,dl:r.dl,tl:r.tl2,dr:r.dr,tr:r.tr2,ten:`Đề ${P.n}, ghép Nghe và Đọc`});K.viec('thi');K.luu();T.dat(null);amCanh.cam(false);T.vui();history.replaceState(null,'',`#xem-de-${P.n}`);xemDe(P.n)}
  const tinh=(n,tl,kieu,bo)=>{const ph=day(7).map(i=>[i+1,0,CAU[i+1],0]);for(const B of bo)for(const q of B.qs){if(dungCau(q))ph[B.p-1][1]++;if(q.c==null)ph[B.p-1][3]++}const g=(a,b)=>ph.slice(a,b).reduce((s,x)=>s+x[1],0),dl=g(0,4),dr=g(4,7);return{ph:ph.filter(x=>kieu=='ca'||(kieu=='nghe')==(x[0]<5)),dl,dr,tl2:kieu=='doc'?0:100,tr2:kieu=='nghe'?0:100,lc:kieu=='doc'?0:quy(QL,dl),rc:kieu=='nghe'?0:quy(QR,dr)}};

  /* ---------- màn hình làm bài ---------- */
  const thanhNghe=()=>{const P=V(),o=$('#dn');if(!o||P?.loai!='de')return;const s=P.buoc[P.b],xa=s&&s.man!=P.xem,cau=!s?'':s.het?'Hết phần Nghe':s.q?(s.ba?`câu ${s.q} đến ${s.q+2}`:`câu ${s.q}`):'lời hướng dẫn';
    o.innerHTML=P.loi||P.can?`<span>${P.loi?au.mayDoc?'Giọng đọc của máy bị ngắt. Bấm phát lại.':'Chưa tải được bài nghe. Kiểm tra mạng rồi bấm phát lại.':'Bấm để phát bài nghe'}</span><button class="nut n" data-a="dephat">${ic('phat')}Phát</button>`:`<i class="song${P.nghi?' im':''}" aria-hidden="true"><b></b><b></b><b></b></i><span>${s?.het?cau:P.nghi?s?.q?`Trả lời ${cau}`:'Sắp vào câu đầu tiên':`Đang nghe ${cau}`}<small>${P.nghi?'':s?.q?'chỉ phát một lần':''}</small></span>${xa?`<button class="nut p n" data-a="deve">Về câu đang nghe</button>`:!s?.q&&!s?.het?'<button class="nut p n" data-a="dequa">Bỏ qua hướng dẫn</button>':''}`};
  const cau5=B=>`<div class="ch"><p class="cau" lang="en"><b class="soc">${B.so}.</b> ${e(B.d.cau).replace('___','<span class="trong">&nbsp;</span>')}</p>${nutChon(B,0)}</div>`;
  const daLam=P=>P.bo.reduce((s,B)=>s+B.qs.filter(q=>q.c!=null).length,0);
  function ve(){const P=V(),moPhieu=$('#phieuthi')?.hidden===false,M=P.man[P.xem],B=M[0],a=B.so,z=M.at(-1).so+M.at(-1).qs.length-1,nghe=P.ph=='nghe',lo=nghe?0:P.dau5,hi=nghe?P.dau5-1:P.man.length-1,co=M.some(b=>P.co.has(b.so));
    const than=B.p==5?`<div class="c5">${M.map(cau5).join('')}</div>`:B.p==2?`<p class="hoi cau2">Câu ${a}</p><p class="mo">Nghe câu hỏi và ba câu trả lời, rồi chọn A, B hoặc C.</p>${nutChon(B,0,1)}`:(B.p==1?`<p class="hoi cau2">Câu ${a}</p>`:'')+noiDung(B,'de');
    bang(`${PH[B.p].ten.replace(/,.*/,x=>`<span class="dai">${x}</span>`)}<small>Câu ${a}${z>a?' đến '+z:''}<span class="dai">, đề ${P.n}</span></small>`,than,{lam:1,rong:haiCot(B),lui:'de-'+P.n,phai:`<button class="nut p n phn" data-a="dephieu" aria-expanded="false">Phiếu<span class="sp"> ${daLam(P)}</span></button><span class="dh" id="dh" role="timer"></span>`,
      truoc:nghe?'<div class="dangnghe" id="dn" role="status"></div>':'',
      chan:`<div class="chan hai de"><button class="nut p" data-a="deman" data-d="-1"${P.xem<=lo?' disabled':''}>Trước</button><button class="nut p co" data-a="deco" aria-pressed="${co}" aria-label="Đánh dấu để xem lại">${ic('sao')}</button>${!nghe&&P.xem==hi?'<button class="nut" data-a="denop">Nộp bài</button>':`<button class="nut" data-a="deman" data-d="1"${P.xem>=hi?' disabled':''}>${nghe?'Xem trước câu sau':'Tiếp'}</button>`}</div><div class="phieuthi" id="phieuthi" hidden></div>`});
    thanhNghe();nhip();if(moPhieu&&V()==P)phieu(true)}
  function chon(k,j,i){const P=V(),B=P.bo[k],q=B.qs[j];q.c=q.c==i?null:i;if(B.p==6){const cu=cuonCu();ve();cuonLai(cu)}else $$(`[data-a=tl][data-k="${k}"][data-j="${j}"]`).forEach(b=>{const c=+b.dataset.i==q.c;b.classList.toggle('c',c);b.setAttribute('aria-pressed',c)});const s=$('.phn .sp');if(s)s.textContent=' '+daLam(P);clearTimeout(chon.h);chon.h=setTimeout(luu,400)}
  const oPhieu=(P,f)=>day(7).map(i=>{const p=i+1,bo=P.bo.filter(b=>b.p==p);return`<h3>Part ${p}</h3><div class="osp">${bo.flatMap(b=>b.qs.map((q,j)=>{const[c,a]=f(b,q,j);return`<button class="${c}" ${a} aria-label="Câu ${b.so+j}${q.c==null?', chưa chọn':', chọn '+CHU[q.c]}"><b>${b.so+j}</b><span>${q.c==null?'':CHU[q.c]}</span></button>`})).join('')}</div>`}).join('');
  function phieu(mo){const P=V(),o=$('#phieuthi');if(!o)return;const h=mo??o.hidden;o.hidden=!h;$('.phn')?.setAttribute('aria-expanded',h);if(!h)return;const nghe=P.ph=='nghe';
    o.innerHTML=`<div class="pdau"><b>Phiếu trả lời</b><span>đã chọn ${daLam(P)}/200${P.co.size?`, đánh dấu ${P.co.size}`:''}</span><button class="tron" data-a="dephieu" aria-label="Đóng phiếu">${ic('sair')}</button></div><div class="pthan">${oPhieu(P,(b,q)=>{const kh=nghe==b.p>4,m=P.man.findIndex(x=>x.includes(b));return[`${q.c!=null?'c':''}${P.co.has(b.so)||P.man[m].some(x=>P.co.has(x.so)&&x==b)?' co':''}${m==P.xem?' nay':''}`,`data-a="dedi" data-m="${m}"${kh?' disabled':''}`]})}</div>${nghe?'<p class="mo">Phần Đọc mở sau khi nghe xong.</p>':`<p class="mo">Câu ${P.man[P.xem][0].so}, còn ${mmss(P.con)}: ${loiNhip(P)}.</p>`+'<div class="pchan"><button class="nut" data-a="denop">Nộp bài</button></div>'}`;$('.tron',o).focus({preventScroll:true})}
  function toiMan(i){const P=V(),nghe=P.ph=='nghe',lo=nghe?0:P.dau5,hi=nghe?P.dau5-1:P.man.length-1;P.xem=Math.min(hi,Math.max(lo,i));ve();if(!nghe)baoNhip(P)}

  /* ---------- kết quả và xem lại ---------- */
  const NHIP={5:12,6:9,7:54},NHIPC={5:24,6:34,7:60};// phút mỗi phần, giây mỗi câu
  // những bài tốn giờ nhất: lâu hơn nhịp từ 40 phần trăm và ít nhất một phút
  function lauNhat(o,bo){const ds=Object.entries(o.tb||{}).flatMap(([q,s])=>{const B=bo.find(b=>b.so==+q);if(!B||B.p<5)return[];const n=B.p==5?10:B.qs.length,nen=n*NHIPC[B.p];return s>nen*1.4&&s-nen>=60?[{B,z:+q+n-1,s,nen}]:[]}).sort((a,b)=>b.s-b.nen-a.s+a.nen).slice(0,4);
    return ds.length?`<h3>Bài tốn nhiều giờ nhất</h3>${ds.map(({B,z,s,nen})=>`<button class="hang" data-a="delai" data-k="${B.k}"><span>Câu ${B.so} đến ${z}${B.d.ten&&B.p>5?`, ${e(B.d.ten)}`:''}<small>làm ${mmss(s)}, nên giữ khoảng ${mmss(nen)}</small></span>${ic('doc')}</button>`).join('')}`:''}
  function xemDe(n){const o=so(n).kq;if(!o)return veDe(n);const{bo,man}=dung(n);nap(bo,o.tl);bo.forEach(B=>B.xong=true);const kieu=o.kieu||'ca',r=tinh(n,o.tl,kieu,bo),yeu=[...r.ph].sort((a,b)=>a[1]/a[2]-b[1]/b[2])[0],het=yeu[1]==yeu[2],trong=r.ph.reduce((s,x)=>s+x[3],0),tg=Object.entries(o.tg||{}).filter(([p])=>NHIP[p]);
    T.dat({loai:'dekq',n,bo:kieu=='ca'?bo:bo.filter(b=>(kieu=='nghe')==(b.p<5)),kieu});const P=V();
    const lo5={};bo.filter(b=>b.p==5&&b.qs[0].c!=null&&!dungCau(b.qs[0])).forEach(b=>lo5[b.d.loai]=(lo5[b.d.loai]||0)+1);const l5=Object.entries(lo5).sort((a,b)=>b[1]-a[1]).slice(0,3);
    const ng=t=>new Date(t).toLocaleDateString('vi-VN',{day:'numeric',month:'long'});bang(`Kết quả đề ${n}<small>${o.tn&&o.td&&ng(o.tn)!=ng(o.td)?`Nghe ${ng(o.tn)}, Đọc ${ng(o.td)}`:ng(o.t)}</small>`,`<div class="diem">${r.tl2&&r.tr2?`<div>Tổng ước tính<b>${r.lc+r.rc}</b></div>`:''}${r.tl2?`<div>Nghe ${r.dl}/100<b>${r.lc}</b></div>`:''}${r.tr2?`<div>Đọc ${r.dr}/100<b>${r.rc}</b></div>`:''}</div><p class="mo">Bảng quy đổi của mỗi đề thật khác nhau nên điểm có thể lệch vài chục.</p>${T.loiThuong()}
    <h3>Đúng theo từng phần</h3><div class="thanh">${r.ph.map(([p,d,t])=>`<span>Part ${p}</span><i><u style="width:${d/t*100}%"></u></i><span>${d}/${t}</span>`).join('')}</div>${T.theoLoai(P.bo)}
    <p class="luat">${het?'<b>Đúng hết.</b> Lần sau thử một đề khác để gặp câu mới.':`<b>Nên luyện trước:</b> ${PH[yeu[0]].ten}. ${PH[yeu[0]].luat}`}${l5.length?`<br><b>Ngữ pháp hay sai:</b> ${l5.map(([a,b])=>`<a href="#cam-nang">${e(a)}</a> (${b} câu)`).join(', ')}.`:''}${trong?`<br><b>${trong} câu bỏ trống.</b> TOEIC không trừ điểm câu sai, nên hai phút cuối hãy chọn đại hết các câu còn lại.`:''}</p>${T.tuSai(n)}
    ${tg.length?`<h3>Thời gian phần Đọc</h3><div class="thanh">${tg.map(([p,s])=>`<span>Part ${p}</span><i class="${s/60>NHIP[p]*1.15?'cham':''}"><u style="width:${Math.min(100,s/60/75*100)}%"></u></i><span>${Math.round(s/60)} phút</span>`).join('')}</div><p class="mo">Nhịp nên giữ: Part 5 trong 12 phút, Part 6 trong 9 phút, để dành 54 phút cho Part 7.</p>`:''}${lauNhat(o,bo)}
    <h3>Xem lại từng câu</h3><p class="mo">${het?'':'Đỏ là sai, viền đứt là bỏ trống. '}Chạm để xem lời giải.</p><div class="phieuxem">${oPhieu(P,(b,q)=>[q.c==null?'bo':dungCau(q)?'d':'s',`data-a="delai" data-k="${b.k}"`])}</div>`,{lui:'de-'+n,chan:`${het?`<div class="chan"><a class="nut" href="#de-${n}">Về đề ${n}</a></div>`:`<div class="chan hai"><button class="nut" data-a="delai" data-k="-1">Xem các câu sai</button><a class="nut p" href="#de-${n}">Về đề ${n}</a></div>`}`})}
  function lai(k){const P=V(),sai=P.bo.filter(b=>b.qs.some(q=>!dungCau(q)));if(k<0){if(!sai.length)return bao('Không sai câu nào');k=sai[0].k}const B=P.bo.find(b=>b.k==k),ke=sai.find(b=>b.k>k),tr=[...sai].reverse().find(b=>b.k<k);if(B.p<5)napAu(B.d.id);else au.pause();const z=B.so+B.qs.length-1;
    bang(`${PH[B.p].ten}<small>Câu ${B.so}${z>B.so?' đến '+z:''}, đề ${P.n}</small>`,noiDung(B),{lam:1,rong:haiCot(B),phai:'<button class="nut p n" data-a="debang">Bảng kết quả</button>',chan:`<div class="chan hai">${tr?`<button class="nut p" data-a="delai" data-k="${tr.k}">Câu sai trước</button>`:''}${ke?`<button class="nut" data-a="delai" data-k="${ke.k}">Câu sai tiếp</button>`:'<button class="nut" data-a="debang">Xong</button>'}</div>`});$('.than').scrollTop=0}

  const hoiLai=(n,chu)=>{if(n.dataset.x=='1')return true;n.dataset.x='1';const cu=n.textContent;n.textContent=chu;setTimeout(()=>{if(n.isConnected){n.textContent=cu;delete n.dataset.x}},5000);return false};
  au.addEventListener('ended',xongBuoc);au.addEventListener('error',()=>{const P=V();if(P?.loai=='de'&&P.ph=='nghe'&&au.error){if(doiGiong(P,P.buoc[P.b]?.id)){P.can=0;return phat()}P.loi=1;thanhNghe()}});au.addEventListener('playing',()=>{const P=V();if(P?.loai=='de'&&(P.can||P.loi)){P.can=P.loi=0;thanhNghe()}});
  const HD={debat:n=>vao(+n.dataset.n,n.dataset.k),detiep:n=>{const d=so(n.dataset.n).dang;vao(+n.dataset.n,d.kieu||'ca',d)},debo:n=>{if(!hoiLai(n,'Bấm lần nữa để bỏ'))return;delete so(n.dataset.n).dang;K.luu();veDe(+n.dataset.n)},
      deman:n=>toiMan(V().xem+ +n.dataset.d),dedi:n=>{phieu(false);toiMan(+n.dataset.m)},deve:()=>{const P=V();toiMan(P.buoc[P.b].man)},dequa:()=>{const P=V();if(P.buoc[P.b].q)return;tiepBuoc()},dephat:()=>{const P=V();P.can=P.loi=0;au.load();phat()},
      deco:()=>{const P=V(),M=P.man[P.xem],b=M.some(x=>P.co.has(x.so));for(const x of M)b?P.co.delete(x.so):P.co.add(x.so);$('.nut.co')?.setAttribute('aria-pressed',!b);luu()},dephieu:()=>phieu(),
      denop:n=>{const P=V(),t=(P.kieu=='doc'?100:200)-P.bo.reduce((s,B)=>s+(P.kieu=='doc'&&B.p<5?0:B.qs.filter(q=>q.c!=null).length),0);if(hoiLai(n,t?`Còn ${t} câu trống, bấm lần nữa để nộp`:'Bấm lần nữa để nộp'))nop()},delai:n=>lai(+n.dataset.k),debang:()=>{const P=V();au.pause();xemDe(P.n)}};
  // câu đã trả lời mà sai của lần thi gần nhất, cho trang Từ trong câu sai
  const saiDe=n=>{const o=so(n).kq;if(!o)return[];const{bo}=dung(n);nap(bo,o.tl);return bo.flatMap(B=>B.qs.flatMap((q,j)=>q.c!=null&&!dungCau(q)?[{p:B.p,d:B.d,j,so:B.so+j}]:[]))};
  return{HD,luu,DAU,saiDe,veDe,danhSach,xemDe,tomTat,chon,
    roi(){const P=V();if(P?.loai!='de')return;luu();clearInterval(vao.h);au.pause();amCanh.cam(false);bao(`Đã giữ bài làm. Mở lại đề ${P.n} để làm tiếp.`)},
    dangLam:()=>V()?.loai=='de',daThi:(n,p)=>{const k=K.kho.d.de[n]?.kq;return!!k&&((k.kieu||'ca')=='ca'||(k.kieu=='nghe')==(p<5))},
    phim(ev){const P=V();if(P?.loai!='de')return false;const k=ev.key.toLowerCase(),i='1234'.indexOf(k)>=0?+k-1:k.length==1?'abcd'.indexOf(k):-1,M=P.man[P.xem];
      if(k=='escape'&&!$('#phieuthi').hidden){phieu(false);return true}
      if(i>=0){for(const B of M)for(let j=0;j<B.qs.length;j++)if(B.qs[j].c==null){if(i<B.qs[j].o.length){chon(B.k,j,i);$(`[data-k="${B.k}"][data-j="${j}"]`)?.closest('.ch')?.scrollIntoView({block:'nearest',behavior:'smooth'})}return true}return true}
      if(k=='arrowright'||k=='enter'&&!ev.target.matches('button,a')){toiMan(P.xem+1);return true}if(k=='arrowleft'){toiMan(P.xem-1);return true}if(k=='f'){HD.deco();return true}return false}}
}
