// Con rồng thép của Cầu Rồng: năm ống thép song song ghép từ nhiều đoạn thẳng, khung móng ngựa giữ ống, cáp treo mặt cầu,
// vây lưng, đuôi xòe và cái đầu ghép từ nhiều lớp tấm thép. 1 đơn vị = 2 m, Y = độ cao mặt cầu.
import {T,PI,sin,cos,abs,min,max,pow,hypot,clamp,mix,smooth,ngau,V,mau,tron2,M,Khoi} from './nen3d.js';

const VANG=mau('#ffc23a'),CAM=mau('#ef8a14'),TOI=mau('#b9560c'),SANG=mau('#ffdc7a');
// sắc thép: mặt ngửa sáng, mặt úp và cạnh tấm ngả cam
const thep=(v,w)=>tron2(CAM,VANG,clamp(.5+w.y*.38+abs(w.z)*.22));
const tamThep=(v,w)=>abs(w.z)>.6?tron2(CAM,VANG,clamp(.72+sin(v.x*1.3+v.y*2.1)*.12)):tron2(TOI,CAM,clamp(.45+w.y*.5));
const hinhTu=ps=>{const s=new T.Shape();ps.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return s};
// tấm thép dày d đặt tại z, mặt song song thân cầu
export const tam3=(k,s,z,d,m=tamThep,mt=null)=>{const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8});g.translate(0,0,z);k.them(g,m,mt);g.dispose()};
// mảnh lửa: gốc rộng, thân lượn chữ S, mũi nhọn
export const manhLua=(a,b,rong,cong=.3)=>{const n=7,dx=b[0]-a[0],dy=b[1]-a[1],L=hypot(dx,dy),nx=-dy/L,ny=dx/L,tr=[],du=[];for(let i=0;i<=n;i++){const t=i/n,c=cong*L*sin(t*PI*1.35)*.32,w=rong*.5*(1-pow(t,1.6))*(1+.35*sin(t*7+.4)),x=a[0]+dx*t+nx*c,y=a[1]+dy*t+ny*c;tr.push([x+nx*w,y+ny*w]);du.unshift([x-nx*w,y-ny*w])}return hinhTu([...tr,...du])};

