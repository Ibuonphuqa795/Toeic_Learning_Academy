// Bộ đồ nghề dựng hình cho bảy cảnh. Tệp này chỉ tính toán, không đụng tới GPU hay trang web,
// nên chạy được trong luồng riêng (tho.js). Phần vật liệu và shader nằm ở vat-lieu.js.
import * as T from '../vendor/three.module.min.js';
export {T};
export const {PI,sin,cos,abs,min,max,sqrt,pow,floor,ceil,round,hypot,atan2,exp,sign}=Math;
export const clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const ngau=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const h2=(x,y)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)};
export const nhieu=(x,y)=>{const i=floor(x),j=floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return mix(mix(h2(i,j),h2(i+1,j),u),mix(h2(i,j+1),h2(i+1,j+1),u),v)};
export const fbm=(x,y,n=4)=>{let s=0,a=.5;while(n--){s+=a*nhieu(x,y);x=x*2.03+7.1;y=y*2.03+3.7;a*=.5}return s};
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const mau=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]};
// cử động của hai bé mèo: 0 là Phộng, 1 là Mai. a = quay, cúi, nghiêng đầu, nhắm mắt; b = thở, biên độ đuôi, pha đuôi, tai phải; c = pha bước, mức đi, chưa dùng, tai trái
export const MEO=[0,1].map(()=>({a:{value:new T.Vector4()},b:{value:new T.Vector4()},c:{value:new T.Vector4()}}));
export const srgb=h=>{h=parseInt(h.slice(1),16);return new T.Vector3((h>>16&255)/255,(h>>8&255)/255,(h&255)/255)};
export const tron2=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
const E=new T.Euler(),Q=new T.Quaternion(),P=V(),S=V(),MS=new T.Matrix4();
export const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(P.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),S.set(sx,sy,sz));
export const Ms=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>MS.compose(P.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),S.set(sx,sy,sz));
export const MM=(...m)=>m.reduce((a,b)=>new T.Matrix4().multiplyMatrices(a,b));

/* ---------- lời dặn vật liệu ----------
   Ở đây vật liệu chỉ là mô tả [loại, tham số, chi tiết]; vat-lieu.js đọc mô tả rồi tạo shader thật.
   chi tiết: c = họa tiết màu, n = gồ ghề bề mặt, v = biến dạng đỉnh, sang = hệ số phát sáng, ld = có ánh đèn nướng sẵn */
const dan=loai=>(o={},ct={})=>({dac:[loai,o,ct]});
export const mo=dan('mo'),bong=dan('bong'),sang=dan('sang'),laV=dan('la'),HAI_MAT=T.DoubleSide;
// Vật thể đặc biệt (bầu trời, mặt nước, quầng sáng...) cũng chỉ để lại lời dặn
export const dat=(ten,...a)=>{const o=new T.Object3D();o.userData.tao=[ten,a];return o};
export const troi=o=>dat('troi',o),nuoc=o=>dat('nuoc',o),quang=(ds,o)=>dat('quang',ds,o),hoaDang=(vt,co=1,noi=true)=>dat('hoaDang',vt.map(p=>[p.x,p.y,p.z]),co,noi),nang=o=>dat('nang',o);
export const ten=(o,t)=>{o.name=t;return o};

