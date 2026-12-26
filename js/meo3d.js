// Hai bạn mèo của Quỳnh: 'xam' (xám trắng, ú, lười) và 'cam' (trắng vá cam, tai rất to, mặt dỗi).
// Thân là một trường khoảng cách nhập mềm rồi kéo lưới; mặt được kéo lưới mịn riêng theo trục của đầu.
// Hai lưới cùng đọc một trường, cùng pháp tuyến và cùng cách tô nên chỗ gối nhau không thấy đường nối.
// Gốc ở mặt đất dưới bụng, nhìn về +z, 1 đơn vị = 1 m, +x là bên trái của mèo.
// Dùng: const m=meo3d('xam','ngoi',{ve:'doi'}).luoi(mo());m.position.set(x,y,z);sc.add(m)
//   dang: 'ngoi' | 'nam' | 'dung' | 'nguaco' | 'ngu'
//   o.nhe: bản dưới 3500 tam giác, không có lớp lông   o.ve: 'gian' | 'doi' | 'vui', bỏ trống là mặt thường
//   o.long: hệ số lượng lông (0 là tắt)                 o.R: bộ sinh số riêng nếu muốn hai con khác nhau từng sợi
import {T,PI,sin,cos,abs,min,max,sqrt,pow,exp,floor,ceil,atan2,clamp,mix,smooth,ngau,nhieu,V,mau,tron2,Khoi,layLa,laV,mo,mauDinh,O} from './nen3d.js';

/* ---------- trường khoảng cách ----------
   Mỗi khối chiếm 20 số: loại, nhánh, độ nhập, phần thân, rồi tham số.
   Nhánh 0 là lõi thân. Nhánh khác (chân, đuôi, đầu) nhập mềm vào lõi nhưng không dính vào nhau. Nhánh 90 là khoét. */
const N=20,DAU=1,THAN=0,CHAN=2,DUOI=6;
const nhapM=(a,b,k)=>{const h=k-abs(a-b);return h>0?(a<b?a:b)-h*h/(4*k):a<b?a:b};
const cach=(A,i,x,y,z)=>{const px=x-A[i+4],py=y-A[i+5],pz=z-A[i+6];
  if(A[i]==0){const bx=A[i+7],by=A[i+8],bz=A[i+9];let t=(px*bx+py*by+pz*bz)*A[i+10];t=t<0?0:t>1?1:t;const u=px-bx*t,v=py-by*t,w=pz-bz*t;return sqrt(u*u+v*v+w*w)-A[i+11]-A[i+12]*t}
  const p=A[i+16],q=A[i+17],r=A[i+18],u=(px*A[i+7]+py*A[i+8]+pz*A[i+9])*p,v=(px*A[i+10]+py*A[i+11]+pz*A[i+12])*q,w=(px*A[i+13]+py*A[i+14]+pz*A[i+15])*r,a=sqrt(u*u+v*v+w*w),b=sqrt(u*u*p*p+v*v*q*q+w*w*r*r);
  return b<1e-6?-1/max(p,q,r):a*(a-1)/b};
const tinh=(A,ds,n,x,y,z)=>{let loi=9,kq=9,e=9,nh=0,kn=.03,am=-9;
  for(let q=0;q<n;q++){const i=ds[q],b=A[i+1],k=A[i+2],d=cach(A,i,x,y,z);
    if(b>=90){if(nh<90){if(nh){const o=nhapM(loi,e,kn);if(o<kq)kq=o}else kq=loi=e;nh=90;e=9}kq=-nhapM(-kq,d,k);continue}
    if(b!=nh){if(nh){const o=nhapM(loi,e,kn);if(o<kq)kq=o}else kq=loi=e;nh=b;e=9}
    if(e==9){e=d;kn=k}else e=nhapM(e,d,k)}
  if(nh<90){if(nh){const o=nhapM(loi,e,kn);if(o<kq)kq=o}else kq=e}return kq};
class Truong{constructor(){this.k=[]}
  C(nh,ph,a,b,r1,r2=r1,k=.03){const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];this.k.push([0,nh,k,ph,...a,x,y,z,1/(x*x+y*y+z*z+1e-9),r1,r2-r1,0,0,0,0,0,0,0]);return this}
  E(nh,ph,c,r,k=.03,q=[0,0,0]){const e=new T.Matrix4().makeRotationFromEuler(new T.Euler(...q,'YXZ')).elements;return this.Em(nh,ph,c,r,k,e)}
  Em(nh,ph,c,r,k,e){this.k.push([1,nh,k,ph,...c,e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10],1/r[0],1/r[1],1/r[2],0]);return this}
  // xếp theo nhánh cho hàm tính chạy một lượt
  xong(){this.k=this.k.map((x,i)=>[x,i]).sort((a,b)=>a[0][1]-b[0][1]||a[1]-b[1]).map(x=>x[0]);this.A=new Float64Array(this.k.flat());this.n=this.k.length;this.ds=Int32Array.from({length:this.n},(_,i)=>i*N);return this}
  f(x,y,z){return tinh(this.A,this.ds,this.n,x,y,z)}
  phap(x,y,z,e=.0012){const a=this.f(x+e,y-e,z-e),b=this.f(x-e,y-e,z+e),c=this.f(x-e,y+e,z-e),d=this.f(x+e,y+e,z+e),X=a-b-c+d,Y=-a-b+c+d,Z=-a+b-c+d,l=sqrt(X*X+Y*Y+Z*Z)||1;return[X/l,Y/l,Z/l]}
  // đưa điểm về đúng mặt da
  dan(p,cao=0){let[x,y,z]=p,n;for(let i=0;i<4;i++){n=this.phap(x,y,z);const d=this.f(x,y,z);x-=n[0]*d;y-=n[1]*d;z-=n[2]*d}return{p:[x+n[0]*cao,y+n[1]*cao,z+n[2]*cao],n}}
}

/* ---------- kéo lưới (surface nets) ----------
   kh: trục riêng của vùng lưới (đầu nghiêng thì lưới mặt nghiêng theo). bo: vùng đã có lưới mịn hơn lo. to: tô màu từng đỉnh. */
