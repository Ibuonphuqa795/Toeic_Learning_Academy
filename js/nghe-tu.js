// Nghe từ rảnh tay: máy đọc từ, chừa một khoảng để tự nhớ nghĩa, đọc nghĩa rồi đọc câu ví dụ, xong tự sang từ kế tiếp.
const TOI=30;// số từ tối đa mỗi lượt
const NGHI=[[1.5,'Nhanh'],[3,'Vừa'],[5,'Chậm']];
export function ngheTu(c){const{$,e,ic,K,bang,bao,tron,day,w,giong,nutSao,loaiVi,gat,phat,dung,noi}=c;
  const S=()=>window.speechSynthesis,cd=()=>K.kho.d.cd.ngt||={nguon:'han',cd:1,nghi:3,vi:1,cau:1,lap:0};
  const giongViet=()=>(S()?.getVoices()||[]).find(v=>/^vi/i.test(v.lang));
  const loc=f=>Object.entries(K.kho.d.tu).filter(([,o])=>f(o)).map(([k])=>k.split('.').map(Number)).filter(([b,i])=>c.TU()[b-1]?.w[i]);
  const NGUON={han:['Đến hạn hôm nay',()=>K.denHan()],sai:['Hay sai',()=>tron(loc(o=>o.x>0))],sao:['Đánh dấu',()=>tron(loc(o=>o.s))],hoc:['Đã học',()=>tron(loc(o=>o.b>0))],chude:['Theo chủ đề',()=>day(15).map(i=>[cd().cd,i])]};
  const demNguon=k=>NGUON[k][1]().length;

  /* ---------- trang chọn ---------- */
  function mo(){const o=cd();if(!c.TU()[o.cd-1])o.cd=1;if(!NGUON[o.nguon]||!demNguon(o.nguon))o.nguon=demNguon('han')?'han':'chude';veChon()}
  function veChon(){const o=cd(),v=giongViet(),n=Math.min(TOI,demNguon(o.nguon));
    bang('Nghe từ rảnh tay',`<p>Máy đọc từ, chừa vài giây cho em tự nhớ nghĩa, rồi đọc nghĩa và câu ví dụ. Hết từ này tự sang từ khác, không cần chạm màn hình.</p>
    <h3>Nghe từ nào</h3><div class="loc" role="group" aria-label="Nghe từ nào">${Object.entries(NGUON).map(([k,[t]])=>{const s=demNguon(k);return`<button data-a="ngtnguon" data-k="${k}" aria-pressed="${o.nguon==k}"${s?'':' disabled'}>${t}${k=='chude'?'':' '+s}</button>`}).join('')}</div>
    ${o.nguon=='chude'?`<label for="ngtcd">Chủ đề<select class="hop" id="ngtcd">${c.TU().map(t=>`<option value="${t.id}"${t.id==o.cd?' selected':''}>${t.id}. ${e(t.vi)}</option>`).join('')}</select></label>`:''}
    <h3>Thời gian tự nhớ</h3><div class="loc" role="group" aria-label="Thời gian tự nhớ">${NGHI.map(([s,t])=>`<button data-a="ngtnghi" data-n="${s}" aria-pressed="${o.nghi==s}">${t}</button>`).join('')}</div>
    ${v?gat('ngtvi','Đọc nghĩa tiếng Việt','Dùng giọng tiếng Việt có sẵn của máy',!!o.vi):'<p class="mo">Máy này chưa có giọng tiếng Việt nên nghĩa chỉ hiện trên màn hình.</p>'}
    ${gat('ngtcau','Đọc câu ví dụ','Nghe từ nằm trong câu',!!o.cau)}${gat('ngtlap','Lặp lại','Nghe hết lượt thì quay lại từ đầu',!!o.lap)}
    <p class="mo">Để màn hình mở trong lúc nghe. Khóa màn hình thì điện thoại sẽ ngắt tiếng.</p>`,{lui:'tu',chan:`<div class="chan"><button class="nut" data-a="ngtchay">${ic('phat')}Nghe ${n} từ</button></div>`})}
  const giuTrang=f=>{const y=$('.than')?.scrollTop||0,d=document.activeElement?.dataset;f();const t=$('.than');if(t)t.scrollTop=y;if(d?.a)$(`.bang [data-a=${d.a}]${d.k?`[data-k=${d.k}]`:''}${d.n?`[data-n="${d.n}"]`:''}`)?.focus({preventScroll:true})};
  const doi=f=>{f(cd());K.luu();giuTrang(veChon)};

  /* ---------- máy nghe ---------- */
  let luot=0,khoa=null;// luot đổi thì mọi việc đang chờ của lượt trước tự bỏ
  const P=()=>{const v=c.V();return v?.loai=='ngt'?v:null};
  const giuSang=async()=>{try{if(!khoa&&navigator.wakeLock){const k=await navigator.wakeLock.request('screen');if(!P()?.chay){k.release();return}khoa=k;k.addEventListener('release',()=>{if(khoa==k)khoa=null})}}catch(x){}},nhaSang=()=>{khoa?.release().catch(()=>{});khoa=null};
  const cho=s=>new Promise(x=>setTimeout(x,s*1000));
  // máy bị ngắt tiếng giữa chừng có khi không báo lại, nên câu nào cũng có hạn chờ
  const coHan=(p,s)=>{let h;const t=performance.now();return Promise.race([p.then(x=>x&&performance.now()-t>90/* trang bị che thì trình duyệt báo xong ngay mà chưa đọc gì */,()=>false),new Promise(x=>{h=setTimeout(()=>{dung();x(false)},s*1000)})]).finally(()=>clearTimeout(h))};
  const docTu=(x,k,g)=>coHan(phat('t'+x.b,x.i*4+k,k==3?x.cau:x.en,g==1),k==3?20:9);
  const docViet=t=>{const v=giongViet();if(!v)return Promise.resolve(true);dung();noi(true);return coHan(new Promise(x=>{const u=new SpeechSynthesisUtterance(t.replace(/\s*\([^)]*\)/g,'').replace(/;/g,','));u.lang=v.lang;u.voice=v;u.onend=()=>x(true);u.onerror=()=>x(false);docViet.u=u;S().speak(u)}),12).finally(()=>noi(false))};
  function batDau(ds){if(!ds.length)return;c.dat({loai:'ngt',ds,n:0,hien:0,chay:false,hong:0,vong:1,da:new Set()});chay()}
  async function chay(){const p=P();if(!p)return;const m=++luot,con=()=>m==luot&&P()==p&&p.chay,o={...cd()};p.chay=true;giuSang();
    // đọc hỏng ba lần liền thì dừng, kẻo chạy vụt qua cả lượt mà không ra tiếng
    const doc=async f=>{const ok=await f();if(!con())return false;p.hong=ok?0:p.hong+1;if(!ok&&document.hidden){ngung();return false}if(p.hong>=3){ngung();bao('Máy đang không phát được tiếng. Kiểm tra âm lượng rồi bấm nghe lại.');return false}return true};
    while(con()){const x=w(...p.ds[p.n]),g=giong();p.hien=0;ve();
      if(!await doc(()=>docTu(x,g,g)))return;await cho(o.nghi);if(!con())return;
      p.hien=1;ve();if(o.vi&&giongViet()){if(!await doc(()=>docViet(x.vi)))return;await cho(.35);if(!con())return}
      if(!await doc(()=>docTu(x,1-g,1-g)))return;await cho(.5);if(!con())return;
      if(o.cau){p.hien=2;ve();if(!await doc(()=>docTu(x,3,g)))return}
      await cho(o.cau?1.2:.8);if(!con())return;
      if(!p.da.has(p.n)){p.da.add(p.n);K.nhip();K.luu()}
      if(p.n+1<p.ds.length)p.n++;else if(o.lap){p.n=0;p.vong++}else return het()}}
  function ngung(){const p=P();luot++;dung();nhaSang();if(p){p.chay=false;ve()}}
  const batTat=()=>P()?.chay?ngung():chay();
  function toi(d){const p=P();if(!p)return;const n=p.n+d;if(n<0||n>=p.ds.length)return d>0?het():0;const dg=p.chay;luot++;dung();p.n=n;p.hien=dg?0:2;p.hong=0;dg?chay():ve()}
  function ve(){const p=P();if(!p)return;const x=w(...p.ds[p.n]),g=giong(),pc=Math.round(p.n/p.ds.length*100),nut=document.activeElement?.dataset?.a,an=h=>p.hien<h&&p.chay;
    bang(`Nghe từ<small>Từ ${p.n+1} trên ${p.ds.length}${p.vong>1?`, vòng ${p.vong}`:''}</small>`,`<div class="ngt"><p class="tu${x.en.length>13?' dai':''}" lang="en">${e(x.en)}</p><p class="ipa">/${e(g?x.uk:x.us)}/</p><p class="loai">${loaiVi(x.pos)}</p>
    <p class="nghia">${an(1)?'<span class="mo">Nghĩa là gì?</span>':e(x.vi)}</p><p class="cau"${an(2)?' style="visibility:hidden"':''}><span lang="en">${e(x.cau)}</span><small>${e(x.dich)}</small></p>${nutSao(x.b,x.i)}</div>`,
    {lam:1,lui:'nghe-tu',phai:`<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`,chan:`<div class="chan ngtnut"><button class="nut p" data-a="ngtlui" aria-label="Từ trước"${p.n?'':' disabled'}>${ic('lui')}</button><button class="nut" data-a="ngtbat">${ic(p.chay?'dung':'phat')}${p.chay?'Tạm dừng':'Nghe tiếp'}</button><button class="nut p tiep" data-a="ngttoi" aria-label="Từ sau">${ic('lui')}</button></div>`});
    // vẽ lại thì trả con trỏ về đúng nút đang dùng
    if(nut)$(`.bang [data-a=${nut}]`)?.focus({preventScroll:true})}
  function het(){const p=P();luot++;dung();nhaSang();if(!p)return;const n=p.da.size;c.dat({loai:'ngthet',ds:p.ds});if(n)c.vui();
    bang('Nghe từ rảnh tay',`<h2>${n==p.ds.length?`Đã nghe hết ${n} từ`:`Đã nghe ${n} trên ${p.ds.length} từ`}</h2><p>Từ nào chưa nhớ ra kịp thì bấm ngôi sao, lần sau chọn mục Đánh dấu để nghe riêng. Nghe ở đây không đổi lịch ôn từ.</p><ul class="dstu">${p.ds.map(([b,i])=>{const x=w(b,i);return`<li><div><b lang="en">${e(x.en)}</b><br><small>${e(x.vi)}</small></div>${nutSao(b,i)}</li>`}).join('')}</ul>`,{lui:'nghe-tu',chan:'<div class="chan hai"><button class="nut" data-a="ngtlai">Nghe lại</button><a class="nut p" href="#nghe-tu">Chọn từ khác</a></div>'})}
  // rời trang: bỏ mọi việc đang chờ
  const roi=()=>{luot++;nhaSang()};
  document.addEventListener('visibilitychange',()=>{const p=P();if(!p?.chay)return;if(document.hidden){if(matchMedia('(hover:none)').matches)ngung()}else giuSang()});
  document.addEventListener('change',ev=>{if(ev.target.id=='ngtcd'){cd().cd=+ev.target.value;K.luu()}});
  document.addEventListener('keydown',ev=>{if(!P()||ev.ctrlKey||ev.metaKey||ev.altKey||ev.target.matches('input,textarea,select'))return;if(ev.key==' '&&!ev.target.closest('button,a')){ev.preventDefault();batTat()}else if(ev.key=='ArrowRight'){ev.preventDefault();toi(1)}else if(ev.key=='ArrowLeft'){ev.preventDefault();toi(-1)}});
  // danh sách giọng của máy có khi tới trễ
  S()?.addEventListener?.('voiceschanged',()=>{if($('[data-a=ngtchay]'))giuTrang(veChon)});
  return{mo,roi,HD:{ngtnguon:n=>doi(o=>{o.nguon=n.dataset.k}),ngtnghi:n=>doi(o=>{o.nghi=+n.dataset.n}),ngtvi:()=>doi(o=>{o.vi=o.vi?0:1}),ngtcau:()=>doi(o=>{o.cau=o.cau?0:1}),ngtlap:()=>doi(o=>{o.lap=o.lap?0:1}),
    ngtchay:()=>batDau(NGUON[cd().nguon][1]().slice(0,TOI)),ngtlai:()=>batDau(c.V()?.ds||[]),ngtbat:batTat,ngttoi:()=>toi(1),ngtlui:()=>toi(-1)}}}