/* ---------- gom khối ---------- */
const n8=(a,b=127)=>{const r=new Int8Array(a.length/3*4);for(let i=0,j=0;i<a.length;i+=3,j+=4){r[j]=a[i]*b;r[j+1]=a[i+1]*b;r[j+2]=a[i+2]*b}return r};
// màu lưu dạng căn bậc hai trong 8 bit để vùng tối không bị gãy sắc
const c8=a=>{const r=new Uint8Array(a.length/3*4);for(let i=0,j=0;i<a.length;i+=3,j+=4){r[j]=sqrt(clamp(a[i]))*255+.5;r[j+1]=sqrt(clamp(a[i+1]))*255+.5;r[j+2]=sqrt(clamp(a[i+2]))*255+.5;r[j+3]=255}return r};
export const mauDinh=c=>new T.BufferAttribute(c8(c),4,true);
export class Khoi{
  constructor(){this.p=[];this.n=[];this.c=[];this.la=null}
  them(g,m,mtx,o={}){
    if(g.index)g=g.toNonIndexed();if(o.phang)g.computeVertexNormals();
    const a=g.attributes.position,b=g.attributes.normal,nm=mtx?new T.Matrix3().getNormalMatrix(mtx):null,v=V(),w=V(),fn=typeof m=='function',k=fn?null:(Array.isArray(m)?m:mau(m)),flip=mtx&&mtx.determinant()<0;
    for(let t=0;t<a.count;t+=3)for(const e of flip?[0,2,1]:[0,1,2]){const i=t+e;
      v.fromBufferAttribute(a,i);w.fromBufferAttribute(b,i);if(mtx){v.applyMatrix4(mtx);w.applyMatrix3(nm).normalize()}
      this.p.push(v.x,v.y,v.z);this.n.push(w.x,w.y,w.z);const c=fn?m(v,w):k;this.c.push(c[0],c[1],c[2])}
    return this}
  // o.ch: chia mặt hộp thành ô cạnh ch mét, cần cho tường nhận ánh đèn
  hop(x,y,z,w,h,d,m,ry=0,o){return o?.ch?this.them(new T.BoxGeometry(w,h,d,ceil(w/o.ch),ceil(h/o.ch),ceil(d/o.ch)),m,M(x,y,z,0,ry,0),o):this.them(HOP,m,M(x,y,z,0,ry,0,w,h,d),o)}
  tru(x,y,z,r1,r2,h,m,n=10,o={}){return this.them(new T.CylinderGeometry(r2,r1,h,n,1,!!o.ho),m,M(x,y+h/2,z,0,o.ry||0,0),o)}
  thanh(a,b,r,m,n=5,r2=r){const d=V().subVectors(b,a),L=d.length(),q=new T.Quaternion().setFromUnitVectors(UP,d.normalize());return this.them(new T.CylinderGeometry(r2,r,L,n,1,true),m,new T.Matrix4().compose(V().addVectors(a,b).multiplyScalar(.5),q,V(1,1,1)))}
  tam(a,b,c,d,m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));g.computeVertexNormals();return this.them(g,m)}
  gop(k,mtx){const v=V(),w=V(),nm=new T.Matrix3().getNormalMatrix(mtx),flip=mtx.determinant()<0;for(let t=0;t<k.p.length;t+=9)for(const e of flip?[0,6,3]:[0,3,6]){const i=t+e;v.set(k.p[i],k.p[i+1],k.p[i+2]).applyMatrix4(mtx);w.set(k.n[i],k.n[i+1],k.n[i+2]).applyMatrix3(nm).normalize();this.p.push(v.x,v.y,v.z);this.n.push(w.x,w.y,w.z);this.c.push(k.c[i],k.c[i+1],k.c[i+2])}
    if(k.la)(this.la??=new La()).gop(k.la,mtx);return this}
  // nướng ánh đèn: mỗi đỉnh cộng dồn ánh sáng của các đèn gần nó. den = [[x,y,z,tầm,màu,độ mạnh]]
  nuong(den){const l=this.l=new Float32Array(this.p.length),O=8,o=new Map(),D=den.map(([x,y,z,r,m,k=1])=>({x,y,z,r2:r*r,c:mau(m).map(q=>q*k)}));
    den.forEach(([x,y,z,r],i)=>{for(let a=floor((x-r)/O);a<=floor((x+r)/O);a++)for(let b=floor((z-r)/O);b<=floor((z+r)/O);b++){const t=a+','+b;o.has(t)?o.get(t).push(D[i]):o.set(t,[D[i]])}});
    for(let i=0;i<this.p.length;i+=3){const x=this.p[i],y=this.p[i+1],z=this.p[i+2],ds=o.get(floor(x/O)+','+floor(z/O));if(!ds)continue;
      for(const e of ds){const a=e.x-x,b=e.y-y,c=e.z-z,d2=a*a+b*b+c*c;if(d2>e.r2)continue;const d=sqrt(d2)+.001,nd=max(0,(a*this.n[i]+b*this.n[i+1]+c*this.n[i+2])/d*.8+.2),f=(1-d2/e.r2)**2/(1+d2*.55)*nd;l[i]+=e.c[0]*f;l[i+1]+=e.c[1]*f;l[i+2]+=e.c[2]*f}}
    return this}
  hinh(){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(this.p),3));g.setAttribute('normal',new T.BufferAttribute(n8(this.n),4,true));g.setAttribute('color',new T.BufferAttribute(c8(this.c),4,true));
    if(this.l)g.setAttribute('ld',new T.BufferAttribute(c8(this.l.map(x=>x*.25)),4,true));return g}
  luoi(mat,o={}){const m=new T.Mesh(this.hinh(),mat);m.castShadow=o.bong!==false;m.receiveShadow=o.nhan!==false;const la=this.la;this.p=this.n=this.c=this.l=this.la=null;if(!la)return m;
    const g=new T.Group(),k=new T.Mesh(la.hinh(),laV({},o.la||{}));k.receiveShadow=o.nhan!==false;g.add(m,k);return g}
}
const HOP=new T.BoxGeometry(1,1,1),UP=V(0,1,0);
// Đổi sắc nhẹ theo vị trí để mặt phẳng không bị "nhựa"
export const loang=(h,k=.12,s=.35,h2)=>{const a=mau(h),b=h2?mau(h2):null;return v=>{const n=fbm(v.x*s+v.y*s*.7+9,v.z*s-v.y*s*.4+5,3)-.45,q=1+n*k*4;if(b){const t=clamp(n*2.6+.35);return a.map((x,i)=>mix(x,b[i],t))}return a.map(x=>x*q)}};

/* ---------- lá, hoa, cỏ ----------
   Mỗi cụm lá là một tấm nhỏ luôn quay về máy quay, pháp tuyến hướng ra ngoài tán để sáng tối tròn khối.
   Ô hình trong tập vẽ lá (vat-lieu.js): xem hằng O */