const E12=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
function keoLuoi(F,kh,lo,hi,s,bo,to){const K=4,A=F.A,nx=ceil((hi[0]-lo[0])/s),ny=ceil((hi[1]-lo[1])/s),nz=ceil((hi[2]-lo[2])/s),X=nx+1,Y=ny+1,Z=nz+1,D=new Float32Array(X*Y*Z),e=kh?kh.e:null,
  bX=ceil(X/K),bY=ceil(Y/K),bZ=ceil(Z/K),DS=new Array(bX*bY*bZ),Rb=s*K*.87,W=[0,0,0],
  tg=(a,b,c)=>{if(!e){W[0]=a;W[1]=b;W[2]=c}else{W[0]=e[0]*a+e[4]*b+e[8]*c+e[12];W[1]=e[1]*a+e[5]*b+e[9]*c+e[13];W[2]=e[2]*a+e[6]*b+e[10]*c+e[14]}},du=new Float64Array(F.n);
  const sW=s*(kh?kh.s:1),RW=Rb*(kh?kh.s:1);
  for(let c=0;c<bZ;c++)for(let b=0;b<bY;b++)for(let a=0;a<bX;a++){tg(lo[0]+(a*K+1.5)*s,lo[1]+(b*K+1.5)*s,lo[2]+(c*K+1.5)*s);const x=W[0],y=W[1],z=W[2],d=F.f(x,y,z),gan=abs(d)<RW+sW*1.8;let ds=null;
    if(gan){ds=[];for(let q=0;q<F.n;q++){const i=q*N,g=cach(A,i,x,y,z);if(A[i+1]>=90?g<A[i+2]+RW*2+abs(d):g<d+RW*2+A[i+2]+.022)ds.push(i)}ds=Int32Array.from(ds);DS[a+bX*(b+bY*c)]=ds}
    const i1=min(X,a*K+K),j1=min(Y,b*K+K),k1=min(Z,c*K+K);for(let k=c*K;k<k1;k++)for(let j=b*K;j<j1;j++)for(let i=a*K,t=i+X*(j+Y*k);i<i1;i++,t++){if(!gan){D[t]=d;continue}tg(lo[0]+i*s,lo[1]+j*s,lo[2]+k*s);D[t]=tinh(A,ds,ds.length,W[0],W[1],W[2])}}
  const vi=new Int32Array(X*Y*Z).fill(-1),p=[],nn=[],cc=[],fl=[],trong=[],ix=[],d=new Float64Array(8);let nV=0;
  for(let bk=0;bk<bZ;bk++)for(let bj=0;bj<bY;bj++)for(let bi=0;bi<bX;bi++){const dsB=DS[bi+bX*(bj+bY*bk)];if(!dsB)continue;
    for(let k=bk*K;k<min(nz,bk*K+K);k++)for(let j=bj*K;j<min(ny,bj*K+K);j++)for(let i=bi*K;i<min(nx,bi*K+K);i++){const t=i+X*(j+Y*k);let n=0;for(let c=0;c<8;c++){const v=d[c]=D[t+(c&1)+X*((c>>1&1)+Y*(c>>2))];if(v<0)n++}if(!n||n==8)continue;
      let x=0,y=0,z=0,m=0;for(let q=0;q<12;q++){const a=E12[q][0],b=E12[q][1];if(d[a]<0!=d[b]<0){const u=d[a]/(d[a]-d[b]);x+=mix(a&1,b&1,u);y+=mix(a>>1&1,b>>1&1,u);z+=mix(a>>2,b>>2,u);m++}}
      tg(lo[0]+(i+x/m)*s,lo[1]+(j+y/m)*s,lo[2]+(k+z/m)*s);let wx=W[0],wy=W[1],wz=W[2];const L=dsB.length,h=.0016,
        a=tinh(A,dsB,L,wx+h,wy-h,wz-h),b=tinh(A,dsB,L,wx-h,wy-h,wz+h),c=tinh(A,dsB,L,wx-h,wy+h,wz-h),g=tinh(A,dsB,L,wx+h,wy+h,wz+h);let u=a-b-c+g,v=-a-b+c+g,w=-a+b-c+g;const l=1/(sqrt(u*u+v*v+w*w)||1);u*=l;v*=l;w*=l;
      const r=clamp((a+b+c+g)/4,-s*.5,s*.5);wx-=u*r;wy-=v*r;wz-=w*r;if(wy<.0006)wy=.0006;
      // độ khuất: kẽ hẹp và chỗ sát đất thì tối lại
      const o1=clamp(min(tinh(A,dsB,L,wx+u*.009,wy+v*.009,wz+w*.009),wy+v*.009+.002)/.009),o2=clamp(min(tinh(A,dsB,L,wx+u*.026,wy+v*.026,wz+w*.026),wy+v*.026+.004)/.026),kh_=.46+.24*o1+.3*o2;
      const C=to(wx,wy,wz,u,v,w,dsB,A);vi[t]=nV++;p.push(wx,wy,wz);{const g=min(.14,C[6]*10),a1=(nhieu(wx*190+wz*70,wy*120+3)-.5)*g,a2=(nhieu(wz*190+wx*50+40,wy*120+30)-.5)*g,q=ch([u+a1,(v<0?v*.45:v)+(a1+a2)*.3,w+a2]);nn.push(...q)}{const q=mix(kh_,1,C[7]);cc.push(C[0]*q,C[1]*(q*.985+.004),C[2]*(q*.97+.01))};fl.push(C[3],C[4],C[5],C[6]);trong.push(bo?bo(wx,wy,wz)?1:0:0)}}
  const qd=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0||bo&&trong[a]&&trong[b]&&trong[c]&&trong[d])return;f?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c)};
  for(let k=1;k<nz;k++)for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const t=i+X*(j+Y*k);if(vi[t]<0)continue;const a=D[t]<0;if(a!=D[t+1]<0)qd(vi[t-X-X*Y],vi[t-X*Y],vi[t],vi[t-X],a);if(a!=D[t+X]<0)qd(vi[t-1-X*Y],vi[t-1],vi[t],vi[t-X*Y],a);if(a!=D[t+X*Y]<0)qd(vi[t-1-X],vi[t-X],vi[t],vi[t-1],a)}
  return{p,n:nn,c:cc,fl,ix}}
const doVao=(k,l)=>{for(const i of l.ix){const t=i*3;k.p.push(l.p[t],l.p[t+1],l.p[t+2]);k.n.push(l.n[t],l.n[t+1],l.n[t+2]);k.c.push(l.c[t],l.c[t+1],l.c[t+2])}};
// lưới tham số: P(u,v)->{p,n,c}; dùng cho tai, mắt, mũi
const luoiUV=(k,nu,nv,P,nguoc)=>{const g=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)g.push(P(i/nu,j/nv));const d=e=>{k.p.push(...e.p);k.n.push(...e.n);k.c.push(...e.c)};for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=g[j*(nu+1)+i],b=g[j*(nu+1)+i+1],c=g[(j+1)*(nu+1)+i+1],e=g[(j+1)*(nu+1)+i];for(const q of nguoc?[a,c,b,a,e,c]:[a,b,c,a,c,e])d(q)}};

/* ---------- xương: chuỗi điểm để biết đang ở đâu trên thân, từ đó tô vá đúng chỗ ở mọi tư thế ---------- */
class Chuoi{constructor(P){this.P=P;this.L=[0];for(let i=1;i<P.length;i++)this.L.push(this.L[i-1]+sqrt((P[i][0]-P[i-1][0])**2+(P[i][1]-P[i-1][1])**2+(P[i][2]-P[i-1][2])**2));this.dai=this.L[P.length-1]}
  // gần điểm nào nhất: s (mét từ đầu chuỗi), q (vector từ trục ra), t (hướng trục), i, u
  tim(x,y,z){const P=this.P;let m=1e9,o=this;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],l2=bx*bx+by*by+bz*bz;let t=((x-a[0])*bx+(y-a[1])*by+(z-a[2])*bz)/l2;t=t<0?0:t>1?1:t;const u=x-a[0]-bx*t,v=y-a[1]-by*t,w=z-a[2]-bz*t,d=u*u+v*v+w*w;if(d<m){m=d;o.qx=u;o.qy=v;o.qz=w;o.i=i;o.u=t;o.d=d;const l=1/sqrt(l2);o.tx=bx*l;o.ty=by*l;o.tz=bz*l;o.s=this.L[i]+t/l}}return o}}
const mem=(P,n)=>{const c=new T.CatmullRomCurve3(P.map(p=>V(...p)),false,'centripetal');return Array.from({length:n+1},(_,i)=>c.getPoint(i/n).toArray())};
const noiT=(b,x)=>{if(x<=b[0][0])return b[0][1];for(let i=1;i<b.length;i++)if(x<=b[i][0])return mix(b[i-1][1],b[i][1],(x-b[i-1][0])/(b[i][0]-b[i-1][0]));return b[b.length-1][1]};

/* ---------- vóc dáng từng bạn ---------- */
const DANG={
  xam:{g:1,dau:1.08,ma:.0262,maX:.0298,so:[.0495,.0415,.0505],mom:[.0132,.0118,.0165],momX:.0098,cam:.0135,cam_y:-.0400,mat:{x:.0207,y:0,z:.0264,R:.0168,a:.0108,b:.0099,tren:.80,xeo:.14},tai:{h:.046,w:.0205,x:.0335,y:.0290,z:-.0135,nga:.50,xoay:.62,mui:1.7},duoi:1.06,mieng:0,rongM:.0110},
  cam:{g:.78,dau:1.02,ma:.0210,maX:.0238,so:[.0415,.0395,.048],mom:[.0118,.0108,.0168],momX:.0086,cam:.0118,cam_y:-.0395,mat:{x:.0202,y:0,z:.0250,R:.0168,a:.0107,b:.0103,tren:.84,xeo:.10},tai:{h:.062,w:.0218,x:.0292,y:.0275,z:-.0115,nga:.39,xoay:.55,mui:2.5},duoi:.88,mieng:.66,rongM:.0118}};

