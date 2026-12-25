// Ba cảnh Đà Nẵng: Cầu Rồng, Cầu Vàng, đèo Hải Vân.
import {T,PI,sin,cos,abs,min,max,sqrt,pow,floor,hypot,atan2,exp,clamp,mix,smooth,ngau,nhieu,fbm,V,mau,srgb,tron2,M,Khoi,loang,mo,bong,sang,troi,nuoc,quang,nang,hoaDang,dat as dv,ten,aoDai,tangDa,cay,phuong,dua,thong,bui,layLa,rai,O,mauDinh,HAI_MAT,denLong,MAU_DEN} from './nen3d.js';
import {thuyenRong} from './canh-hue.js';

/* ---------- Cầu Rồng: dài 666 m, năm nhịp 64+128+200+128+72 m, đầu rồng ở bờ đông hướng ra biển. 1 đơn vị = 2 m ---------- */
export function cauRong(q){
  const sc=new T.Scene(),R=ngau(7),D=9;
  const mt={sun:V(-.86,.075,-.5).normalize(),fa:srgb('#4f5594'),fb:srgb('#ff9a62'),fd:.0021,fh:.04,fy:0,sac:{no:.4,nguong:.84,toi:[.01,.0,.035],am:[1.05,1,.95],bh:1.12,tp:1.05,vi:.38}};
  sc.add(troi({dinh:'#121a4a',giua:'#5b4c9c',may:'#ffb58f',mayToi:'#664a90',doMay:.52,sao:.9,matTroi:0}));
  sc.add(nang({troi:'#8d8fe0',dat:'#7a4a55',kt:1.35,nang:'#ff9f6e',kn:2.3,tu:[-260,60,-120],den:[20,0,0],bong:170,xa:700,net:q.net,phu:{mau:'#ffdf9a',k:1.8,tu:[200,70,230],den:[60,20,0]}}));const dl=[];
  const be=new Khoi(),van=new Khoi(),den=new Khoi(),qs=[];
  // mặt cầu
  const bt=loang('#8f8a9c',.05,.12),x0=-215,x1=215;
  be.hop(0,D-.7,0,x1-x0,1.1,12,bt);be.hop(0,D-.05,0,x1-x0,.35,19.4,bt);
  for(const s of[-1,1]){be.hop(0,D+.18,s*5.6,x1-x0,.05,7.2,'#3a3950');for(let x=x0;x<x1;x+=6)be.hop(x,D+.22,s*5.6,2.4,.02,.14,'#d9d4e8');
    be.hop(0,D+.75,s*9.4,x1-x0,.09,.09,'#cfd0e6');be.hop(0,D+.5,s*9.4,x1-x0,.05,.05,'#cfd0e6');for(let x=x0;x<x1;x+=2)be.hop(x,D+.45,s*9.4,.07,.7,.07,'#cfd0e6');
    for(let x=-204;x<=204;x+=17){be.tru(x,D,s*8.9,.09,.06,5.2,'#b7b5cf',6);be.hop(x,D+5.2,s*8.2,.09,.09,1.6,'#b7b5cf');den.hop(x,D+5.12,s*7.6,.5,.09,.22,'#fff0c4');qs.push([x,D+5,s*7.6,3,'#ffcf87']);dl.push([x,D+4.8,s*7.4,12,'#ffb765',9])}
    for(let x=x0;x<x1;x+=3)den.hop(x,D-.18,s*9.75,1.5,.1,.06,'#7fb7ff')}
  // trụ cầu bê tông xòe
  const tr=[-148,-116,-52,48,112,148];
  for(const x of tr){const g=new T.CylinderGeometry(1,.62,1,4,1);g.rotateY(PI/4);be.them(g,loang('#7d7790',.08,.2),M(x,D/2-1.4,0,0,0,0,x==-52||x==48?5.2:3.6,D+.4,10.5),{phang:1});be.hop(x,.2,0,8.5,1.4,16,loang('#6f6981',.08,.2))}
  // thân rồng: năm ống thép uốn sóng
  const Y=D,ps=[[-172,Y+1],[-166,Y+5.5],[-158,Y+4.6],[-148,Y-.2],[-140,Y+3.6],[-132,Y+4.8],[-124,Y+3.4],[-116,Y-.8],[-104,Y+6.2],[-84,Y+10.4],[-64,Y+6.2],[-52,Y-1.2],[-34,Y+10],[-2,Y+18.5],[30,Y+10],[48,Y-1.2],[60,Y+6.2],[80,Y+10.4],[100,Y+6.2],[112,Y-.8],[120,Y+2.6],[129,Y+7.6],[138,Y+11.6],[147,Y+12.4]];
  const cv=new T.CatmullRomCurve3(ps.map(([x,y])=>V(x,y,0)),false,'centripetal'),N=q.nhe?260:420,fr=[];
  for(let i=0;i<=N;i++){const u=i/N,p=cv.getPointAt(u),t=cv.getTangentAt(u);fr.push({p,n:V(-t.y,t.x,0),u,w:.55+.55*smooth(0,.1,u)-.12*smooth(.93,1,u)})}
  class Lech extends T.Curve{constructor(a){super();this.a=a}getPoint(u,o=V()){const f=u*N,i=min(N-1,floor(f)),k=f-i,A=fr[i],B=fr[i+1],w=mix(A.w,B.w,k)*1.9;o.lerpVectors(A.p,B.p,k);const nx=mix(A.n.x,B.n.x,k),ny=mix(A.n.y,B.n.y,k),c=sin(this.a)*w,s=cos(this.a)*w;return o.set(o.x+nx*c,o.y+ny*c,s)}}
  const vang=mau('#ffb21f'),cam=mau('#e8740c');
  [0,PI/4,PI/2,3*PI/4,PI].forEach(a=>{van.them(new T.TubeGeometry(new Lech(a),N,.62,q.nhe?6:9),(v,w)=>{const k=clamp(.5+w.y*.5);return vang.map((c,i)=>mix(cam[i],c,k))})});
  for(let i=4;i<N;i+=4){const f=fr[i],w=f.w*1.9;for(let j=0;j<6;j++){const a=j/6*PI,b=(j+1)/6*PI,A=V(f.p.x+f.n.x*sin(a)*w,f.p.y+f.n.y*sin(a)*w,cos(a)*w),B=V(f.p.x+f.n.x*sin(b)*w,f.p.y+f.n.y*sin(b)*w,cos(b)*w);van.thanh(A,B,.2,'#f59a14',4)}
    van.thanh(V(f.p.x,f.p.y,w),V(f.p.x,f.p.y,-w),.16,'#d9780d',4);
    if(f.p.y>D+2.2&&f.p.x<118&&i%8==0)for(const s of[-1,1])van.thanh(V(f.p.x,f.p.y,s*w*.8),V(f.p.x,D,s*1.7),.13,'#f3a524',5);
    if(i%8==0){qs.push([f.p.x+f.n.x*w,f.p.y+f.n.y*w+.4,0,3,'#ff9a2e']);den.them(new T.SphereGeometry(.2,6,4),'#fff2c0',M(f.p.x+f.n.x*(w+.7),f.p.y+f.n.y*(w+.7),0))}}
  // đuôi rồng xoáy hoa sen
  for(let i=0;i<5;i++){const s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(-2.4,1.2,-3.6,3.6,-2.2,6.2);s.bezierCurveTo(-1.5,4.2,-.4,3,.9,2.2);s.bezierCurveTo(1.2,1.2,.6,.4,0,0);van.them(new T.ExtrudeGeometry(s,{depth:.5,bevelSize:.12,bevelThickness:.12,bevelSegments:1}),i%2?'#ffb21f':'#ff9a14',M(-171.5,Y+1.5,-.25+(i-2)*.75,0,0,.9-i*.38,1.05))}
  // đầu rồng ghép từ các tấm thép
  const dau=dauRong();van.gop(dau.k,M(146,Y+12.6,0,0,0,.02,.86));den.gop(dau.s,M(146,Y+12.6,0,0,0,.02,.86));
  qs.push([150.8,Y+15.4,2.4,3.4,'#ff3d2e'],[150.8,Y+15.4,-2.4,3.4,'#ff3d2e']);
  be.nuong(dl);sc.add(be.luoi(mo({},{c:'da',ld:1})),van.luoi(bong({emissive:'#4e2a00',specular:'#ffe9b0',shininess:60},{c:'vay'})),den.luoi(sang({},{sang:1.5}),{bong:false,nhan:false}));
  // xe chạy trên cầu
  const xe=doanXe();
  const xk=new Khoi();xk.hop(0,.55,0,2.3,.7,1.05,'#5c6188');xk.hop(-.1,1.05,0,1.3,.45,.95,'#2b2d4c');xk.hop(1.17,.5,.35,.06,.18,.22,'#fffbe0');xk.hop(1.17,.5,-.35,.06,.18,.22,'#fffbe0');xk.hop(-1.17,.55,.35,.06,.16,.22,'#ff4a3a');xk.hop(-1.17,.55,-.35,.06,.16,.22,'#ff4a3a');
  const xm=new T.InstancedMesh(xk.hinh(),sang({},{sang:1.2}),xe.length);xm.frustumCulled=false;sc.add(ten(xm,'xe'),ten(quang(xe.flatMap(()=>[[0,0,0,3,'#fff0c0'],[0,0,0,1.8,'#ff3a2a']]),{k:.6}),'xeq'));
  // bờ tây: phố Bạch Đằng và các tòa nhà thật
  const nha=new Khoi(),cs=new Khoi(),dat=new Khoi();
  const cua=(x,y,z,w,h,d,ty=.45,mc=['#ffd98f','#ffc46b','#fff0c8','#9fd0ff'])=>{const nx=floor(w/1.7),nz=floor(d/1.7),ny=floor(h/2);for(let j=0;j<ny;j++){for(let i=0;i<nz;i++)if(R()<ty)cs.hop(x+w/2+.04,y+1.2+j*2,z-d/2+(i+.5)*d/nz,.03,.95,d/nz*.62,mc[floor(R()*4)]);for(let i=0;i<nx;i++)if(R()<ty)cs.hop(x-w/2+(i+.5)*w/nx,y+1.2+j*2,z+d/2+.04,w/nx*.62,.95,.03,mc[floor(R()*4)])}};
  dat.hop(-420,-1,-300,400,6,1500,loang('#4a4668',.1,.02));dat.hop(-219,1,-300,4,3.2,1500,'#6d6688');
  for(let z=80;z>-720;z-=9+R()*6){const w=9+R()*8,h=7+pow(R(),2.2)*34,d=8+R()*4,x=-236-R()*9;nha.hop(x,2+h/2,z,w,h,d,loang(['#6a6496','#7b6c98','#5d6394','#86729a'][floor(R()*4)],.05,.05));cua(x,2,z,w,h,d)}
  for(let i=0;i<70;i++){const w=10+R()*9,h=10+R()*R()*46,x=-275-R()*130,z=60-R()*760;nha.hop(x,2+h/2,z,w,h,w,loang('#565387',.04,.05));if(x>-330)cua(x,2,z,w,h,w,.3)}
  // Trung tâm Hành chính: tháp bầu dục cao 167 m
  {const X=-262,Z=-330,pr=[];for(let i=0;i<=24;i++){const u=i/24;pr.push(new T.Vector2((9.5+2.2*sin(u*PI*.9))*(1-.52*pow(u,3.2)),u*80))}nha.them(new T.LatheGeometry(pr,30),(v)=>{const s=.7+.3*sin(atan2(v.z-Z,v.x-X)*30);return mau('#7f95d6').map(c=>c*s)},M(X,2,Z));
   for(let j=1;j<38;j++){const u=j/39,r=(9.5+2.2*sin(u*PI*.9))*(1-.52*pow(u,3.2))+.1;for(let a=0;a<18;a++)if(R()<.62)cs.hop(X+cos(a/18*PI-PI/3)*r,2+u*80,Z+sin(a/18*PI-PI/3)*r,.16,.8,1.5,'#bfe0ff',-(a/18*PI-PI/3))}nha.tru(X,82,Z,3,1.2,6,'#a9b8ea',12);qs.push([X,88,Z,16,'#9fd0ff'])}
  nha.hop(-258,45,-296,15,86,15,'#6c78b8');cua(-258,2,-296,15,86,15,.6,['#ffe2a6','#ffd27a','#fff','#ffcf87']);nha.hop(-258,90,-296,9,5,9,'#8b95d0');
  // cầu Sông Hàn phía xa
  {const Z=-560;be.p||0;const k=new Khoi();k.hop(0,8,Z,450,1.4,9,'#5b5f96');k.hop(10,38,Z-3,3,62,2,'#8288c4');k.hop(10,38,Z+3,3,62,2,'#8288c4');k.hop(10,66,Z,3,2,8,'#8288c4');for(let i=1;i<13;i++)for(const s of[-1,1])k.thanh(V(10,66-i*1.2,Z),V(10+s*i*8.6,8.6,Z),.22,'#aab4ff',3);for(let x=-200;x<220;x+=9)qs.push([x,10,Z,6,'#ffcf87']);for(let i=0;i<9;i++)qs.push([10,12+i*6.6,Z+4,9,['#7fd0ff','#c79bff','#ff9ad0'][i%3]]);nha.gop(k,M())}
  // hàng dừa và tượng cá chép hóa rồng bên bờ đông
  // núi Bà Nà phía tây, Sơn Trà phía đông bắc
  const nui=new Khoi();for(let l=0;l<3;l++){const pt=[];for(let i=0;i<=80;i++){const a=-2.75+i/80*2.4;pt.push([cos(a)*(900+l*160),sin(a)*(900+l*160),(26+l*46)*(.35+1.1*fbm(i*.11+l*9,l*3))])}for(let i=0;i<80;i++){const A=pt[i],B=pt[i+1];nui.tam([A[0],-2,A[1]],[B[0],-2,B[1]],[B[0],B[2],B[1]],[A[0],A[2],A[1]],['#3f4279','#3a3f78','#353b74'][l])}}
  sc.add(nui.luoi(sang({side:HAI_MAT}),{bong:false}));
  // bờ đông: kè đá, hàng đèn trái tim
  const ke=loang('#8b7f96',.1,.4);dat.hop(258,-.6,-100,120,7,900,loang('#5b5270',.1,.03));dat.hop(196.6,1.2,-100,3,3.5,900,ke);
  for(let z=60;z>-240;z-=2.4){dat.hop(195.4,3.5,z,.12,1.3,.12,'#d8cfe0')}dat.hop(195.4,4.2,-90,.16,.12,300,'#d8cfe0');
  const tim=new T.Shape();tim.moveTo(0,-.9);tim.bezierCurveTo(-1.7,.3,-1.1,1.35,-.45,1.2);tim.bezierCurveTo(-.15,1.12,0,.85,0,.7);tim.bezierCurveTo(0,.85,.15,1.12,.45,1.2);tim.bezierCurveTo(1.1,1.35,1.7,.3,0,-.9);
  const tg=new T.ExtrudeGeometry(tim,{depth:.3,bevelSize:.08,bevelThickness:.08,bevelSegments:1});
  for(let i=0;i<9;i++){const z=46-i*9.5,x=194.9;dat.tru(x,2.6,z,.09,.07,4.6,'#d9cfe4',6);cs.them(tg,'#ff4a66',M(x-.1,8.1,z,0,-.9,0,1.05));qs.push([x-.3,8.1,z,4.6,'#ff3350'])}
  for(let i=0;i<14;i++)i%3?dua(dat,204+R()*9,2.6,44-i*18-R()*6,10+R()*4,{ng:-1.5+R(),la:'#24414a',la2:'#6f8a62'}):cay(dat,208+R()*10,2.6,40-i*18-R()*6,7+R()*3,4,{la:'#22403f',la2:'#64845c'});
  sc.add(nha.luoi(mo({emissive:'#120f2c'}),{bong:false}),cs.luoi(sang({},{sang:1.35}),{bong:false,nhan:false}),dat.luoi(mo({},{c:'da'})));
  sc.add(quang(qs,{k:.42}));
  // thuyền rồng chở khách dạo sông Hàn, pháo hoa phía xa
  {const tr=thuyenRong(),h=tr.k.hinh(),g2=tr.s.hinh();[[128,34,-1.25,1.15],[70,-52,1.7,1.3],[14,40,1.45,1.2]].forEach(([x,z,ry,k],i)=>{const g=new T.Group(),a=new T.Mesh(h,bong({side:HAI_MAT,specular:'#ffdf9a',shininess:40,emissive:'#24140a'}));g.add(a,new T.Mesh(g2,sang({},{sang:1.5})),quang([[0,2.2,2.2,3.4,'#ffb45a'],[0,2.2,-2,3.4,'#ffb45a'],[0,2.2,-5.4,3,'#ff9a4a']],{k:.5}));g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(k);sc.add(ten(g,'thuyen'+i))})}
  sc.add(ten(dv('phaoHoa',[[-60,96,-250,30,'#ff5a8a','#fff0c0'],[30,118,-280,38,'#ffb52e','#ff6a3a'],[-120,120,-300,34,'#7ad0ff','#ffffff'],[80,92,-240,26,'#c98bff','#ffd0f0'],[-20,134,-310,42,'#ff4a3a','#ffe08a'],[60,124,-290,30,'#7dffb0','#ffffff'],[-90,100,-260,32,'#ffd23f','#ff8a3a']]),'phao'));
  // lửa phun từ miệng rồng
  sc.add(ten(dv('lua',[157,Y+13,0]),'lua'));
  sc.add(nuoc({sau:'#161f52',nong:'#3d3578',song:.95,guong:.44,lapLanh:'#ffb27a',nang:1.3,keo:1.6}));
  const vt=[];const L=ngau(3);for(let i=0;i<60;i++)vt.push(V(176-L()*92,.06,52-pow(L(),.8)*42-(i%3)*3));vt.sort((a,b)=>b.x-a.x+(b.z-a.z)*.5);sc.add(hoaDang(vt,.95));
  return{sc,mt,khung:{cam:{o:[176,5.6,58],n:[106,17.2,-8],f:43},doc:{o:[172,6,84],n:[139,15,-4],f:58},ga:[0,0],gd:0,lech:.02}}
}
const doanXe=()=>{const R=ngau(77),xe=[];for(let i=0;i<26;i++)xe.push({x:R()*400-200,s:R()<.5?-1:1,l:R()<.5?3.6:6.8,v:9+R()*6});return xe};
function dongRong(tim){const D=9,xe=doanXe(),xm=tim('xe'),xq=tim('xeq'),lua=tim('lua'),phao=tim('phao'),tb=[0,1,2].map(i=>tim('thuyen'+i));let on=0,het=0,sau=6;return{
    vui(){het=6;phao.no()},
    chay(t,dt){tb.forEach((g,i)=>{g.position.y=sin(t*.8+i)*.06;g.rotation.z=sin(t*.6+i)*.012;g.position.x+=dt*.35*[1,-1,1][i];if(abs(g.position.x)>190)g.position.x*=-.98});sau-=dt;if(sau<0){sau=26;het=4.2}het-=dt;on+=((het>0?1:0)-on)*min(1,dt*3);lua.visible=on>.01;lua.material.uniforms.k.value=on;
      if(!xq)return;const a=xq.geometry.attributes.position;xe.forEach((e,i)=>{e.x+=e.v*e.s*dt*-1;if(e.x>210)e.x=-210;if(e.x<-210)e.x=210;const z=e.s*e.l,d=e.s>0?PI:0;xm.setMatrixAt(i,M(e.x,D+.2,z,0,d,0));a.setXYZ(i*2,e.x-e.s*1.5,D+.8,z);a.setXYZ(i*2+1,e.x+e.s*1.4,D+.8,z)});a.needsUpdate=true;xm.instanceMatrix.needsUpdate=true}}
}
function dauRong(){const k=new Khoi(),s=new Khoi(),ex=(f,d,b=.14)=>{const h=new T.Shape();f(h);return new T.ExtrudeGeometry(h,{depth:d,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:10}).translate(0,0,-d/2)};
  const c=(a,b='#e8740c')=>{const A=mau(a),B=mau(b);return(v,w)=>{const q=clamp(.55+w.y*.45);return A.map((x,i)=>mix(B[i],x,q))}};
  // sọ và hàm trên, mõm vểnh
  const tren=h=>{h.moveTo(-3,-1.5);h.bezierCurveTo(-2.5,2.5,.5,5.2,4.2,5.3);h.bezierCurveTo(6.4,5.2,7.2,4.1,8.8,3.9);h.bezierCurveTo(11,3.7,12.6,4.6,14.2,6.1);h.bezierCurveTo(15.4,5.4,15.6,3.6,14.6,2.5);h.bezierCurveTo(12.4,1.3,9.2,1.7,6.6,.9);h.bezierCurveTo(4.6,.3,3,-.8,1.6,-2.2);h.bezierCurveTo(-.2,-2.7,-1.8,-2.4,-3,-1.5)};
  k.them(ex(tren,1.5),c('#ffbe2e'));for(const z of[-1.35,1.35])k.them(ex(tren,.5),c('#ffae1a'),M(.5,.35,z,0,0,0,.9,.84,1));
  // hàm dưới há rộng
  const duoi=h=>{h.moveTo(-2,-1.6);h.bezierCurveTo(1,-1.6,3,-2.4,5,-3);h.bezierCurveTo(7.6,-3.8,9.8,-3.6,11.8,-1.9);h.bezierCurveTo(11.9,-3.8,10.6,-5.4,8.2,-5.7);h.bezierCurveTo(4.6,-6,.6,-4.8,-2.4,-3.6)};
  k.them(ex(duoi,1.4),c('#ffb21f'));for(const z of[-1.1,1.1])k.them(ex(duoi,.4),c('#f79a12'),M(.2,-.2,z,0,0,0,.92,.9,1));
  // lưỡi cuộn, răng nanh
  k.them(ex(h=>{h.moveTo(1,-2.2);h.bezierCurveTo(4,-1.6,6.5,-2.4,9,-1.2);h.bezierCurveTo(10.6,-.3,10.4,1,9.4,.9);h.bezierCurveTo(9.8,-.2,8,-1,6.4,-1.3);h.bezierCurveTo(4,-1.8,2.6,-2.8,1,-2.8)},.7),c('#ff5a2a','#b82a12'));
  for(const z of[-.95,.95]){for(let i=0;i<6;i++)k.them(new T.ConeGeometry(.27,i==5?2:1.05,6),'#fff6df',M(6.4+i*1.45,(i<2?.7:1.1+i*.12)-(i==5?.5:.05),z,PI,0,0));for(let i=0;i<5;i++)k.them(new T.ConeGeometry(.24,i==4?1.7:.9,6),'#fff6df',M(5.8+i*1.35,-2.5-(i<3?i*.12:.1)+(i==4?.6:0),z,0,0,0))}
  // mào lửa cuộn từ mũi ngược lên
  const xo=(x,y,z,g,l,m,lat=1)=>k.them(ex(h=>{h.moveTo(0,0);h.bezierCurveTo(-1.2,2,-3.4,3.4,-6.4,3.3);h.bezierCurveTo(-8.4,3.2,-9.6,4.6,-9,6.2);h.bezierCurveTo(-10.9,5.2,-10.9,2.3,-8.6,1.4);h.bezierCurveTo(-6.4,.6,-4.2,1,-2.6,-1.2)},.55),c(m),M(x,y,z,0,0,g,l,l*lat,1));
  xo(14.3,5.6,0,-.55,.78,'#ffc637');xo(9,4,.5,-.35,.72,'#ffb21f');xo(9,4,-.5,-.35,.72,'#ffb21f');
  // bờm: các dải lửa bay ngược về sau
  for(const z of[-1.7,1.7])[[3.6,4.9,-.5,.92,'#ffc637'],[1.6,3.8,-.18,.98,'#ffa71c'],[-.2,1.9,.12,.95,'#ffc02a'],[-1,-.4,.42,.86,'#f7930f'],[-.6,-2.4,.72,.74,'#ffb21f'],[1.8,-4,1,.6,'#f58a0c']].forEach(([x,y,g,l,m],i)=>xo(x,y,z*(1-i*.06),g,l,m));
  // râu mép và mắt hình trái tim
  for(const z of[-1.7,1.7]){const r=new T.CatmullRomCurve3([V(12.6,2.2,z),V(13.4,.6,z*1.5),V(12.4,-1.6,z*1.9),V(13.6,-3.6,z*2),V(12.8,-5,z*1.9)]);k.them(new T.TubeGeometry(r,18,.17,6),'#ffd45c');
    const h=new T.Shape();h.moveTo(0,-1.05);h.bezierCurveTo(-1.7,.2,-1.15,1.35,-.45,1.2);h.bezierCurveTo(-.15,1.12,0,.85,0,.7);h.bezierCurveTo(0,.85,.15,1.12,.45,1.2);h.bezierCurveTo(1.15,1.35,1.7,.2,0,-1.05);
    k.them(new T.ExtrudeGeometry(h,{depth:.35,bevelEnabled:false}).translate(0,0,-.17),'#8c2a0c',M(5.4,3.2,z*1.06,0,0,-.2,1.25));s.them(new T.ExtrudeGeometry(h,{depth:.35,bevelEnabled:false}).translate(0,0,-.17),'#ff4632',M(5.4,3.2,z*1.14,0,0,-.2,.95));s.them(new T.SphereGeometry(.26,8,6),'#fff3d0',M(5.6,3.35,z*1.24))}
  return{k,s}}