export const O={LA:0,LA2:1,THONG:2,HOA:3,TRE:4,DUA:5,CO:6,CHUOI:7,LAU:8,CANH:9,LATHUA:10,GIAY:11,SEN:12,LASEN:13,BANG:14,XI:15};
export class La{
  constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.g=[]}
  // tấm quay về máy quay: tâm, pháp tuyến, màu, ô hình, cỡ, góc xoay, độ lay
  tam(x,y,z,nx,ny,nz,c,o,co,xoay=0,lay=.06,cao=1){const a=cos(xoay)*co/2,b=sin(xoay)*co/2,u=o%4/4,v=floor(o/4)/4,e=.004;
    for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){this.p.push(x,y,z);this.n.push(nx,ny,nz);this.c.push(c[0],c[1],c[2]);this.u.push(u+(i<0?e:.25-e),1-v-(j<0?.25-e:e));this.g.push(i*a-j*b*cao,i*b+j*a*cao,lay)}}
  // tấm nằm cố định trong không gian, dùng cho tàu dừa, lá chuối, lá sen
  dung(A,B,C,D,c,o,lay=[0,0,0,0],n){const u=o%4/4,v=floor(o/4)/4,e=.004,N=n||V().crossVectors(V().subVectors(B,A),V().subVectors(D,A)).normalize();if(!n&&N.y<0)N.negate();
    [[A,0,1],[B,1,1],[C,1,0],[D,0,0]].forEach(([q,i,j],t)=>{this.p.push(q.x,q.y,q.z);this.n.push(N.x,N.y,N.z);this.c.push(...c);this.u.push(u+(i?.25-e:e),1-v-(j?.25-e:e));this.g.push(0,0,lay[t])})}
  gop(l,m){const nm=new T.Matrix3().getNormalMatrix(m),v=V(),s=hypot(m.elements[0],m.elements[1],m.elements[2]);for(let i=0;i<l.p.length;i+=3){v.set(l.p[i],l.p[i+1],l.p[i+2]).applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.set(l.n[i],l.n[i+1],l.n[i+2]).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);this.g.push(l.g[i]*s,l.g[i+1]*s,l.g[i+2])}for(const x of l.c)this.c.push(x);for(const x of l.u)this.u.push(x)}
  hinh(){const g=new T.BufferGeometry(),n=this.p.length/12,ix=new Uint32Array(n*6);for(let i=0;i<n;i++)ix.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);
    g.setAttribute('position',new T.BufferAttribute(new Float32Array(this.p),3));g.setAttribute('normal',new T.BufferAttribute(n8(this.n),4,true));g.setAttribute('color',new T.BufferAttribute(c8(this.c),4,true));g.setAttribute('uvl',new T.BufferAttribute(new Float32Array(this.u),2));g.setAttribute('g',new T.BufferAttribute(new Float32Array(this.g),3));g.setIndex(new T.BufferAttribute(ix,1));return g}
}
export const layLa=k=>k.la??=new La();
const CAU=new T.IcosahedronGeometry(1,1),CAU0=new T.IcosahedronGeometry(1,0);
// Một bồng lá tròn quanh (x,y,z); tc là tâm cả tán để ánh sáng ăn khớp giữa các bồng
export function bong_(k,x,y,z,r,o){const R=o.R,l=layLa(k),t1=o.t1,t2=o.t2,tc=o.tc||V(x,y,z),n=o.sl||20,det=o.det??.8;
  if(o.loi!==false){// lõi che khe hở: nhỏ hơn vành lá và cùng sắc với lá hoặc hoa ở chỗ khuất, có lộ ra cũng không thành khối đen
    const nh=r*(o.nh||(o.tho?.46:.54)),lo=tron2(t1,t2,.2).map(c=>c*.42),hl=o.hoa?mau(o.hoa).map(c=>c*.3):lo;k.them(o.tho?CAU0:CAU,tron2(lo,hl,min(1,(o.tyHoa||0)*.95)),M(x,y,z,0,R()*6,0,nh,nh*det,nh))}const cr=r*(o.co||.95);
  for(let i=0;i<n;i++){const fy=1-(i+.5)/n*1.72,fr=sqrt(max(0,1-fy*fy)),a=i*2.39996+R()*.7,dx=cos(a)*fr,dz=sin(a)*fr,q=r*(.6+R()*.5),px=x+dx*q,py=y+fy*q*det,pz=z+dz*q;
    const N=V(dx*.8+(px-tc.x)/(o.rt||r)*.5,fy*.8+.32+(py-tc.y)/(o.rt||r)*.3,dz*.8+(pz-tc.z)/(o.rt||r)*.5).normalize(),s=clamp((fy*.5+.5)*.72+(R()-.4)*.26+(q/r-.85)*.3);
    let c=tron2(t1,t2,s);let oo=o.o??(R()<clamp(1.15-cr*.45,0,.62)?O.LA:O.LA2);if(o.hoa&&R()<o.tyHoa*(fy>-.2?1:.25)){oo=o.oHoa??O.HOA;c=tron2(mau(o.hoa),mau(o.hoa2||o.hoa),R())}
    l.tam(px,py,pz,N.x,N.y,N.z,c,oo,cr*(.72+R()*.5),R()*6.28,(o.lay??.05)*(1+fy))}}
// Cây tán tròn: thân cong, cành và vài bồng lá
export function cay(k,x,y,z,h,r,o={}){const R=o.R||ngau(floor(x*31+z*17)),t1=mau(o.la||'#33662f'),t2=mau(o.la2||'#9cc052'),n=o.n||5,cx=x+(R()-.5)*h*.12,cz=z+(R()-.5)*h*.12,goc=V(x,y-.5,z),giua=V(mix(x,cx,.4)+(R()-.5)*r*.12,y+h*.42,mix(z,cz,.4)),ng=V(cx,y+h*.74,cz),th=o.than||'#4d392c',w=r*.075+.05,tc=V(cx,y+h*.82,cz);
  if(!o.xa){k.thanh(goc,giua,w*1.25,loang(th,.2,2),7,w);k.thanh(giua,ng,w,loang(th,.2,2),6,w*.6)}else k.thanh(goc,ng,w,th,4);
  for(let i=0;i<n;i++){const a=i/n*6.28+R()*.9,d=i?r*(.48+R()*.16):0,cy=y+h*(i?.74+R()*.16:.98),rr=r*(i?.5+R()*.16:.62),px=cx+cos(a)*d,pz=cz+sin(a)*d;if(i&&!o.xa)k.thanh(giua,V(px,cy-rr*.3,pz),w*.5,th,4,w*.25);
    bong_(k,px,cy,pz,rr,{R,t1,t2,tc,rt:r,sl:o.sl||(o.xa?9:20),co:o.co||(o.xa?1.25:.92),hoa:o.hoa,hoa2:o.hoa2,tyHoa:o.tyHoa||0,oHoa:o.oHoa,o:o.o,lay:o.lay,tho:o.xa||o.tho})}return k}
// Phượng vĩ: tán xòe ngang như ô, hoa đỏ cam
export function phuong(k,x,y,z,h,r,o={}){const R=o.R||ngau(floor(x*13+z*29)),t1=mau('#3a5a2a'),t2=mau('#8db04c'),g=V(x,y-.4,z),b=V(x+(R()-.5)*h*.2,y+h*.45,z+(R()-.5)*h*.2),tc=V(b.x,y+h*.6,b.z),n=o.n||9;k.thanh(g,b,r*.07+.08,loang('#6a5546',.2,2),8,r*.055+.04);
  for(let i=0;i<n;i++){const a=i/n*6.28+R()*.5,d=i%3==0?r*.32:r*(.66+R()*.22),p=V(b.x+cos(a)*d,y+h*(i%3==0?.95:.8)+R()*h*.07,b.z+sin(a)*d),m=V(mix(b.x,p.x,.5),mix(b.y,p.y,.72),mix(b.z,p.z,.5));k.thanh(b,m,r*.035+.03,'#6a5546',5,r*.025);k.thanh(m,p,r*.025,'#6a5546',4,r*.012);bong_(k,p.x,p.y,p.z,r*(.36+R()*.1),{R,t1,t2,tc,rt:r,det:.52,sl:o.sl||22,co:.86,hoa:o.hoa||'#ff3d1f',hoa2:o.hoa2||'#ff8a3a',tyHoa:o.ty??.72})}return k}
