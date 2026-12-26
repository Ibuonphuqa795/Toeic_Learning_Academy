// Sân khấu: quản lý bảy cảnh 3D phía sau giao diện.
// Để đổi cảnh không khựng: dựng hình ở luồng riêng, biên dịch shader không chặn, nạp GPU từng phần mỗi khung hình,
// dựng sẵn các ga khác. Bấm sang ga chưa dựng xong thì hiện ngay ảnh chụp của ga đó, xong mới hòa sang cảnh 3D.
// Hỏng WebGL thì dùng ảnh tĩnh.
import {T,V} from './nen3d.js';
import {U,moGoi,NET,nuongNhieu} from './vat-lieu.js';
import {HauKy} from './hau-ky.js';
import {THU_TU,DONG} from './canh.js';
const giam=matchMedia('(prefers-reduced-motion: reduce)');
// Card đồ họa đời cũ (Intel trong MacBook Air 2016, máy văn phòng) hoặc máy không có card: dùng bản nhẹ ngay từ đầu.
// Safari giấu tên card nên nhận Mac Intel qua việc thiếu kiểu nén ảnh ASTC mà mọi chip Apple đều có.
const cardYeu=g=>{try{const d=g.getExtension('WEBGL_debug_renderer_info'),n=String(g.getParameter(d?d.UNMASKED_RENDERER_WEBGL:g.RENDERER)||'');if(/swiftshader|llvmpipe|basic render|software|microsoft basic/i.test(n))return true;if(/intel/i.test(n))return!/\barc\b/i.test(n);if(/nvidia|geforce|radeon|amd|apple m\d/i.test(n))return false;return/Mac/.test(navigator.platform)&&navigator.maxTouchPoints<2&&!g.getExtension('WEBGL_compressed_texture_astc')}catch(e){return false}};
// không có card thật, vẽ bằng CPU: cảnh 3D sẽ làm đứng máy nên để ảnh tĩnh, trừ khi người dùng tự chọn
const veBangCPU=g=>{try{const d=g.getExtension('WEBGL_debug_renderer_info');return/swiftshader|llvmpipe|softpipe|apple software/i.test(String(g.getParameter(d?d.UNMASKED_RENDERER_WEBGL:g.RENDERER)))}catch(e){return false}};
// máy dư sức cho bậc cao nhất: Mac chip M và card rời đời mới. Safari trên Mac chỉ ghi "Apple GPU", lúc này ASTC cho biết đó là chip Apple.
const cardManh=g=>{try{if(navigator.maxTouchPoints>1)return false;const d=g.getExtension('WEBGL_debug_renderer_info'),n=String(g.getParameter(d?d.UNMASKED_RENDERER_WEBGL:g.RENDERER)||'');return/apple (m\d|paravirtual)|\brtx\b|radeon rx|radeon pro (5|w)|arc\(tm\)|\barc [ab]\d/i.test(n)||/apple gpu/i.test(n)&&/Mac/.test(navigator.platform)&&!!g.getExtension('WEBGL_compressed_texture_astc')}catch(e){return false}};
const NHO_MAY='chuyentau.nhe';
export function sanKhau(cv,anh,bao,chonHinh=0){
  const nho=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<700,cham_=navigator.maxTouchPoints>1&&!nho,Q={net:2048,nhe:0};let nhe=nho,cao=false,GIU=4,DIEM=2.7e6;const camUng=nho||cham_;
  // DIEM là số điểm ảnh tối đa: bậc cao nhất vẽ đủ màn hình Retina của MacBook Pro, iPad và điện thoại bắt đầu ở mức DAU vừa phải rồi tự nhích lên khi máy còn sức
  const datMuc=()=>{Q.net=nhe?1024:cao?4096:2048;Q.nhe=nhe?1:0;GIU=nhe?2:cao?8:4;DIEM=nhe?nho?1.7e6:1.15e6:cao?8.3e6:cham_?4.4e6:2.7e6;NET.la=cao?2:1};
  const DAU=()=>nhe?nho?1.15e6:9e9:cham_?2.7e6:9e9,mucDau=m=>Math.min(m,Math.sqrt(DAU()/(W*H)));
  let r=null,hk=null,c=null,cam=null,W=0,H=0,dang=-1,so=0,ban=false,t=0,cu=0,kq=0,cham=0,tong=0,dem=0,ro=0,rx=0,ry=0,mx=0,my=0,veLai=true,khung=0,lim=11,thu=0,rf=0,rn=0,rt0=0,chamTay=0,truot=0,soVe=0,cuBo=null,thap_=0,pp=1,ppMax=1,ch=1,vao=0,leo=false,deu=0,tran=9,ha=null,nen=0,treo=0,day_=0;
  const nang=V(),tam=V();
  let matCard=false;const moLai=()=>{let n=0;try{n=+sessionStorage.getItem('molai')||0;sessionStorage.setItem('molai',n+1)}catch(e){n=9}if(n<3)location.reload()};
  // ảnh chụp bảy ga giải nén sẵn để bấm là hiện; che = lúc ảnh bắt đầu phủ, phủ kín rồi thì ngừng vẽ cảnh cũ để dồn sức cho cảnh mới
  const anhNen=i=>'img/nen-'+THU_TU[i][1]+(innerWidth/innerHeight<.75?'-d.webp':'.webp');// màn hình dọc dùng ảnh dọc, không phải phóng to ảnh ngang
  const anhGa=[],napAnh=i=>anhGa[i]??=(()=>{const a=new Image();a.src=anhNen(i);a.decode?.().catch(()=>{});return a})();let che=0;
  const hienAnh=i=>{const n=anhNen(i),co=anh.classList.contains('hien');napAnh(i);if(co&&anh.getAttribute('src')==n)return;
    if(co){const l=anh.cloneNode();l.removeAttribute('id');l.className='lopanh';anh.before(l);anh.style.transition='none';anh.classList.remove('hien');void anh.offsetWidth;anh.style.transition='';setTimeout(()=>l.remove(),450)}else che=performance.now();
    anh.src=n;void anh.offsetWidth;anh.classList.add('hien')},boAnh=()=>{anh.classList.remove('hien');che=0};
  const hong=giu=>{if(!giu)try{r?.forceContextLoss?.()}catch(e){}r=null;c=null;cv.hidden=true;anh.classList.add('hien')};
  try{r=new T.WebGLRenderer({canvas:cv,antialias:false,depth:false,alpha:false,powerPreference:'high-performance'});r.debug.checkShaderErrors=false;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;r.setPixelRatio(1);cam=new T.PerspectiveCamera(45,1,.3,4000);cam.layers.enable(1);if(!chonHinh&&!/[?&]ve=1/.test(location.search)&&veBangCPU(r.getContext()))throw Error('Không có card đồ họa, dùng ảnh tĩnh');let nhoMay=false;try{nhoMay=localStorage.getItem(NHO_MAY)=='1'}catch(e){}nhe=chonHinh==2||chonHinh!=1&&(nho||nhoMay||cardYeu(r.getContext()));cao=!nhe&&(cardManh(r.getContext())||chonHinh==1&&navigator.maxTouchPoints<2&&!cardYeu(r.getContext())||/[?&]cao=1/.test(location.search));datMuc();hk=new HauKy(r,nhe?0:cao?2:1);
    // màn hình dải màu rộng (MacBook Pro, iPad Pro): lồng đèn, hoàng hôn, ngói vàng rực đúng sắc hơn
    try{const g=r.getContext();if(!nhe&&matchMedia('(color-gamut:p3)').matches&&'drawingBufferColorSpace'in g){g.drawingBufferColorSpace='display-p3';if(g.drawingBufferColorSpace=='display-p3')hk.gh.uniforms.p3.value=1}}catch(e){}}catch(e){hong()}
  if(r){cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(r){if(dang>=0)hienAnh(dang);hong(true)}});
    // iPad hay thu hồi card khi ứng dụng nằm nền lâu: tạm dùng ảnh, về màn hình ga thì mở lại cảnh 3D
    cv.addEventListener('webglcontextrestored',()=>{if(!cv.hidden)return;matCard=true;if(!ban)moLai()})}
  const co=()=>{W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;if(!r)return;const m=Math.min(devicePixelRatio||1,nho?2.4:2,Math.sqrt(DIEM/(W*H)));if(Math.abs(m-ppMax)>.01){pp=pp>=ppMax?mucDau(m):Math.min(pp,m);ppMax=m}pp=Math.min(pp,ppMax);hk.gh.uniforms.net.value=Math.max(.05,Math.min(.24,(1-pp/Math.min(devicePixelRatio||1,2))*.6));const w=Math.max(2,Math.round(W*pp)),h=Math.max(2,Math.round(H*pp));const doi=cv.width!=w||cv.height!=h;if(doi)r.setSize(w,h,false);hk.co(w,h);dat();veLai=true;if(doi&&c)ve(0)};// đổi cỡ là khung tranh bị xóa trắng: vẽ lại ngay, không thì cả cảnh tắt đen một khung hình
  // góc máy: khi mở bảng học, dời khung hình để danh thắng nằm trong phần còn trống; lúc ngắm cảnh máy trôi rất chậm
  const dat=()=>{if(!c||!cam)return;const K=c.khung,doc=W/H<.95,hep=W<=900,k=doc?K.doc:K.cam,troi=giam.matches?0:1;cam.fov=!doc&&W/H<1.45?k.f*1.45/(W/H)*.82+k.f*.18:k.f;cam.aspect=W/H;cam.near=K.gan||.3;
    const x=rx*.5+Math.sin(t*.07)*.55*troi,y=ry*.35+Math.sin(t*.053+1)*.3*troi;const o=new T.Vector3(...k.o),n=new T.Vector3(...k.n),d=K.xa||o.distanceTo(n),ph=new T.Vector3().subVectors(n,o).normalize(),ng=new T.Vector3().crossVectors(ph,new T.Vector3(0,1,0)).normalize(),e=1-vao;
    o.addScaledVector(ng,x*d*.05).addScaledVector(ph,-e*e*d*.055*troi);o.y=Math.max(o.y+y*d*.035,K.thap??.9);cam.position.copy(o);cam.lookAt(n);
    const g=K.ga||[0,0],x0=hep?0:g[0],y0=hep?(doc?K.gd||0:.04):g[1],x1=hep?0:-(K.lech??.1),y1=hep?(doc?.36:.3):0;cam.setViewOffset(W,H,W*(x0+(x1-x0)*ro),H*(y0+(y1-y0)*ro),W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();
    const s=c.mt.sun;tam.set(s.x,s.y,s.z).multiplyScalar(3000).add(cam.position).project(cam);const v=tam.z<1&&(s.x*ph.x+s.y*ph.y+s.z*ph.z)>0?Math.max(0,1-Math.max(0,Math.abs(tam.x)-.9,Math.abs(tam.y)-.9)*1.6):0;nang.set(tam.x*.5+.5,tam.y*.5+.5,v)};

  /* ---------- dựng trước ở luồng riêng ---------- */
  const tho=[],cho=new Map(),kho=new Map(),viec=[];let ma=0;
  const goiTho=i=>{const ten=THU_TU[i][0],id=++ma;return new Promise(async(x,z)=>{
    const tay=async()=>{try{const m=await import('./tho.js');x(m.lam(ten,Q)[0])}catch(e){z(e)}};
    // hai thợ: một cho ga đang bấm, một cho ga dựng sẵn; máy không có luồng kiểu module thì tự dựng
    let w=tho.find(w=>!w.ban);if(!w&&tho.length<2){try{const k=new Worker(new URL('./tho.js',import.meta.url),{type:'module'});w={k,ban:0,hong:0};k.onmessage=({data})=>{w.ban--;const f=cho.get(data.id);cho.delete(data.id);data.loi?f?.z(Error(data.loi)):f?.x(data.k)};k.onerror=e=>{e.preventDefault?.();w.hong=1;for(const[a,f]of cho)if(f.w==w){cho.delete(a);w.ban--;f.tay()}};tho.push(w)}catch(e){}}
    w??=tho.reduce((a,b)=>!a||b.ban<a.ban?b:a,null);if(!w||w.hong)return tay();w.ban++;cho.set(id,{x,z,w,tay});w.k.postMessage({id,ten,q:Q})})};
  // việc nặng trên GPU được chia nhỏ, mỗi khung hình chỉ làm trong vài phần nghìn giây
  // và chỉ giao đợt mới khi card báo đã xong đợt trước, nếu không hàng đợi đầy sẽ làm cả trang đứng lại
  let rao=null,raoLuc=0,dot=3;const xongDot=()=>{if(!rao)return true;const g=r.getContext(),tre=performance.now()-raoLuc;if(g.getSyncParameter(rao,g.SYNC_STATUS)!=g.SIGNALED&&tre<15000)return false;g.deleteSync(rao);rao=null;dot=tre>70?1:tre>38?Math.max(1,dot>>1):Math.min(24,dot*2);return true};
  const lam=ms=>{if(!viec.length||!r||!xongDot())return;const t0=performance.now();let n=0;while(viec.length&&n<dot&&performance.now()-t0<ms){viec.splice(Math.max(0,viec.findIndex(v=>v.i==dang)),1)[0].f();n++}if(r){const g=r.getContext();rao=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);raoLuc=performance.now();g.flush()}};
  const xepCho=(i,f)=>new Promise((x,z)=>viec.push({i,f:()=>{try{x(f())}catch(e){z(e)}}}));// việc của ga đang bấm luôn làm trước
  let nongHK=false,nhieu3=null;const ca2=s=>{const c=new T.PerspectiveCamera(s.khung.cam.f,1.6,s.khung.gan||.3,4000);c.layers.enable(1);c.position.set(...s.khung.cam.o);c.lookAt(new T.Vector3(...s.khung.cam.n));c.updateMatrixWorld();return c};
  const lay=i=>{let k=kho.get(i);if(k){kho.delete(i);kho.set(i,k);return k.hua}
    k={i,bo:false};kho.set(i,k);const xep=f=>xepCho(i,f);k.hua=(async()=>{nhieu3??=nuongNhieu(r);const g=await goiTho(i);await nhieu3;if(k.bo||!r)return null;
      const s=await xep(()=>{const sc=moGoi(g),x={i,sc,mt:g.mt,khung:g.khung,nuoc:sc.getObjectByName('nuoc'),troi:sc.getObjectByName('troi'),den:sc.getObjectByName('den'),bong:[]};sc.traverse(o=>{if(o.isLight){o.layers.enable(31);if(o.castShadow)x.bong.push(o)}});sc.updateMatrixWorld(true);Object.assign(x,DONG[THU_TU[i][0]]?.(n=>sc.getObjectByName(n),sc)||{});return x});k.c=s;
      const ca=new T.PerspectiveCamera(60,1,.1,5000);ca.layers.set(31);ca.position.set(0,40,200);ca.lookAt(0,0,0);ca.updateMatrixWorld();
      await xep(()=>{r.setRenderTarget(hk.am);const p=Promise.all([r.compileAsync(s.sc,cam),s.troi?.nong(r)]);r.setRenderTarget(null);k.p=p});await k.p;if(k.bo||!r)return null;
      // làm nóng từng vật một: nạp hình lên card, nối shader cho ảnh chính, ảnh phản chiếu và bóng đổ
      const ds=[];s.sc.traverse(o=>{if(o.isMesh||o.isPoints)ds.push(o)});const am=(o,rt,bong)=>()=>{if(k.bo||!r)return;const m=o.layers.mask,f=o.frustumCulled,n=r.shadowMap.needsUpdate;o.layers.set(31);o.frustumCulled=false;r.shadowMap.needsUpdate=bong;r.setRenderTarget(rt);r.render(s.sc,ca);r.setRenderTarget(null);r.shadowMap.needsUpdate=n;o.layers.mask=m;o.frustumCulled=f};
      await Promise.all(ds.flatMap(o=>[xep(am(o,hk.am2,false)),xep(am(o,hk.am,!!o.castShadow))]));
      if(!nongHK){nongHK=true;await Promise.all(hk.nong().map(f=>xep(f)))}
      // vẽ thử trọn khung đầu tiên từng phần: bóng đổ, ảnh phản chiếu, ảnh chính
      await xep(()=>{if(r&&!k.bo&&s.nuoc){const cu=cam.layers.mask;s.nuoc.ve(r,s.sc,ca2(s),256,256);cam.layers.mask=cu}});
      if(k.bo)return null;k.xong=true;return s})();k.hua.catch(e=>{console.error(e);kho.delete(i)});return k.hua};
  const bo=k=>{k.bo=true;kho.delete(k.i);const s=k.c;if(!s)return;s.sc.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose();o.shadow?.map?.dispose();o.don?.();const m=o.material;if(m?.isShaderMaterial)m.dispose()})};
  const donKho=()=>{for(const k of[...kho.values()]){if(kho.size<=GIU)break;if(k.i!=dang&&k.c!=c)bo(k)}};
  const moi=i=>{if(r&&i>=0&&i<THU_TU.length&&!kho.has(i)){lay(i).catch(()=>{})}};
  // dựng sẵn lần lượt từng ga, gần trước xa sau, để một luồng luôn rảnh cho ga vừa bấm; máy mạnh dựng đủ bảy ga
  let hen=0,lan=0;const nghi=ms=>new Promise(x=>setTimeout(x,ms)),keBen=()=>{clearTimeout(hen);const l=++lan;hen=setTimeout(async()=>{const n=THU_TU.length;
    for(let i=0;i<n;i++)napAnh(i);
    for(const d of nhe?[1]:cao?[1,-1,2,-2,3,-3]:[1,-1]){if(l!=lan||!r)return;while(document.hidden){await nghi(1000);if(l!=lan)return}const j=(dang+d+n)%n;if(!kho.get(j)?.xong){try{await lay(j)}catch(e){}await nghi(150)}if(l==lan)donKho()}},500)};
  async function chon(i){if(i==dang)return;dang=i;lan++;if(!r||!c||!kho.get(i)?.xong)hienAnh(i);if(!r)return;bao?.(true);
    try{const s=await lay(i);if(i!=dang||!s||!r)return;const tuAnh=anh.classList.contains('hien');if(c&&!tuAnh)hk.chup();if(cuBo&&cuBo==c){const b=cuBo;cuBo=null;setTimeout(()=>bo({c:b,i:-1}),50)}ch=c&&!tuAnh&&!giam.matches?0:1;vao=giam.matches||tuAnh&&c?1:0;c=s;ro=ban?1:0;t=Math.max(t,2);c.den?.dat(so);c.den?.ngay();tong=dem=0;co();r.shadowMap.needsUpdate=true;ve(.016);boAnh();keBen()}
    catch(e){console.error(e)}
    if(i==dang)bao?.(false)}
  const anhU=()=>{const m=c.mt;for(const k of['sun','fa','fb'])U[k].value.copy(m[k]);U.fd.value=m.fd;U.fh.value=m.fh||0;U.fy.value=m.fy||0;U.gio.value=m.gio??1;U.den.value=m.den??1};
  const ve=dt=>{if(!r||!c)return;t+=dt;U.t.value=t;anhU();c.troi?.ve(r,cam,hk.w,hk.h);c.chay?.(t,dt);c.den?.chay(t,dt);if(c.khung.bongDong&&++khung%c.khung.bongDong==0)r.shadowMap.needsUpdate=true;
    c.nuoc?.ve(r,c.sc,cam,Math.max(256,Math.round(hk.w*(nhe?.36:cao?.6:.5))),Math.max(256,Math.round(hk.h*(nhe?.36:cao?.6:.5))));hk.ve(c.sc,cam,c.mt.sac||{},nang,ch<1?ch*ch*(3-2*ch):1)};
  // máy vẫn chậm dù đã hạ độ nét: dựng lại cảnh bằng bản nhẹ và nhớ cho lần sau
  const haCao=()=>{cao=false;hk.tatAO();datMuc();ppMax=0;co()};
  const haBac=()=>{if(nhe||chonHinh==1)return;nhe=true;datMuc();try{localStorage.setItem(NHO_MAY,'1')}catch(e){}for(const k of[...kho.values()])if(k.c!=c||!k.xong)bo(k);else kho.delete(k.i);cuBo=c;hk.haNhe();const i=dang;dang=-1;chon(i)};
  const vong=now=>{requestAnimationFrame(vong);
    // màn hình 120 Hz mà trình duyệt chịu gọi đủ 120 lần: bỏ giới hạn 60, giữ được thì chạy 120. Không chạm vào máy 20 giây thì về 60 cho mát
    {const d=now-rt0;rt0=now;if(d>0&&d<40){rf+=d;if(++rn>=40){const tb=rf/rn;rf=rn=0;const mau_=tb<10&&!ban&&!nhe120()&&now-chamTay<2e4;if(lim==11&&mau_&&thu<2&&!viec.length){lim=5;tong=dem=truot=0}else if(lim==5&&(ban||now-chamTay>=2e4)){lim=11;tong=dem=0}}}}if(document.hidden||!r){cu=now;return}if(!c||che&&dang!=c.i&&now-che>420){lam(12);cu=now;return}
    const that=(now-cu)/1000||.016,dt=Math.min(.1,that),lang=giam.matches;const mt=ban?1:0;if(Math.abs(mt-ro)>.002){ro=lang?mt:ro+(mt-ro)*Math.min(1,dt*4);veLai=true}
    if(lang){lam(8);if(!veLai&&now-kq<1200)return;kq=now;cu=now;veLai=false;dat();ve(0);return}
    // giữ nhịp đều: máy khỏe 60 hình/giây, đang học 30; bản nhẹ 30 và 20 cho mát máy, đỡ ồn quạt
    if(now-cu<(ch<1?(nhe?20:8):ban?(nhe&&!nho?46:cao?22:30):nhe&&!nho?30:lim)){if(viec.length)lam(4);return}cu=now;rx+=(mx-rx)*Math.min(1,dt*2);ry+=(my-ry)*Math.min(1,dt*2);soVe++;if(ch<1)ch=Math.min(1,ch+dt/.55);if(vao<1)vao=Math.min(1,vao+Math.min(dt,.04)/4.5);dat();ve(dt);
    // tự hạ độ nét khi máy yếu; không tính lúc đang nạp cảnh
    if(viec.length){lam(Math.max(ch<1?2:4,dt*220));tong=dem=0;return}
    // trang vừa bị cất đi (chuyển ứng dụng, tắt màn hình) thì khoảng trống đó không phải do máy chậm; chậm thật thì khung nào cũng lâu
    if(that>1.2&&++treo<3){tong=dem=0;return}if(that<=1.2)treo=0;
    tong+=that;if(tong>8&&dem<24&&nhe&&!chonHinh&&!/[?&]ve=1/.test(location.search)){if(doCard()<120){tong=dem=0;return}console.warn('Máy không kham nổi cảnh 3D, chuyển sang ảnh tĩnh');hienAnh(dang);hong();return}
    if(++dem>=45){const tb=tong/dem;tong=dem=0;if(!ban)canNet(tb)}};
  // Cân độ nét theo tb, số giây trung bình của một khung hình. Điện thoại và iPad chấp nhận 30 hình/giây: chế độ Tiết kiệm pin và lúc máy nóng
  // khóa đúng nhịp đó, hạ độ nét không giúp gì mà cảnh vỡ hạt. Máy khác thì hạ thử một nấc, không nhanh hơn thì trả lại độ nét cũ.
  const san=()=>(devicePixelRatio||1)*(day_>2?.28:.4),SAN=()=>Math.min(ppMax,Math.max(.6,san()));
  const nhe120=()=>nhe&&!nho;
  // số mili giây card thật sự cần cho một khung. Khung hình thưa mà card làm nhanh là do hệ điều hành ghìm nhịp
  // (Tiết kiệm pin, máy nóng, cửa sổ bị che): hạ độ nét không giúp gì, còn làm hình xấu đi vô cớ
  const doCard=()=>{const g=r.getContext(),o=new Uint8Array(4),xong=()=>{r.setRenderTarget(null);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,o)};let m=1e9;try{for(let i=0;i<2;i++){xong();const a=performance.now();ve(0);xong();m=Math.min(m,performance.now()-a)}}catch(e){}return m};
  const canNet=tb=>{
    if(lim==5){if(tb>.0097){if(leo){leo=false;tran=pp*.95;pp=Math.max(SAN(),pp/1.12);co()}else if(++truot>1){lim=11;thu++}return}
      truot=0;leo=false;if(pp<Math.min(ppMax,tran)-.01&&++cham>4){cham=0;leo=true;pp=Math.min(ppMax,tran,pp*1.12);co()}return}const s=SAN(),dich=Math.max(nen,camUng?.036:nhe?.042:.026);if(tb<.02)nen=0;if(tb>(nhe&&!nho?.036:.0182)&&doCard()<Math.min(24,tb*450)){ha=null;leo=false;deu=thap_=0;return}
    // màn hình cảm ứng rớt lác đác vài khung (khoảng 32 đến 55 hình/giây) thì mắt thấy khựng: hạ đúng một nấc nhỏ, không đều hơn thì phần dưới trả lại
    if(camUng&&!ha&&deu<3)deu=tb>.0182&&tb<.0315&&pp>ppMax*.7?deu+1:0;if(deu==3&&!ha){deu=4;leo=false;ha={tb,pp};pp=Math.max(s,pp*.86);tran=pp;cham=0;co();return}
    if(ha){const cu=ha;ha=null;if(tb>cu.tb*.9&&tb>.0175&&tb<.05){pp=Math.min(ppMax,cu.pp);nen=tb*1.15;co();return}}
    if(tb>.042&&pp<=s*1.2&&!nhe){if(++thap_>1){haBac();return}}else thap_=0;
    if(tb>dich&&cao&&pp<=ppMax*.62){haCao();return}
    if(tb>dich){if(pp>s+.01){cham=0;if(leo){leo=false;tran=pp*.95;pp=Math.max(s,pp/1.12);co();return}ha={tb,pp};pp=Math.max(s,pp*(tb>.045?.7:.84));co()}else if(tb>.055&&day_<3)day_++;return}
    leo=false;if((tb<(nhe&&!nho?.0345:.0175))&&pp<Math.min(ppMax,tran)-.01&&++cham>(camUng?4:8)){cham=0;leo=true;pp=Math.min(ppMax,tran,pp*1.12);co()}};
  // quay lại ứng dụng: đo lại từ đầu, và nếu trước đó đã phải hạ thì thử lại mức nét ban đầu
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;cu=performance.now();tong=dem=treo=cham=day_=nen=0;ha=null;leo=false;deu=0;tran=9;lim=11;thu=0;chamTay=cu;if(r&&W&&pp<mucDau(ppMax)-.01){pp=mucDau(ppMax);co()}});
  addEventListener('resize',co);addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2}},{passive:true});
  for(const k of['pointerdown','pointermove','touchmove','keydown','wheel'])addEventListener(k,()=>{chamTay=performance.now()},{passive:true,capture:true});
  co();requestAnimationFrame(vong);
  return{chon,moi,den(n){so=n;c?.den?.dat(n);veLai=true},vui(){c?.vui?.()},ban(b){ban=b;veLai=true;if(!b&&matCard)moLai()},get co3d(){return!!r},get nhe(){return nhe&&!nho},get bac(){return nhe?0:cao?2:1},get so_(){return{trong:()=>({r,c,cam,hk,ve}),bac:nhe?0:cao?2:1,san:[...kho.values()].filter(k=>k.xong).map(k=>k.i),p3:hk?.gh.uniforms.p3.value,viec:viec.length,dang,co:!!c,pp:+pp.toFixed(2),nhe,w:hk?.w,h:hk?.h,lim}},get soVe(){return soVe},get dang(){return dang},get san(){return[...kho.values()].filter(k=>k.c).map(k=>k.i)}}
}