/* ---------- Cầu Vàng: dài khoảng 150 m, 8 nhịp, hai bàn tay đá, cao khoảng 1.400 m trên núi Bà Nà. 1 đơn vị = 1 m ---------- */
export function cauVang(q){
  const sc=new T.Scene(),R=ngau(11);
  const mt={sun:V(-.72,.2,-.66).normalize(),fa:srgb('#d3c4ee'),fb:srgb('#ffc09c'),fd:.0036,fh:.97,fy:-15,sac:{no:.36,nguong:.9,tia:.42,toi:[.012,.004,.03],am:[1.04,1.0,.95],bh:1.16,tp:1.1,vi:.14}};
  sc.add(troi({dinh:'#2f62c4',giua:'#93aef0',may:'#fff0dc',mayToi:'#b79ad8',doMay:.54,matTroi:.0010,mauMatTroi:'#fff0c8'}));
  sc.add(nang({troi:'#c4d3ff',dat:'#8a6f66',kt:1.55,nang:'#ffd49a',kn:3.4,tu:[-70,34,-40],den:[0,0,-20],bong:75,xa:220,net:q.net,nb:.12,phu:{mau:'#ffe0c4',k:.8,tu:[20,30,80]}}));
  // tim cầu: cung cong ôm sườn núi
  const RR=78,CX=62,CZ=-46,g0=2.02,g1=4.12,tim=u=>{const a=mix(g0,g1,u);return V(CX+cos(a)*RR,0,CZ+sin(a)*RR)},hu=u=>{const a=mix(g0,g1,u);return V(cos(a),0,sin(a))};
  const cau=new Khoi(),go=new Khoi(),hoa=new Khoi(),hl=layLa(hoa),L=RR*(g1-g0),N=q.nhe?90:150,W=2.6;
  const vang=v=>{const k=.86+.2*nhieu(v.x*2,v.z*2+v.y*5);return[1*k,.62*k,.1*k]};
  for(let i=0;i<N;i++){const a=tim(i/N),b=tim((i+1)/N),ha=hu(i/N),hb=hu((i+1)/N),P=(p,h,r,y)=>[p.x+h.x*r,y,p.z+h.z*r];
    go.tam(P(b,hb,-W,0),P(b,hb,W,0),P(a,ha,W,0),P(a,ha,-W,0),i%2?'#a9774a':'#b98553');
    for(const s of[-1,1]){const r0=s*(W+.05),r1=s*(W+.95),f=(A,B,C,D,m)=>s>0?cau.tam(A,B,C,D,m):cau.tam(D,C,B,A,m);
      f(P(b,hb,r0,.22),P(b,hb,r1,.22),P(a,ha,r1,.22),P(a,ha,r0,.22),'#6b4a2a');f(P(a,ha,r1,.35),P(b,hb,r1,.35),P(b,hb,r1,-.75),P(a,ha,r1,-.75),vang);f(P(a,ha,r1,-.75),P(b,hb,r1,-.75),P(b,hb,s*W*.55,-1.5),P(a,ha,s*W*.55,-1.5),'#d18a1a');f(P(b,hb,r0,.22),P(a,ha,r0,.22),P(a,ha,r0,0),P(b,hb,r0,0),vang)}
    cau.tam(P(a,ha,W*.55,-1.5),P(b,hb,W*.55,-1.5),P(b,hb,-W*.55,-1.5),P(a,ha,-W*.55,-1.5),'#b87414');
    for(const s of[-1,1]){const c=tim((i+.5)/N),h=hu((i+.5)/N);for(const y of[.55,.85,1.12])cau.thanh(V(...P(a,ha,s*W,y)),V(...P(b,hb,s*W,y)),y>1?.075:.03,vang,y>1?6:4);
      if(i%2==0)cau.thanh(V(...P(a,ha,s*W,.1)),V(...P(a,ha,s*W,1.12)),.05,vang,5);
      for(let j=0;j<(q.nhe?5:11);j++){const u=(i+R())/N,p=tim(u),hh=hu(u),r=s*(W+.2+R()*.65);const mh=['#8d5bd0','#b07cf0','#7a49bd','#d7a6ff','#5f8a45','#e58ad8'][floor(R()*6)];hl.tam(p.x+hh.x*r,.34+R()*.34,p.z+hh.z*r,hh.x*s*.4,.9,hh.z*s*.4,mau(mh).map(c=>c*(.75+R()*.5)),mh=='#5f8a45'?O.LATHUA:O.HOA,.42+R()*.3,R()*6,.03)}}}
  // trụ thép vàng (8 nhịp nên 7 trụ giữa)
  for(let i=1;i<8;i++){const p=tim(i/8);cau.tru(p.x,-46,p.z,.75,.6,44.6,'#c98a20',12)}
  sc.add(cau.luoi(bong({specular:'#fff0b8',shininess:90,emissive:'#4a2600'})),go.luoi(mo({},{c:'go'})),hoa.luoi(mo(),{bong:false,la:{xuyen:.6}}));
  // hai bàn tay đá: khối trơn dựng từ hàm khoảng cách, có rêu và vết nứt
  const tay=banTay(q.nhe?.62:.4),tm=mo({},{c:'da',n:'da'}),dat=(u,lat,k,xoay)=>{const p=tim(u),h=hu(u),a=atan2(h.x,h.z),m=new T.Mesh(tay,tm);m.position.set(p.x+h.x*.4,-1.7*k,p.z+h.z*.4);m.rotation.set(0,a+xoay,0);m.scale.set(lat*k,k,k);m.castShadow=m.receiveShadow=true;sc.add(m);return m};
  dat(.335,1,1.32,.06);dat(.6,-1,1.36,-.04);
  // sườn núi, rừng và biển mây
  const nui=new Khoi(),cao=(x,z)=>{const d=hypot(x-CX,z-CZ);return -44+max(0,(66-d))*1.15+fbm(x*.045+3,z*.045,5)*30-12+max(0,x-60)*.35+[tim(1.03),tim(-.05)].reduce((s,p)=>s+46*exp(-(((x-p.x)**2+(z-p.z)**2)/520)),0)};
  const G=q.nhe?46:64,B=300/G;for(let i=0;i<G;i++)for(let j=0;j<G;j++){const x=-120+i*B+CX*.4,z=-190+j*B,h=(a,b)=>[a,cao(a,b),b];nui.tam(h(x,z),h(x,z+B),h(x+B,z+B),h(x+B,z),loang('#3a6238',.16,.09,'#7f9a4c'))}
  sc.add(nui.luoi(mo({},{c:'co',n:'co'}),{bong:false}));
  const cv=new Khoi();const mc=[['#2f5e3a','#86ad55'],['#3d6d3c','#a3b95a'],['#28553f','#6fa062']];for(const m of mc){const o=new Khoi(),mi=mc.indexOf(m);mi==2?thong(o,0,0,0,9,{la:'#1f4a3c',la2:'#7c9f62',R:ngau(5),n:6,sl:13}):cay(o,0,0,0,7,3.2,{la:m[0],la2:m[1],R:ngau(m[0].length+mi*9),n:5,sl:16,co:1.05});const ds=[];for(let i=0;i<(q.nhe?150:260);i++){const x=-80+R()*260,z=-180+R()*230,d=hypot(x-CX,z-CZ);if(d>RR-9&&d<RR+12&&hypot(x-tim(1.03).x,z-tim(1.03).z)>17)continue;if(d>RR+8&&z>-4)continue;const y=cao(x,z);if(y<-34||(d>RR-14&&d<RR+14&&y>-9&&hypot(x-tim(0).x,z-tim(0).z)<26))continue;ds.push(M(x,y-1,z,0,R()*6,0,.8+R()*.75))}rai(sc,o,ds)}
  // núi xa nhiều lớp
  const xa=new Khoi();[[260,'#7d9cc4',34],[400,'#93aed2',62],[620,'#aabfe0',98]].forEach(([r,m,h],l)=>{let pr;for(let i=0;i<=70;i++){const a=-PI*1.02+i/70*PI*1.1,p=[cos(a)*r,sin(a)*r-20,-36+h*(.25+1.15*fbm(i*.13+l*7,l*5+1))];if(pr)xa.tam([pr[0],-90,pr[1]],[p[0],-90,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],m);pr=p}});
  sc.add(xa.luoi(sang({side:HAI_MAT}),{bong:false}));
  // biển mây ba tầng, sương quấn chân bàn tay, chim liệng
  for(const[y,o,s,p]of[[-30,.96,.012,0],[-23,.8,.016,40],[-15,.55,.023,90]])sc.add(dv('bienMay',{y,dam:o,co:s,lech:p,sang:'#fff1e0',toi:'#9c90d6'}));
  sc.add(dv('suong',[[-34,-6,-34,64,20,.62],[-20,-9,6,50,16,.5],[6,-10,-112,90,26,.7],[-60,2,-90,120,30,.5],[40,6,-120,110,34,.45]],{sang:'#fff6ea'}));
  sc.add(dv('chim',[[-26,16,-40,16,.22,1.1],[-24,17.5,-42,17,.22,1],[-27,18,-38,15,.22,1],[-30,22,-60,24,-.16,1.2],[-28,23,-58,25,-.16,1.1]],{mau:'#fffaf0'}));
  sc.add(dv('canhRoi',{n:q.nhe?40:90,tam:[2,4,8],rong:[44,14,44],mau:['#b07cf0','#e6b8ff','#ffd0ea','#ffe9b0'],co:.11,gio:[.9,-.22,.3]}));
  // du khách: vài người, có cô gái áo dài
  const ng=(m1,non,u,r,ry)=>{const p=tim(u),h=hu(u),k=aoDai(m1,non).luoi(mo({side:HAI_MAT}));k.position.set(p.x+h.x*r,0,p.z+h.z*r);k.rotation.y=atan2(h.x,h.z)+ry;sc.add(k);return k};
  ng('#8b5bd6',true,.115,-.6,2.2);ng('#f3f0f8',true,.125,.35,2.5);ng('#e25b7b',false,.3,1.5,.2);ng('#3f8fd0',false,.31,1.1,-.6);ng('#f0a53a',true,.5,-1,1.9);ng('#efe9f4',true,.62,.6,1.4);
  const vt=[];for(let i=0;i<60;i++){const u=.03+(i>>1)/30*.86,s=i%2?1:-1,p=tim(u),h=hu(u);vt.push(V(p.x+h.x*s*W,1.2,p.z+h.z*s*W))}sc.add(hoaDang(vt,.34,false));
  return{sc,mt,khung:{cam:{o:[19,4.6,33.5],n:[-13,4.6,-14],f:47},doc:{o:[25,5,38.5],n:[1,3.5,8],f:62},ga:[-.05,0],gd:0,lech:.24,thap:3}}
}
// Lưới bề mặt từ hàm khoảng cách (surface nets)
function luoiSdf(f,lo,hi,s){const nx=Math.ceil((hi[0]-lo[0])/s),ny=Math.ceil((hi[1]-lo[1])/s),nz=Math.ceil((hi[2]-lo[2])/s),X=nx+1,Y=ny+1,Z=nz+1,D=new Float32Array(X*Y*Z),id=(i,j,k)=>i+X*(j+Y*k);
  for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)D[id(i,j,k)]=f(lo[0]+i*s,lo[1]+j*s,lo[2]+k*s);
  const vi=new Int32Array(X*Y*Z).fill(-1),p=[],ix=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const d=[];let n=0;for(let c=0;c<8;c++){const v=D[id(i+(c&1),j+(c>>1&1),k+(c>>2))];d.push(v);if(v<0)n++}if(!n||n==8)continue;
    let x=0,y=0,z=0,m=0;for(const[a,b]of E)if(d[a]<0!=d[b]<0){const t=d[a]/(d[a]-d[b]);x+=mix(a&1,b&1,t);y+=mix(a>>1&1,b>>1&1,t);z+=mix(a>>2,b>>2,t);m++}vi[id(i,j,k)]=p.length/3;p.push(lo[0]+(i+x/m)*s,lo[1]+(j+y/m)*s,lo[2]+(k+z/m)*s)}
  const qd=(a,b,c,d,f)=>f?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c);
  for(let k=1;k<nz;k++)for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const a=D[id(i,j,k)]<0;if(a!=D[id(i+1,j,k)]<0)qd(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],a);if(a!=D[id(i,j+1,k)]<0)qd(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],a);if(a!=D[id(i,j,k+1)]<0)qd(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],a)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}