// Thông: thân cao, tầng lá kim dẹt
export function thong(k,x,y,z,h,o={}){const R=o.R||ngau(floor(x*7+z*41)),t1=mau(o.la||'#1f4a38'),t2=mau(o.la2||'#7da05a'),lx=(R()-.5)*h*.1,lz=(R()-.5)*h*.1,at=t=>V(x+lx*t*t,y+h*t,z+lz*t*t),n=o.n||12;k.thanh(at(-.05),at(.5),h*.019+.05,loang('#8a5f48',.25,2),7,h*.014+.03);k.thanh(at(.5),at(1),h*.014+.03,'#8a5f48',5,.03);
  // từng cành vươn ngang, chùm lá kim xòe dẹt, giữa các chùm có khoảng trời
  for(let i=0;i<n;i++){const q=i/(n-1),t=.44+q*.55,a=i*2.4+R()*.8,r=h*(.125-.055*q)*(.85+R()*.4),d=h*(.2-.16*q)*(.7+R()*.5)*(i==n-1?0:1),c=at(t-.05),p=V(c.x+cos(a)*d,c.y+h*(.05+.03*R()),c.z+sin(a)*d);if(d)k.thanh(c,p,h*.006+.02,'#6b4a38',4,.02);bong_(k,p.x,p.y,p.z,r,{R,t1,t2,tc:at(.75),rt:h*.3,det:.4,loi:false,sl:o.sl||16,co:.92,o:O.THONG,lay:.05})}return k}
// Dừa hoặc cau: thân cong, tàu lá rủ
export function dua(k,x,y,z,h,o={}){const R=o.R||ngau(floor(x*19+z*23)),l=layLa(k),t1=mau(o.la||'#2f5d34'),t2=mau(o.la2||'#a9c45a'),ng=o.ng??(R()-.5)*h*.35,ngz=(R()-.5)*h*.12,at=t=>V(x+ng*t*t,y+h*t,z+ngz*t*t),r=o.r||h*.36,n=o.n||17;
  for(let i=0;i<7;i++)k.thanh(at(i/7-(i?0:.04)),at((i+1)/7),(.2-.012*i)*(o.to||1),i%2?'#8a7560':'#7a6652',7,(.188-.012*i)*(o.to||1));const T0=at(1);
  for(let i=0;i<n;i++){const a=i*2.39996+R()*.4,e=.75-i/n*1.35,seg=5;let p=T0.clone();const w=r*.34,dir=V(cos(a),0,sin(a)),ng2=V(-sin(a),0,cos(a));let L=null;for(let j=0;j<=seg;j++){const t=j/seg,q=V(T0.x+dir.x*r*t*cos(e*.6),T0.y+r*(e*t-.95*t*t)*.72,T0.z+dir.z*r*t*cos(e*.6)),s=w*(.35+sin(min(1,t*1.05)*PI)*.75),A=q.clone().addScaledVector(ng2,-s),B=q.clone().addScaledVector(ng2,s);A.y-=s*.35;B.y-=s*.35;
      if(L){const c=tron2(t1,t2,clamp(.35+e*.5+R()*.25)),lay=[(t-.2)*.12,(t-.2)*.12,t*.12,t*.12],u0=(j-1)/seg,u1=t,o0=O.DUA%4/4,v0=floor(O.DUA/4)/4,N=V(dir.x*(t*.8),.85,dir.z*(t*.8)).normalize();[[L.A,u0,0],[L.B,u0,1],[B,u1,1],[A,u1,0]].forEach(([P_,u,v],m)=>{l.p.push(P_.x,P_.y,P_.z);l.n.push(N.x,N.y,N.z);l.c.push(...c);l.u.push(o0+.004+u*.242,1-v0-.004-v*.242);l.g.push(0,0,max(0,lay[m]))})}L={A,B}}}
  if(o.trai!==false)for(let i=0;i<5;i++){const a=i*1.3;k.them(CAU,'#7d8a3a',M(T0.x+cos(a)*.28,T0.y-.28,T0.z+sin(a)*.28,0,0,0,.17))}return k}
// Bụi tre: nhiều thân mảnh ngả về một phía
export function tre(k,x,y,z,h,o={}){const R=o.R||ngau(floor(x*11+z*37)),t1=mau(o.la||'#4c6f33'),t2=mau(o.la2||'#c0cf6a'),n=o.n||11,l=layLa(k);for(let i=0;i<n;i++){const a=R()*6.28,d=R()*h*.07,x0=x+cos(a)*d,z0=z+sin(a)*d,H=h*(.75+R()*.35),g=h*(.16+R()*.24),at=t=>V(x0+cos(a)*g*t*t*t,y+H*(t-.16*t*t*t*(g/h)*3),z0+sin(a)*g*t*t*t);for(let j=0;j<5;j++)k.thanh(at(j/5),at((j+1)/5),.045*(1-j*.13),j%2?'#8a9a4c':'#76893f',5,.045*(1-(j+1)*.13));
    for(let j=0;j<(o.sl||13);j++){const t=.38+R()*.62,p=at(t),s=h*.075*(.8+R()*.6),q=R()*6.28;l.tam(p.x+cos(q)*s*.7,p.y-s*.15,p.z+sin(q)*s*.7,cos(q)*.5+cos(a)*.3,.75,sin(q)*.5+sin(a)*.3,tron2(t1,t2,clamp(t*.7+R()*.4)),O.TRE,s*2.3,(R()-.5)*1.4,.09*t)}}return k}
