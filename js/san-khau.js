// Sân khấu: quản lý chín cảnh 3D phía sau giao diện.
// Để đổi cảnh không khựng và máy luôn mát ở nhịp khung cao nhất (60–120+ hình/giây): dựng hình ở luồng riêng, biên dịch shader không chặn,
// nạp GPU từng phần, tiết kiệm băng thông HDR 32-bit, giãn nhịp cập nhật mây & bóng phản chiếu độc lập với nhịp khung chính.
import {T,V} from './nen3d.js';
import {U,moGoi,NET,nuongNhieu} from './vat-lieu.js';
import {HauKy} from './hau-ky.js';
import {THU_TU,DONG} from './canh.js';
import {gocMay,gomKhung} from './trong-khung.js';
const giam=matchMedia('(prefers-reduced-motion: reduce)');
// Card đồ họa đời cũ (Intel HD Graphics 6000 trong MacBook Air 2015, máy văn phòng) hoặc máy không có card: dùng cấu trúc hình nhẹ để giữ trọn 60 hình/giây.
// Safari giấu tên card nên nhận Mac Intel qua việc thiếu kiểu nén ảnh ASTC mà mọi chip Apple đều có.
const cardYeu=g=>{try{const d=g.getExtension('WEBGL_debug_renderer_info'),n=String(g.getParameter(d?d.UNMASKED_RENDERER_WEBGL:g.RENDERER)||'');if(/swiftshader|llvmpipe|basic render|software|microsoft basic/i.test(n))return true;if(/intel/i.test(n))return!/\barc\b/i.test(n);if(/nvidia|geforce|radeon|amd|apple m\d/i.test(n))return false;return/Mac/.test(navigator.platform)&&navigator.maxTouchPoints<2&&!g.getExtension('WEBGL_compressed_texture_astc')}catch(e){return false}};
// Nhận riêng Intel HD / Iris đời cũ (như MacBook Air Early 2015 dùng Intel HD Graphics 6000, 2 nhân i5, màn 1440×900, 8 GB RAM)
const cardIntelCu=g=>{try{const d=g.getExtension('WEBGL_debug_renderer_info'),n=String(g.getParameter(d?d.UNMASKED_RENDERER_WEBGL:g.RENDERER)||'');return/intel.*(hd|iris)\s*(graphics\s*)?[456]\d{3}/i.test(n)}catch(e){return false}};
// không có card thật, vẽ bằng CPU: cảnh 3D sẽ làm đứng máy nên để ảnh tĩnh, trừ khi người dùng tự chọn
const veBangCPU=g=>{try{const d=g.getExtension('WEBGL_debug_renderer_info');return/swiftshader|llvmpipe|softpipe|apple software/i.test(String(g.getParameter(d?d.UNMASKED_RENDERER_WEBGL:g.RENDERER)))}catch(e){return false}};
// máy dư sức cho bậc cao nhất: Mac chip M và card rời đời mới. Safari trên Mac chỉ ghi "Apple GPU", lúc này ASTC cho biết đó là chip Apple.
const cardManh=g=>{try{if(navigator.maxTouchPoints>1)return false;const d=g.getExtension('WEBGL_debug_renderer_info'),n=String(g.getParameter(d?d.UNMASKED_RENDERER_WEBGL:g.RENDERER)||'');return/apple (m\d|paravirtual)|\brtx\b|radeon rx|radeon pro (5|w)|arc\(tm\)|\barc [ab]\d/i.test(n)||/apple gpu/i.test(n)&&/Mac/.test(navigator.platform)&&!!g.getExtension('WEBGL_compressed_texture_astc')}catch(e){return false}};
const NHO_MAY='chuyentau.nhe',CHUYEN=1.05;// giây để màn sương tan từ cảnh cũ sang cảnh mới
export function sanKhau(cv,anh,bao,chonHinh=0){
  const nho=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<700,cham_=navigator.maxTouchPoints>1&&!nho,Q={net:2048,nhe:0};let nhe=nho,cao=false,intelCu=false,GIU=4,hu=1,DIEM=2.7e6;const camUng=nho||cham_,itNho=(navigator.deviceMemory||8)<4,cores=navigator.hardwareConcurrency||4;
  // DIEM là số điểm ảnh tối đa: bản nhẹ giữ đủ nét 1440×900 (1,45 triệu điểm ảnh) cho MacBook Air 2015 thay vì mờ xuống 1354×850; bậc cao nhất vẽ đủ màn hình Retina
  const datMuc=()=>{Q.net=nhe?1024:cao?4096:2048;Q.nhe=nhe?1:0;GIU=cao?9:nhe&&!nho||itNho?3:nho?5:6;DIEM=nhe?nho?1.7e6:1.45e6:cao?8.3e6:cham_?4.4e6:2.7e6;NET.la=cao?2:1};
  const DAU=()=>nhe?nho?1.15e6:9e9:cham_?2.7e6:9e9,mucDau=m=>Math.min(m,Math.sqrt(DAU()/(W*H)));
  let r=null,hk=null,c=null,cam=null,W=0,H=0,dang=-1,so=0,ban=false,t=0,cu=0,kq=0,cham=0,tong=0,dem=0,ro=0,rx=0,ry=0,mx=0,my=0,veLai=true,rf=0,rn=0,rt0=0,hzMs=16.67,soVe=0,cuBo=null,thap_=0,pp=1,ppMax=1,ch=1,vao=0,leo=false,deu=0,tran=9,ha=null,nen=0,treo=0,day_=0,nuocLuc=-1e9,bongLuc=-1e9,camCuX=9,camCuY=9;
  const nang=V(),tam=V(),_o=V(),_n=V(),_ph=V(),_ng=V(),_up=V(0,1,0);
  let matCard=false;const moLai=()=>{let n=0;try{n=+sessionStorage.getItem('molai')||0;sessionStorage.setItem('molai',n+1)}catch(e){n=9}if(n<3)location.reload()};
  // ảnh chụp chín ga giải nén sẵn để bấm là hiện; che = lúc ảnh bắt đầu phủ, phủ kín rồi thì ngừng vẽ cảnh cũ để dồn sức cho cảnh mới
  const anhNen=i=>'img/nen-'+THU_TU[i][1]+(innerWidth/innerHeight<.75?'-d.webp':'.webp');// màn hình dọc dùng ảnh dọc, không phải phóng to ảnh ngang
  const anhGa=[],napAnh=i=>anhGa[i]??=(()=>{const a=new Image();a.decoding='async';a.src=anhNen(i);return a})();let che=0;const nghi=ms=>new Promise(x=>setTimeout(x,ms)),PHU=520;// PHU: ảnh phủ kín sau chừng này mili giây, khớp với css
  // ảnh giải nén xong mới cho phủ dần lên; trong lúc đó cảnh cũ vẫn chuyển động. ngay: cảnh 3D vừa mất, cần ảnh liền
  const hienAnh=async(i,ngay)=>{const n=anhNen(i),a=napAnh(i);if(anh.classList.contains('hien')&&anh.getAttribute('src')==n)return;
    if(!ngay&&dang>=0&&(c||anh.classList.contains('hien'))){await Promise.race([a.decode?.().catch(()=>{}),nghi(600)]);if(i!=dang||c?.i==i)return}
    const co=anh.classList.contains('hien');anh.classList.toggle('bay',!ngay&&!!(c||co));anh.style.setProperty('--hu',hu);
    if(co){const l=anh.cloneNode();l.removeAttribute('id');l.className='lopanh';anh.before(l);anh.style.transition='none';anh.classList.remove('hien');void anh.offsetWidth;anh.style.transition='';setTimeout(()=>l.remove(),PHU+80)}else che=performance.now();
    anh.src=n;void anh.offsetWidth;anh.classList.add('hien')},boAnh=()=>{anh.classList.remove('hien');che=0};
  const hong=giu=>{if(!giu)try{r?.forceContextLoss?.()}catch(e){}r=null;c=null;cv.hidden=true;anh.classList.add('hien');bao?.(false);if(!giu)try{kho.clear();viec.length=0;for(const w of tho)w.k.terminate();tho.length=0}catch(e){}};
  try{r=new T.WebGLRenderer({canvas:cv,antialias:false,depth:false,alpha:false,powerPreference:'high-performance'});r.debug.checkShaderErrors=false;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;r.setPixelRatio(1);cam=new T.PerspectiveCamera(45,1,.3,4000);cam.layers.enable(1);const gl=r.getContext();if(!chonHinh&&!/[?&]ve=1/.test(location.search)&&veBangCPU(gl))throw Error('Không có card đồ họa, dùng ảnh tĩnh');intelCu=cardIntelCu(gl);let nhoMay=false;try{nhoMay=localStorage.getItem(NHO_MAY)=='1'}catch(e){}nhe=chonHinh==2||chonHinh!=1&&(nho||nhoMay||cardYeu(gl));cao=!nhe&&(cardManh(gl)||chonHinh==1&&navigator.maxTouchPoints<2&&!cardYeu(gl)||/[?&]cao=1/.test(location.search));datMuc();hk=new HauKy(r,nhe?0:cao?2:1);
    // màn hình dải màu rộng (MacBook Pro, iPad Pro): lồng đèn, hoàng hôn, ngói vàng rực đúng sắc hơn
    try{if(!nhe&&matchMedia('(color-gamut:p3)').matches&&'drawingBufferColorSpace'in gl){gl.drawingBufferColorSpace='display-p3';if(gl.drawingBufferColorSpace=='display-p3')hk.gh.uniforms.p3.value=1}}catch(e){}}catch(e){hong()}
  if(r){cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(r){if(dang>=0)hienAnh(dang,true);hong(true)}});
    // iPad hay thu hồi card khi ứng dụng nằm nền lâu: tạm dùng ảnh, về màn hình ga thì mở lại cảnh 3D
    cv.addEventListener('webglcontextrestored',()=>{if(!cv.hidden)return;matCard=true;if(!ban)moLai()})}
  const co=()=>{doLuc=dai=0;W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;if(!r){if(dang>=0&&anh.getAttribute('src')!=anhNen(dang)){anhGa.length=0;anh.src=anhNen(dang)}return}const dpr=Math.min(devicePixelRatio||1,2),m=Math.min(devicePixelRatio||1,nho?2.4:2,Math.sqrt(DIEM/(W*H)));if(Math.abs(m-ppMax)>.01){pp=pp>=ppMax?mucDau(m):Math.min(pp,m);ppMax=m}pp=Math.min(pp,ppMax);const tyNet=pp/dpr;hk.gh.uniforms.net.value=tyNet>=.98?0:Math.max(.05,Math.min(.24,(1-tyNet)*.6));const w=Math.max(2,Math.round(W*pp)),h=Math.max(2,Math.round(H*pp));const doi=cv.width!=w||cv.height!=h;if(doi){r.setSize(w,h,false);nuocLuc=-1e9;if(ch<1)ch=1}hk.co(w,h);if(c)gomKhung(c,W,H);dat();veLai=true;if(doi&&c)ve(0,performance.now())};// đổi cỡ là khung tranh bị xóa trắng: vẽ lại ngay, không thì cả cảnh tắt đen một khung hình
  // góc máy: khi mở bảng học, dời khung hình để danh thắng nằm trong phần còn trống; lúc ngắm cảnh máy trôi rất chậm (không cấp phát vector mỗi khung)
  const dat=()=>{if(!c||!cam)return;const K=c.khung,{k,fov,x0,y0,x1,y1}=gocMay(K,W,H),troi=giam.matches?0:1;cam.fov=fov;cam.aspect=W/H;cam.near=K.gan||.3;
    const x=rx*.5+Math.sin(t*.07)*.55*troi,y=ry*.35+Math.sin(t*.053+1)*.3*troi;
    _o.set(k.o[0],k.o[1],k.o[2]);_n.set(k.n[0],k.n[1],k.n[2]);const d=K.xa||_o.distanceTo(_n);_ph.subVectors(_n,_o).normalize();_ng.crossVectors(_ph,_up).normalize();const e=1-vao;
    _o.addScaledVector(_ng,x*d*.05).addScaledVector(_ph,-e*e*d*.055*troi);_o.y=Math.max(_o.y+y*d*.035,K.thap??.9);cam.position.copy(_o);cam.lookAt(_n);
    const di=ch<1?(1-ch)*(1-ch)*(1-ch)*.03*hu:0;// cảnh mới trôi vào theo chiều tàu chạy
    cam.setViewOffset(W,H,W*(x0+(x1-x0)*ro-di),H*(y0+(y1-y0)*ro),W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();
    const s=c.mt.sun;tam.set(s.x,s.y,s.z).multiplyScalar(3000).add(cam.position).project(cam);const v=tam.z<1&&(s.x*_ph.x+s.y*_ph.y+s.z*_ph.z)>0?Math.max(0,1-Math.max(0,Math.abs(tam.x)-.9,Math.abs(tam.y)-.9)*1.6):0;nang.set(tam.x*.5+.5,tam.y*.5+.5,v)};

  /* ---------- dựng trước ở luồng riêng ---------- */
  const tho=[],cho=new Map(),kho=new Map(),viec=[],maxTho=cores<=4||intelCu?1:2;let ma=0;
  const goiTho=i=>{const ten=THU_TU[i][0],id=++ma;return new Promise(async(x,z)=>{
    const tay=async()=>{try{const m=await import('./tho.js');x(m.lam(ten,Q)[0])}catch(e){z(e)}};
    // máy nhiều nhân dùng 2 thợ; máy 2 nhân như MacBook Air 2015 chỉ dùng 1 thợ để khỏi tranh CPU với luồng vẽ 60 hình/giây
    let w=tho.find(w=>!w.ban);if(!w&&tho.length<maxTho){try{const k=new Worker(new URL('./tho.js',import.meta.url),{type:'module'});w={k,ban:0,hong:0};k.onmessage=({data})=>{w.ban--;const f=cho.get(data.id);cho.delete(data.id);data.loi?f?.z(Error(data.loi)):f?.x(data.k)};k.onerror=e=>{e.preventDefault?.();w.hong=1;for(const[a,f]of cho)if(f.w==w){cho.delete(a);w.ban--;f.tay()}};tho.push(w)}catch(e){}}
    w??=tho.reduce((a,b)=>!a||b.ban<a.ban?b:a,null);if(!w||w.hong)return tay();w.ban++;cho.set(id,{x,z,w,tay});w.k.postMessage({id,ten,q:Q})})};
  // việc nặng trên GPU được chia nhỏ, mỗi khung hình chỉ làm trong vài phần nghìn giây
  // và chỉ giao đợt mới khi card báo đã xong đợt trước, nếu không hàng đợi đầy sẽ làm cả trang đứng lại
  let rao=null,raoLuc=0,dot=3;const xongDot=()=>{if(!rao)return true;const g=r.getContext(),tre=performance.now()-raoLuc;if(g.getSyncParameter(rao,g.SYNC_STATUS)!=g.SIGNALED&&tre<15000)return false;g.deleteSync(rao);rao=null;dot=tre>70?1:tre>38?Math.max(1,dot>>1):Math.min(24,dot*2);return true};
  const lam=ms=>{if(!viec.length||!r||!xongDot())return;const t0=performance.now();let n=0;while(viec.length&&n<dot&&performance.now()-t0<ms){viec.splice(Math.max(0,viec.findIndex(v=>v.i==dang)),1)[0].f();n++}if(r){const g=r.getContext();rao=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);raoLuc=performance.now();g.flush()}};
  const xepCho=(i,f)=>new Promise((x,z)=>viec.push({i,f:()=>{try{x(f())}catch(e){z(e)}}}));// việc của ga đang bấm luôn làm trước
  let nongHK=false,nhieu3=null;const ca2=s=>{const c=new T.PerspectiveCamera(s.khung.cam.f,1.6,s.khung.gan||.3,4000);c.layers.enable(1);c.position.set(...s.khung.cam.o);c.lookAt(new T.Vector3(...s.khung.cam.n));c.updateMatrixWorld();return c};
  const lay=i=>{let k=kho.get(i);if(k){kho.delete(i);kho.set(i,k);return k.hua}
    k={i,bo:false};kho.set(i,k);const xep=f=>xepCho(i,f);k.hua=(async()=>{nhieu3??=nuongNhieu(r);const g=await goiTho(i);await nhieu3;if(k.bo||!r)return null;
      const s=await xep(()=>{if(k.bo||!r)return null;const sc=moGoi(g),x={i,sc,mt:g.mt,khung:g.khung,nuoc:sc.getObjectByName('nuoc'),troi:sc.getObjectByName('troi'),den:sc.getObjectByName('den'),bong:[]};sc.traverse(o=>{if(o.isLight){o.layers.enable(31);if(o.castShadow)x.bong.push(o)}});sc.updateMatrixWorld(true);gomKhung(x,W,H);Object.assign(x,DONG[THU_TU[i][0]]?.(n=>sc.getObjectByName(n),sc)||{});return x});if(!s)return null;k.c=s;
      const ca=new T.PerspectiveCamera(60,1,.1,5000);ca.layers.set(31);ca.position.set(0,40,200);ca.lookAt(0,0,0);ca.updateMatrixWorld();
      await xep(()=>{if(k.bo||!r)return;r.setRenderTarget(hk.am);const p=Promise.all([r.compileAsync(s.sc,cam),s.troi?.nong(r)]);r.setRenderTarget(null);k.p=p});await k.p;if(k.bo||!r)return null;
      // làm nóng từng vật một: nạp hình lên card, nối shader cho ảnh chính, ảnh phản chiếu và bóng đổ
      const ds=[];s.sc.traverse(o=>{if(o.isMesh||o.isPoints)ds.push(o)});const am=(o,rt,bong)=>()=>{if(k.bo||!r)return;const m=o.layers.mask,f=o.frustumCulled,n=r.shadowMap.needsUpdate;o.layers.set(31);o.frustumCulled=false;r.shadowMap.needsUpdate=bong;r.setRenderTarget(rt);r.render(s.sc,ca);r.setRenderTarget(null);r.shadowMap.needsUpdate=n;o.layers.mask=m;o.frustumCulled=f};
      await Promise.all(ds.flatMap(o=>[xep(am(o,hk.am2,false)),xep(am(o,hk.am,!!o.castShadow))]));
      if(!nongHK){nongHK=true;await Promise.all(hk.nong().map(f=>xep(f)))}
      // vẽ thử trọn khung đầu tiên từng phần: bóng đổ, ảnh phản chiếu, ảnh chính
      await xep(()=>{if(r&&!k.bo&&s.nuoc){const cu=cam.layers.mask;s.nuoc.ve(r,s.sc,ca2(s),256,256);cam.layers.mask=cu}});
      // diễn tập: vẽ ngầm trọn cảnh đúng cỡ màn hình một lần (khung sau vẽ đè lên), để lúc bấm không còn việc nào phải làm lần đầu
      await xep(()=>{if(!r||k.bo||!hk.w)return;const n=r.shadowMap.needsUpdate;r.shadowMap.needsUpdate=true;r.setRenderTarget(hk.A);r.render(s.sc,ca2(s));r.setRenderTarget(null);r.shadowMap.needsUpdate=n});
      if(k.bo)return null;k.xong=true;return s})();k.hua.catch(e=>{console.error(e);kho.delete(i)});return k.hua};
  const bo=k=>{k.bo=true;kho.delete(k.i);const s=k.c;if(!s)return;s.sc.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose();o.shadow?.map?.dispose();o.don?.();const m=o.material;if(m?.isShaderMaterial)m.dispose()})};
  const xaGa=i=>{const n=THU_TU.length,d=((i-dang)%n+n)%n;return Math.min(d,n-d)};// ga nằm vòng tròn: sau Vũng Tàu lại tới Hội An
  const donKho=()=>{for(const k of[...kho.values()].sort((a,b)=>xaGa(b.i)-xaGa(a.i))){if(kho.size<=GIU)break;if(k.i!=dang&&k.c!=c)bo(k)}};
  const moi=i=>{if(r&&i>=0&&i<THU_TU.length&&!kho.has(i)){lay(i).catch(()=>{})}};
  // dựng sẵn lần lượt từng ga, gần trước xa sau, để một luồng luôn rảnh cho ga vừa bấm. Điện thoại dựng hai ga mỗi bên (mỗi cảnh 15 đến 45 MB), máy mạnh dựng đủ các ga
  let hen=0,lan=0;const keBen=()=>{clearTimeout(hen);const l=++lan;hen=setTimeout(async()=>{const n=THU_TU.length;
    for(let i=0;i<n;i++)napAnh(i);
    for(const d of[1,-1,2,-2,3,-3,4,-4].slice(0,Math.min(GIU,cao?9:5)-1)){if(l!=lan||!r)return;while(document.hidden){await nghi(1000);if(l!=lan)return}const j=(dang+d+n)%n;if(!kho.get(j)?.xong){try{await lay(j)}catch(e){}await nghi(intelCu?300:150)}if(l==lan)donKho()}},1300)};
  async function chon(i){if(i==dang)return;if(dang>=0){const n=THU_TU.length;hu=((i-dang)%n+n)%n<=n/2?1:-1}dang=i;lan++;if(!r||!c||!kho.get(i)?.xong)hienAnh(i);if(!r)return;bao?.(true);
    try{const s=await lay(i);if(i!=dang||!s||!r)return;const con=che?PHU-(performance.now()-che):0;if(c&&con>0){await nghi(con);if(i!=dang||!r)return}const tuAnh=anh.classList.contains('hien');if(c&&!tuAnh)hk.chup();hk.gh.uniforms.hu.value=hu;if(cuBo&&cuBo==c){const b=cuBo;cuBo=null;setTimeout(()=>bo({c:b,i:-1}),50)}ch=c&&!tuAnh&&!giam.matches?0:1;vao=giam.matches||tuAnh&&c?1:0;c=s;ro=ban?1:0;t=Math.max(t,2);c.den?.dat(so);c.den?.ngay();tong=dem=0;nuocLuc=bongLuc=-1e9;co();r.shadowMap.needsUpdate=true;ve(.016,performance.now());boAnh();keBen()}
    catch(e){console.error(e)}
    if(i==dang)bao?.(false)}
  const anhU=()=>{const m=c.mt;for(const k of['sun','fa','fb'])U[k].value.copy(m[k]);U.fd.value=m.fd;U.fh.value=m.fh||0;U.fy.value=m.fy||0;U.gio.value=m.gio??1;U.den.value=m.den??1};
  // Điện thoại: bảng học che gần kín màn thì cảnh vẫn chạy đủ nhịp, chỉ tô kỹ dải còn nhìn thấy phía trên bảng, để dành sức cho thẻ và nút bấm.
  // Bảng vừa đổi còn đang mờ dần vào thì tô trọn màn trong giây lát.
  let banLuc=0,doLuc=0,dai=0,nhuong=false,uuTienDen=0,henVe=0;
  const catDai=(now,uuTien)=>{
    if(!ban||W>900||ch<1||vao<1||now-banLuc<=900)return 0;
    if(!uuTien&&(!doLuc||now-doLuc>500)){
      doLuc=now;dai=0;
      const el=document.querySelector('.bang');if(!el)return 0;
      const a=cv.getBoundingClientRect(),b=el.getBoundingClientRect(),s=getComputedStyle(el);
      const bk=v=>Math.max(...v.split(/\s+/).map(x=>(parseFloat(x)||0)*(x.endsWith('%')?Math.max(b.width,b.height)/100:1)));
      const tl=bk(s.borderTopLeftRadius),tr=bk(s.borderTopRightRadius),bl=bk(s.borderBottomLeftRadius),br=bk(s.borderBottomRightRadius);
      if(!a.height||b.left>a.left||b.right<a.right||b.bottom<a.bottom)return 0;
      if(b.bottom-a.bottom<bl&&a.left-b.left<bl)return 0;
      if(b.bottom-a.bottom<br&&b.right-a.right<br)return 0;
      const h=Math.max(0,b.top-a.top)+Math.max(44,tl,tr);
      if(h+32<a.height)dai=h/a.height;
    }
    return dai;
  };
  const ve=(dt,now=performance.now(),uuTien=false)=>{if(!r||!c)return;const dai=catDai(now,uuTien);t+=dt;U.t.value=t;anhU();if(!uuTien)c.troi?.ve(r,cam,hk.w,hk.h,now);c.chay?.(t,dt,cam,c.khung);c.den?.chay(t,dt);
    // bóng đổ động (tàu Hải Vân, cầu Trường Tiền) cập nhật theo thời gian thực (~6 lần/giây) thay vì theo số khung hình, tránh vẽ thừa 24 lần/giây trên màn 120 Hz
    if(!uuTien&&c.khung.bongDong&&now-bongLuc>=Math.max(dai?250:0,c.khung.bongDong*32)){bongLuc=now;r.shadowMap.needsUpdate=true}
    // mặt nước gợn sóng và lấp lánh ở trọn nhịp màn hình (60–120+ hình/giây), còn ảnh phản chiếu lật ngược vẽ lại mỗi ~30 ms là mượt không phân biệt được
    if(!uuTien&&c.nuoc&&(nuocLuc<0||now-nuocLuc>=(dai?220:ban?nhuong?110:55:30)||!dai&&Math.hypot(rx-camCuX,ry-camCuY)>.14)){nuocLuc=now;camCuX=rx;camCuY=ry;const rMax=dai?384:nhe?512:cao?960:768,ty=Math.min(dai?.25:nhe?.36:cao?.46:.42,rMax/Math.max(1,hk.w,hk.h));c.nuoc.ve(r,c.sc,cam,Math.max(256,Math.round(hk.w*ty)),Math.max(256,Math.round(hk.h*ty)))}
    const bongCho=uuTien&&r.shadowMap.needsUpdate;
    if(bongCho)r.shadowMap.needsUpdate=false;
    try{hk.ve(c.sc,cam,c.mt.sac||{},nang,ch,dai,ban&&W<=900)}finally{if(bongCho)r.shadowMap.needsUpdate=true}};
  // máy vẫn chậm dù đã hạ độ nét: hạ bậc để giữ trọn nhịp màn hình mượt nhất có thể
  const haCao=()=>{cao=false;hk.tatAO();datMuc();ppMax=0;co()};
  const haBac=()=>{if(nhe||chonHinh==1)return;nhe=true;datMuc();try{localStorage.setItem(NHO_MAY,'1')}catch(e){}for(const k of[...kho.values()])if(k.c!=c||!k.xong)bo(k);else kho.delete(k.i);cuBo=c;hk.haNhe();const i=dang;dang=-1;chon(i)};
  const vong=now=>{requestAnimationFrame(vong);
    // tự đo tần số quét thật của màn hình (60 Hz, 120 Hz ProMotion, 144 Hz...); không khóa 30 hay 60 hình/giây trên màn hình ga ở bất kỳ chế độ nào
    {const d=now-rt0;rt0=now;if(d>2&&d<40){rf+=d;if(++rn>=30){hzMs=Math.max(4,Math.min(20,rf/rn));rf=rn=0}}}
    const uuTien=ban&&W<=900&&now<uuTienDen;
    if(uuTien){
      // Nhường toàn bộ callback rAF hiện tại cho giao diện trước khi giao việc vẽ cảnh.
      if(!henVe&&now-cu>=48)henVe=setTimeout(()=>{
        henVe=0;
        if(ban&&W<=900&&performance.now()<uuTienDen)buoc(now,true);
      },0);
      return;
    }
    if(henVe){clearTimeout(henVe);henVe=0}
    buoc(now,false);
  };
  const buoc=(now,uuTien)=>{
    if(document.hidden||!r){cu=now;return}if(!c||che&&dang!=c.i&&now-che>PHU){if(!uuTien)lam(12);cu=now;return}
    const that=(now-cu)/1000||.016,dt=Math.min(.1,that),lang=giam.matches;const mt=ban?1:0;if(Math.abs(mt-ro)>.002){ro=lang?mt:ro+(mt-ro)*Math.min(1,dt*4);veLai=true}
    if(lang){if(!uuTien)lam(8);if(!veLai&&now-kq<1200)return;kq=now;cu=now;veLai=false;dat();ve(0,now,uuTien);return}
    // màn hình ga chạy trọn tần số quét tối đa của màn hình (kể cả bản Nhẹ máy); khi mở bảng học phủ kín phần lớn màn hình thì hạ nhẹ nhịp nền để mát máy
    const gioi=uuTien?48:ban&&ch>=1?(W<=900?31:hzMs<11?15:0):0;
    if(gioi&&now-cu<gioi){if(!uuTien&&viec.length)lam(4);return}
    cu=now;rx+=(mx-rx)*Math.min(1,dt*2);ry+=(my-ry)*Math.min(1,dt*2);soVe++;if(ch<1)ch=Math.min(1,ch+Math.min(dt,.04)/CHUYEN);if(vao<1)vao=Math.min(1,vao+Math.min(dt,.04)/4.5);dat();ve(dt,now,uuTien);
    if(uuTien){tong=dem=treo=0;return}
    // tự cân độ nét theo nhịp thực tế; không đo lúc đang nạp cảnh
    if(viec.length){if(ch>=1||viec.some(v=>v.i==dang))lam(Math.max(ch<1?2:4,dt*220));tong=dem=0;return}
    if(that>1.2&&++treo<3){tong=dem=0;return}if(that<=1.2)treo=0;
    tong+=that;if(!nhuong&&tong>8&&dem<24&&nhe&&!chonHinh&&!/[?&]ve=1/.test(location.search)){if(doCard()<120){tong=dem=0;return}console.warn('Máy không kham nổi cảnh 3D, chuyển sang ảnh tĩnh');hienAnh(dang,true);hong();return}
    if(++dem>=45){const tb=tong/dem;tong=dem=0;if(!ban)canNet(tb)}};
  // Cân độ nét theo tb (giây/khung) so với tần số quét thật của màn hình để luôn giữ hình/giây cao nhất mà máy kham nổi
  const san=()=>(devicePixelRatio||1)*(day_>2?.34:.46),SAN=()=>Math.min(ppMax,Math.max(.65,san()));
  const doCard=()=>{const g=r.getContext(),o=new Uint8Array(4),xong=()=>{r.setRenderTarget(null);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,o)};let m=1e9;try{for(let i=0;i<2;i++){xong();const a=performance.now();ve(0,performance.now());xong();m=Math.min(m,performance.now()-a)}}catch(e){}return m};
  const canNet=tb=>{
    const s=SAN(),muc=Math.max(1/144,hzMs/1000),dich=Math.max(nen,muc*1.28);
    if(tb<muc*1.12)nen=0;
    // hệ điều hành tự ghìm nhịp (Tiết kiệm pin, cửa sổ bị che) mà card vẫn vẽ nhanh thì không hạ độ nét vô ích
    if(tb>dich&&doCard()<Math.min(18,tb*450)){ha=null;leo=false;deu=thap_=0;return}
    if(camUng&&!ha&&deu<3)deu=tb>muc*1.15&&tb<muc*1.85&&pp>ppMax*.72?deu+1:0;if(deu==3&&!ha){deu=4;leo=false;ha={tb,pp};pp=Math.max(s,pp*.88);tran=pp;cham=0;co();return}
    if(ha){const cu=ha;ha=null;if(tb>cu.tb*.92&&tb>muc*1.08&&tb<.05){pp=Math.min(ppMax,cu.pp);nen=tb*1.12;co();return}}
    if(tb>.036&&pp<=s*1.2&&!nhe){if(++thap_>1){haBac();return}}else thap_=0;
    if(tb>dich&&cao&&pp<=ppMax*.62){haCao();return}
    if(tb>dich){if(pp>s+.01){cham=0;if(leo){leo=false;tran=pp*.95;pp=Math.max(s,pp/1.1);co();return}ha={tb,pp};pp=Math.max(s,pp*(tb>muc*2.1?.76:.88));co()}else if(tb>muc*2.4&&day_<3)day_++;return}
    leo=false;if(tb<muc*1.08&&pp<Math.min(ppMax,tran)-.01&&++cham>(camUng?4:6)){cham=0;leo=true;pp=Math.min(ppMax,tran,pp*1.1);co()}};
  // quay lại ứng dụng: đo lại từ đầu, và nếu trước đó đã phải hạ thì thử lại mức nét ban đầu
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;cu=performance.now();tong=dem=treo=cham=day_=nen=0;ha=null;leo=false;deu=0;tran=9;nuocLuc=bongLuc=-1e9;if(r&&W&&pp<mucDau(ppMax)-.01){pp=mucDau(ppMax);co()}});
  addEventListener('resize',co);addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2}},{passive:true});
  addEventListener('the-tu-tuong-tac',()=>{
    if(!ban||!nhuong||W>900)return;
    const now=performance.now();
    if(now>=uuTienDen)tong=dem=0;
    uuTienDen=now+520;
  });
  co();requestAnimationFrame(vong);
  return{chon,moi,den(n){so=n;c?.den?.dat(n);veLai=true},vui(){c?.vui?.()},nghieng(x,y){mx=Math.max(-1,Math.min(1,x));my=Math.max(-1,Math.min(1,y))},
  // một điểm trong cảnh nằm ở đâu trên màn hình (điểm ảnh), và một mét ở đó dài bao nhiêu điểm ảnh; cảnh 3D chưa hiện thì trả null
  chieu(x,y,z){if(!c||!cam||cv.hidden)return null;const o=cv.getBoundingClientRect(),p=(a,b)=>{const v=cam.position.clone().set(a,b,z).project(cam);return[o.left+(v.x+1)/2*o.width,o.top+(1-v.y)/2*o.height]},A=p(x,y),B=p(x,y+1);return[...A,Math.abs(B[1]-A[1])]},
  nhuong(b){nhuong=!!b;if(!b)uuTienDen=0},ban(b){ban=b;banLuc=performance.now();doLuc=dai=0;if(!b){nhuong=false;uuTienDen=0}veLai=true;if(!b&&matCard)moLai()},get co3d(){return!!r},get nhe(){return nhe&&!nho},get intelCu(){return intelCu},get bac(){return nhe?0:cao?2:1},get so_(){return{trong:()=>({r,c,cam,hk,ve}),bac:nhe?0:cao?2:1,san:[...kho.values()].filter(k=>k.xong).map(k=>k.i),p3:hk?.gh.uniforms.p3.value,viec:viec.length,dang,co:!!c,pp:+pp.toFixed(2),nhe,intelCu,w:hk?.w,h:hk?.h,hz:Math.round(1000/hzMs)}},get soVe(){return soVe},get dang(){return dang},get san(){return[...kho.values()].filter(k=>k.c).map(k=>k.i)}}
}