// Bàn tay: gốc tọa độ nằm ở mặt cầu, trục x dọc cầu, +z là phía ngoài (ngón tay dựng sau lưng cầu), ngón cái ở phía trong
function banTay(s){
  const non=(x,y,z,a,b,r1,r2)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return hypot(px-bx*t,py-by*t,pz-bz*t)-mix(r1,r2,t)};
  const tr=(a,b,k)=>{const h=clamp(.5+.5*(b-a)/k);return mix(b,a,h)-k*h*(1-h)};
  const F=[];// bốn ngón: đốt gốc, đốt giữa, đốt ngọn
  [[-4.6,8.2,-.26,.95],[-1.6,10.2,-.07,1.06],[1.5,9.7,.08,1.03],[4.5,7.4,.25,.86]].forEach(([x,h,ng,r],i)=>{const a=[x*.86,-4.2,4.3],b=[x+ng*h*.35,h*.18,6.1+i%2*.2],c=[x+ng*h*.75,h*.62,6.0],d=[x+ng*h*.98,h*.95,4.6];F.push([a,b,1.5*r,1.4*r],[b,c,1.36*r,1.22*r],[c,d,1.2*r,.86*r])});
  const NC=[[[-5.2,-7,-.6],[-6.9,-3.4,-4.2],2.1,1.65],[[-6.9,-3.4,-4.2],[-6.3,.6,-5.6],1.55,1.35],[[-6.3,.6,-5.6],[-4.7,3.8,-5.0],1.32,.9]];
  const f=(x,y,z)=>{let d=non(x,y,z,[1.6,-40,-5],[.3,-15,-.6],5.6,3.5);d=tr(d,non(x,y,z,[.3,-15,-.6],[0,-10.5,.6],3.5,4.3),2);
    // lòng bàn tay dẹt
    {const px=x/1.28,k=hypot(px,(y+7.4)/1.12,(z-1.7)/.62);d=tr(d,(k-4.6)*.66,2)}
    for(const x0 of[-3.8,-1.3,1.3,3.7])d=tr(d,non(x,y,z,[x0*.55,-10,1.4],[x0*.9,-4.4,4],1.6,1.55),1.1);
    let g=1e9;for(const[a,b,r,R]of F)g=min(g,tr(non(x,y,z,a,b,r,R),1e3,.1));
    let m=1e9;for(let i=0;i<4;i++){let e=1e9;for(let j=0;j<3;j++){const[a,b,r,R]=F[i*3+j];e=tr(e,non(x,y,z,a,b,r,R),.55)}m=min(m,e)}
    d=tr(d,m,.9);for(const[a,b,r,R]of NC)d=tr(d,non(x,y,z,a,b,r,R),1.1);
    return d+(fbm(x*.55+z*.4+9,y*.55+z*.3,3)-.45)*.55};
  const g=luoiSdf(f,[-12,-34,-13],[12,13,12],s).toNonIndexed();g.computeVertexNormals();
  const a=g.attributes.position,n=g.attributes.normal,c=[],d1=mau('#8d8878'),d2=mau('#c9c1ab'),re=mau('#5d7440'),nu=mau('#4b463c');
  for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),t=fbm(x*.5+z*.35+4,y*.5+z*.2,4),r=clamp(smooth(.46,.68,fbm(x*.33+20,y*.3+z*.33,4))*.8+n.getY(i)*.35-.05+smooth(-8,-26,y)*.4),v=smooth(.035,0,abs(nhieu(x*.75+z*.6+3,y*.62-z*.3+8)-.5));let k=d1.map((q,j)=>mix(q,d2[j],smooth(.25,.7,t)));k=k.map((q,j)=>mix(q,re[j],r));k=k.map((q,j)=>mix(q,nu[j],v*.65));c.push(...k)}
  g.setAttribute('color',mauDinh(c));return g}