// Bụi cỏ hoặc hoa lau rải trên mặt đất. ds = [[x,y,z,cỡ]]
export function bui(l,ds,R,m1,m2,o=O.CO,lay=.1){const a=mau(m1),b=mau(m2);for(const[x,y,z,s]of ds)l.tam(x,y+s*.42,z,(R()-.5)*.5,1,(R()-.5)*.5,tron2(a,b,R()),o,s,(R()-.5)*.25,lay*s)}
// Rải cùng một mẫu ở nhiều chỗ: mỗi mẫu chỉ tốn một hai lệnh vẽ
export function rai(sc,k,ds,o={}){const g=new T.Group(),th=(h,m,b)=>{const im=new T.InstancedMesh(h,m,ds.length);ds.forEach((d,i)=>im.setMatrixAt(i,d));im.castShadow=b&&o.bong!==false;im.receiveShadow=o.nhan!==false;im.frustumCulled=false;g.add(im);return im};if(!ds.length)return g;
  if(k.p.length){const m=th(k.hinh(),o.vl||mo(),true);if(o.ca)m.userData.lop=o.lop}if(k.la){const l=th(k.la.hinh(),laV({},o.la||{}),false);if(o.lop!=null)l.userData.lop=o.lop}sc.add(g);return g}

export const TAN=new T.IcosahedronGeometry(1,1);
// Tảng đá méo tự nhiên
export function tangDa(r,s=1,ct=2){const g=new T.IcosahedronGeometry(1,ct),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),n=.74+.5*nhieu(x*1.9+s*9+5,z*1.9+y*1.7+s*3);a.setXYZ(i,x*n*r,y*n*r*.82,z*n*r)}g.computeVertexNormals();return g}

/* ---------- mái ngói ---------- */
// Mái cong kiểu cung đình Huế: bốn mái, góc hếch, sống mái, đường gân ngói
export function mai(k,x,y,z,w,d,h,o){const ri=o.ri??max(w-d,w*.3),up=o.up??h*.22,rv=o.rv??.5,m=mau(o.mau),m2=mau(o.toi||'#1f4a36'),N=o.net||7;
  const pt=(sd,u,v)=>{ // sd 0 trước 1 sau 2 trái 3 phải; u -1..1 dọc mép; v 0 nóc..1 diềm
    const c=v*v*rv+v*(1-rv),lift=up*pow(abs(u),3.2)*pow(v,2.4);let X,Z;if(sd<2){X=u*mix(ri/2,w/2,v);Z=(sd?-1:1)*d/2*v}else{Z=u*d/2*v;X=(sd==2?-1:1)*mix(ri/2,w/2,v)}return V(x+X,y+h*(1-(v*(1-rv)+(2*v-v*v)*rv))+lift,z+Z)};
  for(let sd=0;sd<4;sd++){const L=sd<2?w:d,n=max(4,floor(L/(o.gan||.55)));for(let i=0;i<n;i++)for(let j=0;j<N;j++){const u0=i/n*2-1,u1=(i+1)/n*2-1,um=(u0+u1)/2,v0=j/N,v1=(j+1)/N,a=pt(sd,u0,v0),b=pt(sd,um,v0),c=pt(sd,u1,v0),a1=pt(sd,u0,v1),b1=pt(sd,um,v1),c1=pt(sd,u1,v1),e=o.go??.09;b.y+=e;b1.y+=e;const q=.8+.4*h2(i+sd*50,j),k1=m.map((t,r)=>mix(t,m2[r],.12)*q),k2=m.map((t,r)=>mix(t,m2[r],.5)*q);
    const fl=sd==1||sd==2,A=[[a,a1,b1,b,k1],[b,b1,c1,c,k2]];for(const[p,r,s,t,cl]of A)fl^(sd==2)?k.tam(t.toArray(),s.toArray(),r.toArray(),p.toArray(),cl):k.tam(p.toArray(),r.toArray(),s.toArray(),t.toArray(),cl)}}
  const sv=o.song||'#e8d9b0',rr=o.rs||.16;k.hop(x,y+h+rr*.9,z,ri+.5,rr*2.6,rr*1.9,sv);
  for(const sx of[-1,1])for(const sz of[0,1]){let p=pt(sz,sx,0);for(let j=1;j<=N;j++){const q=pt(sz,sx,j/N);p.y+=j==1?rr*.6:0;const q2=q.clone();q2.y+=rr*.6;k.thanh(p,q2,rr*.8,sv,5);p=q2}k.them(new T.ConeGeometry(rr*.95,rr*3.6,5),sv,M(p.x,p.y+rr*.9,p.z,0,0,sx*-.8))}
  // ô khảm sành màu dọc bờ nóc
  if(o.rong!==false){const n=floor((ri+.2)/(rr*2.6)),MK=['#2f6fae','#c8452c','#3f9a5e','#d8a23a','#efe8d8'];for(let i=0;i<n;i++)for(const s of[-1,1])k.hop(x+(i-(n-1)/2)*rr*2.6,y+h+rr*.95,z+s*rr*.97,rr*2,rr*1.35,.03,MK[(i*3+(s>0))%5])}
  if(o.rong!==false)for(const s of[-1,1]){const c=new T.CatmullRomCurve3([V(0,0,0),V(.5,.35,0),V(.9,.1,0),V(1.3,.55,0),V(1.15,1.05,0),V(.75,1.0,0)].map(p=>p.multiplyScalar(rr*4.2)));k.them(new T.TubeGeometry(c,12,rr*.55,5),sv,M(x+s*(ri/2-rr*3.5),y+h+rr*1.8,z,0,s>0?0:PI,0))}
  k.hop(x,y+.02,z,w*.9,.06,d*.9,o.duoi||'#6b2a1c');return k}
