// Thử người đi dạo: node tools/thu-nguoi.mjs [tên cảnh] [phút]. Dựng cảnh thật, cho mọi người đi trong vài phút rồi đếm
// lần người chạm người và người chạm nhà, cột, cây, đồ vật (khoảng cao ngang thân, từ đầu gối tới vai).
import {lam} from '../js/tho.js';import {DONG} from '../js/canh.js';import {T} from '../js/nen3d.js';import {diDao} from '../js/nguoi.js';
const [canh_,phut_]=process.argv.slice(2),goc=process.env.GOC,L=goc?(await import(goc+'/js/tho.js')).lam:lam,D=goc?(await import(goc+'/js/canh.js')).DONG:DONG;
const TEN=canh_&&canh_!='tat'?canh_.split(','):['hoiAn','cauRong','cauVang','ngoMon','truongTien','thienMu','vungTau'],PH=+(phut_||6),O=.5;let tongLoi=0;
// DO=1: in bề rộng còn trống hai bên từng lối đi (mét, âm là bên trái), để đặt rong() cho lối
const DUONG=[];diDao.nghe=(d,duong,t)=>{for(const tu of new Set(d.ds.map(g=>g.tu)))DUONG.push([t,tu,d.ds.find(g=>g.tu==tu).dai,duong])};
const doDuong=(ten,can,khoa)=>{for(const[t,tu,dai,duong]of DUONG){if(dai>1e6)continue;console.log(`${ten} ${t} lối ${tu} dài ${dai.toFixed(1)}`);const dong=[];for(let u=0;u<=dai;u+=Math.max(.5,dai/60)){let s='';for(let r=-3;r<=3.01;r+=.2){const p=duong(u,r,tu);let c='.';for(const e of[-O,0,O])for(const f of[-O,0,O]){const Q=can.get(khoa(p[0]+e,p[2]+f))?.d;if(Q)for(let j=0;j<Q.length;j+=3)if(Q[j+1]>p[1]+.45&&Q[j+1]<p[1]+1.35&&Math.hypot(Q[j]-p[0],Q[j+2]-p[2])<RN+.06)c='#'}s+=Math.abs(r)<.05&&c=='.'?'|':c}const q=duong(u,0,tu);dong.push(s+` u${u.toFixed(1)} (${q[0].toFixed(1)}, ${q[1].toFixed(1)}, ${q[2].toFixed(1)})`)}console.log(dong.join('\n'))}};
// người biết cử động ở bãi biển (chi tiết `tam`): chỗ đứng tính lại y như trong shader TAM của js/vat-lieu.js
const bienDong=(k,r,m,ra)=>{const ik=k.hinh[r.g].at.ik;if(!ik||!r.im)return true;const a=ik[0];let nam=false;for(let i=0;i<r.im.length/16;i++){const[kd,h,z,w]=a.slice(i*4,i*4+4);if(kd>6.5&&kd<7.5)nam=true;if(kd<.5||kd>6.5)continue;ra.push([new T.Matrix4().fromArray(r.im,i*16).premultiply(m),kd,h,z,w])}return nam};
const F=x=>x-Math.floor(x),choBien=([m,k,h,z,w],t)=>{const q=h*6.2832,dir=F(h*7.3)<.5?-1:1,nh=.85+.3*F(h*13.7),{sin,cos}=Math,ph=F(w*1.05+t*.26+h*.12),J=Math.pow(Math.max(0,cos(ph*6.2832)),4);let p,tx=0,tz=0;
  if(k<1.5){const A=t*.75*nh/z*dir+q;p=[z*.45*cos(A),0,z*sin(A)];tx=-.45*sin(A);tz=cos(A);const l=Math.hypot(tx,tz);tx/=l;tz/=l}else if(k<2.5)p=[sin(t*.47+q)*.25,0,cos(t*.39+q)*.3-J*.12];else if(k<3.5)p=[sin(t*.6+q)*.15,0,0];else if(k<4.5)p=[z*cos(t*.09*dir+q),0,z*sin(t*.09*dir+q)];else if(k<5.5){const A=t*2.1*nh/z*dir+q;p=[z*.12*cos(A),0,z*sin(A)]}else p=[0,0,0];
  const ds=k<1.5?[-.55,0,.55]:[0];return ds.map(e=>{const v=new T.Vector3(p[0]+tx*e,0,p[2]+tz*e).applyMatrix4(m);return[v.x,v.y,v.z]})};
