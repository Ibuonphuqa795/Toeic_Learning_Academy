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
  const ps=[[-170,.2],[-166,4.4],[-158,6.2],[-150,5.6],[-140,5.6],[-129,3.4],[-116,-2.2],[-104,4.4],[-94,7.9],[-84,9.1],[-74,7.9],[-64,4.4],[-52,-2.2],[-38,6.2],[-20,12.8],[-2,15.2],[16,12.8],[34,6.2],[48,-2.2],[60,4.4],[70,7.9],[80,9.1],[90,7.9],[100,4.4],[109.5,-2.2],[112.6,1.6],[115.6,5.2],[118.6,8.6]];
  const cv=new T.CatmullRomCurve3(ps.map(([x,y])=>V(x,Y+y,0)),false,'centripetal');cv.arcLengthDivisions=900;
  const N=Math.round(cv.getLength()/4.6),kh=[];for(let i=0;i<=N;i++){const u=i/N,p=cv.getPointAt(u),t=cv.getTangentAt(u);kh.push({p,t,n:V(-t.y,t.x,0),w:1.86*(.55+.45*smooth(0,.07,u))*(1+.14*smooth(.955,.98,u)),r:.47*(.62+.38*smooth(0,.06,u))*(1+.36*smooth(.955,.98,u))})}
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

  /* ----- đầu rồng: bốn tấm thép dựng song song, mõm cuộn vểnh lên, má to, bờm lửa vuốt về sau, râu nhiều lớp buông xuống cổ -----
     Điểm vẽ theo khung 1300x1300; [x,y,1] là góc nhọn, còn lại đi cong. Mõm hướng +x */
  const k=new Khoi(),P=(x,y)=>[(700-x)*1.2/105,(650-y)/105],W=2.5;
  const cong=(ds,m=nhe?3:7)=>{const n=ds.length,r=[],i0=max(0,ds.findIndex(d=>d[2]));let doan=[ds[i0]];const xa=()=>{if(doan.length>2){const c=new T.CatmullRomCurve3(doan.map(d=>V(d[0],d[1],0)),false,'centripetal'),t=(doan.length-1)*m;for(let i=0;i<t;i++){const p=c.getPoint(i/t);r.push([p.x,p.y])}}else r.push([doan[0][0],doan[0][1]])};
    for(let i=1;i<=n;i++){const d=ds[(i0+i)%n];doan.push(d);if(d[2]||i==n){xa();doan=[d]}}return hinhTu(r.map(d=>P(...d)))};
  const mot=(ds,z,d,m)=>tam3(k,cong(ds),z,d,m),hai=(ds,z,d,m)=>{const h=cong(ds);for(const s of[-1,1])tam3(k,h,s>0?z:-z-d,d,m)};
  const son=(a,b=.0)=>(v,w)=>abs(w.z)>.6?tron2(CAM,SANG,clamp(a+b*clamp((v.y+4)/9))):tron2(TOI,VANG,clamp(.35+w.y*.6));
  // mõm trên: cuộn tròn ở chóp, mép dưới hai múi răng, gốc chui vào sau má
  const MOM=[[505,190,1],[515,140],[555,100],[610,102],[665,140],[696,205],[712,270],[735,330],[760,420],[700,520,1],[660,485,1],[645,410],[612,330],[588,293,1],[562,304],[532,290],[508,250],[512,222]];
  for(let i=0;i<4;i++){const z=mix(-W,W-.24,i/3);mot(MOM,z,.24,i%3?son(.18,.2):son(.5,.25))}
  hai(Array.from({length:nhe?18:36},(_,i,n=nhe?18:36)=>{const a=i/n*2*PI;return[635+50*cos(a)+8*sin(a),199+60*sin(a),1]}),W,.1,son(.62,.2));// vòng cuộn nổi
  // môi vàng, vòm miệng và trán: tấm uốn nối ngang bốn tấm dọc
  // hai mặt cách nhau một lớp mỏng, pháp tuyến mượt theo đường cong: hết loang lổ do hai mặt trùng nhau
  const ngang=(ds,m,z0=-W,z1=W)=>{const c=new T.CatmullRomCurve3(ds.map(d=>V(...P(...d),0))),n=(nhe?3:5)*(ds.length-1),L=4;
    for(const s of[1,-1]){const vt=[],nt=[],ix=[];for(let i=0;i<=n;i++){const p=c.getPoint(i/n),t=c.getTangent(i/n),nx=t.y*s,ny=-t.x*s;for(let j=0;j<=L;j++){vt.push(p.x+nx*.03,p.y+ny*.03,mix(z0,z1,j/L));nt.push(nx,ny,0)}}
      for(let i=0;i<n;i++)for(let j=0;j<L;j++){const a=i*(L+1)+j,b=a+1,d=a+L+1,e=d+1;s>0?ix.push(a,b,d,b,e,d):ix.push(a,d,b,b,d,e)}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vt,3));g.setAttribute('normal',new T.Float32BufferAttribute(nt,3));g.setIndex(ix);k.them(g,m)}};
  ngang([[520,190],[522,225],[545,262],[575,268]],mau('#ffe14a'));ngang([[575,268],[610,330],[650,430],[672,490]],mau('#7a2c08'));ngang([[512,196],[520,142],[556,106],[610,106],[664,144],[694,208],[716,300],[770,330],[860,304],[925,272],[985,310],[1010,390],[1090,440]],(v,w)=>tron2(CAM,VANG,clamp(.35+abs(w.y)*.4)));
  ngang([[672,490],[600,462],[545,412],[525,360],[470,330]],mau('#8a3a0a'));
  // má và bờm: tấm ngoài cùng, mỗi ngọn lửa một khe sâu
  const MA=[[660,488,1],[598,455],[546,405],[530,362],[498,326],[446,322],[402,344],[384,366,1],[426,392],[442,428],[418,462,1],[440,506],[428,548],[408,590],[432,642],[474,676,1],[484,610],[500,566,1],[512,640],[506,700],[526,768],[568,820,1],[584,742],[620,700,1],[630,776],[664,872],[724,950],[790,1010],[822,1102,1],[838,1020],[876,1036],[930,1104],[1008,1184,1],[1000,1096],[958,1004],[918,914,1],[986,980],[1062,1012],[1136,1010,1],[1118,950],[1052,898],[966,808,1],[1040,868],[1096,896],[1144,900,1],[1108,850],[1048,800],[980,696,1],[1062,780],[1120,830],[1188,864,1],[1160,800],[1096,740],[1052,632,1],[1108,730],[1160,790],[1214,800],[1246,752],[1240,680],[1206,632],[1172,642],[1156,674,1],[1112,622],[1076,510,1],[1108,534],[1134,562,1],[1126,490],[1112,440,1],[1054,424],[1006,382],[1000,322],[964,272],[918,264],[880,290],[862,296],[790,304],[724,344],[690,396],[676,450]];
  hai(MA,W,.26,son(.62,.3));
  hai(MA.map(([x,y,g])=>[x+22,y+26,g]),W-.62,.2,(v,w)=>abs(w.z)>.6?tron2(TOI,CAM,.35):TOI);// lớp trong sẫm, lộ ra ở các khe
  // vùng quanh mắt nổi thêm một lớp, mép trước là vành cung; lông mày cuộn
  hai([[676,508,1],[680,430],[704,372],[756,326],[822,304],[872,298,1],[846,338],[862,392],[880,470],[884,560],[860,640],[800,690],[730,650],[700,580]],W+.26,.12,son(.66,.2));
  hai([[850,372,1],[850,330],[880,294],[926,272],[970,290],[994,340],[1000,384],[960,410],[900,396]],W+.26,.2,son(.6,.25));
  hai([[884,356,1],[904,328],[944,326],[972,352],[958,336],[920,340]],W+.46,.05,TOI);
  for(const s of[-1,1]){// hốc mắt vành cam, mắt hình trái tim
    const[ex,ey]=P(806,456),z=s*(W+.4);k.them(new T.CircleGeometry(.74,24),mau('#c9560a'),M(ex,ey,z,0,s>0?0:PI,0,1,1.05,1));k.them(new T.TorusGeometry(.74,.07,6,26),CAM,M(ex,ey,z,0,0,0,1,1.05,1));
    const t=new T.Shape();t.moveTo(0,-1.05);t.bezierCurveTo(-1.7,.2,-1.15,1.35,-.45,1.2);t.bezierCurveTo(-.15,1.12,0,.85,0,.7);t.bezierCurveTo(0,.85,.15,1.12,.45,1.2);t.bezierCurveTo(1.15,1.35,1.7,.2,0,-1.05);sang.them(new T.ExtrudeGeometry(t,{depth:.16,bevelEnabled:false}),'#fff3dc',M(ex+.04,ey,z+(s>0?0:0),0,s>0?0:PI,0,.46));
    // hàng vảy tròn vểnh dọc môi, dọc má và sau mắt: đĩa sáng đè lệch lên bóng sẫm thành hình trăng khuyết
    [[486,372],[514,434],[520,500],[552,508],[602,524],[648,542],[604,600],[680,694],[764,756],[826,750],[890,678],[896,604],[904,548],[894,478],[884,420],[846,366]].forEach(([x,y],i)=>{const[a,b]=P(x,y),z0=s*(W+(i>9?.42:.3)),r=.24-.05*(i%3==1);k.them(new T.CylinderGeometry(r,r,.05,14).rotateX(PI/2),mau('#8a3f08'),M(a-.07,b-.05,z0));k.them(new T.CylinderGeometry(r,r*.94,.12,14).rotateX(PI/2),thep,M(a+.05,b+.03,z0+s*.05))})}
  // râu: nhiều tấm song song giữa hai má, chóp cuộn, mép trước lượn múi, các ngọn lửa dài buông xuống dọc cổ
  const RAU=[[660,488,1],[598,455],[546,405],[530,362],[498,330],[446,326],[402,348],[372,372,1],[404,404],[410,440],[374,480,1],[402,520],[404,570],[430,660],[486,760,1],[492,700],[540,800],[566,860],[612,950,1],[612,870],[660,960],[700,1030],[722,1130,1],[740,1040],[800,1120],[838,1170],[872,1248,1],[872,1150],[920,1190],[960,1262,1],[950,1120],[900,960],[840,760],[760,600]];
  const nR=nhe?4:7;for(let i=0;i<nR;i++){const u=i/(nR-1),z=mix(-W+.45,W-.6,u),giua=1-abs(u*2-1),l=i%2,dx=-34*giua+l*22,dy=26*giua+l*30;mot(RAU.map(([x,y,g])=>[x+dx*clamp((900-y)/500),y+dy*clamp((y-330)/600)+46*clamp((560-y)/200)*clamp((680-x)/120),g]),z,.16,(v,w)=>abs(w.z)>.6?tron2(TOI,mau('#ff9a1c'),clamp(.28+(v.y+5.5)/9.5)):tron2(TOI,VANG,clamp(.45+w.y*.5)))}
  // lõi giữa hai má cho đầu đặc, không nhìn xuyên qua
  mot([[690,500,1],[720,360],[790,320],[920,292],[990,360],[1040,470],[1090,640],[1040,800],[1010,960],[930,1010],[840,940],[740,820],[680,680]],-W+.3,W*2-.6,(v,w)=>abs(w.z)>.6?TOI:tron2(TOI,CAM,clamp(.4+w.y*.5)));
  const md=M(121.4,Y+11.6,0,0,0,.06,1.16);const s2=new Khoi();s2.gop(sang,md);
  const cho=(x,y,z)=>V(...P(x,y),z).applyMatrix4(md);
  // đèn pha rọi thân: từ hai bên mỗi khung và dưới cằm, để nướng thẳng vào mặt thép
  const den=[],quang=[];kh.forEach((f,i)=>{if(f.p.y<Y)return;const c=1-.93*smooth(N-6,N-2.2,i);for(const s of[-1,1])den.push([f.p.x,f.p.y-.4,s*4.4,6.6,i%2?'#ffb648':'#ffa030',7*c]);den.push([f.p.x+f.n.x*4,f.p.y+f.n.y*4,0,5.6,'#ffc766',4.5*c]);if(i%2)quang.push([f.p.x+f.n.x*f.w,f.p.y+f.n.y*f.w,f.w*.6,3.4,'#ff9a22'])});
  for(const s of[-1,1])for(const[x,y,z,r,m]of[[800,560,9,13,25],[560,760,8,11,9],[1080,760,8.4,11.5,13],[560,240,7.4,10,11],[960,1120,7,9.5,9]]){const p=cho(x,y,s*z);den.push([p.x,p.y,p.z,r,'#ffd052',m])}for(const[x,y,r,m,c]of[[330,820,9,7,'#ff9a30'],[700,1260,8,5,'#ff9a30'],[760,60,8,4,'#ffc766'],[380,300,6,5,'#ffd070']]){const p=cho(x,y,0);den.push([p.x,p.y,p.z,r,c,m])}
  van.nuong(den);const vd=new Khoi();vd.gop(k,md);vd.nuong(den);
  return{van,vd,cap,toi,sang:s2,quang,kh,cv,mieng:cho(440,304,0),mat:[1,-1].map(s=>cho(806,456,s*3.3)),dau:cho(800,560,0)}}