// Mái âm dương Hội An: hai mái dốc, từng hàng ngói úp nổi, rêu loang. Dựng quanh gốc, sống mái dọc trục x; trả về Khoi riêng để xoay đặt.
// o.vong(u): độ võng của sống mái theo u -1..1
export function maiAmDuong(w,d,h,o={}){const k=new Khoi(),R=o.R||ngau(5),a=mau(o.mau||'#5d4a42'),b=mau(o.mau2||'#8d6c58'),re=mau(o.reu||'#5f6b3c'),n=round(w/(o.gan||.27)),N=o.net||6,vg=o.vong||(()=>0),sd=o.lech||0,pr=(X,v,s)=>{const cz=s*d/2*v+(s>0?sd*v:0),u=X/(w/2);return V(X,h*(1-v)-h*.16*sin(v*PI)+vg(u)*(1-v*.35)+(o.hech||0)*pow(abs(u),4)*v,cz)};
  for(const s of o.ben||[-1,1])for(let i=0;i<n;i++)for(let j=0;j<N;j++){const X0=-w/2+i*w/n,X1=X0+w/n,v0=j/N,v1=(j+1)/N,q=.72+.5*h2(i+(s+2)*77,j*3+i),rr=clamp((fbm(X0*.45+(o.s||0),j*.55+s*4,3)-.42)*3),cl=tron2(tron2(a,b,h2(i*3,j+9)).map(c=>c*q),re,rr*.75),e=.055;
    const m0=(X0+X1)/2-w/n*.26,m1=(X0+X1)/2+w/n*.26,P=(X,v,y)=>{const p=pr(X,v,s);p.y+=y;return p.toArray()},Q=(A,B,ya,yb,c)=>s>0?k.tam(P(A,v0,ya),P(A,v1,ya),P(B,v1,yb),P(B,v0,yb),c):k.tam(P(B,v0,yb),P(B,v1,yb),P(A,v1,ya),P(A,v0,ya),c);
    Q(X0,m0,-.02,-.02,cl.map(c=>c*.5));Q(m0,(m0+m1)/2,0,e+.03,cl);Q((m0+m1)/2,m1,e+.03,0,cl.map(c=>c*.86));Q(m1,X1,-.02,-.02,cl.map(c=>c*.5));
    if(j==N-1){const p=pr((m0+m1)/2,1,s);k.them(new T.CylinderGeometry(w/n*.27,w/n*.27,.07,7).rotateX(PI/2),cl.map(c=>c*1.15),M(p.x,p.y+.02,p.z+s*.02))}}
  const sg=mau(o.song||'#cbbd9f'),ng=16;for(let i=0;i<ng;i++){const u0=i/ng*2-1,u1=(i+1)/ng*2-1,A=V(u0*w/2,h+vg(u0)+(o.dau||0)*pow(abs(u0),5),0),B=V(u1*w/2,h+vg(u1)+(o.dau||0)*pow(abs(u1),5),0),m=V().addVectors(A,B).multiplyScalar(.5);k.them(HOP,v=>sg.map(c=>c*(.72+.4*nhieu(v.x*2,v.y*3))),M(m.x,m.y+.1,0,0,0,atan2(B.y-A.y,B.x-A.x),hypot(B.x-A.x,B.y-A.y)+.03,.3,.24))}
  for(const s of o.ben||[-1,1])for(const e of[-1,1])for(let j=0;j<N;j++){const p=pr(e*w/2,j/N,s),q=pr(e*w/2,(j+1)/N,s);p.y+=.07;q.y+=.07;k.thanh(p,q,.1,sg.map(c=>c*.8),5)}
  return k}

/* ---------- người, hoa sen, đèn lồng, thuyền ---------- */
// Người mặc áo dài đội nón lá. o.tay: tay cầm 'den' (hoa đăng), 'non' (nón che nghiêng); o.quan: màu quần
const DEM=new T.OctahedronGeometry(1,1);
export function aoDai(m1='#7a3fa0',non=true,o={}){const k=new Khoi(),da='#e8b48f',S=[[0,1.36],[.075,1.36],[.165,1.3],[.18,1.2],[.158,1.05],[.128,.93],[.168,.78],[.19,.62],[.225,.35],[.27,.1]].map(([r,y])=>new T.Vector2(r,y)).reverse(),vai=v=>{const c=mau(m1),t=.86+.28*fbm(v.x*9+v.y*3,v.z*9,2);return c.map(q=>q*t)};
  k.them(new T.LatheGeometry(S,18),vai,M(0,0,0,0,0,0,1,1,.7));for(const s of[-1,1])k.them(new T.CylinderGeometry(.075,.125,.62,9),o.quan||'#f4eef4',M(s*.07,.33,0,0,0,0,1,1,.85));
  k.them(new T.CylinderGeometry(.045,.06,.15,8),vai,M(0,1.4,0));k.them(new T.SphereGeometry(.1,14,10),da,M(0,1.55,.01,0,0,0,.94,1.2,1.02));
  k.them(new T.SphereGeometry(.114,14,10),'#1a1116',M(0,1.578,-.026,0,0,0,1,1.12,1));k.them(new T.CapsuleGeometry(.065,.5,3,8),'#1a1116',M(0,1.26,-.125,.1,0,0,1.15,1,.42));
  // nét mặt: mắt, chân mày, môi son
  for(const s of[-1,1]){k.them(DEM,'#241318',M(s*.036,1.567,.1,0,s*.32,0,.0155,.0085,.007));k.them(DEM,'#3a2320',M(s*.037,1.592,.101,0,s*.3,s*-.12,.02,.0035,.005))}k.them(DEM,'#c23a44',M(0,1.502,.105,0,0,0,.02,.0085,.007));k.them(DEM,'#dba07c',M(0,1.537,.114,.2,0,0,.009,.017,.01));
  for(const s of[-1,1]){const tay=o.tay=='den'||(o.tay=='non'&&s>0),kh=tay?V(s*.2,1.06,.12):V(s*.225,1.0,.02),bt=tay?V(s*.09,1.06,.32):V(s*.19,.8,.09);k.thanh(V(s*.155,1.28,0),kh,.044,vai,7,.038);k.thanh(kh,bt,.038,vai,7,.034);k.them(new T.SphereGeometry(.034,7,5),da,M(bt.x,bt.y-.02,bt.z+.02));k.hop(s*.07,.03,.05,.08,.06,.22,'#5b2a4a')}
  if(non){const la=v=>{const c=mau('#f3e2b4'),q=.86+.14*sin(hypot(v.x,v.z)*150);return c.map(e=>e*q)};if(o.tay=='non'){k.them(new T.ConeGeometry(.3,.2,24,1,true),la,M(.02,1.02,.42,1.25,0,0))}else{k.them(new T.ConeGeometry(.31,.22,24,4,true),la,M(0,1.745,0,-.06,0,0));k.them(new T.ConeGeometry(.3,.2,24,1,true),'#b99a63',M(0,1.64,0,-.06,0,0,.98,-.03,.98))}}return k}