/* ---------- tư thế ---------- */
function tuThe(con,dang,F,R,nhe){const c=DANG[con],bc=nhe?1.14:1,g=c.g,xam=con=='xam',r={chan:[]},x2=(f)=>{f(-1);f(1)};
  const chan=(so,P,B,ban,kn=.034)=>{const nh=2+so;F.C(nh,CHAN+so,P[0],P[1],B[0],B[1],kn);F.C(nh,CHAN+so,P[1],P[2],B[1],B[2],.020);if(P[3])F.C(nh,CHAN+so,P[2],P[3],B[2],B[3],.012);F.E(nh,CHAN+so,ban.c,(ban.r||[.0185,.0152,.0265]).map(x=>x*bc),.014,ban.q||[0,0,0]);const m=ban.mui||[ban.c[0],ban.c[1],ban.c[2]+.022];r.chan[so]={ch:new Chuoi([...P,m]),ban}};
  const duoi=(P,B,kn=.02)=>{const n=12,p=mem(P,n),w=t=>noiT(B,t)*c.duoi;for(let i=0;i<n;i++)F.C(DUOI,DUOI,p[i],p[i+1],w(i/n),w((i+1)/n),i?.012:kn);r.duoi=new Chuoi(p)};
  const lung=(P,bung)=>{r.lung=new Chuoi(P);r.bung=bung};
  if(dang=='ngoi'||dang=='nguaco'){const ng=dang=='nguaco';
    F.C(0,THAN,[0,.080,-.080],[0,.152,-.046],.070*g,.069*g);F.C(0,THAN,[0,.152,-.046],[0,.228,-.002],.069*g,.056*g,.04);F.E(0,THAN,[0,.205,.014],[.054*g,.068,.050*g],.03);F.E(0,THAN,[0,.060,-.092],[.080*g,.058,.070*g+.008],.04);
    if(xam)F.E(0,THAN,[0,.078,-.012],[.072,.068,.064],.04);x2(s=>F.E(0,THAN,[s*(.062*g+.004),.064,-.036],[.036*g+.002,.062,.074],.026,[-.18,s*.12,s*-.12]));
    const D=ng?[0,.340,.030]:[0,.324,.052];r.dau={o:D,q:ng?[-.62,.16,.05]:[.03,xam?0:-.02,xam?0:.05]};F.C(1,THAN,[0,.222,.002],[0,D[1]-.030,D[2]-.030],.053*g+.002,.040*g+.004,.05);
    lung([[0,.04,-.12],[0,.150,-.046],[0,.228,.0],[0,.262,.008],[0,.318,.016]],[[0,-.8,.6],[0,-.45,.9],[0,-.35,.94],[0,-.2,.98],[0,-.1,1]]);
    x2(s=>{const i=s<0?0:1;chan(i,[[s*.041*(g+.05),.186,.018],[s*.037,.112,.044],[s*.0305,.036,.063]],[.034*g,.0225*g+.0005,.0150],{c:[s*.0295,.0152,.078]});
      chan(2+i,[[s*(.070*g+.004),.022,-.040],[s*(.070*g+.004),.0195,.002],[s*(.070*g+.002),.0165,.044]],[.021,.019,.016],{c:[s*(.070*g+.002),.0145,.056],r:[.0182,.0142,.022]},.02)});
    duoi([[.004,.040,-.140],[.060,.026,-.166],[.130*g+.012,.022,-.110],[.142*g+.012,.021,-.020],[.112*g+.006,.020,.066],[.052,.019,.114],[.004,.018,.122]],[[0,.024],[.2,.0205],[.7,.0185],[.92,.0165],[1,.011]])}
  else if(dang=='dung'){
    F.C(0,THAN,[0,.206,-.128],[0,.204,-.02],.055*g+.002,.058*g+.002);F.C(0,THAN,[0,.204,-.02],[0,.204,.070],.058*g+.002,.054*g+.002,.04);F.E(0,THAN,[0,.186,.082],[.046*g+.003,.062,.050],.03);if(xam)F.E(0,THAN,[0,.163,-.034],[.063,.056,.108],.035);
    x2(s=>{F.E(0,THAN,[s*(.036*g+.003),.176,-.122],[.030*g+.003,.062,.050],.028,[.28,0,s*-.08]);F.E(0,THAN,[s*(.034*g+.003),.190,.066],[.026*g+.003,.058,.036],.028,[-.25,0,0])});
    r.dau={o:[0,.330,.170],q:[.02,-.10,.03]};F.C(1,THAN,[0,.222,.078],[0,.300,.136],.050*g+.002,.040*g+.004,.05);lung([[0,.206,-.170],[0,.204,-.02],[0,.206,.080],[0,.262,.112],[0,.310,.145]],[[0,-1,-.1],[0,-1,0],[0,-.9,.4],[0,-.5,.85],[0,-.35,.93]]);
    x2(s=>{const i=s<0?0:1,b=s*.012;chan(i,[[s*(.036*g+.004),.176,.078],[s*.037,.100,.074+b],[s*.0355,.034,.080+b]],[.029*g+.002,.0185,.0145],{c:[s*.0355,.0150,.094+b],r:[.0175,.0150,.0255]});
      chan(2+i,[[s*(.040*g+.003),.150,-.112],[s*.043,.086,-.152-b],[s*.041,.034,-.140-b]],[.032*g+.002,.0168,.0140],{c:[s*.041,.0148,-.120-b],r:[.0172,.0148,.026]})});
    duoi([[0,.226,-.172],[0,.262,-.208],[.002,.330,-.222],[.004,.405,-.212],[.012,.462,-.190],[.028,.490,-.158]],[[0,.0215],[.3,.0185],[.75,.0175],[.93,.015],[1,.009]],.03)}
  else if(dang=='nam'){const loaf=(r.loaf=!xam);
    F.C(0,THAN,[0,.072,-.115],[0,.078,-.01],.064*g+.004,.064*g+.004);F.C(0,THAN,[0,.078,-.01],[0,.090,.058],.064*g+.004,.054*g+.004,.04);F.E(0,THAN,[0,.046,-.035],[.074*g+.004,.046,.115],.03);F.E(0,THAN,[0,.092,.074],[.052*g+.004,.064,.046],.03);
    x2(s=>F.E(0,THAN,[s*(.058*g+.006),.062,-.098],[.034*g+.002,.060,.070],.026,[.1,s*.1,s*-.18]));if(loaf)F.E(0,THAN,[0,.060,.058],[.062,.054,.054],.03);else F.E(0,THAN,[0,.050,.0],[.074,.050,.09],.03);r.dau={o:loaf?[0,.212,.106]:[0,.214,.122],q:loaf?[-.05,.06,.06]:[.04,-.05,0]};F.C(1,THAN,[0,.104,.062],[0,.180,loaf?.080:.090],.055*g+.002,.040*g+.004,.05);
    lung([[0,.070,-.175],[0,.078,-.01],[0,.095,.062],[0,.140,.074],[0,.188,.092]],[[0,-1,0],[0,-1,.1],[0,-.6,.8],[0,-.25,.97],[0,-.1,1]]);
    x2(s=>{const i=s<0?0:1;if(loaf)chan(i,[[s*.044,.070,.050],[s*.056,.026,.062],[s*.040,.0205,.112]],[.030,.023,.0185],{c:[s*.017,.0185,.120],r:[.0215,.0165,.0165],q:[0,s*.25,0],mui:[s*-.004,.018,.122],an:1},.022);
      else chan(i,[[s*.046,.088,.056],[s*.060,.034,.066],[s*.044,.0215,.150]],[.036,.0245,.0165],{c:[s*.036,.0165,.182],r:[.0195,.0160,.028],q:[0,s*-.16,0],mui:[s*.033,.016,.204]});
      chan(2+i,[[s*(.078*g+.006),.022,-.100],[s*(.082*g+.006),.0195,-.060],[s*(.082*g+.006),.0165,-.020]],[.022,.019,.016],{c:[s*(.082*g+.006),.0145,-.006],r:[.0182,.0142,.023]},.02)});
    if(loaf)duoi([[.0,.052,-.170],[.045,.028,-.196],[.098,.022,-.150],[.106,.020,-.070],[.092,.019,.010],[.074,.018,.062]],[[0,.022],[.2,.0195],[.7,.018],[.92,.0155],[1,.010]]);
    else duoi([[.0,.052,-.172],[.030,.028,-.222],[.092,.023,-.262],[.150,.022,-.262],[.200,.021,-.232],[.238,.020,-.186]],[[0,.023],[.2,.0205],[.7,.019],[.92,.0165],[1,.011]])}
  else{// cuộn tròn ngủ: sống lưng vòng phía sau, cằm gối lên đuôi
    const Y=.062*g+.010,L=[[.088,Y-.006,.030],[.098,Y,-.030],[.052,Y+.006,-.082],[-.018,Y+.006,-.092],[-.078,Y,-.052],[-.092,Y-.002,.004]].map(p=>[p[0]*(.35+.65*g),p[1],p[2]*(.35+.65*g)]),B=[.060,.066,.066,.062,.056,.050].map(b=>b*g+.004);
    for(let i=0;i<5;i++)F.C(0,THAN,L[i],L[i+1],B[i],B[i+1],.035);F.E(0,THAN,[0,.056,-.020],[.088*g,.056,.074],.035);F.E(0,THAN,[.086*(.35+.65*g),.050,.020],[.050*g+.002,.050,.062*g+.004],.03,[0,.25,0]);
    const D=[-.030,.086,.098*(.35+.65*g)];r.dau={o:D,q:[.06,.34,.18]};F.C(1,THAN,L[5],[D[0]-.014,.076,D[2]-.036],.048*g+.003,.040*g+.004,.05);lung([...L,[-.050,.070,.056*(.4+.6*g)]],[[-1,-.4,0],[-1,-.5,.2],[-.4,-.6,1],[.2,-.6,1],[.9,-.6,.4],[1,-.5,.2],[.8,-.8,.6]]);
    chan(0,[[-.066,.040,.020],[-.020,.022,.050],[.026,.0170,.084]],[.030*g,.021,.016],{c:[.048,.0155,.098],r:[.0185,.0150,.025],q:[0,1.15,0],mui:[.068,.015,.106]});chan(1,[[-.060,.036,.000],[-.010,.022,.022],[.030,.0165,.052]],[.028*g,.020,.016],{c:[.046,.0155,.062],r:[.0185,.0150,.025],q:[0,1.0,0],an:1,mui:[.066,.015,.070]});
    chan(2,[[.070,.030,.050],[.040,.020,.066],[.010,.016,.066]],[.026,.019,.016],{c:[-.004,.0150,.064],r:[.0182,.0145,.024],q:[0,-1.4,0],an:1,mui:[-.024,.015,.062]});chan(3,[[.092*(.35+.65*g),.030,.052],[.082,.021,.078],[.064,.0165,.088]],[.026,.019,.016],{c:[.058,.0150,.090],r:[.018,.0145,.022],q:[0,-1.1,0],an:1,mui:[.040,.015,.094]});
    const e=.35+.65*g;duoi([[.112*e,.034,.052],[.120*e,.024,.096*e+.006],[.080*e,.021,.142*e+.006],[.010,.021,.166*e+.006],[-.062*e,.022,.148*e+.006],[-.112*e,.022,.096*e]],[[0,.024],[.2,.021],[.7,.0195],[.92,.017],[1,.011]],.02)}
  return r}

