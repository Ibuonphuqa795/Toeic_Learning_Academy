// Chỉ vẽ những cây, dù, người… thật sự nằm trong khung nhìn. Màn hình dọc của điện thoại chỉ thấy một dải hẹp của cảnh,
// nên bỏ phần ngoài khung là bớt được rất nhiều việc cho card mà hình không đổi chút nào.
import {T} from './nen3d.js';
// góc máy của một cảnh ở cỡ màn hình W×H: k góc đang dùng, fov, và độ dời khung khi ngắm cảnh (0) và khi mở bảng học (1)
export const gocMay=(K,W,H)=>{const doc=W/H<.95,hep=W<=900,k=doc?K.doc:K.cam,g=K.ga||[0,0];return{k,fov:!doc&&W/H<1.45?k.f*1.45/(W/H)*.82+k.f*.18:k.f,x0:hep?0:g[0],y0:hep?(doc?K.gd||0:.04):g[1],x1:hep?0:-(K.lech??.1),y1:hep?(doc?.36:.3):0}};
const c=new T.Vector3(),q=new T.Vector3(),m=new T.Matrix4(),nhin=new T.Matrix4(),mat=new T.Vector3(),den=new T.Vector3(),tren=new T.Vector3(0,1,0);
// những nhóm vật đứng yên: không có tên, và không nằm trong nhóm nào có tên (nhóm có tên có thể được phần chuyển động dời đi)
const timNhom=sc=>{const ds=[];(function di(o){for(const x of o.children){if(x.name)continue;if(x.isInstancedMesh&&x.userData.tinh)ds.push(x);di(x)}})(sc);
  const dem=new Map();for(const o of ds)dem.set(o.geometry,(dem.get(o.geometry)||0)+1);
  return ds.filter(o=>o.instanceMatrix.count>2).map(o=>{const r=Object.values(o.geometry.attributes).filter(a=>a.isInstancedBufferAttribute);return r.length&&dem.get(o.geometry)>1?null:{o,n:o.instanceMatrix.count,mang:[o.instanceMatrix,o.instanceColor,...r].filter(Boolean)}}).filter(Boolean)};
const doi=(a,i,j)=>{const s=a.itemSize,d=a.array;for(let u=0;u<s;u++){const t=d[i*s+u];d[i*s+u]=d[j*s+u];d[j*s+u]=t}};
// s: {sc, khung, mt, nuoc}. Vật trong khung được dồn lên đầu mảng rồi chỉ vẽ chừng đó; xoay máy hay đổi cỡ cửa sổ thì dồn lại
export function gomKhung(s,W,H){const khoa=(W/H).toFixed(2)+(W<=900);if(!(W>0&&H>0)||s.khoaKhung==khoa)return;s.khoaKhung=khoa;s.nhomTinh??=timNhom(s.sc);
  const K=s.khung,g=gocMay(K,W,H),ty=Math.tan(g.fov*Math.PI/360),tx=ty*W/H;mat.set(...g.k.o);den.set(...g.k.n);const d=K.xa||mat.distanceTo(den);
  // chừa chỗ cho máy trôi nhè nhẹ, tiến vào lúc mở cảnh và nghiêng theo chuột
  const du=.065*d,L=(-1+2*Math.min(g.x0,g.x1)-.06)*tx,R=(1+2*Math.max(g.x0,g.x1)+.06)*tx,B=(-1-2*Math.max(g.y0,g.y1)-.06)*ty,U=(1-2*Math.min(g.y0,g.y1)+.06)*ty,kx=Math.hypot(1,Math.max(-L,R)),ky=Math.hypot(1,Math.max(-B,U));
  nhin.lookAt(mat,den,tren).setPosition(mat).invert();const n=s.mt.sun,yN=s.nuoc?.position.y;
  const thay=(p,r)=>{q.copy(p).applyMatrix4(nhin);const z=-q.z+r;return z>0&&q.x+r*kx>L*z&&q.x-r*kx<R*z&&q.y+r*ky>B*z&&q.y-r*ky<U*z},v=new T.Vector3();
  for(const{o,n:N,mang}of s.nhomTinh){const cau=o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere),soi=yN!=null&&o.layers.mask&1;o.updateWorldMatrix(true,false);let k=0,sua=false;
    for(let i=0;i<N;i++){m.fromArray(o.instanceMatrix.array,i*16).premultiply(o.matrixWorld);const r0=cau.radius*m.getMaxScaleOnAxis(),r=r0+du;c.copy(cau.center).applyMatrix4(m);let co=thay(c,r);
      // vật ở ngoài khung nhưng bóng đổ, hoặc ảnh soi dưới nước, lọt vào khung thì vẫn giữ
      if(!co&&o.castShadow&&n.y>.02){const l=Math.min(70,2.4*r0/n.y);for(let j=1;j<4&&!co;j++)co=thay(v.copy(c).addScaledVector(n,-l*j/3),r)}
      if(!co&&soi)co=thay(v.set(c.x,2*yN-c.y,c.z),r);
      if(co){if(i!=k){for(const a of mang)doi(a,i,k);sua=true}k++}}
    o.count=k;if(sua)for(const a of mang)a.needsUpdate=true}}