// Nữ sinh đạp xe
// Xe đạp có người đạp. Mỗi đỉnh mang số bộ phận (xd): 1, 2 bánh; 3..6 đùi, cẳng chân; 7, 8 giày và bàn đạp; 9 giò đạp; 10 tà áo. Phần lẻ là pha đạp để hai xe không đều tăm tắp
export function xeDap(m1='#f6f1fb',pha=0){const k=new Khoi(),xd=[],b=n=>{while(xd.length<k.p.length/3)xd.push(n+pha)};
  [-.52,.52].forEach((z,j)=>{k.them(new T.TorusGeometry(.32,.018,5,22),'#2a2430',M(0,.34,z,0,PI/2,0));for(let i=0;i<6;i++){const a=i*PI/6;k.thanh(V(0,.34+cos(a)*.31,z+sin(a)*.31),V(0,.34-cos(a)*.31,z-sin(a)*.31),.005,'#9a94a8',3)}b(1+j)});
  const t='#4a3a78',L=(a,c)=>k.thanh(V(0,...a),V(0,...c),.018,t,5);L([.34,-.52],[.36,0]);L([.36,0],[.86,-.18]);L([.36,0],[.8,.4]);L([.8,.4],[.34,.52]);L([.8,.4],[.8,-.14]);L([.34,-.52],[.78,-.16]);k.hop(0,.9,-.2,.14,.05,.24,'#2a2430');k.thanh(V(-.26,1.0,.36),V(.26,1.0,.36),.014,'#b8b2c4',5);L([.8,.4],[1.0,.37]);k.hop(0,.92,.6,.3,.2,.24,'#b98a52');k.hop(0,.81,.52,.16,.03,.32,t);
  const g=aoDai(m1,true),u=new Khoi();for(let i=0;i<g.p.length;i+=9){const y=(g.p[i+1]+g.p[i+4]+g.p[i+7])/3;if(y>.78)for(let j=0;j<9;j++){u.p.push(g.p[i+j]);u.n.push(g.n[i+j]);u.c.push(g.c[i+j])}}k.gop(u,M(0,.12,-.2,.08));b(0);
  // chân: dựng thẳng theo trục xương (y = dọc xương, z = ngang xương), lúc vẽ mới gập theo bàn đạp
  for(const e of[0,1]){const x=e?.095:-.095,q='#f4eef4';k.thanh(V(x*.85,-.03,0),V(x,.42,0),.078,q,7,.06);b(3+e*2);k.thanh(V(x,-.01,0),V(x,.4,0),.06,q,7,.045);b(4+e*2);k.hop(x,-.005,.035,.07,.045,.2,'#5a3a6a');k.hop(x,-.04,.02,.09,.02,.1,'#2a2430');b(7+e);k.hop(x*.62,(e?-1:1)*.075,0,.016,.15,.024,'#b8b2c4');b(9)}
  k.tam([-.12,.9,-.3],[.12,.9,-.3],[.2,.42,-.86],[-.16,.46,-.9],m1);k.tam([.12,.9,-.3],[-.12,.9,-.3],[-.16,.46,-.9],[.2,.42,-.86],m1);b(10);
  const hinh=k.hinh.bind(k);k.hinh=()=>{const h=hinh();h.setAttribute('xd',new T.BufferAttribute(new Float32Array(xd),1));return h};return k}
// Bông sen nở: cánh cong hai lớp
export function hoaSen(m1='#f06aa6',m2='#ffe0ec',no=1){const k=new Khoi(),a=mau(m1),b=mau(m2);for(let v=0;v<3;v++)for(let i=0;i<8;i++){const g=new T.SphereGeometry(1,4,5,PI*.25,PI*.5,.12,PI-.24),q=(i+v*.5)/8*2*PI,ng=(1.12-v*.36)*no,L=.62-v*.07;k.them(g,(p,n)=>tron2(b,a,clamp((p.y)*1.5+.05*v)).map(c=>c*(1.02-v*.04)),MM(M(0,0,0,0,q,0),M(0,0,.05,ng,0,0),M(0,L/2,0,0,0,0,.2,L/2,.13),M(0,0,-.75)))}
  k.tru(0,.06,0,.09,.13,.16,'#e9cf4d',10);for(let i=0;i<18;i++){const q=i/18*6.28;k.thanh(V(cos(q)*.1,.1,sin(q)*.1),V(cos(q)*.17,.26,sin(q)*.17),.008,'#ffd95e',3)}return k}