const laNguoi=/^(doan|dao|gac)\d+$/,RN=.2;
const GOC=new T.Group();
for(const ten of TEN){const[k]=L(ten,{net:512,nhe:0}),nut={},bien=[],v=new T.Vector3(),tam=[];
  const di=(r,M)=>{const m=new T.Matrix4().compose(new T.Vector3(...r.p),new T.Quaternion().setFromEuler(new T.Euler(...r.q)),new T.Vector3(...r.s)).premultiply(M);
    if(r.n){let o;if(r.im){o=new T.InstancedMesh(new T.BufferGeometry(),null,r.im.length/16);o.instanceMatrix.array.set(r.im)}else o=new T.Object3D();o.position.set(...r.p);o.rotation.set(...r.q);o.scale.set(...r.s);o.name=r.n;nut[r.n]??=o}
    if(r.tao){if(r.n&&!nut[r.n].isInstancedMesh&&/b$/.test(r.n))nut[r.n]=null}
    if(r.vl&&!laNguoi.test(r.n||'')&&!/^(meo|thuyen|day|dieu|xe|do$)/.test(r.n||'')&&r.vl&&bienDong(k,r,m,bien)&&r.lop!==1)tam.push([k.hinh[r.g],m,r.im,r.n]);(r.c||[]).forEach(c=>di(c,m))};
  k.goc.forEach(r=>di(r,new T.Matrix4()));
  DUONG.length=0;let d;try{d=D[ten](n=>{const o=nut[n]||null;if(o&&!o.parent)GOC.add(o);return o},null)}catch(e){console.log(ten,'LOI',e.message);tongLoi++;continue}
  const ms=Object.entries(nut).filter(([n,o])=>laNguoi.test(n)&&o?.isInstancedMesh);
  // chạy thử, ghi chỗ đứng
  const N=PH*60*10,vt=[];let nhay=0;const cuP=[];
  for(let i=0;i<N;i++){try{d.chay(i*.1,.1,{position:new T.Vector3(0,5,30)},k.khung)}catch(e){if(!i)console.log(ten,'chay:',(e.stack||"").split("\n").slice(0,3).join(" "))}const P=[];for(const[n,o]of ms)for(let j=0;j<o.count;j++){const a=o.instanceMatrix.array,q=j*16;if(!a[q+15])continue;P.push([a[q+12],a[q+13],a[q+14],Math.hypot(a[q],a[q+1],a[q+2]),n+'#'+j])}
    P.forEach((p,j)=>{const c=cuP[j];if(c&&i>1&&Math.hypot(p[0]-c[0],p[2]-c[2])>.32)nhay++;cuP[j]=p});vt.push(P)}
  // ô lưới chứa điểm trên bề mặt đồ vật ở gần nơi có người đi
  const can=new Map(),khoa=(x,z)=>Math.floor(x/O)*100003+Math.floor(z/O);for(const P of vt)for(const p of P)for(const a of[-O,0,O])for(const b of[-O,0,O]){const q=khoa(p[0]+a,p[2]+b);const c=can.get(q);if(!c)can.set(q,{y0:p[1],y1:p[1],d:[]});else{c.y0=Math.min(c.y0,p[1]);c.y1=Math.max(c.y1,p[1])}}
  if(process.env.DO)for(const[,tu,dai,duong]of DUONG)if(dai<1e6)for(let u=0;u<=dai;u+=.25)for(let r=-3.5;r<=3.5;r+=.25){const p=duong(u,r,tu),q=khoa(p[0],p[2]),c=can.get(q);if(!c)can.set(q,{y0:p[1],y1:p[1],d:[]});else{c.y0=Math.min(c.y0,p[1]);c.y1=Math.max(c.y1,p[1])}vt[0].push([p[0],p[1],p[2],1,''])}
  let bx=[1e9,-1e9,1e9,-1e9];for(const P of vt)for(const p of P){bx[0]=Math.min(bx[0],p[0]-1);bx[1]=Math.max(bx[1],p[0]+1);bx[2]=Math.min(bx[2],p[2]-1);bx[3]=Math.max(bx[3],p[2]+1)}
  const A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),mm=new T.Matrix4();
  for(const[h,m,im,n]of tam){const p=h.at.position[0],ix=h.ix,nt=(ix?ix.length:p.length/3)/3,ni=im?im.length/16:1,ca=h.cau;for(let q=0;q<ni;q++){if(im)mm.fromArray(im,q*16).premultiply(m);else mm.copy(m);
      const s=mm.getMaxScaleOnAxis();v.set(ca[0],ca[1],ca[2]).applyMatrix4(mm);const R=ca[3]*s;if(v.x+R<bx[0]||v.x-R>bx[1]||v.z+R<bx[2]||v.z-R>bx[3])continue;
      for(let t=0;t<nt;t++){const[a,b,c]=[0,1,2].map(e=>(ix?ix[t*3+e]:t*3+e)*3);A.set(p[a],p[a+1],p[a+2]).applyMatrix4(mm);B.set(p[b],p[b+1],p[b+2]).applyMatrix4(mm);C.set(p[c],p[c+1],p[c+2]).applyMatrix4(mm);
        if(Math.max(A.x,B.x,C.x)<bx[0]||Math.min(A.x,B.x,C.x)>bx[1]||Math.max(A.z,B.z,C.z)<bx[2]||Math.min(A.z,B.z,C.z)>bx[3])continue;
        const n1=Math.min(400,Math.ceil(Math.max(A.distanceTo(B),A.distanceTo(C),B.distanceTo(C))/.1));for(let i=0;i<=n1;i++)for(let j=0;j<=n1-i;j++){const u=i/n1||0,w=j/n1||0,x=A.x+(B.x-A.x)*u+(C.x-A.x)*w,z=A.z+(B.z-A.z)*u+(C.z-A.z)*w,g=can.get(khoa(x,z));if(!g)continue;const y=A.y+(B.y-A.y)*u+(C.y-A.y)*w;if(y<g.y0+.4||y>g.y1+1.45)continue;g.d.push(x,y,z)}}}}
  if(process.env.DO){doDuong(ten,can,khoa);continue}
  // chỗ đứng phải có nền ngay dưới chân; người và xe; người ở bãi biển
  let nd=0,nb=0;{const san=new Map(),kh=(x,z)=>Math.floor(x/.4)*100003+Math.floor(z/.4);const dung=new Set();for(let i=2;i<vt.length;i+=5)for(const p of vt[i])for(const a of[-.4,0,.4])for(const b of[-.4,0,.4])dung.add(kh(p[0]+a,p[2]+b));
    for(const[h,m,im]of tam){const p=h.at.position[0],ix=h.ix,nt=(ix?ix.length:p.length/3)/3,ni=im?im.length/16:1,ca=h.cau;for(let q=0;q<ni;q++){if(im)mm.fromArray(im,q*16).premultiply(m);else mm.copy(m);const s=mm.getMaxScaleOnAxis();v.set(ca[0],ca[1],ca[2]).applyMatrix4(mm);const R=ca[3]*s;if(v.x+R<bx[0]||v.x-R>bx[1]||v.z+R<bx[2]||v.z-R>bx[3])continue;for(let t=0;t<nt;t++){const[a,b,c]=[0,1,2].map(e=>(ix?ix[t*3+e]:t*3+e)*3);A.set(p[a],p[a+1],p[a+2]).applyMatrix4(mm);B.set(p[b],p[b+1],p[b+2]).applyMatrix4(mm);C.set(p[c],p[c+1],p[c+2]).applyMatrix4(mm);if(Math.max(A.x,B.x,C.x)<bx[0]||Math.min(A.x,B.x,C.x)>bx[1]||Math.max(A.z,B.z,C.z)<bx[2]||Math.min(A.z,B.z,C.z)>bx[3])continue;
      const n1=Math.min(500,Math.ceil(Math.max(A.distanceTo(B),A.distanceTo(C),B.distanceTo(C))/.3));for(let i=0;i<=n1;i++)for(let j=0;j<=n1-i;j++){const u=i/n1||0,w=j/n1||0,g=kh(A.x+(B.x-A.x)*u+(C.x-A.x)*w,A.z+(B.z-A.z)*u+(C.z-A.z)*w);if(!dung.has(g))continue;(san.get(g)||san.set(g,new Set()).get(g)).add(Math.round((A.y+(B.y-A.y)*u+(C.y-A.y)*w)*20))}}}}
    const mocD=new Map();for(let i=2;i<vt.length;i+=5)for(const p of vt[i]){let co=false;for(const a of[-.4,0,.4])for(const b of[-.4,0,.4])for(const y of san.get(kh(p[0]+a,p[2]+b))||[])if(Math.abs(y/20-p[1])<.27)co=true;if(!co){nd++;const q=`${p[0].toFixed(0)},${p[1].toFixed(1)},${p[2].toFixed(0)}`;mocD.set(q,(mocD.get(q)||0)+1)}}if(nd)console.log('   không có nền: '+[...mocD].sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x.join('×')).join(' | '))}
  if(bien.length){const cap=new Map();for(let i=2;i<vt.length;i+=7){const L=[];bien.forEach((b,j)=>{for(const p of choBien(b,i*.1))L.push([...p,j,b[1]])});for(const p of vt[i])L.push([p[0],p[1],p[2],-1-L.length,0]);const g=new Map();for(const p of L){const q=khoa(p[0],p[2]);(g.get(q)||g.set(q,[]).get(q)).push(p)}for(const p of L)for(const e of[-O,0,O])for(const f of[-O,0,O])for(const q of g.get(khoa(p[0]+e,p[2]+f))||[])if(q[3]>p[3]&&!(p[3]<0&&q[3]<0)&&Math.hypot(p[0]-q[0],p[2]-q[2])<.36){nb++;const x=[p[4],q[4]].sort().join('-');cap.set(x,(cap.get(x)||0)+1)}
      for(const p of L)if(p[3]>=0){const c=can.get(khoa(p[0],p[2]));if(c)for(let j=0;j<c.d.length;j+=3)if(Math.hypot(c.d[j]-p[0],c.d[j+2]-p[2])<.2){nb++;cap.set('vật-'+p[4],(cap.get('vật-'+p[4])||0)+1);break}}}
    console.log(`   bãi biển: ${bien.length} người cử động, chạm ${nb}`,[...cap].map(x=>x.join('×')).join(' | '))}
  // đếm
  let nn=0,nv=0,nx=0;const moc=new Map(),cap=new Map();const ghi=(M_,q)=>M_.set(q,(M_.get(q)||0)+1);
  vt.forEach((P,i)=>{if(i<2)return;for(let a=0;a<P.length;a++){const p=P[a];for(let b=a+1;b<P.length;b++){const q=P[b];if(Math.abs(p[1]-q[1])<1&&Math.hypot(p[0]-q[0],p[2]-q[2])<RN*(p[3]+q[3])){nn++;ghi(cap,p[4]+' '+q[4]+' ở '+p[0].toFixed(0)+','+p[2].toFixed(0))}}
      if(i%3==0){const g=can.get(khoa(p[0],p[2]));let cham=false;for(const e of[-O,0,O]){for(const f of[-O,0,O]){const c=can.get(khoa(p[0]+e,p[2]+f));if(!c)continue;const Q=c.d;for(let j=0;j<Q.length;j+=3)if(Q[j+1]>p[1]+.45*p[3]&&Q[j+1]<p[1]+1.35*p[3]&&Math.hypot(Q[j]-p[0],Q[j+2]-p[2])<RN*p[3]){cham=true;break}if(cham)break}if(cham)break}if(cham){nv++;ghi(moc,`${p[0].toFixed(0)},${p[1].toFixed(1)},${p[2].toFixed(0)}`)}}}});
  const tn=vt[0].length,top=m=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,8).map(([a,b])=>a+'×'+b).join(' | ');tongLoi+=nn+nv+nhay+nd+nb;
  console.log(`${ten}: ${tn} người, ${PH} phút · chạm người ${nn} · chạm vật ${nv} · nhảy chỗ ${nhay} · hụt chân ${nd}`+(nn?'\n   người: '+top(cap):'')+(nv?'\n   vật: '+top(moc):''))}
console.log(tongLoi?'CÒN '+tongLoi+' LẦN CHẠM':'người đi dạo: đạt hết');