/* ---------- Đèo Hải Vân: tàu di sản men vách núi, biển phía đông, mây vắt ngang Hải Vân Quan, xa xa là vịnh Đà Nẵng và Sơn Trà ---------- */
const RAY=15,bo=z=>14*sin(z*.021+.6)+9*sin(z*.047+2)+(z<-150?(-150-z)*.16:0)-6,duong=z=>bo(z)*.72+17+3*sin(z*.03),khe=z=>exp(-(((z+38)/15)**2));// đường bờ, tim ray, khe suối có cầu vòm đá
const cao0=(x,z)=>{const d=x-bo(z);if(d<0)return -3+d*.5;const v=min(1,d/9);let h=v*v*(3-2*v)*8+44*(1-exp(-max(0,d-4)/50))+30*exp(-pow(((d-96)/35)**2+((z+92)/36)**2,1.8));h+=(fbm(x*.03+2,z*.03+4,5)-.42)*min(d,60)*.62;return h*(1-.72*khe(z)*exp(-max(0,d-20)/42))};
const cao=(x,z)=>{const c=duong(z),d=x-c,h=cao0(x,z),k=khe(z);if(abs(d)<14&&z>-155){const nn=RAY-1-10.5*smooth(.1,.62,k);return d>0?mix(nn,h,smooth(3.2,13,d)):mix(nn,min(h,nn),smooth(3,9,-d))}return h};
const huong=z=>atan2(duong(z-.5)-duong(z+.5),-1);
export function haiVan(q){
  const sc=new T.Scene(),R=ngau(23);
  const mt={sun:V(-.62,.23,-.75).normalize(),fa:srgb('#a6cfe6'),fb:srgb('#ffd9a0'),fd:.0019,fh:.0,fy:0,gio:1.2,sac:{no:.32,nguong:.92,tia:.32,toi:[.0,.008,.03],am:[1.05,1.0,.93],bh:1.12,tp:1.07,vi:.14}};
  sc.add(troi({dinh:'#2a72c0',giua:'#8cc6e8',may:'#fffaf0',mayToi:'#9fb4dc',doMay:.6,matTroi:.0008,mauMatTroi:'#fff2cc',mayCao:1.2}));
  sc.add(nang({troi:'#bfe0ff',dat:'#6f7f52',kt:1.35,nang:'#ffe6b4',kn:3.6,tu:[-150,112,-52],den:[30,0,-60],bong:150,xa:480,net:q.net,nb:.4,phu:{mau:'#ffe8d0',k:.35,tu:[-60,40,120]}}));
  const dat=new Khoi(),G=q.nhe?100:150,xs=[],zs=[];for(let i=0;i<=G;i++){xs.push(-46+pow(i/G,1.35)*330);zs.push(74-pow(i/G,1.4)*640)}
  const c1=mau('#2f6a36'),c2=mau('#8fae4a'),da=mau('#a08b72'),da2=mau('#5f5852'),cat=mau('#f0dcaa'),H=xs.map(x=>zs.map(z=>cao(x,z)));
  const md=(v,w)=>{const s=smooth(.2,.46,w.y+.16*(fbm(v.x*.13+7,v.z*.13+v.y*.1,3)-.5)),n=fbm(v.x*.07+3,v.z*.07,4),n2=fbm(v.x*.32+v.y*.3,v.z*.32+v.y*.5,3);let g=tron2(c1,c2,clamp(n*1.7-.3+n2*.35)),r=tron2(da2,da,clamp(n2*1.7-.2));if(v.y<1.6)r=tron2(cat,r,clamp(v.y*.6+n2*.4));g=v.y<2.2?r:g;return tron2(r,g,s)};
  for(let i=0;i<G;i++)for(let j=0;j<G;j++){const P=(a,b)=>[xs[a],H[a][b],zs[b]];(i+j)%2?dat.tam(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),md):dat.tam(P(i+1,j),P(i+1,j+1),P(i,j+1),P(i,j),md)}
  // pháp tuyến mượt để sườn núi không lộ mặt tam giác
  {const N=new Map(),k=i=>dat.p[i].toFixed(1)+','+dat.p[i+2].toFixed(1);for(let i=0;i<dat.p.length;i+=3){const a=N.get(k(i))||[0,0,0];for(let j=0;j<3;j++)a[j]+=dat.n[i+j];N.set(k(i),a)}for(let i=0;i<dat.p.length;i+=3){const a=N.get(k(i)),l=hypot(...a);for(let j=0;j<3;j++)dat.n[i+j]=a[j]/l}}
  sc.add(dat.luoi(mo({},{c:'co',n:'co'})));
  // đường ray khổ 1 m, tường chắn, cầu vòm đá qua khe
  const ray=new Khoi(),pt=z=>V(duong(z),RAY,z),Z0=78,Z1=-330;
  for(let z=Z0;z>Z1;z-=2.2){const a=pt(z),b=pt(z-2.2),ry=huong(z-1.1),L=hypot(b.x-a.x,2.2),X=(a.x+b.x)/2,zz=z-1.1,nx=cos(ry),nz=-sin(ry);ray.hop(X,RAY-.32,zz,3.9,.5,L+.15,loang('#a69a8c',.12,.9),ry);for(const s of[-1,1])ray.hop(X+nx*s*.55,RAY+.12,zz+nz*s*.55,.1,.16,L+.05,'#c7b3a2',ry);
    const kk=khe(zz);ray.hop(X-nx*2.15,RAY-.1-(kk<.1?2.2:.35),zz-nz*2.15,.5,kk<.1?4.6:.9,L+.15,loang('#b9ab95',.14,.5),ry);if(kk>.08)ray.hop(X+nx*2.15,RAY-.45,zz+nz*2.15,.5,.9,L+.15,loang('#b9ab95',.14,.5),ry)}
  for(let z=Z0;z>-190;z-=1.1)ray.hop(duong(z),RAY-.03,z,2,.14,.36,'#6b5344',huong(z));
  for(let i=0;i<5;i++){const z=-38+(i-2)*8.4,ry=huong(z),x=duong(z),y0=min(cao(x,z),RAY-3)-3;ray.hop(x,(RAY-1+y0)/2,z,3.9,RAY-1-y0,1.7,loang('#b3a48c',.16,.5),ry);ray.hop(x,RAY-1.4,z,4.5,.5,2.2,'#c4b69e',ry);
    if(i<4){const z2=z-4.2;for(let j=0;j<8;j++){const a=j/8*PI,b=(j+1)/8*PI,ra=3.4,za=z2+cos((a+b)/2)*ra,yy=RAY-4.2+sin((a+b)/2)*ra;ray.hop(duong(za),(yy+RAY-.6)/2,za,3.9,RAY-.6-yy,ra*PI/8+.25,loang('#ab9c84',.16,.5),huong(za))}}}
  {const z=-154,x=duong(z),ry=huong(z),k=new Khoi(),h=new T.Shape();h.moveTo(-6,-3);h.lineTo(-6,8);h.lineTo(6,8);h.lineTo(6,-3);h.lineTo(2.3,-3);h.lineTo(2.3,2.5);h.absarc(0,2.5,2.3,0,PI,false);h.lineTo(-2.3,-3);k.them(new T.ExtrudeGeometry(h,{depth:1.6,bevelEnabled:false}),loang('#b8aa94',.14,.4));k.hop(0,8.3,.8,12.8,.7,2.2,'#cdbfa8');k.hop(0,1,-.1,4.6,8,.2,'#15181c');ray.gop(k,M(x,RAY,z,0,ry+PI,0))}
  // đường đèo quanh co, cọc tiêu trắng đỏ, lên tới Hải Vân Quan
  const deo=new Khoi(),nho=(D,n,w)=>{const dc=new T.CatmullRomCurve3(D.map(([d,z])=>V(bo(z)+d,0,z)));let pv;for(let i=0;i<=n;i++){const p=dc.getPointAt(i/n),t=dc.getTangentAt(i/n),nx=-t.z,nz=t.x,y=cao(p.x,p.z)+.9,c=[V(p.x-nx*w,y,p.z-nz*w),V(p.x+nx*w,y,p.z+nz*w)];if(pv){deo.tam(pv[0].toArray(),pv[1].toArray(),c[1].toArray(),c[0].toArray(),'#a59c92');deo.tam(c[0].toArray(),c[1].toArray(),pv[1].toArray(),pv[0].toArray(),'#a59c92');const lo=v=>[v.x,v.y-5,v.z];for(const s of[0,1]){deo.tam(pv[s].toArray(),c[s].toArray(),lo(c[s]),lo(pv[s]),loang('#8d8068',.16,.5,'#5f6b42'));deo.tam(lo(pv[s]),lo(c[s]),c[s].toArray(),pv[s].toArray(),loang('#8d8068',.16,.5,'#5f6b42'))}}
      if(i%3==0)for(const s of[0,1]){deo.hop(c[s].x,c[s].y+.45,c[s].z,.3,.9,.3,'#f5f1ea');deo.hop(c[s].x,c[s].y+.75,c[s].z,.32,.25,.32,'#d9402f')}pv=c}return dc};
  const dc=nho([[24,34],[40,14],[36,-22],[58,-44],[48,-70],[70,-80],[76,-58],[92,-64],[94,-86]],170,2);
  {const p=dc.getPointAt(1),y=cao(p.x,p.z)-.5,k=new Khoi(),gach=loang('#a8705a',.2,.6,'#6f6358'),h=new T.Shape();h.moveTo(-5.4,0);h.lineTo(-5,8.2);h.lineTo(5,8.2);h.lineTo(5.4,0);h.lineTo(1.8,0);h.lineTo(1.8,3.6);h.absarc(0,3.6,1.8,0,PI,false);h.lineTo(-1.8,0);k.them(new T.ExtrudeGeometry(h,{depth:5,bevelEnabled:false}).translate(0,0,-2.5),gach);k.hop(0,8.5,0,11.2,.6,6,gach);for(let i=0;i<6;i++)for(const s of[-1,1])k.hop(-4.8+i*1.92,9.2,s*2.8,.9,.9,.4,gach);k.hop(0,6.6,2.6,3.4,1.1,.2,'#e6dccb');for(const s of[-1,1]){k.hop(s*10.5,-1.6,0,11,12.4,1.6,gach);k.tru(s*17,-9,0,2.9,2.6,14.4,loang('#8d8a80',.16,.5,'#5f6b4a'),14)}
    k.thanh(V(3.6,8.8,0),V(3.6,15,0),.07,'#e8e2d2',5);k.tam([3.65,14.9,0],[3.65,12.9,0],[6.7,12.7,.4],[6.7,14.7,.4],'#d8261c');k.tam([6.7,14.7,.4],[6.7,12.7,.4],[3.65,12.9,0],[3.65,14.9,0],'#d8261c');{const s=new T.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.24:.6;s[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}for(const e of[0,PI])k.them(new T.ShapeGeometry(s),'#ffd23f',M(5.15,13.8,.2+(e?-.05:.05),0,e-.13,0))}
    deo.gop(k,M(p.x+2,y+.6,p.z-5,0,-.5,0,1.5))}
  sc.add(ray.luoi(mo({},{c:'da'})),deo.luoi(mo({side:HAI_MAT},{c:'da'})));
  // rừng già phủ núi: ba giống cây, lá mềm quay theo máy; cây xa ít lá hơn
  const p1=dc.getPointAt(1),gan=[[],[],[],[]],xaa=[[],[],[],[]],nT=q.nhe?2600:6200,cam0=V(-66,20,62),tranh=[];for(let k=0;k<=60;k++)tranh.push(dc.getPointAt(k/60));
  for(let i=0;i<nT;i++){const z=72-pow(R(),1.15)*400,d=6+pow(R(),1.1)*190,x=bo(z)+d,c=duong(z);if(abs(x-c)<5.2&&z>-158)continue;const y=cao(x,z);if(y<2.6)continue;if(x<c&&z>-150&&(R()<.4||y>RAY-3.6))continue;if(hypot(x-p1.x-2,z-p1.z)<15||tranh.some(p=>hypot(p.x-x,p.z-z)<4.4))continue;const L=hypot(x-cam0.x,y-cam0.y,z-cam0.z),k=R()<.045?3:floor(R()*3);(L<120?gan:xaa)[k].push(M(x,y-1.1,z,0,R()*6,0,.6+R()*.65+smooth(110,300,L)*.75))}
  const giong=[['#23562f','#86ad48'],['#2f6a33','#aebf55'],['#1f5038','#639a52'],['#4a5a2a','#c98a3a']];giong.forEach((m,mi)=>{let o=new Khoi();cay(o,0,0,0,4.9,2.9,{la:m[0],la2:m[1],R:ngau(50+mi),n:5,sl:q.nhe?12:17,co:1,...(mi==3?{hoa:'#ff5a2a',hoa2:'#ffa04a',tyHoa:.5}:{})});rai(sc,o,gan[mi]);o=new Khoi();cay(o,0,0,0,4,3.5,{la:m[0],la2:m[1],R:ngau(60+mi),n:3,sl:7,co:1.3,xa:1});rai(sc,o,xaa[mi],{lop:1})});
  // cỏ lau, bụi hoa dại, đá trên triền dốc gần máy quay
  {const k=new Khoi(),l=layLa(k),c=[],h=[],lau=[];for(let i=0;i<(q.nhe?1500:4200);i++){const z=70-R()*130,x=bo(z)+7+R()*46,y=cao(x,z);if(y<2.4||abs(x-duong(z))<3)continue;const u=R();(u<.72?c:u<.86?h:lau).push([x,y-.1,z,u<.72?1+R()*1.1:u<.86?.9+R()*.6:2+R()*1.3])}bui(l,c,R,'#4f7f34','#b9c45a');bui(l,h,R,'#c65ad0','#ffd45a',O.HOA,.05);bui(l,lau,R,'#a98a6a','#fff0d0',O.LAU,.12);
    for(let i=0;i<46;i++){const z=66-R()*110,x=bo(z)+8+R()*30,y=cao(x,z);if(abs(x-duong(z))<4||y<2)continue;k.them(tangDa(.6+R()*1.3,R(),1),loang('#8f8474',.18,.7,'#66704c'),M(x,y,z,R(),R()*6,0),{phang:1})}sc.add(k.luoi(mo({},{c:'da'}),{la:{xuyen:.9}}))}
  // dừa và phượng ven bờ
  {const k=new Khoi();for(const[z,d,h,n]of[[30,11,11,-3],[25,14,12.5,-2.4],[8,10.5,10,-3],[-6,12,12,-2],[44,12,11,-2.6],[-70,11,12,-3],[-78,13,11,-2]]){const x=bo(z)+d;dua(k,x,cao(x,z)-.4,z,h,{ng:n,r:4.2})}for(const[z,d]of[[16,17],[-14,17],[52,16]]){const x=bo(z)+d;phuong(k,x,cao(x,z)-.4,z,6.4,5)}sc.add(k.luoi(mo({},{c:'go'})))}
  // đá ven bờ và bọt sóng
  {const k=new Khoi();for(let i=0;i<300;i++){const z=76-R()*330,x=bo(z)-3.5+R()*8,r=.6+R()*R()*2.9;k.them(tangDa(r,R(),r>1.4?3:2),(v,w)=>tron2(mau('#4b4640'),mau('#a3978a'),clamp(v.y*.45+.25+fbm(v.x,v.z+v.y,3)*.5)),M(x,-.3+max(0,cao(x,z))*.8,z,R(),R()*6,R(),1,.75,1.1))}sc.add(k.luoi(mo({},{c:'da',n:'da'})))}
  {const d=[];for(let z=80;z>-420;z-=2)d.push([bo(z)-11,bo(z)+4.5,z]);sc.add(dv('botSong',d))}
  // bán đảo Sơn Trà, tượng Phật Bà chùa Linh Ứng và phố biển phía chân trời
  {const k=new Khoi(),w=new Khoi();let pr;for(let i=0;i<=60;i++){const u=i/60,x=-620+u*430,p=[x,-760-60*sin(u*3),(8+118*pow(sin(clamp(u*1.05)*PI),1.25))*(.72+.5*fbm(u*9,3))];if(pr)k.tam([pr[0],-2,pr[1]],[p[0],-2,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],'#5f92ac');pr=p}pr=0;for(let i=0;i<=50;i++){const u=i/50,p=[-330+u*520,-1000,18+95*pow(u,1.4)*(.55+.9*fbm(u*7+3,8))];if(pr)k.tam([pr[0],-2,pr[1]],[p[0],-2,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],'#8ab4c8');pr=p}
    for(let i=0;i<60;i++){const x=-215+R()*200,h=6+R()*R()*34;w.hop(x,h/2,-790-R()*60,5+R()*6,h,5,'#dbe6e6')}w.tru(-268,30,-742,2.6,1.2,15,'#ffffff',8);w.them(new T.SphereGeometry(1.6,8,6),'#ffffff',M(-268,46.5,-742));sc.add(k.luoi(sang({side:HAI_MAT}),{bong:false}),w.luoi(sang(),{bong:false}))}
  // thuyền câu và thuyền thúng
  const ty=new Khoi();ty.them(new T.SphereGeometry(1,18,10,0,PI*2,PI/2,PI/2),v=>v.y>-.18?mau('#e6483a'):mau('#2f6fae'),M(0,.75,0,0,0,0,1.25,.95,3.6));ty.hop(0,.78,0,2.1,.1,6.3,'#caa27a');ty.hop(0,1.5,-.9,1.4,1.4,1.9,'#f3efe6');for(const s of[-1,1])ty.hop(s*.71,1.7,-.9,.03,.5,1.2,'#2b4a66');ty.hop(0,2.28,-.9,1.7,.14,2.3,'#2f6fae');ty.thanh(V(0,.8,1.4),V(0,4.2,1.4),.05,'#7a5a40');ty.thanh(V(0,4.1,1.4),V(0,1.1,3.4),.015,'#4a4038',3);ty.thanh(V(0,4.1,1.4),V(0,2.3,-1.6),.015,'#4a4038',3);ty.tam([.02,4,1.4],[.02,3.3,1.4],[.02,3.3,.4],[.02,4,.4],'#e0302a');for(const s of[-1,1])ty.them(new T.SphereGeometry(.13,8,6),'#fff',M(s*.62,.62,3.1));
  const th=new Khoi();th.them(new T.SphereGeometry(1,20,8,0,PI*2,PI/2,PI/2),loang('#8a6238',.2,3),M(0,.52,0,0,0,0,1.05,.62,1.05));th.them(new T.TorusGeometry(1.04,.07,6,24).rotateX(PI/2),'#c79a5a',M(0,.52,0));th.them(new T.CapsuleGeometry(.17,.34,4,8),'#7a4a3a',M(0,.72,0));th.them(new T.SphereGeometry(.11,8,6),'#d9a07a',M(0,1.12,.04));th.them(new T.ConeGeometry(.33,.23,18,1,true),'#f0dda8',M(0,1.27,.03));th.thanh(V(.15,.9,.3),V(.75,-.1,1.1),.025,'#a5744a',4);
  const tg=ty.hinh(),hg=th.hinh();[[-52,-46,.7],[-86,-92,2.2],[-40,-120,1.2],[-120,-190,.4]].forEach(([x,z,r],i)=>{const m=new T.Mesh(tg,mo({side:HAI_MAT}));m.position.set(x,0,z);m.rotation.y=r;m.scale.setScalar(1.25);sc.add(ten(m,'thuyen'+i))});[[-31,18,.6],[-37,8,2.1],[-28,-8,4]].forEach(([x,z,r],i)=>{const m=new T.Mesh(hg,mo({side:HAI_MAT}));m.position.set(x,0,z);m.rotation.y=r;m.scale.setScalar(1.15);sc.add(ten(m,'thuyen'+(4+i)))});
  // đoàn tàu: đầu máy và sáu toa
  for(let i=0;i<7;i++)sc.add(ten((i?toa(i):dauMay()).luoi(bong({specular:'#8a93a8',shininess:60})),'toa'+i));
  // mây vắt ngang lưng đèo, hải âu, nước
  sc.add(dv('suong',[[62,47,-52,96,13,.8],[30,37,-66,110,15,.7],[84,66,-70,90,16,.62],[96,64,-120,150,26,.78],[60,46,-150,120,20,.62],[30,34,-196,130,24,.6],[120,58,-70,110,18,.42],[-20,16,-260,220,30,.5],[70,80,-170,170,34,.55]],{sang:'#ffffff',troi:.012}));
  sc.add(dv('chim',[[-34,27,-8,18,.3,1.5],[-30,30,-14,21,.3,1.35],[-38,25,-4,15,.32,1.4],[-46,34,-40,26,-.24,1.7],[-50,37,-46,28,-.24,1.5],[-26,28,-20,19,.3,1.3]],{mau:'#ffffff'}));
  sc.add(nuoc({sau:'#0b6488',nong:'#36bfc0',song:1.35,guong:.2,lapLanh:'#fff0c4',nang:.9,coSong:.8,keo:.7}));
  const vt=[],L=ngau(9);for(let i=0;i<60;i++){const z=34-pow(L(),.8)*120;vt.push(V(min(bo(z)-13-L()*40,-14-L()*30),.08,z))}vt.sort((a,b)=>b.z-a.z);sc.add(hoaDang(vt,1.25));
  return{sc,mt,khung:{cam:{o:[-66,19,62],n:[14,27,-40],f:46},doc:{o:[-58,20,70],n:[10,35,-40],f:67},ga:[-.17,-.02],gd:.07,lech:.12,bongDong:5}}}