/* ---------- đầu: gốc giữa hai mắt, dựng theo tọa độ riêng rồi xoay đặt ---------- */
const matHuong=q=>{const l=1/sqrt(1+.37*.37+.05*.05);return[q*.37*l,.05*l,l]};
const NET={gian:{c0:.0026,c1:.62,tai:[.42,.55],mieng:.75,nguoi:.62},doi:{c0:.0012,c1:-.10,tai:[.16,.22],mieng:.85,nguoi:1},vui:{nham:1,tai:[-.04,0],mieng:-.55,nguoi:1}};
function dungDau(con,F,d,ngu,c){const s=c.dau,m0=q=>new T.Matrix4().multiplyMatrices(new T.Matrix4().fromArray(e0),new T.Matrix4().lookAt(V(...matHuong(q)),V(),V(0,1,0))).elements,m=new T.Matrix4().makeRotationFromEuler(new T.Euler(...d.q,'YXZ')),e0=m.elements.slice();m.scale(V(s,s,s)).setPosition(...d.o);const e=m.elements.slice(),iv=m.clone().invert().elements,P=(x,y,z)=>[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]],
  E=(p,r,k,nh=1)=>F.Em(nh,DAU,P(...p),r.map(q=>q*s),k*s,e0),C=(a,b,r1,r2,k)=>F.C(1,DAU,P(...a),P(...b),r1*s,r2*s,k*s),x2=f=>{f(-1);f(1)},xam=con=='xam',mt=c.mat;
  E([0,.004,-.0135],c.so,.02);x2(q=>E([q*c.maX,-.017,.000],[c.ma,.0255,.031],.020));// sọ, má
  E([0,-.010,.014],[xam?.036:.031,.030,.029],.016);C([0,.0205,.0165],[0,-.0145,xam?.0460:.0485],.0195,.0096,.012);// mặt giữa, sống mũi
  x2(q=>E([q*c.momX,xam?-.0290:-.0285,xam?.0400:.0415],c.mom,.0075));E([0,-.0205,xam?.0545:.0562],[.0078,.0062,.0070],.006);E([0,c.cam_y,xam?.0348:.0372],[c.cam,.0098,.0135],.007);// má mõm, chóp mũi, cằm
  x2(q=>{E([q*mt.x,mt.y,mt.z],[mt.R-.0007,mt.R-.0007,mt.R-.0007],.0065);C([q*(mt.x-.006),.0135,.0305],[q*(mt.x+.010),.0145,.0215],.0050,.0052,.009);// ổ mắt, gờ mày
    const t=c.tai,a=cos(t.nga)*t.w*.80,b=sin(t.nga)*t.w*.80;C([q*(t.x-a-.002),t.y+b-.0095,t.z],[q*(t.x+a-.0085),t.y-b-.0080,t.z-.001],.0085,.0075,.014);// gốc tai
    if(!ngu){const n=matHuong(q),h=.74*mt.R+.0046;F.Em(90,DAU,P(q*mt.x+n[0]*h,mt.y+n[1]*h,mt.z+n[2]*h),[mt.a*1.56*s,mt.b*1.52*s,.0080*s],.0034*s,m0(q))}});
  return{e,iv,s,P,huong:(x,y,z)=>[e0[0]*x+e0[4]*y+e0[8]*z,e0[1]*x+e0[5]*y+e0[9]*z,e0[2]*x+e0[6]*y+e0[10]*z]}}

/* ---------- màu lông ---------- */
const MAU={xam:{long:mau('#7a7b83'),toi:mau('#595a63'),trang:mau('#f3efe8'),mui:mau('#e58f8d'),mieng:mau('#8c5a58'),vien:mau('#2b272b'),tai:mau('#c3a0a5'),taiS:mau('#ddd2d3'),matN:mau('#7f9a2a'),matS:mau('#dcd84a'),rau:mau('#fbfaf6')},
  cam:{long:mau('#d98f4c'),toi:mau('#b5652c'),trang:mau('#f8f4ee'),mui:mau('#dc9a90'),mieng:mau('#9a6a60'),vien:mau('#4a3029'),lem:mau('#b98552'),tai:mau('#ffb9ac'),taiS:mau('#ffe9e2'),matN:mau('#655f28'),matS:mau('#a3923f'),rau:mau('#ffffff')}};
