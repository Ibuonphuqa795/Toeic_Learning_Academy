// Sân khấu: quản lý sáu cảnh 3D phía sau giao diện. Hỏng WebGL thì dùng ảnh tĩnh.
import {T,U} from './nen3d.js';
const CANH=[['canh-danang.js','cauRong','caurong'],['canh-danang.js','cauVang','bana'],['canh-danang.js','haiVan','haivan'],['canh-hue.js','ngoMon','ngomon'],['canh-hue.js','truongTien','truongtien'],['canh-hue.js','thienMu','thienmu']];
const LECH=[.02,.24,.12,.2,.1,.2];// dời ngang để cảnh chính lọt vào phần bên phải bảng học
// lệch khung ở màn hình ga: [ngang, dọc] cho màn rộng, dọc cho điện thoại
const GA=[[0,0],[-.05,0],[-.17,-.02],[-.09,-.06],[-.04,-.05],[-.1,-.03]],GD=[0,0,.07,.02,.05,-.03];
const giam=matchMedia('(prefers-reduced-motion: reduce)');
export function sanKhau(cv,anh,bao){
  let r=null,c=null,cam=null,W=0,H=0,dang=-1,luot=0,so=0,ban=false,t=0,cu=0,kq=0,cham=0,tong=0,dem=0,ro=0,rx=0,ry=0,mx=0,my=0,veLai=true,bongDem=0;
  const nho=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<900;let ppMax=Math.min(devicePixelRatio||1,nho?1.6:2),pp=ppMax;
  try{r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;cam=new T.PerspectiveCamera(45,1,.3,4000)}catch(e){r=null;cv.hidden=true}
  if(r)cv.addEventListener('webglcontextlost',e=>{e.preventDefault();r=null;cv.hidden=true;anh.classList.add('hien')});
  const co=()=>{W=innerWidth;H=innerHeight;if(!r)return;r.setPixelRatio(pp);r.setSize(W,H,false);dat();veLai=true};
  // góc máy: khi mở bảng học, dời khung hình để danh thắng nằm trong phần còn trống
  const dat=()=>{if(!c||!cam)return;const doc=W/H<.95,hep=W<=900,k=doc?c.doc:c.cam;cam.fov=!doc&&W/H<1.45?k.f*1.45/(W/H)*.82+k.f*.18:k.f;cam.aspect=W/H;const x=rx*.5,y=ry*.35;const o=new T.Vector3(...k.o),n=new T.Vector3(...k.n),d=o.distanceTo(n),ph=new T.Vector3().subVectors(n,o).normalize(),ng=new T.Vector3().crossVectors(ph,new T.Vector3(0,1,0)).normalize();
    o.addScaledVector(ng,x*d*.05);o.y=Math.max(o.y+y*d*.035,.9);cam.position.copy(o);cam.lookAt(n);
    const g=GA[dang]||[0,0],x0=hep?0:g[0],y0=hep?(doc?GD[dang]||0:.04):g[1],x1=hep?0:-LECH[dang],y1=hep?(doc?.36:.3):0;cam.setViewOffset(W,H,W*(x0+(x1-x0)*ro),H*(y0+(y1-y0)*ro),W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
  const don=()=>{if(!c)return;c.sc.traverse(o=>{o.geometry?.dispose();const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.dispose());o.shadow?.map?.dispose();o.rt?.dispose()});c=null};
  const hai=()=>new Promise(x=>{let b=0;const f=()=>{if(!b){b=1;x()}};requestAnimationFrame(()=>requestAnimationFrame(f));setTimeout(f,250)});
  async function chon(i){if(i==dang)return;dang=i;const l=++luot;anh.src='img/'+CANH[i][2]+'.webp';anh.classList.add('hien');bao?.(true);if(!r){bao?.(false);return}
    await new Promise(x=>setTimeout(x,c?320:30));await hai();if(l!=luot)return;
    try{const m=await import('./'+CANH[i][0]);if(l!=luot)return;don();await hai();if(l!=luot)return;c=m[CANH[i][1]]({net:nho?1024:2048,nhe:nho?1:0});
      for(const k of['sun','fa','fb'])U[k].value.copy(c.mt[k]);U.fd.value=c.mt.fd;U.fh.value=c.mt.fh;U.fy.value=c.mt.fy;c.den.dat(so);c.den.ngay();ro=ban?1:0;t=2;co();r.shadowMap.needsUpdate=true;ve(.016);await hai();if(l!=luot)return;anh.classList.remove('hien')}
    catch(e){console.error(e);don()}
    bao?.(false)}
  const ve=dt=>{if(!r||!c)return;t+=dt;U.t.value=t;c.chay(t,dt);c.den.chay(t,dt);if((dang==2||dang==4)&&++bongDem%5==0)r.shadowMap.needsUpdate=true;c.nuoc?.ve(r,c.sc,cam,!nho&&pp>1);r.render(c.sc,cam)};
  const vong=now=>{requestAnimationFrame(vong);if(document.hidden||!r||!c){cu=now;return}
    const dt=Math.min(.1,(now-cu)/1000||.016),lang=giam.matches;const mt=ban?1:0;if(Math.abs(mt-ro)>.002){ro=lang?mt:ro+(mt-ro)*Math.min(1,dt*4);veLai=true}
    if(lang){if(!veLai&&now-kq<1200)return;kq=now;cu=now;veLai=false;dat();ve(0);return}
    if(ban&&now-cu<30)return;cu=now;rx+=(mx-rx)*Math.min(1,dt*2);ry+=(my-ry)*Math.min(1,dt*2);dat();ve(dt);
    // tự hạ độ nét khi máy yếu
    tong+=dt;if(++dem>=45){const tb=tong/dem;tong=dem=0;if(!ban&&tb>.034&&pp>.7){pp=Math.max(.7,pp*.78);co()}else if(!ban&&tb<.0175&&pp<ppMax&&++cham>14){cham=0;pp=Math.min(ppMax,pp*1.15);co()}}};
  addEventListener('resize',co);addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2}},{passive:true});
  co();requestAnimationFrame(vong);
  return{chon,den(n){so=n;c?.den.dat(n);veLai=true},vui(){c?.vui()},ban(b){ban=b;veLai=true},get co3d(){return!!r},get dang(){return dang}}
}