export function rongThep(q,Y){
  const van=new Khoi(),cap=new Khoi(),toi=new Khoi(),sang=new Khoi(),nhe=q.nhe;
  // sống lưng: năm nhịp vòm, chui xuống dưới mặt cầu ở mỗi trụ rồi vươn lên thành cổ và đầu
  const ps=[[-170,.2],[-166,4.4],[-158,6.2],[-150,5.6],[-140,5.6],[-129,3.4],[-116,-2.2],[-104,4.4],[-94,7.9],[-84,9.1],[-74,7.9],[-64,4.4],[-52,-2.2],[-38,6.2],[-20,12.8],[-2,15.2],[16,12.8],[34,6.2],[48,-2.2],[60,4.4],[70,7.9],[80,9.1],[90,7.9],[100,4.4],[111,-2.2],[117,2.6],[123,7.4],[129,11.6],[132.5,13.7]];
  const cv=new T.CatmullRomCurve3(ps.map(([x,y])=>V(x,Y+y,0)),false,'centripetal');cv.arcLengthDivisions=900;
  const N=Math.round(cv.getLength()/4.6),kh=[];for(let i=0;i<=N;i++){const u=i/N,p=cv.getPointAt(u),t=cv.getTangentAt(u);kh.push({p,t,n:V(-t.y,t.x,0),w:1.86*(.55+.45*smooth(0,.07,u)),r:.47*(.62+.38*smooth(0,.06,u))})}
  // vị trí năm ống quanh tim: hai ống dưới, hai ống hông, một ống sống lưng
  const GOC=[-.16,.72,PI/2,PI-.72,PI+.16],o=(f,a,w=f.w)=>V(f.p.x+f.n.x*sin(a)*w,f.p.y+f.n.y*sin(a)*w,cos(a)*w),nc=nhe?7:10;
  const ong=(A,B,r,m=thep,n=nc)=>van.thanh(A,B,r,m,n);
  for(let i=0;i<N;i++){const f=kh[i],g=kh[i+1];if(max(f.p.y,g.p.y)<Y-1.2)continue;
    for(const a of GOC){const A=o(f,a),B=o(g,a),d=V().subVectors(B,A),L=d.length();d.normalize();const at=s=>A.clone().addScaledVector(d,s*L),r=mix(f.r,g.r,.5);
      // thân ống chia hai khúc để ánh đèn loang theo chiều dài, mặt bích hai đầu, đai hàn ở giữa
      for(let j=0;j<2;j++)ong(at(j/2),at((j+1)/2),r);
      for(const[s0,s1,a_,b_]of[[.02,.1,1.36,1.16],[.9,.98,1.16,1.36],[.49,.51,1.09,1.09]])van.thanh(at(s0),at(s1),r*a_,(v,w)=>tron2(TOI,VANG,clamp(.42+w.y*.4)),nc,r*b_);}}
  // khung móng ngựa: bản thép ôm quanh năm ống, mép lượn theo từng ống
  kh.forEach((f,i)=>{if(f.p.y<Y-.4||i==0||i==N)return;const a0=-.42,a1=PI+.42,n=nhe?14:22,ng=[],tr=[];
    for(let j=0;j<=n;j++){const a=mix(a0,a1,j/n);let e=0;for(const b of GOC)e=max(e,1-abs(a-b)*2.6);const R1=f.w+f.r*(.72+.95*smooth(0,1,e)),R0=f.w-f.r*(.95+.55*smooth(0,1,e));ng.push([cos(a)*R1,sin(a)*R1]);tr.unshift([cos(a)*R0,sin(a)*R0])}
    const mt=new T.Matrix4().makeBasis(V(0,0,1),f.n,f.t.clone().negate()).setPosition(f.p),e=new T.ExtrudeGeometry(hinhTu([...ng,...tr]),{depth:.34,bevelEnabled:false});e.translate(0,0,-.17);van.them(e,(v,w)=>tron2(TOI,CAM,clamp(.7+w.y*.35)),mt);
    // cặp đèn pha nhỏ gắn trên khung
    if(!nhe)for(const a of[.28,PI-.28,1.16,PI-1.16]){const P=o(f,a,f.w+f.r*1.75);toi.thanh(o(f,a,f.w+f.r),P,.05,'#22232e',4);toi.hop(P.x,P.y,P.z,.24,.2,.24,'#22232e')}
    // cáp treo: mỗi khung hai cặp, xòe chữ V xuống mặt cầu, chân cáp là ống đen
    if(f.p.y>Y+2.6&&f.p.x<106&&f.p.x>-160)for(const s of[-1,1]){const A=o(f,s>0?GOC[0]:GOC[4]);A.y-=f.r;for(const e of[-.42,.42]){const B=V(f.p.x+e,Y+.1,s*2.02),C=B.clone().lerp(A,min(.42,1.9/(A.y-Y)));cap.thanh(C,A,.045,'#e9eef6',4);toi.thanh(B,C,.1,'#1d1f2b',5,.07);toi.tru(B.x,Y,B.z,.24,.14,.3,'#1d1f2b',6)}}});
  // vây lưng và vảy hông: tấm thép hình ngọn lửa, mũi vểnh ngược về phía đuôi
  const vay=hinhTu([[1.5,-.05],[.9,.34],[.1,.7],[-.9,1.06],[-2.6,1.5],[-1.75,.82],[-1.9,.5],[-1.1,.3],[-1.2,-.05]]),R=ngau(11);
  const gan=(f,a,co,day=.13)=>{const u=V(f.n.x*sin(a),f.n.y*sin(a),cos(a)),b=V().crossVectors(f.t,u).normalize(),P=o(f,a,f.w+f.r*.82),g=new T.ExtrudeGeometry(vay,{depth:day/co,bevelEnabled:false});g.translate(0,0,-day/co/2);
    van.them(g,(v,w)=>abs(w.dot(b))>.6?tron2(CAM,SANG,clamp(.25+hypot(v.x-P.x,v.y-P.y,v.z-P.z)/3.1)):TOI,new T.Matrix4().makeBasis(f.t.clone().multiplyScalar(co),u.multiplyScalar(co),b.multiplyScalar(co)).setPosition(P))};
  const m2=N*2;for(let i=3;i<m2-3;i++){const u=i/m2,p=cv.getPointAt(u),t=cv.getTangentAt(u),i0=min(N-1,i>>1),f={p,t,n:V(-t.y,t.x,0),w:kh[i0].w,r:kh[i0].r};if(p.y<Y+1)continue;const c=.72+.28*smooth(0,.1,u);gan(f,PI/2,(i%2?1:.78)*c);if(!nhe||i%2)for(const a of[GOC[1],GOC[3]])gan(f,a,(i%2?.5:.68)*c,.1);if(i%2)for(const a of[GOC[0]+.12,GOC[4]-.12])gan(f,a,.5*c,.1)}
  // đuôi rồng xòe như cánh sen, đầu cánh cuộn tròn
  for(let i=0;i<5;i++){const a=[-6.2+i*.5,4.6-abs(i-1.6)*1.5+(i<1?1.4:0)];tam3(van,manhLua([.6,-.4],[a[0]*(1-i*.08),a[1]+1.6-i*1.3],2.1,i%2?-.34:.42),(i-2)*.62-.1,.2,tamThep,M(-168.6,Y+1.7,0))}
  for(const z of[-.8,.8])van.them(new T.CylinderGeometry(.62,.62,.34,18).rotateX(PI/2),thep,M(-173.6,Y+6.1,z));

  /* ----- đầu rồng: gốc toạ độ ở má, mõm hướng +x và đã ngẩng sẵn ----- */
  const k=new Khoi(),P=(x,y)=>[(x-400)/50,(290-y)/50],H=ds=>hinhTu(ds.map(p=>P(...p)));
  const mat=[[300,184],[345,180],[368,165],[395,145],[430,139],[470,150],[500,170],[528,205],[545,240],[566,258],[600,250],[640,238],[690,214],[725,218],[755,242],[778,272],[738,284],[752,312],[708,316],[706,346],[660,342],[652,372],[614,362],[602,390],[562,376],[548,402],[508,384],[482,416],[452,392],[430,412],[404,378],[372,392],[366,352],[322,352],[350,322],[288,312],[334,288],[262,270],[322,246],[246,214],[304,212]];
  const loi=[[318,196],[372,176],[400,156],[432,150],[468,160],[494,178],[520,212],[540,250],[566,268],[640,250],[690,226],[722,230],[748,250],[762,270],[726,284],[700,310],[640,336],[560,362],[480,384],[400,366],[350,330],[318,290],[330,250],[300,220]];
  tam3(k,H(loi),-2.15,4.3,(v,w)=>abs(w.z)>.6?TOI:tron2(TOI,VANG,clamp(.35+w.y*.6)));
  for(const s of[-1,1]){const lop=(ds,z,d,m)=>tam3(k,H(ds),s>0?z:-z-d,d,m);
    lop(mat,2.15,.3,(v,w)=>tamThep(v,w).map(x=>x*.72));
    // má ngoài răng cưa hai tầng
    lop([[352,300],[372,262],[392,238],[430,262],[486,276],[540,268],[590,282],[640,268],[690,244],[722,252],[742,268],[712,276],[716,300],[676,302],[664,328],[630,318],[612,348],[584,334],[566,364],[538,344],[518,372],[494,350],[470,384],[448,350],[426,366],[408,334],[380,342],[384,314]],2.45,.24,(v,w)=>tamThep(v,w).map(x=>x*.92));
    lop([[372,250],[400,206],[430,180],[466,176],[494,192],[516,226],[534,262],[508,280],[486,300],[462,284],[436,300],[416,276],[392,286]],2.69,.2);
    // gờ mày lượn chữ S nối xuống sống mũi
    {const c=new T.CatmullRomCurve3([[398,170],[430,156],[466,160],[496,184],[514,218],[528,252],[552,276],[584,280]].map(p=>V(...P(...p),s*2.86)));for(let i=0;i<16;i++)k.thanh(c.getPoint(i/16),c.getPoint((i+1)/16),.27-.012*i,thep,7,.27-.012*(i+1))}
    // hốc mắt tròn, mắt hình trái tim sáng đèn
    const[ex,ey]=P(470,226);k.them(new T.TorusGeometry(.74,.13,7,24),thep,M(ex,ey,s*2.84));k.them(new T.CircleGeometry(.72,22),mau('#7a3206'),M(ex,ey,s*2.83,0,s>0?0:PI,0));
    const t=new T.Shape();t.moveTo(0,-1.05);t.bezierCurveTo(-1.7,.2,-1.15,1.35,-.45,1.2);t.bezierCurveTo(-.15,1.12,0,.85,0,.7);t.bezierCurveTo(0,.85,.15,1.12,.45,1.2);t.bezierCurveTo(1.15,1.35,1.7,.2,0,-1.05);sang.them(new T.ExtrudeGeometry(t,{depth:.2,bevelEnabled:false}),'#fff3cf',M(ex,ey-.05,s*2.86,0,s>0?0:PI,0,.48));
    // hàng đinh tán và lỗ tròn dọc má, dọc môi
    const dia=(x,y,r,m,z)=>{const[a,b]=P(x,y);k.them(new T.CylinderGeometry(r,r,.16,12).rotateX(PI/2),m,M(a,b,s*z))};
    [[442,184],[424,200],[409,218],[398,238],[391,259]].forEach(([x,y])=>dia(x,y,.19,thep,2.86));[[592,266],[618,263],[643,256],[668,246],[692,236]].forEach(([x,y],i)=>dia(x,y,.22-.012*i,thep,2.66));
    [[408,298,.2,2.7],[446,322,.17,2.7],[500,322,.15,2.7],[548,312,.2,2.7],[604,304,.22,2.7],[660,286,.2,2.7],[708,262,.16,2.7]].forEach(([x,y,r,z])=>dia(x,y,r,mau('#7a3206'),z-.02));
    // bờm lửa: từng mảnh dài vuốt ngược về sau theo cổ, xếp lệch lớp
    [[[340,300],[40,382],74,.3,2.55,1],[[350,330],[96,448],70,-.3,2.2,.8],[[330,262],[96,318],62,.34,2.8,1.12],[[384,352],[236,488],76,.3,2.5,.95],[[362,342],[168,486],70,.32,1.9,.7],[[436,376],[322,500],66,-.28,2.25,.85],[[336,232],[166,196],58,-.4,2.6,1],[[350,196],[204,134],54,-.34,2.3,.9],[[320,290],[-10,448],64,.26,1.6,.62],[[380,170],[276,104],46,-.3,1.9,1]].forEach(([a,b,w,c,z,l])=>tam3(k,manhLua(P(...a),P(...b),w/50*1.3,c),s>0?z:-z-.18,.18,(v,u)=>tamThep(v,u).map(x=>x*l)));
    // cuộn tròn sau gáy
    {const[a,b]=P(196,262);k.them(new T.CylinderGeometry(.82,.82,.5,22).rotateX(PI/2),thep,M(a,b,s*2.1));lop([[180,232],[236,240],[300,226],[340,250],[300,286],[230,282],[190,298]],1.95,.3)}}
  // hàm dưới: nhiều tấm răng cưa mỏng xếp song song như lược
  const nT=nhe?6:11;for(let i=0;i<nT;i++){const z=mix(-1.95,1.8,i/(nT-1)),d=(i%2?10:0)+8*(1-abs(z)/2),D=([x,y])=>[x+d*.6,y+d];
    tam3(k,H([[372,330],[560,330],[700,290],[742,276]].concat([[772,300],[738,306],[752,332],[708,332],[712,360],[668,352],[664,384],[622,372],[612,404],[572,388],[560,420],[520,398],[506,432],[472,406],[452,440],[424,408],[392,424],[392,384],[350,392]].map(D))),z,.15)}
  // vòm mũi: thân cong nối từ trán, đầu là ống tròn to nằm ngang
  tam3(k,H([[536,262],[556,214],[572,176],[604,160],[640,176],[634,196],[606,204],[596,226],[600,256],[572,270]]),-1.75,3.5,thep);{const[a,b]=P(608,168);k.them(new T.CylinderGeometry(.76,.76,4.1,24).rotateX(PI/2),thep,M(a,b,0));for(const s of[-1,1])k.them(new T.TorusGeometry(.76,.09,6,24),VANG,M(a,b,s*2.05))}
  // lưỡi gà và vòi phun trong họng
  {const[a,b]=P(646,222);k.them(new T.CylinderGeometry(.24,.3,.9,10).rotateZ(PI/2),'#4a4a58',M(a,b,0))}
  // sống đầu: các gờ ngang chạy dọc trán
  for(let i=0;i<6;i++){const[a,b]=P(...[[372,166],[396,148],[430,140],[466,149],[496,170],[522,206]][i]);k.hop(a,b,0,.3,.26,4.5,thep)}
  const md=M(134.6,Y+15.1,0,0,0,.03,1.12);van.gop(k,md);const s2=new Khoi();s2.gop(sang,md);
  const cho=(x,y,z)=>V(...P(x,y),z).applyMatrix4(md);
  // đèn pha rọi thân: từ hai bên mỗi khung và dưới cằm, để nướng thẳng vào mặt thép
  const den=[],quang=[];kh.forEach((f,i)=>{if(f.p.y<Y)return;const c=1-.93*smooth(N-6,N-2.2,i);for(const s of[-1,1])den.push([f.p.x,f.p.y-.4,s*4.4,6.6,i%2?'#ffb648':'#ffa030',7*c]);den.push([f.p.x+f.n.x*4,f.p.y+f.n.y*4,0,5.6,'#ffc766',4.5*c]);if(i%2)quang.push([f.p.x+f.n.x*f.w,f.p.y+f.n.y*f.w,f.w*.6,3.4,'#ff9a22'])});
  for(const s of[-1,1])for(const[x,y,z,r,m]of[[440,250,6.4,9.5,8],[600,330,6,8.5,6.4],[300,330,6.8,8.5,4],[150,350,6.6,7,1.6],[700,270,5.4,7,5]]){const p=cho(x,y,s*z);den.push([p.x,p.y,p.z,r,'#ffc05a',m])}{const p=cho(600,470,0);den.push([p.x,p.y,p.z,8,'#ff9a30',7]);const u=cho(470,60,0);den.push([u.x,u.y,u.z,7,'#ffc766',4])}
  van.nuong(den);
  return{van,cap,toi,sang:s2,quang,kh,cv,mieng:cho(664,226,0),mat:[1,-1].map(s=>cho(470,226,s*3.2)),dau:cho(480,280,0)}}