const VET=[[-.050,.030],[-.029,.0235],[-.025,.0175],[-.020,.0115],[-.014,.0072],[-.007,.0048],[.001,.0032],[.0125,0],[.02,-.004]];// nửa bề rộng vệt trắng trên mặt mèo xám theo chiều cao
const MU=[[0,.041],[.006,.033],[.011,.026],[.019,.0195],[.029,.0145],[.035,.006],[.040,-.004],[.052,-.010]];// mép dưới chiếc mũ cam theo khoảng cách tới giữa trán
function toMau(con,r,d,day){const W=MAU[con],c_=DANG[con],xam=con=='xam',iv=d.iv,o=[0,0,0,0,0,0,0,0],a=[0,0,0],dp=new Float64Array(8),{lung,bung,duoi,chan}=r,tL=lung.dai;
  const dat=(k,t,q)=>{const L=W.long,D=W.toi,S=W.trang;for(let i=0;i<3;i++)a[i]=mix(S[i],mix(L[i],D[i],q),t)};// t: phần có màu, q: phần sẫm
  const to=(x,y,z,nx,ny,nz,ds,A)=>{let m=9;dp.fill(9);for(let i=0;i<ds.length;i++){const t=ds[i];if(A[t+1]>=90)continue;const g=cach(A,t,x,y,z),h=A[t+3];if(g<dp[h])dp[h]=g;if(g<m)m=g}
    let R=0,G=0,B=0,w=0,fx=0,fy=0,fz=0,dai=0;
    for(let h=0;h<7;h++){const e=dp[h]-m;if(e>.018)continue;const g=exp(-e/.0042);let sang=1,l=0,ux=0,uy=0,uz=0;
      if(h==DAU){const X=iv[0]*x+iv[4]*y+iv[8]*z+iv[12],Y=iv[1]*x+iv[5]*y+iv[9]*z+iv[13],Z=iv[2]*x+iv[6]*y+iv[10]*z+iv[14],ax=abs(X);
        const go=atan2(X,Y+.02),rr=sqrt(X*X+(Y+.02)**2),n=nhieu(X*330+9,Y*330+Z*210+4)-.5,n2=nhieu(X*120+3,Y*120+Z*90+7)-.5,soi=nhieu(go*16+40,rr*95+Z*60)-.5;
        if(xam){const v1=Z>.004?noiT(VET,Y)-abs(X+.0008):-.02,v2=-.0275-.05*max(0,ax-.02)+.75*max(0,ax-.043)-Y-max(0,-.012-Z)*1.2,v=max(v1,v2)+n*.0006+n2*.0026+soi*.0010;dat(W,1-smooth(-.0021,.0021,v),clamp(.34+n2*.5+soi*.5+(Y>.02?.12:0)));sang=.98+.12*soi}
        else{let v=Y-noiT(MU,ax)+max(0,-Z-.005)*.55+n*.002+n2*.005+soi*.0022;if(X>0&&Y>.006&&Y<.034)v=max(v,.0019-abs(X-.0122-(Y-.02)*.10)+n*.0016);const t=smooth(-.0028,.0028,v),sc=clamp(.5+.5*sin(ax*820+n2*1.4+max(0,-Z)*30))**2*smooth(.014,.026,Y);dat(W,t*(.90+.1*n2),clamp(.16+sc*.85+n2*.35));
          const v3=1-sqrt(((X-.0118)/.0056)**2+((Y+.0205)/.0040)**2)+n*1.2;if(Z>.03&&v3>0){const q=clamp(v3*2.2)*.88;for(let i=0;i<3;i++)a[i]=mix(a[i],W.lem[i],q)}
          if(Z>.03&&ax<.008&&Y<.004){const q=.20*smooth(.008,.002,ax)*smooth(.006,-.014,Y);a[1]*=1-q*.55;a[2]*=1-q*.62}sang=1+.05*soi}
        const L=d.huong(X,Y+.018,Z-.075),q=1/(sqrt(L[0]*L[0]+L[1]*L[1]+L[2]*L[2])||1);ux=L[0]*q;uy=L[1]*q-.25;uz=L[2]*q;l=Z>.012?(((ax-c_.mat.x)/(c_.mat.a+.0035))**2+((Y-.001)/(c_.mat.b+.0045))**2<1||ax<.0165&&Y<-.0115&&Y>-.0420&&Z>.026||ax<.021&&Y<-.029&&Y>-.0405&&Z>.034||ny<-.55&&Z>.004?0:ax<.0135&&Y<.032?0:mix(.0050,.0075,smooth(.036,.0,Z))):mix(.0075,.013,smooth(.0,-.025,Y))}
      else if(h==THAN){const q=lung.tim(x,y,z),i=q.i,b0=bung[i],b1=bung[i+1],u=q.u;let bx=mix(b0[0],b1[0],u),by=mix(b0[1],b1[1],u),bz=mix(b0[2],b1[2],u);const k=bx*q.tx+by*q.ty+bz*q.tz;bx-=q.tx*k;by-=q.ty*k;bz-=q.tz*k;const lb=1/(sqrt(bx*bx+by*by+bz*bz)||1);bx*=lb;by*=lb;bz*=lb;
        const lx=q.ty*bz-q.tz*by,ly=q.tz*bx-q.tx*bz,lz=q.tx*by-q.ty*bx,cv=q.qx*bx+q.qy*by+q.qz*bz,sv=q.qx*lx+q.qy*ly+q.qz*lz,rr=sqrt(cv*cv+sv*sv)+1e-5,ph=atan2(sv,cv),t=q.s/tL,vg=ph*max(rr,.035),n=nhieu(vg*75+20,q.s*75+3)-.5,n2=nhieu(vg*30+9,q.s*30+50)-.5,soi=nhieu(vg*260+80,q.s*55)-.5;
        if(xam){const hw=noiT(r.nguc||[[0,-.02],[.55,-.02],[.62,.004],[.74,.026],[.86,.044],[1,.060]],t),v=max(hw-abs(vg),min(.032-abs(vg),min(t-.13,.36-t)*tL*1.0))+n*.010+n2*.010+soi*.006;dat(W,1-smooth(-.0055,.0055,v),clamp(.30+.30*smooth(1.4,2.8,abs(ph))+n2*.55+soi*.45))}
        else{const vL=vg+(1.2)*0,dl=PI-abs(ph),ben=ph>0?1:-1,xa=dl*max(rr,.035)*ben;// xa: mét tính từ sống lưng, dương là bên trái
          // hông: mảng yên ngựa, sườn trái kéo dài thành mũi nhọn; giữa lưng một mảng; gần vai một đốm; gốc đuôi cam
          const m=q.s,yen=(s0,b,trai,phai)=>b*(1-pow(clamp(xa>0?xa/trai:-xa/phai),1.5))-abs(m-s0-max(0,xa)*.12)-(xa>trai||-xa>phai?.012:0),dom=(s0,x0,b)=>b-sqrt((m-s0)**2+(xa-x0)**2);
          let v=max(yen(.27*tL,.036,.112,.062),yen(.53*tL,.030,.034,.050));v=max(v,dom(.735*tL,.012,.013));if(dl<.9)v=max(v,.030-m-dl*.02);v+=n*.008+n2*.008+soi*.007;dat(W,smooth(-.004,.004,v),clamp(.30+n2*.9+soi*.6))}
        sang=.97+.10*soi+.05*n;ux=-q.tx+bx*.35;uy=-q.ty+by*.35-.15;uz=-q.tz+bz*.35;const ng=t>.62&&abs(ph)<1.25;l=ng?.017:.0105}
      else if(h==DUOI){const q=duoi.tim(x,y,z),t=q.s/duoi.dai,n=nhieu(q.s*210+5,atan2(q.qy,q.qx+q.qz)*2+9)-.5,n2=nhieu(q.s*60+5,2.5)-.5;
        if(xam)dat(W,1,clamp(.38+.5*smooth(.55,1,t)+n*.6));else{const vong=.5+.5*sin(q.s*2*PI/.036+n2*1.2+1.2),v=t>.93?1:mix(1,smooth(.30,.62,vong+n*.25),smooth(.22,.48,t));dat(W,v*(.94+n*.1),clamp(.30+.55*vong+n*.4))}
        sang=1+.12*n;ux=q.tx;uy=q.ty;uz=q.tz;l=xam?.018:.0098}
      else{const so=h-CHAN,q=chan[so].ch.tim(x,y,z),t=chan[so].ch.dai-q.s,n=nhieu(x*150+20,t*110)-.5,n2=nhieu(x*60+z*60+8,t*45)-.5;
        if(xam){const H=so==0?.074+.020*(q.qz*0+(q.qx>0?1:0)):so==1?.0235:.047,v=H-t+n*.010+n2*.012;dat(W,1-smooth(-.0035,.0035,v),clamp(.34+n2*.6+n*.4))}
        else{const v=so==2&&q.qx>0?.010-abs(t-.082)+n*.010:-1;dat(W,smooth(-.004,.004,v)*.7,.2)}
        sang=1+.08*n;ux=q.tx;uy=q.ty;uz=q.tz;l=t<.03?0:t<.06?.0050:so>1?.0062:.0072}
      R+=a[0]*sang*g;G+=a[1]*sang*g;B+=a[2]*sang*g;fx+=ux*g;fy+=uy*g;fz+=uz*g;dai+=l*g;w+=g}
    o[0]=R/w;o[1]=G/w;o[2]=B/w;const k=fx*nx+fy*ny+fz*nz;fx-=nx*k;fy-=ny*k;fz-=nz*k;const l=1/(sqrt(fx*fx+fy*fy+fz*fz)||1);o[3]=fx*l;o[4]=fy*l;o[5]=fz*l;o[6]=dai/w;o[7]=.12+.38*exp(-max(0,dp[DAU]-m)/.0042);if(day){const q=min(1,o[6]/.005);for(let i=0;i<3;i++)if(o[i]>.70)o[i]=mix(o[i],.70+(o[i]-.70)*.30,q)}return o};
  return to}

/* ---------- tai, mắt, mũi, miệng, râu ---------- */
const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],ch=a=>{const l=1/(sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])||1);return[a[0]*l,a[1]*l,a[2]*l]},cg=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
// dải mỏng nhọn đầu theo chuỗi điểm; n là hướng nhìn, hai: vẽ cả mặt sau
const dai=(k,P,n,w,c,hai)=>{const L=P.length-1;for(let i=0;i<L;i++){const t=ch([P[i+1][0]-P[max(0,i-1)][0],P[i+1][1]-P[max(0,i-1)][1],P[i+1][2]-P[max(0,i-1)][2]]),t2=ch([P[min(L,i+2)][0]-P[i][0],P[min(L,i+2)][1]-P[i][1],P[min(L,i+2)][2]-P[i][2]]),N=Array.isArray(n[0])?n[i]:n,N2=Array.isArray(n[0])?n[i+1]:n,a=ch(cr(N,t)),b=ch(cr(N2,t2)),wa=w(i/L),wb=w((i+1)/L),A=cg(P[i],a,wa),B=cg(P[i],a,-wa),C=cg(P[i+1],b,-wb),D=cg(P[i+1],b,wb);
    const tg=(p,q,r,s)=>{k.p.push(...p,...q,...r);for(let j=0;j<3;j++){k.n.push(s*N[0],s*N[1],s*N[2]);k.c.push(c[0],c[1],c[2])}};tg(B,C,A,1);if(wb>1e-6)tg(A,C,D,1);if(hai){tg(B,A,C,-1);if(wb>1e-6)tg(A,D,C,-1)}}};