export function laSen(){const g=new T.CircleGeometry(1,22,.22,PI*2-.44).rotateX(-PI/2),a=g.attributes.position;for(let i=0;i<a.count;i++){const r=hypot(a.getX(i),a.getZ(i)),q=atan2(a.getZ(i),a.getX(i));a.setY(i,r*r*.17+sin(q*9)*.025*r)}g.computeVertexNormals();const k=new Khoi();k.them(g,v=>{const r=hypot(v.x,v.z),q=atan2(v.z,v.x),e=.82+.18*abs(sin(q*10));return tron2(mau('#d3dd86'),mau('#3f8a50'),smooth(0,.3,r)).map(c=>c*mix(1,e,smooth(.1,.5,r)))});return k}
// Đèn lồng lụa Hội An. kieu: 0 tròn, 1 củ tỏi, 2 trụ, 3 dẹt, 4 giọt nước. Gốc ở điểm treo, thân nằm dưới.
export function denLong(kieu,h,k=new Khoi(),s=new Khoi(),m=M()){const c=mau(h),H=[t=>sin(t*PI)*.5,t=>pow(sin(pow(t,.72)*PI),.8)*.46,t=>.3+.06*sin(t*PI),t=>sin(t*PI)*.58,t=>pow(sin(pow(t,1.5)*PI),.9)*.45][kieu],cao=[.86,1.05,1.0,.56,1.05][kieu],g=[],N=12,G=20;for(let i=0;i<=N;i++){const t=i/N;g.push(new T.Vector2(max(.12,H(t)),-.16-t*cao))}
  const l=new T.LatheGeometry(g.reverse(),G);const inv=new T.Matrix4().copy(m).invert(),p=V();s.them(l,v=>{p.copy(v).applyMatrix4(inv);const t=clamp((-p.y-.16)/cao),a=atan2(p.z,p.x),gan=.58+.42*pow(abs(sin(a*G/2)),.4),q=(.62+.75*sin(t*PI))*gan;return c.map((e,i)=>clamp(e*q+[.16,.085,.02][i]*pow(sin(t*PI),2)))},m);
  const vg='#c98a2a';k.them(new T.CylinderGeometry(.13,.13,.05,10),vg,MM(m,M(0,-.15,0)));k.them(new T.CylinderGeometry(.13,.13,.05,10),vg,MM(m,M(0,-.17-cao,0)));k.them(new T.CylinderGeometry(.012,.012,.16,4),'#3a2418',MM(m,M(0,-.07,0)));k.them(new T.SphereGeometry(.045,6,5),'#ffcf5a',MM(m,M(0,-.24-cao,0)));k.them(new T.ConeGeometry(.055,.34,7),h,MM(m,M(0,-.44-cao,0)));return{k,s}}
export const MAU_DEN=['#ff3b22','#ffb01e','#ff7a1a','#ff4f7a','#38b46a','#3f8fe8','#b457e6','#ffd84a','#ff5a36','#ffe9b0'];
// Thuyền gỗ sông Hoài: thân mảnh cong hai đầu. Trả về khối thường và khối phát sáng
export function thuyenGo(o={}){const k=new Khoi(),s=new Khoi(),L=o.dai||7.2,n=18,w=t=>.72*pow(max(0,1-pow(abs(t),2.6)),.62)+.03,y0=t=>-.18+.62*pow(abs(t),3.4)+.4*pow(max(0,(abs(t)-.72)/.28),2.2),lui=t=>1-.07*pow(abs(t),5),y1=t=>.34+.62*pow(abs(t),2.8),go=loang(o.mau||'#5b3a26',.25,1.4),trong=loang('#8a5f3e',.2,1.6);
  for(let i=0;i<n;i++){const a=i/n*2-1,b=(i+1)/n*2-1,za=a*L/2,zb=b*L/2;for(const e of[-1,1]){const A=[e*w(a),y1(a),za],B=[e*w(b),y1(b),zb],C=[e*w(b)*.5,y0(b),zb*lui(b)],D=[e*w(a)*.5,y0(a),za*lui(a)],A2=[e*w(a)*.88,y1(a)-.02,za],B2=[e*w(b)*.88,y1(b)-.02,zb],C2=[e*w(b)*.45,min(y1(b)-.03,y0(b)+.08),zb*lui(b)],D2=[e*w(a)*.45,min(y1(a)-.03,y0(a)+.08),za*lui(a)];if(e>0){k.tam(D,C,B,A,go);k.tam(A2,B2,C2,D2,trong);k.tam(A,B,B2,A2,'#a5744a')}else{k.tam(A,B,C,D,go);k.tam(D2,C2,B2,A2,trong);k.tam(A2,B2,B,A,'#a5744a')}}
    k.tam([-w(a)*.45,y0(a)+.08,za],[-w(b)*.45,y0(b)+.08,zb],[w(b)*.45,y0(b)+.08,zb],[w(a)*.45,y0(a)+.08,za],trong)}
  for(const z of[-.24,.02,.27])k.hop(0,.24,z*L,1.05,.05,.3,'#a5744a');return{k,s}}

/* ---------- đóng gói để chuyển giữa hai luồng ---------- */
export function goi(sc){const hinh=[],id=new Map(),ch=[];
  const cat=(a,n)=>{ch.push(a.buffer);return a};
  const g=h=>{if(id.has(h))return id.get(h);if(!h.boundingSphere)h.computeBoundingSphere();const at={};for(const[k,a]of Object.entries(h.attributes))at[k]=[cat(a.array),a.itemSize,a.normalized,a.isInstancedBufferAttribute?1:0];const b=h.boundingSphere;hinh.push({at,ix:h.index&&cat(h.index.array),cau:[b.center.x,b.center.y,b.center.z,b.radius]});id.set(h,hinh.length-1);return hinh.length-1};
  const n=o=>{const r={n:o.name,p:o.position.toArray(),q:o.rotation.toArray().slice(0,3),s:o.scale.toArray(),h:o.visible};if(o.renderOrder)r.ro=o.renderOrder;if(o.userData.lop!=null)r.lop=o.userData.lop;
    if(o.userData.tao)r.tao=o.userData.tao;else if(o.isMesh){r.g=g(o.geometry);r.vl=o.material.dac;r.b=o.castShadow;r.nh=o.receiveShadow;r.fc=o.frustumCulled;if(o.isInstancedMesh)r.im=cat(o.instanceMatrix.array)}
    if(o.children.length)r.c=o.children.map(n);return r};
  const goc=sc.children.map(n);return{goc,hinh,ch:[...new Set(ch)]}}