function dongHaiVan(tim){const doan=[0,1,2,3,4,5,6].map(i=>tim('toa'+i)),tn=[0,1,2,3,4,5,6].map(i=>tim('thuyen'+i));let s=2;const dv=()=>doan.forEach((m,i)=>{const z=s-i*14.2-(i?.6:0),x=duong(z),a=duong(z+4.6),b=duong(z-4.6);m.position.set((a+b)/2,RAY+.2,z);m.rotation.y=atan2(a-b,9.2);m.visible=z<95&&z>-164});dv();
  return{chay(t,dt){s+=dt*3.2;if(s>175)s=-172;dv();tn.forEach((m,i)=>{m.position.y=sin(t*.9+i)*.14;m.rotation.z=sin(t*.7+i*2)*(i>3?.09:.045)})}}}
export const DONG={cauRong:dongRong,haiVan:dongHaiVan};
const XANH='#1f56a8',DO='#d8342c',TR='#f3f0e6',DEN='#23262e';
function gam(k,z){for(const s of[-1,1]){k.hop(0,.42,z+s*.95,2.1,.18,.3,DEN);for(const x of[-.55,.55])k.them(new T.CylinderGeometry(.42,.42,.14,14),'#4a4d57',M(x,.42,z+s*.95,0,0,PI/2))}k.hop(0,.62,z,2.2,.26,2.7,DEN)}
function toa(i){const k=new Khoi(),L=13.4;k.hop(0,1.0,0,2.7,.3,L,DEN);k.hop(0,1.55,0,2.75,.9,L,XANH);k.hop(0,2.06,0,2.77,.16,L,DO);k.hop(0,2.75,0,2.75,1.25,L,TR);k.them(new T.CylinderGeometry(1.42,1.42,L,16,1,false,-PI/2,PI).rotateX(-PI/2).rotateZ(0),'#c9ced6',M(0,3.3,0,0,0,0,.97,.5,1));
  for(const s of[-1,1]){for(let j=0;j<8;j++){k.hop(s*1.385,2.75,-4.55+j*1.3,.03,.78,.98,'#27435c');k.hop(s*1.39,2.92,-4.55+j*1.3,.03,.34,.9,'#5f8db0')}for(const e of[-1,1]){k.hop(s*1.385,2.2,e*5.95,.04,1.95,.75,i==3?'#f0b63c':DO);k.hop(s*1.4,2.7,e*5.95,.03,.6,.46,'#27435c')}k.hop(s*1.39,1.55,0,.02,.22,L*.9,'#f0b63c')}
  for(const e of[-1,1]){k.hop(0,2.1,e*(L/2+.2),1.5,2,.5,'#3a3d46')}for(let j=0;j<5;j++)k.hop(0,3.99,-4.4+j*2.2,1,.2,1.1,'#aab0ba');gam(k,4.4);gam(k,-4.4);return k}