// Một túm lông: gốc chụm bớt, lấy phần trên của ô cỏ nên không lộ mép vuông ở gốc.
// Chất liệu lá tự ngả vàng những màu có lục trội và cho nắng xuyên từ mặt sau, nên lục giữ thấp hơn đỏ, pháp tuyến ngả lên trời.
const cumLong=(la,go,ng,S_,w,cl,N_)=>{const c=[cl[0]*.985,cl[1]*.965,min(1,cl[2]*1.02)],h=max(c[0]*.98,c[2]);if(c[1]>h-.012)c[1]=h-.012;la.dung(V(...cg(go,S_,-w*.8)),V(...cg(go,S_,w*.8)),V(...cg(ng,S_,w*1.18)),V(...cg(ng,S_,-w*1.18)),c,O.CO,undefined,V(...ch(cg(N_,[0,1,0],.22))));const n=la.u.length;la.u[n-7]+=.095;la.u[n-5]+=.095};
function chiTiet(k,con,F,d,R,o,ngu,r,sayNgu){const c=r.c,ve=NET[o.ve],W=MAU[con],xam=con=='xam',nhe=o.nhe,s=d.s,P=d.P,Hg=d.huong,mt=c.mat;
  /* tai: vỏ cong mở về phía trước, mặt trong hồng */
  const t=c.tai,nu=nhe?4:9,nv=nhe?4:9;for(const q of[-1,1]){const U=ch([q*sin(t.nga),cos(t.nga),-.10]),f0=[q*sin(t.xoay),-.02,cos(t.xoay)],kk=f0[0]*U[0]+f0[1]*U[1]+f0[2]*U[2],Fr=ch(cg(f0,U,-kk)),S=cr(U,Fr);
    const at=(u,v0,day)=>{const v=1-pow(1-v0,1.95),a=(u*2-1),w=t.w*pow(max(0,1-pow(v,t.mui)),.60)*(.84+.16*smooth(0,.30,v)+.08*sin(v*PI))+.0002,A=mix(1.05,.62,v),g=a*A,sx=sin(g)/sin(A)*w,sz=-(cos(g)-cos(A))/sin(A)*w*.95+.0045*v*v,le=(1-a*a)*day,y=t.h*v-.010*(1-v)-(1-v)*.004*abs(a);
      return[q*t.x+S[0]*sx+U[0]*y+Fr[0]*(sz+le),t.y+S[1]*sx+U[1]*y+Fr[1]*(sz+le),t.z+S[2]*sx+U[2]*y+Fr[2]*(sz+le)]};
    const gocTai=p=>{const w=F.dan(P(...p),-.0040).p,iv=d.iv;return[iv[0]*w[0]+iv[4]*w[1]+iv[8]*w[2]+iv[12],iv[1]*w[0]+iv[5]*w[1]+iv[9]*w[2]+iv[13],iv[2]*w[0]+iv[6]*w[1]+iv[10]*w[2]+iv[14]]};
    for(const tr of[0,1]){const day=tr?.0016:-.0002;luoiUV(k,nu,nv,(u,v)=>{const p=v<=0?gocTai(at(u,0,day)):at(u,v,day),e=.02,p1=at(min(1,u+e),v,day),p0=at(max(0,u-e),v,day),p2=at(mix(.5,u,v>.9?.6:1),min(.90,v+e),day),p3=at(mix(.5,u,v>.9?.6:1),min(.86,max(0,v-e)),day);let n=ch(cr([p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]],[p2[0]-p3[0],p2[1]-p3[1],p2[2]-p3[2]]));if(!tr)n=n.map(x=>-x);
        const a=abs(u*2-1),nh=nhieu(u*14+q*5+3,v*9+tr*7)-.5;let cl;if(tr){const vien=smooth(.80,.99,a),dy=smooth(.0,.35,v),so=nhieu(u*30+9,v*4+q)-.5;cl=tron2(tron2(W.tai,W.taiS,clamp(.34+.35*(1-dy)+so*.6)),xam?W.long:tron2(W.long,W.trang,.35),vien*(xam?.95:.7));const sau=.72+.28*smooth(0,.5,v);cl=cl.map(x=>x*sau)}
        else{const m_=xam?tron2(W.long,W.toi,clamp(.35+.4*v+nh*.5)):tron2(W.long,W.toi,clamp(.12+nh*.6+.25*v));cl=m_.map(x=>x*(.84+.16*smooth(0,.3,v)))}
        return{p:P(...p),n:Hg(...n),c:cl}},!tr)}
    // lông tơ mọc từ mép trong và đáy tai, xòe lên phía ngọn
    if(!nhe){const la=layLa(k),u=x=>q>0?x:1-x;for(const[u0,v0,u1,v1,w,al]of[[.13,.14,.44,.58,.0062,.9],[.13,.32,.40,.74,.0045,.8],[.16,.03,.48,.44,.0085,1],[.36,.0,.62,.38,.0090,.8],[.62,.0,.76,.32,.0070,.6]]){const A=at(u(u0),v0,.0014),B=at(u(u1),v1,.0036),f=ch([B[0]-A[0],B[1]-A[1],B[2]-A[2]]),S_=ch(cr(f,Fr)),m_=tron2(W.tai,W.taiS,al*(xam?1:.72)).map(x=>min(1,x*1.4));
      {const a_=P(...A),b_=P(...B),e_=P(...cg(A,S_,1)),s_=[e_[0]-a_[0],e_[1]-a_[1],e_[2]-a_[2]];cumLong(la,a_,b_,s_,w*.80,m_,Hg(...Fr))}}}}
  k.laDau=(k.la?.p.length||0)/3;k.mat=[k.p.length/3];
  /* mắt */
  for(const q of[-1,1]){const O=[q*mt.x,mt.y,mt.z],N0=matHuong(q),X=ch(cr([0,1,0],N0)),Y=cr(N0,X),nT=nhe?14:22;// X hướng sang +x
    const vien=g=>{const x=cos(g)*q,y=sin(g);/* x>0 về phía đuôi mắt */let a=1/sqrt((x/mt.a)**2+(y/(mt.b*(y>0?mt.tren:1)))**2);const gt=atan2(y,-x);a*=1+.13*exp(-(((gt+.42)/.32)**2));const gd=atan2(y,x);a*=1+.06*exp(-(((gd-.35)/.35)**2));return a},mi=g=>{const a=vien(g),e=sin(g)-(ve?.c1||0)*cos(g)*q;return ve?.c0!=null&&e>0?min(a,ve.c0/e):a},
      cau=(x,y,R0)=>{const z=sqrt(max(0,mt.R*mt.R-x*x-y*y)),c_=cos(mt.xeo*q),s_=sin(mt.xeo*q),x1=x*c_-y*s_,y1=x*s_+y*c_,n=[X[0]*x1+Y[0]*y1+N0[0]*z,X[1]*x1+Y[1]*y1+N0[1]*z,X[2]*x1+Y[2]*y1+N0[2]*z].map(e=>e/mt.R);return{p:P(O[0]+n[0]*R0,O[1]+n[1]*R0,O[2]+n[2]*R0),n:Hg(...n),l:[O[0]+n[0]*R0,O[1]+n[1]*R0,O[2]+n[2]*R0]}};
    if(ngu){const L=[],Nn=[],m=nhe?5:9;for(let i=0;i<=m;i++){const u=i/m*2-1,e=F.dan(cau(u*mt.a*1.02,sayNgu?-.0035-.0042*(1-u*u)+.0015*u*q:-.0030+.0062*(1-u*u),mt.R).p,.0005);L.push(e.p);Nn.push(e.n)}dai(k,L,Nn,x=>(sayNgu?.00085:.00115)*s*(.35+.65*sin(x*PI)),W.vien,false);continue}
    const cl=(x,y)=>{const e=sqrt(x*x+y*y)/mt.a,bong=smooth(.35,1,y/mt.b)*.55;let m_=tron2(W.matN,W.matS,clamp(1.15-abs(e-.55)*1.5+.15*(nhieu(atan2(y,x)*7+20,e*3)-.5)));m_=tron2(m_,W.vien,smooth(.84,1.02,e)*.8);return m_.map(v=>v*(1-bong)*(.92+.25*smooth(.2,-.9,y/mt.b)))};
    // một lưới liền: vòng trong là con ngươi hình khe, vòng ngoài là tròng mắt
    const ng=xam?[.0031,.0074]:[.0056,.0084],V0=nhe?[0,1,1.001,2]:[0,.5,1,1.001,1.35,1.7,2],nr_=V0.length-1;luoiUV(k,nT,nr_,(u,v)=>{const g=u*2*PI,cg_=cos(g),sg=sin(g),t_=V0[Math.round(v*nr_)],a0=mi(g),ep=min(1,a0*.98/sqrt((ng[0]*pow(abs(cg_),1.4)*(ve?.nguoi||1))**2+(ng[1]*sg)**2+1e-9)),px=ng[0]*(ve?.nguoi||1)*Math.sign(cg_)*pow(abs(cg_),1.4)*ep,py=(ng[1]*sg-.0002)*ep,a=mi(g),f=max(0,t_-1),x=t_<=1?px*t_:mix(px,cg_*a,f),y=t_<=1?py*t_:mix(py,sg*a,f),e=cau(x,y,mt.R);return{p:e.p,n:e.n,c:t_<=1?[.004,.004,.006]:cl(x,y)}},true);
    const dia=(cx,cy,a,m_,n)=>{const g=[],t_=cau(cx,cy,mt.R+.0004);for(let i=0;i<n;i++){const h=i/n*2*PI;g.push(cau(cx+cos(h)*a,cy+sin(h)*a,mt.R+.0004))}for(let i=0;i<n;i++)for(const e of[t_,g[i],g[(i+1)%n]]){k.p.push(...e.p);k.n.push(...e.n);k.c.push(...m_)}};
    {const hy=ve?.c0!=null?-.0012:.0042;dia(-.0030,hy,ve?.c0!=null?.0014:.00185,[1,1,1],nhe?6:11)}if(!nhe)dia(.0034,-.0040,.00095,[.72,.76,.78],7);
    // mí trên sụp xuống khi dỗi hoặc giận: một mảnh da phủ phần mắt bị che
    if(ve?.c0!=null)luoiUV(k,nT,2,(u,v)=>{const g=u*2*PI,a=mix(mi(g),vien(g)*1.10,v),e=cau(cos(g)*a,sin(g)*a,mt.R+.0004*(mi(g)<vien(g)*.99?1:0)-(mi(g)<vien(g)*.99?0:.0012));return{p:e.p,n:e.n,c:(xam?tron2(W.long,W.toi,.45):tron2(W.trang,W.taiS,.4)).map(x=>x*(.72+.22*v))}},true);
    // viền mí
    const m=nhe?12:22,B=nhe?2:3,G=[];for(let i=0;i<m;i++){const g=i/m*2*PI,a=mi(g)*1.005,e=cau(cos(g)*a,sin(g)*a,mt.R),ra=ch(cg(Hg(...cg([0,0,0],[X[0]*cos(g)+Y[0]*sin(g),X[1]*cos(g)+Y[1]*sin(g),X[2]*cos(g)+Y[2]*sin(g)],1)),e.n,0)),rr=(xam?.00100:.00085)*(1+.45*max(0,sin(g)))*s,V_=[];for(let j=0;j<=B;j++){const f=(j/B-.5)*PI*1.15,n=ch([ra[0]*sin(f)+e.n[0]*cos(f),ra[1]*sin(f)+e.n[1]*cos(f),ra[2]*sin(f)+e.n[2]*cos(f)]);V_.push({p:cg(cg(e.p,e.n,.0004),n,rr),n,c:j>B*.6?tron2(W.vien,xam?W.long:W.trang,xam?.35:.45):W.vien})}G.push(V_)}
    for(let i=0;i<m;i++)for(let j=0;j<B;j++){const a=G[i][j],b=G[(i+1)%m][j],c_=G[(i+1)%m][j+1],e=G[i][j+1];for(const v of[a,c_,b,a,e,c_]){k.p.push(...v.p);k.n.push(...v.n);k.c.push(...v.c)}}}
  k.mat[1]=k.p.length/3;
  /* mũi: tam giác hồng bo tròn, hai lỗ mũi */
  const bm=[[0,.0050],[.18,.0070],[.38,.0076],[.6,.0056],[.82,.0028],[1,.0009]],Z0=xam?.0610:.0628;luoiUV(k,nhe?4:8,nhe?3:6,(u,v)=>{const a=u*2-1,w=noiT(bm,v),y=-.0162-.0098*v+.0009*a*a*(1-v),e=F.dan(P(a*w,y,Z0),.00075*(1-a*a*.9)*sin(PI*min(1,v*.9+.12)));return{p:e.p,n:e.n,c:W.mui.map((x,i)=>x*(1-.12*v)*(1+(v<.2?.10:0)))}},true);
  const veDan=(L,w,m,cao=.0004)=>{const p=[],n=[];for(const q of L){const e=F.dan(P(...q),cao);p.push(e.p);n.push(e.n)}dai(k,p,n,w,m,false)};
  if(!nhe)for(const q of[-1,1])veDan([[q*.0028,-.0222,Z0],[q*.0046,-.0206,Z0-.001],[q*.0058,-.0207,Z0-.003]],x=>.00075*s*(1-x*.7),mau('#7a3d3c'),.0011);
  // miệng: mèo cam trễ khóe xuống, mèo xám gần ngang
  const md=c.mieng,yM=-.0325;veDan([[0,-.0255,.0605],[0,-.029,.0595],[0,yM,.0575]],x=>.00055*s,W.mieng);for(const q of[-1,1]){const L=[];for(let i=0;i<=6;i++){const u=i/6;L.push([q*u*c.rongM,yM-(xam?.0026*sin(u*PI*.80):0)-md*.0125*pow(u,1.5),mix(.0575,.0455,u)])}veDan(L,x=>.00072*s*(1-x*.75),W.mieng)}
  /* râu và lông mày */
  const nr=nhe?2:6;for(const q of[-1,1]){for(let i=0;i<nr;i++){const u=i/(nr-1),a=[q*(.0165+.004*(i%2)),-.0245-.0095*u,.0445-.004*(i%2)],L=.052+.014*R()-(i==nr-1?.012:0),g=mix(.16,-.62,u)+(R()-.5)*.1,h=[q*.93,g,.10-.25*u],bd=F.dan(P(...a),-.0005).p;dai(k,[bd,...(nhe?[.5,1]:[.14,.32,.54,.78,1]).map(x=>P(...cg(cg(a,h,L*x),[0,-1,-.4],(.013+.012*u)*x*x-.004*x)))],Hg(q*.15,.45,.88),x=>.00034*s*(1-x*.92)+.00003,W.rau,true)}
    if(!nhe)for(let i=0;i<3;i++){const a=[q*(.017+.003*i),.0145,.030-.003*i],bd=F.dan(P(...a),-.0005),g=[q*(.28+.22*i),.86,.42],L=.040-.003*i;dai(k,[bd.p,...[.2,.45,.72,1].map(x=>P(...cg(cg(a,g,L*x),[q*.5,-.1,-1],.013*x*x)))],Hg(q*.2,.2,.95),x=>.00022*s*(1-x*.9)+.00002,W.rau,true)}}
  k.hetDau=k.p.length/3;
  /* kẽ ngón chân */
  if(!nhe)for(const{ban}of r.chan){if(ban.an)continue;const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(...(ban.q||[0,0,0]),'YXZ')).elements,R0=ban.r||[.0185,.0152,.0265];for(const e of[-1,0,1]){const L=[],Nn=[];for(let i=0;i<4;i++){const u=i/3,a=mix(.95,.12,u),x=e*R0[0]*.50*(1-.1*u),y=sin(a)*R0[1]*.9,z=cos(a*.9)*R0[2]*1.0,p=[ban.c[0]+m[0]*x+m[4]*y+m[8]*z,max(.004,ban.c[1]+m[1]*x+m[5]*y+m[9]*z),ban.c[2]+m[2]*x+m[6]*y+m[10]*z],g=F.dan(p,.0004);L.push(g.p);Nn.push(g.n)}dai(k,L,Nn,x=>.0007*(.4+.6*x),(xam?mau('#b9aca6'):mau('#c9b6ac')),false)}}}

/* ---------- lông ----------
   Mượn ô cỏ trong tập vẽ lá của app: mỗi tấm nhỏ nằm xuôi chiều lông có chừng 50 sợi mảnh, gốc chìm dưới da, ngọn hơi vểnh.
   Tấm lấy màu ngay dưới gốc nên lông tự phủ qua mép vá, mép nhìn mềm như thật. */
/* ---------- xương: mỗi đỉnh biết mình theo đầu, theo đuôi hay theo chân nào (vat-lieu.js đọc để cử động) ---------- */
function ganXuong(k,F,r,d,dang){const m=new Float64Array(7),bo=(x,y,z)=>{m.fill(9);for(let q=0;q<F.n;q++){const i=q*N;if(F.A[i+1]>=90)continue;const g=cach(F.A,i,x,y,z),h=F.A[i+3];if(g<m[h])m[h]=g}const c=min(m[2],m[3],m[4],m[5]);
    const dau=smooth(-.024,.024,min(m[THAN],c,m[DUOI])-m[DAU]),du=smooth(-.012,.012,min(m[THAN],m[DAU])-m[DUOI])*smooth(-.003,.003,c-m[DUOI]),truoc=min(m[2],m[3]),sau=min(m[4],m[5]),ch_=smooth(-.030,.030,m[THAN]-c)*(1-dau)*(1-du);return[dau,du>.01?du*r.duoi.tim(x,y,z).s/r.duoi.dai:0,truoc<sau?ch_:0,truoc<sau?0:ch_]},
  lam=(p,dau0,dau1,mat)=>{const n=p.length/3,o=new Int8Array(n*4);for(let i=0;i<n;i++){const w=mat&&i>=mat[0]&&i<mat[1]?[1,-1,0,0]:i>=dau0&&i<dau1?[1,0,0,0]:bo(p[i*3],p[i*3+1],p[i*3+2]);for(let j=0;j<4;j++)o[i*4+j]=Math.round(w[j]*127)}return o};
  k.xg=lam(k.p,k.nLuoi,k.hetDau,k.mat);if(k.la)k.xgLa=lam(k.la.p,0,k.laDau);
  const e=d.iv,s=d.s,P=r.duoi.P,dg=r.dangDung,t0=dg?.02:dang=='nam'?.66:.55,q=P[floor(t0*(P.length-1))],R3=[0,1,2,4,5,6,8,9,10].map(i=>d.e[i]/s);
  k.xuong={o:[d.e[12],d.e[13],d.e[14]],g:d.P(0,-.022,-.030),m:R3,s,t:q,k:[t0,dg?1:0,.176,.150]}}