function dauMay(){const k=new Khoi(),L=13.2;k.hop(0,1.05,0,2.7,.5,L,DEN);k.hop(0,2.35,-1.2,2.5,2.2,L-3.6,XANH);k.hop(0,3.55,-1.2,2.2,.3,L-3.8,'#d5d9de');k.hop(0,1.72,0,2.74,.5,L-.1,DO);k.hop(0,2.02,0,2.76,.12,L-.1,'#f0b63c');
  // buồng lái vát phía trước (+z)
  const h=new T.Shape();h.moveTo(0,1.3);h.lineTo(3.3,1.3);h.lineTo(3.3,2.45);h.lineTo(2.2,4.0);h.lineTo(0,4.05);const g=new T.ExtrudeGeometry(h,{depth:2.7,bevelEnabled:false}).rotateY(-PI/2).translate(1.35,0,0);k.them(g,v=>v.y>3.9?mau('#d5d9de'):v.y>2.42?mau(TR):mau(XANH),M(0,0,3.3));
  const nk=(x,w)=>{const a=V(x-w/2,2.62,6.51),b=V(x+w/2,2.62,6.51),c=V(x+w/2,3.72,5.73),d=V(x-w/2,3.72,5.73);k.tam(a.toArray(),b.toArray(),c.toArray(),d.toArray(),'#1d3347')};nk(-.63,1.12);nk(.63,1.12);
  k.hop(0,1.72,6.62,2.72,.5,.05,DO);k.hop(0,2.02,6.63,2.72,.12,.05,'#f0b63c');for(const s of[-1,1]){k.them(new T.CylinderGeometry(.19,.19,.1,12),'#fffbe0',M(s*.95,2.27,6.64,PI/2,0,0));k.hop(s*1.36,3.0,4.6,.03,.75,1.1,'#1d3347');k.hop(s*1.36,2.1,3.5,.03,1.5,.6,'#17448a');for(let j=0;j<6;j++)k.hop(s*1.26,2.65,-5.2+j*1.35,.04,.8,.9,'#163f80')}
  k.them(new T.CylinderGeometry(.24,.24,.12,12),'#fffbe0',M(0,3.86,6.0,PI/2.6,0,0));k.hop(0,.62,6.5,2.5,.5,.3,'#d8342c');for(let i=0;i<3;i++){k.them(new T.CylinderGeometry(.55,.55,.18,14),'#8f97a3',M(0,3.76,-1-i*1.8))}const st=new T.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.16:.4;st[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}k.them(new T.ExtrudeGeometry(st,{depth:.05,bevelEnabled:false}),'#ffd23f',M(0,2.24,6.6));gam(k,4.2);gam(k,-4.2);return k}