function phuLong(k,F,l,R,n,rong,cao,ti){const la=layLa(k),m=l.ix.length/3,S=new Float32Array(m);let tong=0;for(let i=0;i<m;i++){const a=l.ix[i*3],b=l.ix[i*3+1],c=l.ix[i*3+2],p=l.p,L=min(l.fl[a*4+3],l.fl[b*4+3],l.fl[c*4+3]);if(L<.002)continue;const x=a*3,y=b*3,z=c*3,q=cr([p[y]-p[x],p[y+1]-p[x+1],p[y+2]-p[x+2]],[p[z]-p[x],p[z+1]-p[x+1],p[z+2]-p[x+2]]);tong+=S[i]=(L<.0098?1.5:1)*sqrt(q[0]*q[0]+q[1]*q[1]+q[2]*q[2])}
  // mỗi ô không gian nhỏ góp dần diện tích, đủ một phần thì mọc một tấm: không chỗ nào dày cục, không chỗ nào hói
  const A0=tong/n,O_=sqrt(A0/2)*1.7,gop=new Float32Array(4096);for(let i=0;i<4096;i++)gop[i]=R()*A0;
  for(let t=0;t<m;t++){if(!S[t])continue;const a=l.ix[t*3],b=l.ix[t*3+1],c=l.ix[t*3+2],o_=(Math.imul(floor(l.p[a*3]/O_)+99,73856093)^Math.imul(floor(l.p[a*3+1]/O_)+99,19349663)^Math.imul(floor(l.p[a*3+2]/O_)+99,83492791))>>>7&4095;gop[o_]+=S[t];if(gop[o_]<A0)continue;gop[o_]-=A0;const L=min(l.fl[a*4+3],l.fl[b*4+3],l.fl[c*4+3]);
    const g=(q,s_,o)=>(q[a*s_+o]+q[b*s_+o]+q[c*s_+o])/3,p=[g(l.p,3,0),g(l.p,3,1),g(l.p,3,2)],N_=ch([g(l.n,3,0)+(R()-.5)*.16,g(l.n,3,1)+(R()-.5)*.16,g(l.n,3,2)+(R()-.5)*.16]);if(p[1]<.007&&N_[1]<.1)continue;
    const f0=[g(l.fl,4,0)+(R()-.5)*.40,g(l.fl,4,1)+(R()-.5)*.40,g(l.fl,4,2)+(R()-.5)*.40],kk=f0[0]*N_[0]+f0[1]*N_[1]+f0[2]*N_[2],f=ch(cg(f0,N_,-kk)),S_=cr(f,N_),d=L*ti*(.8+R()*.45),w=rong*(.75+R()*.5)*(R()<.5?-1:1)*(L<.0045?.6:1),ve=.0012+d*cao*(.75+R()*.6),q=1.08+R()*.24,cl=[min(1,g(l.c,3,0)*q),min(1,g(l.c,3,1)*q),min(1,g(l.c,3,2)*q)],go=cg(p,f,-d*.45),ng=cg(p,f,d*.55),k0=-.0002-F.f(...go),k1=ve-F.f(...ng);for(let i=0;i<3;i++){go[i]+=N_[i]*(k0>0?k0:k0*.5);ng[i]+=N_[i]*(k1>0?k1:k1*.45)}ng[1]=max(ng[1],.001);
    cumLong(la,go,ng,S_,w,cl,N_)}}

// Khối mèo: khi thành lưới thì lớp lông không ghi chiều sâu và vẽ ngay sau lớp da,
// nhờ vậy bóng tiếp xúc của hậu kỳ đọc được mặt da trơn, không lốm đốm theo từng sợi.
// Cảnh đêm: gọi nuong(den) như mọi khối khác (tọa độ đèn tính theo gốc con mèo) rồi luoi(mo({},{ld:1})), lông cũng ăn đèn.
class KhoiMeo extends Khoi{
  nuong(den){super.nuong(den);const la=this.la;if(la){const t={p:la.p,n:la.n};Khoi.prototype.nuong.call(t,den);this.ldLa=t.l}return this}
  hinh(){const g=super.hinh();if(this.xg)g.setAttribute('xg',new T.BufferAttribute(this.xg.slice(),4,true));return g}
  luoi(mat,o={}){const la=this.la,ld=this.ldLa;this.la=this.ldLa=null;const m=super.luoi(mat,o);if(!la)return m;const g=new T.Group(),h=la.hinh();if(this.xgLa)h.setAttribute('xg',new T.BufferAttribute(this.xgLa.slice(),4,true));if(ld)h.setAttribute('ld',mauDinh(ld.map(x=>x*.25)));const k=new T.Mesh(h,laV({depthWrite:false},{xuyen:.35,lat:.45,...(ld?{ld:1}:{}),...o.la}));k.renderOrder=1;k.receiveShadow=o.nhan!==false;g.add(m,k);return g}}

export function meo3d(con,dang,o={}){const R=o.R||ngau(con=='xam'?14:19),k=new KhoiMeo(),F=new Truong(),r=tuThe(con,dang,F,R,o.nhe),ngu=dang=='ngu',ve=NET[o.ve],c=r.c={...DANG[con]};if(ve&&!ngu)Object.assign(c,{tai:{...c.tai,nga:c.tai.nga+ve.tai[0],xoay:c.tai.xoay+ve.tai[1]},mieng:c.mieng*.4+ve.mieng});const nham=ngu||!!ve?.nham,d=dungDau(con,F,r.dau,nham,c);F.xong();const to=toMau(con,r,d,!o.nhe&&o.long!==0),iv=d.iv;
  // khung bao thân
  const lo=[9,9,9],hi=[-9,-9,-9];for(let q=0;q<F.n;q++){const i=q*N,A=F.A,e=A[i]?1/min(A[i+16],A[i+17],A[i+18]):max(A[i+11],A[i+11]+A[i+12]);for(let j=0;j<3;j++){const a=A[i+4+j],b=A[i]?a:a+A[i+7+j];lo[j]=min(lo[j],min(a,b)-e);hi[j]=max(hi[j],max(a,b)+e)}}
  const s=o.nhe?(con=='xam'?.0206:.0196):con=='xam'?.0143:.0127,m=s*1.6;for(let j=0;j<3;j++){lo[j]-=m;hi[j]+=m}lo[1]=max(lo[1],-m*1.2);
  // hộp mặt, theo trục của đầu
  const x=con=='xam'?.066:.058,a=[-x,-.056,-.011],b=[x,.050,.074],le=s*1.25/d.s,trong=(X,Y,Z)=>{const p=iv[0]*X+iv[4]*Y+iv[8]*Z+iv[12],q=iv[1]*X+iv[5]*Y+iv[9]*Z+iv[13],e=iv[2]*X+iv[6]*Y+iv[10]*Z+iv[14];return p>a[0]+le&&p<b[0]-le&&q>a[1]+le&&q<b[1]-le&&e>a[2]+le&&e<b[2]-le};
  const than=keoLuoi(F,null,lo,hi,s,trong,to),mat=keoLuoi(F,d,a,b,o.nhe?.0086:ngu?.0043:.0039,null,to);doVao(k,than);doVao(k,mat);k.nLuoi=k.p.length/3;
  o.dem?.(than.ix.length/3,mat.ix.length/3);chiTiet(k,con,F,d,R,o,nham,r,ngu);if(!o.nhe&&o.long!==0){const q=(o.long||1)*(con=='xam'?1:.8);phuLong(k,F,than,R,floor(1380*q),.0150,con=='xam'?.17:.13,2.7);phuLong(k,F,mat,R,floor(430*q),.0072,.14,2.3)}r.dangDung=dang=='dung';ganXuong(k,F,r,d,dang);return k}
// Bản cử động được: i là 0 (Phộng) hoặc 1 (Mai), den là đèn nướng sẵn theo tọa độ của con mèo
export function meoSong(con,dang,{nhe,ve,den}={}){const k=meo3d(con,dang,{nhe,ve}),meo={i:con=='xam'?0:1,...k.xuong},ld=den?{ld:1}:{};if(den)k.nuong(den);return k.luoi(mo({},{meo,...ld}),{bong:false,la:{meo}})}
