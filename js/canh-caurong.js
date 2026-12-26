// Cầu Rồng, Đà Nẵng: năm nhịp thân rồng, phố đêm sông Hàn.
import {T,PI,sin,cos,abs,min,max,pow,floor,hypot,atan2,exp,clamp,mix,smooth,ngau,fbm,V,mau,srgb,tron2,M,Ms,Khoi,loang,mo,bong,sang,troi,nuoc,quang,nang,hoaDang,dat as dv,ten,cay,rai,O,HAI_MAT,denLong,MAU_DEN,bong_} from './nen3d.js';
import {luoiSdf,toKhuat,thuon,nhap} from './nan-khoi.js';
import {xepDoan,dungDoan,diDao,loi} from './nguoi.js';
import {thuyenRong} from './thuyen-rong.js';

/* ---------- Cầu Rồng: dài 666 m, năm nhịp 64+128+200+128+72 m, năm ống thép uốn thành thân rồng, đầu ở bờ đông hướng ra biển. 1 đơn vị = 2 m.
   Góc nhìn: bến thuyền bờ đông, phía nam cầu, ngó lên hướng bắc: phố Bạch Đằng bên trái, cầu Sông Hàn, cầu Thuận Phước và Sơn Trà phía sau ---------- */
const RD=8,TRU=[-148,-116,-52,48,112,148],BEN=loi([171,1.12,147.4],[157,1.12,146.6],[146,1.12,147.2],[131,1.12,149.5]).rong(-.9,1.3),khachBen=()=>xepDoan(31,9,BEN,{co:.5});
export function cauRong(q){
  const sc=new T.Scene(),R=ngau(7),D=RD;
  const mt={sun:V(-.62,.05,-.78).normalize(),fa:srgb('#4d4f9c'),fb:srgb('#ff9560'),fd:.00062,fh:.03,fy:0,sac:{no:.44,nguong:.8,toi:[.004,.002,.04],am:[1.05,1,.96],bh:1.2,tp:1.08,vi:.36}};
  sc.add(troi({dinh:'#101b56',giua:'#4a4aa6',may:'#ff9aa0',mayToi:'#46377f',doMay:.6,sao:.55,matTroi:0,mayCao:1.2}));
  sc.add(nang({troi:'#7f88e6',dat:'#5a3f5c',kt:1.2,nang:'#ffa27a',kn:1.9,tu:[-190,60,-210],den:[60,0,0],bong:170,xa:700,net:q.net,phu:{mau:'#ffd08a',k:1.35,tu:[210,60,240],den:[90,0,0]}}));
  const be=new Khoi(),van=new Khoi(),den=new Khoi(),qs=[],dl=[],x0=-215,x1=235;
  // dầm và mặt cầu rộng 37,5 m
  const bt=loang('#8d8aa2',.05,.12);be.hop(10,D-.35,0,x1-x0,.7,19.2,bt);be.hop(10,D-1.75,0,x1-x0,2.3,10.4,'#4b4a70');
  // sườn chéo đỡ cánh dầm, đèn LED xanh hắt từ dưới lên thành từng vệt
  const led=x=>{let m=0;for(const t of TRU)m=max(m,exp(-(((x-t)/26)**2)));return .22+.78*m};
  for(let x=x0;x<x1;x+=2.6)for(const s of[-1,1]){const A=[x,D-.7,s*9.4],B=[x+2.6,D-.7,s*9.4],C=[x+2.6,D-2.7,s*5.3],E=[x,D-2.7,s*5.3],k=led(x+1.3),to=v=>{const t=clamp((v.y-(D-2.7))/2),u=clamp((v.x-x)/2.6),g=k*(.04+1.1*pow(max(0,1-abs(u-.3-t*.4)*1.9),1.5))*(.35+.8*t);return[.012+.05*g,.018+.17*g,.07+1.05*g]};s>0?den.tam(A,E,C,B,to):den.tam(B,C,E,A,to);be.thanh(V(x,D-.72,s*9.3),V(x,D-2.7,s*5.2),.13,'#55557c',4)}
  for(const s of[-1,1]){be.hop(10,D+.03,s*5.4,x1-x0,.05,7,'#34344c');for(let x=x0;x<x1;x+=6)be.hop(x,D+.07,s*5.4,2.4,.02,.14,'#d9d4e8');
    for(const y of[.35,.62])be.hop(10,D+y,s*9.4,x1-x0,.05,.05,'#cfd0e6');for(let x=x0;x<x1;x+=2)be.hop(x,D+.32,s*9.4,.06,.64,.06,'#cfd0e6');
    for(let x=-206;x<=230;x+=14.5){be.tru(x,D,s*8.8,.08,.05,4.7,'#b7b5cf',6);be.hop(x,D+4.7,s*8.2,.07,.07,1.3,'#b7b5cf');den.hop(x,D+4.62,s*7.7,.5,.09,.22,'#fff0c4');qs.push([x,D+4.5,s*7.7,3.2,'#ffc46e']);dl.push([x,D+4.3,s*7.5,11,'#ffb765',8])}
    for(let x=x0;x<x1;x+=2.6)den.hop(x,D-.36,s*9.63,1.3,.12,.05,'#ffe2a0')}
  // trụ bê tông và cặp sừng cong nâng dầm, mũi rẽ nước vát nhọn hai đầu, chân trụ rọi đèn cam tím
  for(const x of TRU){const lon=abs(x)!=148;be.hop(x,2,0,lon?9:5,5.4,15,loang('#8b8398',.08,.2),0,{ch:1.6});be.hop(x,-.2,0,lon?12:7,1.4,18,loang('#6f6981',.08,.2),0,{ch:2});
    for(const z of[-1,1])be.them(new T.CylinderGeometry(lon?3.2:2.2,lon?3.8:2.6,5.2,3),loang('#7f7890',.08,.2),M(x,1.9,z*(lon?8.4:7.8),0,z>0?0:PI,0));
    if(!lon){be.hop(x,4.9,0,3.4,3,12,bt);continue}
    for(const s of[-1,1])for(const z of[-3.4,3.4]){let p;for(let i=0;i<=9;i++){const t=i/9,a=V(x+s*(2+20*t),4.4+(D-6.6)*pow(t,.55)+.0,z);if(p)be.thanh(p,a,.95-.35*t,v=>{const k=exp(-abs(v.x-x)*.16);return[.16+.75*k,.13+.24*k,.26+.12*k]},9);p=a}}
    for(const z of[-8,8]){dl.push([x-6,1.4,z*1.25,13,'#ff6a2c',16],[x+6,1.4,z*1.25,13,'#ff5a4c',14],[x,2,z*1.5,12,'#8a5cff',12]);qs.push([x+5.4,2.6,z,5,'#ff8a3a'],[x-5.4,2.6,z,5,'#ff7a3a'])}}
  // thân rồng: năm ống thép uốn sóng, chui xuống dưới mặt cầu ở mỗi trụ
  const Y=D,ps=[[-170,Y+.4],[-165,Y+4.6],[-157,Y+5.8],[-148,Y+4.6],[-138,Y+5.2],[-128,Y+3.2],[-116,Y-2],[-105,Y+4],[-94,Y+7.6],[-84,Y+8.7],[-74,Y+7.6],[-63,Y+4],[-52,Y-2],[-38,Y+6],[-20,Y+12.4],[-2,Y+14.6],[16,Y+12.4],[34,Y+6],[48,Y-2],[59,Y+4],[70,Y+7.6],[80,Y+8.7],[90,Y+7.6],[101,Y+4],[112,Y-2],[118,Y+1.6],[125,Y+5.6],[132,Y+8.2],[139,Y+9.2]];
  const cv=new T.CatmullRomCurve3(ps.map(([x,y])=>V(x,y,0)),false,'centripetal'),N=q.nhe?300:520,fr=[];cv.arcLengthDivisions=600;
  for(let i=0;i<=N;i++){const u=i/N,p=cv.getPointAt(u),t=cv.getTangentAt(u);fr.push({p,t,n:V(-t.y,t.x,0),u,w:(.5+.5*smooth(0,.09,u))*1.75})}
  class Lech extends T.Curve{constructor(a){super();this.a=a}getPoint(u,o=V()){const f=u*N,i=min(N-1,floor(f)),k=f-i,A=fr[i],B=fr[i+1],w=mix(A.w,B.w,k);o.lerpVectors(A.p,B.p,k);const c=sin(this.a)*w,s=cos(this.a)*w;return o.set(o.x+mix(A.n.x,B.n.x,k)*c,o.y+mix(A.n.y,B.n.y,k)*c,s)}}
  const vang=mau('#ffc83a'),cam=mau('#e8790f'),GOC=[0,PI/4,PI/2,3*PI/4,PI],ong=(v,w)=>{const k=clamp(.55+w.y*.45);return vang.map((c,i)=>mix(cam[i],c,k))};
  GOC.forEach(a=>van.them(new T.TubeGeometry(new Lech(a),N>>1,.36,q.nhe?5:7),ong));
  // vảy lửa: mảnh thép hình ngọn lửa gắn dọc năm ống, đuôi vảy vểnh ngược về phía đuôi rồng
  const vay=(P,o,t,s,dai,rong,venh)=>{const A=P.clone().addScaledVector(t,dai*.3).addScaledVector(o,.12),B=P.clone().addScaledVector(t,-dai*.25).addScaledVector(s,rong).addScaledVector(o,venh*.25),C=P.clone().addScaledVector(t,-dai*.25).addScaledVector(s,-rong).addScaledVector(o,venh*.25),E=P.clone().addScaledVector(t,-dai*.32).addScaledVector(o,venh*.62),F=P.clone().addScaledVector(t,-dai).addScaledVector(o,venh);
    const m1='#ff9d1c',m2='#ffd34a',G=(a,b,c,m)=>van.tam(a.toArray(),b.toArray(),c.toArray(),c.toArray(),m);G(A,E,B,m1);G(A,C,E,'#ffb12c');G(B,E,F,m2);G(E,C,F,'#ffe07a')},buoc=q.nhe?5:4;
  for(let i=3;i<N-6;i+=buoc){const f=fr[i];if(f.p.y<D-1)continue;GOC.forEach((a,j)=>{const o=V(f.n.x*sin(a),f.n.y*sin(a),cos(a)),P=f.p.clone().addScaledVector(o,f.w+.28),s=V().crossVectors(f.t,o),le=(i/buoc+j)%2?1:.8;if(j==2){const n=f.n,W=(a,b)=>P.clone().addScaledVector(f.t,a).addScaledVector(n,b).toArray(),h=1.35*le;for(const e of[-.07,.07]){const z=x=>[x[0],x[1],x[2]+e];van.tam(z(W(.7,-.1)),z(W(-.3,h*.62)),z(W(-.9,h*.35)),z(W(-1.1,-.1)),'#ffae24');van.tam(z(W(-.3,h*.62)),z(W(-1.9,h)),z(W(-1.9,h)),z(W(-.9,h*.35)),'#ffe07a')}return}vay(P,o,f.t,s,(j==2?2.7:2.2)*le,.78,(j==2?1.3:.72)*le)})
    // đai móng ngựa giữ năm ống, dây treo xuống mặt cầu
    if(i%(buoc*2)==3%(buoc*2)||i%(buoc*2)==3){let p;for(let j=0;j<=6;j++){const a=j/6*PI,A=V(f.p.x+f.n.x*sin(a)*f.w,f.p.y+f.n.y*sin(a)*f.w,cos(a)*f.w);if(p)van.thanh(p,A,.15,'#e98b14',4);p=A}van.thanh(V(f.p.x,f.p.y,f.w),V(f.p.x,f.p.y,-f.w),.13,'#c96c0c',4);
      if(f.p.y>D+2&&f.p.x<108&&f.p.x>-126)for(const s of[-1,1])be.thanh(V(f.p.x,f.p.y,s*f.w*.7),V(f.p.x,D,s*1.5),.07,'#d9cfe8',4)}
    if(i%(buoc*3)==3)qs.push([f.p.x+f.n.x*f.w,f.p.y+f.n.y*f.w,f.w*.6,3.6,'#ff9a22'])}
  // đuôi rồng xòe như cánh sen
  for(let i=0;i<5;i++){const s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(-2.4,1.2,-3.6,3.6,-2.2,6.2);s.bezierCurveTo(-1.5,4.2,-.4,3,.9,2.2);s.bezierCurveTo(1.2,1.2,.6,.4,0,0);van.them(new T.ExtrudeGeometry(s,{depth:.4,bevelEnabled:false}),i%2?'#ffbe2f':'#ff9a14',M(-169.5,Y+1.2,-.2+(i-2)*.7,0,0,.9-i*.38,.85))}
  // đầu rồng
  const dau=dauRong(q),md=M(139,Y+9.4,0,0,0,-.05,1.16);van.gop(dau.k,md);den.gop(dau.s,md);const mat=V(2.05,.95,2.1).applyMatrix4(md);qs.push([mat.x,mat.y,mat.z,2.6,'#fff0c0'],[mat.x,mat.y,-mat.z,2.6,'#fff0c0']);dl.push([139,Y+4,8,14,'#ffb04a',10]);
  be.nuong(dl);const dm=new T.Mesh(dau.g,bong({emissive:'#7a3c00',specular:'#8a6a34',shininess:34}));dm.applyMatrix4(md);dm.castShadow=true;
  sc.add(be.luoi(mo({},{c:'da',ld:1})),van.luoi(bong({side:HAI_MAT,emissive:'#7a3c00',specular:'#ffe9b0',shininess:50})),dm,den.luoi(sang({},{sang:1.5}),{bong:false,nhan:false}));
  // xe chạy trên cầu
  const xe=doanXe();
  const xk=new Khoi();xk.hop(0,.55,0,2.3,.7,1.05,'#5c6188');xk.hop(-.1,1.05,0,1.3,.45,.95,'#2b2d4c');xk.hop(1.17,.5,.35,.06,.18,.22,'#fffbe0');xk.hop(1.17,.5,-.35,.06,.18,.22,'#fffbe0');xk.hop(-1.17,.55,.35,.06,.16,.22,'#ff4a3a');xk.hop(-1.17,.55,-.35,.06,.16,.22,'#ff4a3a');
  const xm=new T.InstancedMesh(xk.hinh(),sang({},{sang:1.2}),xe.length);xm.frustumCulled=false;sc.add(ten(xm,'xe'),ten(quang(xe.flatMap(()=>[[0,0,0,3,'#fff0c0'],[0,0,0,1.8,'#ff3a2a']]),{k:.6}),'xeq'));
  // phố bờ tây và bờ đông: nhà, cửa sổ sáng đèn, biển hiệu
  const nha=new Khoi(),cs=new Khoi(),dat=new Khoi(),mc=[['#ffd98f','#ffc46b','#fff0c8','#ffb85a'],['#ffe9c0','#cfe4ff','#fff6e0','#ffd08a']],o4=(a,b,c,d,m)=>cs.tam(a,b,c,d,m);
  // một tòa nhà: thân + ô cửa ở hai mặt nhìn thấy (mặt nam +z và mặt hướng sông)
  const toa=(x,z,w,h,d,mt_,ty,o={})=>{const s=o.dong?-1:1,y0=1.6;nha.hop(x,y0+h/2,z,w,h,d,loang(mt_,.05,.05));const b=mc[o.b||0],tg=o.tg||2.1,nx=max(2,floor(w/(o.o||2))),nz=max(2,floor(d/(o.o||2))),ny=floor(h/tg)-1,Z=z+d/2+.06,X=x+s*(w/2+.06);
    for(let j=0;j<ny;j++){const y=y0+1.1+j*tg,yy=y+tg*.52;for(let i=0;i<nx;i++)if(R()<ty){const a=x-w/2+(i+.18)*w/nx,c=a+w/nx*.64;o4([a,y,Z],[c,y,Z],[c,yy,Z],[a,yy,Z],b[floor(R()*4)])}for(let i=0;i<nz;i++)if(R()<ty){const a=z-d/2+(i+.18)*d/nz,c=a+d/nz*.64;s>0?o4([X,y,c],[X,y,a],[X,yy,a],[X,yy,c],b[floor(R()*4)]):o4([X,y,a],[X,y,c],[X,yy,c],[X,yy,a],b[floor(R()*4)])}}
    if(o.dinh){cs.hop(x,y0+h+.35,z,w+.3,.5,d+.3,o.dinh);qs.push([x+s*w*.4,y0+h+.6,z+d*.4,w*1.1,o.dinh])}else if(h>30&&R()<.5)qs.push([x,y0+h+1.4,z,3,'#ff4a4a'])};
  dat.hop(-420,-1.6,-560,400,6,1600,loang('#4a4668',.1,.02));dat.hop(-219.4,.8,-560,3,2.6,1600,'#8a80a0');dat.hop(262,-1.6,-690,120,6,1540,loang('#4a4668',.1,.02));dat.hop(201,.8,-690,3,2.6,1540,'#8a80a0');
  const MN=['#6a6496','#7b6c98','#5d6394','#86729a','#565387'];for(let z=170;z>-1250;z-=10+R()*8){const w=9+R()*8,h=7+pow(R(),2)*32,d=9+R()*5;toa(-238-R()*8,z,w,h,d,MN[floor(R()*5)],.5,{b:R()<.3?1:0,dinh:R()<.2?['#ff7a4a','#7fd0ff','#ffd45c','#c98bff'][floor(R()*4)]:0})}
  for(let i=0;i<(q.nhe?70:120);i++){const w=10+R()*9,h=12+R()*R()*52,x=-268-R()*150,z=150-R()*1300;toa(x,z,w,h,w,MN[floor(R()*5)],.32,{o:3,b:R()<.35?1:0,dinh:R()<.12?'#ffcf87':0})}
  // những khối cao dễ nhận ra bên bờ tây
  for(const[x,z,w,h,d,m,ty,b,dn]of[[-262,40,17,58,15,'#3d3a63',.22,0,'#ff5a4a'],[-256,-60,14,44,13,'#7a6a90',.7,0,'#ffe2a0'],[-270,-140,15,56,14,'#5a5a90',.5,1,0],[-250,-196,13,40,13,'#8a7294',.6,0,'#ffb85a'],[-274,-236,16,62,14,'#4f5488',.45,1,'#9fd0ff'],[-256,-392,16,78,15,'#7b5f6c',.86,0,'#ffd27a'],[-280,-470,15,50,15,'#5d6394',.5,1,0],[-262,-560,14,46,14,'#7b6c98',.55,0,'#ff9a5a'],[-300,-300,18,68,16,'#48497c',.4,0,0]])toa(x,z,w,h,d,m,ty,{b,dinh:dn,tg:1.9,o:1.7});
  // Trung tâm Hành chính: tháp cong hình ngọn hải đăng, cao 167 m
  {const X=-264,Z=-330,rr=u=>(9.6+2*sin(u*PI*.9))*(1-.5*pow(u,3.4)),pr=[];for(let i=0;i<=24;i++){const u=i/24;pr.push(new T.Vector2(rr(u),u*81))}nha.them(new T.LatheGeometry(pr,30),v=>{const s=.62+.38*sin(atan2(v.z-Z,v.x-X)*30);return mau('#6f86c8').map(c=>c*s)},M(X,1.6,Z));
   for(let j=1;j<40;j++){const u=j/41,r=rr(u)+.12,y=1.6+u*81;for(let a=0;a<22;a++)if(R()<.72){const g=-PI*.42+a/22*PI*1.05,g2=g+.09;cs.tam([X+cos(g2)*r,y,Z+sin(g2)*r],[X+cos(g)*r,y,Z+sin(g)*r],[X+cos(g)*r,y+1,Z+sin(g)*r],[X+cos(g2)*r,y+1,Z+sin(g2)*r],R()<.7?'#bfe0ff':'#fff0c8')}}for(let i=0;i<12;i++){const a=i/12*6.28;cs.thanh(V(X+cos(a)*5.2,82,Z+sin(a)*5.2),V(X+cos(a)*3,90,Z+sin(a)*3),.18,'#9fe0ff',4)}qs.push([X,87,Z,20,'#8fd0ff'])}
  // bờ đông nhìn về bắc
  for(const[x,z,w,h,d,m,ty,b,dn]of[[238,-170,16,38,14,'#8a7294',.6,0,'#ffcf87'],[226,-300,15,62,14,'#5a5a90',.6,1,'#6fb0ff'],[244,-380,18,44,14,'#7b6c98',.5,0,0],[222,-470,14,34,13,'#6a6496',.6,0,'#ff7a9a'],[232,-590,16,54,15,'#565387',.5,1,'#ffe2a0'],[218,-720,14,40,14,'#7b6c98',.5,0,0],[226,-860,16,48,14,'#5d6394',.5,0,'#ff9a5a']])toa(x,z,w,h,d,m,ty,{b,dinh:dn,dong:1});
  for(let i=0;i<(q.nhe?26:46);i++){const w=9+R()*7;toa(216+R()*60,-110-R()*1000,w,6+R()*20,w,MN[floor(R()*5)],.5,{dong:1})}
  // hàng cây và dây đèn vàng hai bờ
  const ca=new Khoi();cay(ca,0,0,0,5,3.4,{la:'#1f3a3e',la2:'#8a8a4c',xa:1,sl:11,R:ngau(3)});const dsc=[];for(let z=165;z>-900;z-=(z>-500?8:15)){dsc.push(M(-223-R()*3,1.8,z+R()*4,0,R()*6,0,.7+R()*.5));qs.push([-217.6,5,z,z>-300?7:11,'#ffbe62']);if(z<-60){dsc.push(M(206+R()*4,1.8,z,0,R()*6,0,.7+R()*.5));qs.push([201,5,z,8,'#ffbe62'])}}rai(sc,ca,dsc,{bong:false});
  // cầu Sông Hàn: cầu quay dây văng, trụ và dây thắp đèn xanh tím
  {const Z=-620,k=new Khoi();k.hop(-8,6.4,Z,430,1.5,8,'#5b5f96');for(let x=-200;x<200;x+=36)k.hop(x,3,Z,4,6,7,'#6a6da0');for(const s of[-1,1])k.thanh(V(0,7,Z+s*5),V(0,42,Z+s*.8),1.2,'#aab0e8',6,.9);nha.gop(k,M());for(let i=1;i<14;i++)for(const s of[-1,1])cs.thanh(V(0,42-i*.9,Z),V(s*i*7,7.2,Z),.26,i%2?'#4f86ff':'#a06bff',3);for(let x=-205;x<200;x+=8)qs.push([x,8.4,Z+4,5.5,'#ffd08a']);for(let i=0;i<9;i++)qs.push([0,8+i*4.2,Z+2,9,['#5f9aff','#b07cff','#ff8ad0'][i%3]]);qs.push([0,44,Z,16,'#cfe2ff'])}
  // cầu Thuận Phước: cầu treo dây võng nơi cửa biển
  {const Z=-1420,k=new Khoi();k.hop(0,12,Z,760,1.6,9,'#6a6db0');for(const s of[-1,1]){cs.hop(s*101,26,Z,2.6,52,2.6,'#9fa4ff');qs.push([s*101,40,Z,34,'#8f7bff'],[s*101,20,Z,28,'#6f9aff'])}let p;for(let i=0;i<=44;i++){const x=-240+i*480/44,u=abs(x)<=101?(x/101)**2:0,y=abs(x)<=101?17+u*34:51-(abs(x)-101)/139*38,a=V(x,y,Z);if(p)cs.thanh(p,a,.55,'#b9a4ff',3);p=a;if(i%2)qs.push([x,y,Z,8,'#b9a4ff'])}for(let x=-370;x<370;x+=16)qs.push([x,14,Z,10,'#ffd9a0']);nha.gop(k,M())}
  // Sơn Trà và dãy núi Hải Vân ôm lấy vịnh
  const nui=new Khoi();[[1750,250,'#3a3f86',3],[2350,330,'#514f9c',11],[2900,430,'#7360a8',23]].forEach(([r,h,m,l])=>{let pr;const n=q.nhe?70:120,c=mau(m),d=mau('#8a6fae');for(let i=0;i<=n;i++){const a=-PI*.95+i/n*PI*.86,p=[cos(a)*r,sin(a)*r,h*(.08+1.15*pow(fbm(i*11/n+l,l*3,5),1.35)*(.55+.6*smooth(-1.9,-1.1,a)))];if(pr)nui.tam([pr[0],-4,pr[1]],[p[0],-4,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],v=>tron2(d,c,clamp(v.y/90)));pr=p}});
  sc.add(nui.luoi(sang({side:HAI_MAT}),{bong:false}));
  // bến thuyền gỗ phía trước: lan can, đèn lồng, chậu hoa giấy, khách đứng ngắm cầu
  {const ben=new Khoi(),bl=new Khoi(),bs=new Khoi(),ld=[],n=26,P=i=>BEN.di(i/n*BEN.dai,0);for(let i=0;i<n;i++){const a=P(i),b=P(i+1),w=1.75,na=[cos(a[3]),-sin(a[3])],nb=[cos(b[3]),-sin(b[3])],A=s=>[a[0]+na[0]*s*w,1.1,a[2]+na[1]*s*w],B=s=>[b[0]+nb[0]*s*w,1.1,b[2]+nb[1]*s*w];for(let j=0;j<7;j++){const m=(x,y,k)=>x.map((v,t)=>mix(v,y[t],k)),A0=m(A(-1),B(-1),j/7),A1=m(A(1),B(1),j/7),B0=m(A(-1),B(-1),(j+.93)/7),B1=m(A(1),B(1),(j+.93)/7),g=mau('#a27a56').map(c=>c*(.82+R()*.34)),A2=m(A0,A1,.5),B2=m(B0,B1,.5);for(const[p,r,s,t]of[[A0,A2,B2,B0],[A2,A1,B1,B2]]){ben.tam(p,t,s,r,g);ben.tam(r,s,t,p,g)}}
      for(const s of[-1,1]){const u=A(s),v=B(s);ben.tam([u[0],.7,u[2]],[v[0],.7,v[2]],v,u,'#6b4630');ben.tam(u,v,[v[0],.7,v[2]],[u[0],.7,u[2]],'#6b4630');for(const y of[.28,.54])ben.thanh(V(u[0],1.1+y,u[2]),V(v[0],1.1+y,v[2]),y>.4?.035:.018,'#e9dcc4',5);ben.thanh(V(u[0],1.1,u[2]),V(u[0],1.66,u[2]),.03,'#e9dcc4',5);if(i%3==0)ben.tru(u[0],-2,u[2],.16,.16,3.1,'#5d4030',7);
        if(i%5==2){const nx=(s>0?-1:1)*na[0]*.42,nz=(s>0?-1:1)*na[1]*.42;ben.thanh(V(u[0],1.1,u[2]),V(u[0],3.25,u[2]),.04,'#4a3428',5);
          // cột đèn chùm trái tim đỏ đặc trưng của Cầu Tình Yêu bên bờ đông sông Hàn
          if(s<0){for(const[dx,dy,dz,c]of[[-.34,-.28,.16,.19],[.34,-.24,-.16,.19],[0,.06,0,.22],[-.2,.18,.18,.16],[.22,.16,-.18,.16]]){
            const tx=u[0]+dx,ty=3.22+dy,tz=u[2]+dz;ben.thanh(V(u[0],3.05,u[2]),V(tx,ty,tz),.016,'#5a3c32',4);
            bs.them(new T.SphereGeometry(c,9,7),'#ff3b5c',M(tx,ty,tz,0,0,0,1.15,.95,.75));bs.them(new T.ConeGeometry(c*.95,c*1.15,8),'#ff3b5c',M(tx,ty-c*.65,tz,PI,0,0))}
            ld.push([u[0],3.1,u[2],5.2,'#ff5474',3.2]);qs.push([u[0],3.2,u[2],2.2,'#ff4a6e'])}
          else{ben.thanh(V(u[0],3.03,u[2]),V(u[0]+nx,3.03,u[2]+nz),.025,'#4a3428',4);u[0]+=nx;u[2]+=nz;const h=MAU_DEN[(i*3+5)%MAU_DEN.length];denLong(i%5,h,bl,bs,M(u[0],3.02,u[2],0,0,0,.44));ld.push([u[0],2.7,u[2],4.4,h,2.6]);qs.push([u[0],2.72,u[2],1.3,h])}}
        if(i%4==0&&s>0)bong_(ben,u[0],1.5,u[2],.34,{R,t1:mau('#2f5a2c'),t2:mau('#7fa345'),sl:15,co:.95,o:O.LATHUA,hoa:'#ff4fa0',hoa2:'#ff9ad0',tyHoa:.7,oHoa:O.GIAY,lay:.02,loi:false})}}
   // tượng Cá Chép Hóa Rồng bằng đá trắng trên bến bờ đông cạnh Cầu Tình Yêu
   {const cx=173,cz=128,daT=loang('#e9e6ee',.06,.4);ben.hop(cx,1.4,cz,5.4,3,5.4,'#8a8298');ben.hop(cx,3.1,cz,4.2,.5,4.2,'#b7b0c4');
     const cp=new T.CatmullRomCurve3([V(cx,3.5,cz),V(cx-1,5.3,cz-.4),V(cx-.3,7.3,cz+.2),V(cx-1.4,9.1,cz-.2),V(cx-2.4,9.8,cz)]);
     ben.them(new T.TubeGeometry(cp,16,.85,10),daT);ben.them(new T.SphereGeometry(1.1,12,9),daT,M(cx-2.5,10,cz,0,0,0,1.25,.95,.9));
     ben.them(new T.ConeGeometry(1.4,2.4,6),daT,M(cx+.8,4.6,cz+.3,-.4,0,-.7));
     ld.push([cx-2,7.5,cz+3,12,'#fff2d6',10]);qs.push([cx-2.2,9.8,cz,4.5,'#e6efff'])}
   ben.nuong(ld);sc.add(ben.luoi(mo({side:HAI_MAT},{c:'go',ld:1})),bl.luoi(mo(),{bong:false}),bs.luoi(sang({},{sang:1.6}),{bong:false,nhan:false}));dungDoan(sc,khachBen(),{vl:{emissive:'#2a1a18'},bong:{k:.5}})}
  sc.add(nha.luoi(mo({emissive:'#15112e'}),{bong:false}),cs.luoi(sang({side:HAI_MAT},{sang:1.3}),{bong:false,nhan:false}),dat.luoi(mo({},{c:'da'}),{bong:false}));
  sc.add(quang(qs,{k:.4}));
  // vệt đèn loang trên sông: đèn cầu, thân rồng, chân trụ, các tòa nhà
  {const v=[];for(let x=-206;x<=196;x+=14.5)v.push([x,10,12.6,.9,'#ffc06a',.8]);for(let i=8;i<N;i+=q.nhe?14:9){const f=fr[i],h=f.p.y;if(h>D+1)v.push([f.p.x,11,h,2.2,i%2?'#ff9a22':'#ffb93a',.42])}v.push([140,11,20,3.4,'#ffb93a',.9],[146,11,18,2,'#ff8a2a',.6]);
   for(const x of TRU)v.push([x-3,11,5,2.2,'#ff6a3a',.9],[x+3,11,6.5,2.4,'#4a6aff',1.2],[x,12,5,3,'#a04aff',.8]);for(let x=-190;x<190;x+=9)v.push([x,10,7,2,'#2450ff',.55]);
   for(let z=160;z>-560;z-=13)v.push([-216,z,8+R()*22,1.4+R()*2,['#ffbe62','#ffd9a0','#ff8a4a','#7fb0ff','#ff7ab0','#8fe0c0'][floor(R()*6)],.7]);for(const[z,h,m]of[[-330,80,'#8fd0ff'],[-392,78,'#ffc870'],[-236,62,'#9fc4ff'],[-60,44,'#ffcf87'],[40,56,'#ffb070'],[-196,40,'#ffb85a']])v.push([-215,z,h,5,m,.75]);
   for(let i=0;i<17;i++)v.push([i*11-88,-612,10,2.4,i%3?'#ffd08a':'#7f9aff',.8]);v.push([0,-612,44,5,'#9fb0ff',1.3]);for(let z=-120;z>-620;z-=34)v.push([199,z,8+R()*30,2.4,'#ffbe62',.7]);sc.add(dv('vet',v,{k:.6}))}
  // thuyền rồng chở khách dạo sông Hàn, pháo hoa phía xa
  {const tr=thuyenRong(),h=tr.k.hinh(),g2=tr.s.hinh();[[131,104,-1.2,.92],[70,80,1.9,1],[20,-60,1.45,1.2]].forEach(([x,z,ry,k],i)=>{const g=new T.Group(),a=new T.Mesh(h,bong({side:HAI_MAT,specular:'#ffdf9a',shininess:40,emissive:'#24140a'}));g.add(a,new T.Mesh(g2,sang({},{sang:.95})),quang([[0,2.2,2.2,3,'#ffb45a'],[0,2.2,-2,3,'#ffb45a'],[0,2.2,-5.4,2.8,'#ff9a4a']],{k:.26}));g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(k);sc.add(ten(g,'thuyen'+i))})}
  sc.add(ten(dv('phaoHoa',[[-60,96,-250,30,'#ff5a8a','#fff0c0'],[30,118,-280,38,'#ffb52e','#ff6a3a'],[-120,120,-300,34,'#7ad0ff','#ffffff'],[80,92,-240,26,'#c98bff','#ffd0f0'],[-20,134,-310,42,'#ff4a3a','#ffe08a'],[60,124,-290,30,'#7dffb0','#ffffff'],[-90,100,-260,32,'#ffd23f','#ff8a3a']]),'phao'));
  // lửa phun từ miệng rồng
  {const m=V(6.9,-1.1,0).applyMatrix4(md);sc.add(ten(dv('lua',[m.x,m.y,0]),'lua'))}
  sc.add(nuoc({sau:'#0f1a52',nong:'#2c3076',song:.55,guong:.56,lapLanh:'#ff9a6a',nang:.22,keo:3,coSong:1.1}));
  const vt=[],L=ngau(3);let g=0;while(vt.length<60&&g++<5000){const b=.08+L()*.95,d=26+pow(L(),1.2)*74,x=150-sin(b)*d,z=168-cos(b)*d;if(hypot(x-131,z-104)<9||hypot(x-70,z-80)<9||z>143||vt.some(p=>hypot(p.x-x,p.z-z)<2.6))continue;vt.push(V(x,.05,z))}vt.sort((a,b)=>b.z-a.z);sc.add(hoaDang(vt,.85));
  return{sc,mt,khung:{cam:{o:[149,3.5,161.5],n:[98,12.6,46],f:39},doc:{o:[149,3.7,163],n:[117,12.4,56],f:50},ga:[-.09,-.03],gd:.02,lech:.12,thap:2.6}}
}
const doanXe=()=>{const R=ngau(77),xe=[];for(let i=0;i<30;i++)xe.push({x:R()*420-210,s:R()<.5?-1:1,l:R()<.5?3.6:6.8,v:9+R()*6});return xe};
function dongRong(tim){const D=RD,xe=doanXe(),xm=tim('xe'),xq=tim('xeq'),lua=tim('lua'),phao=tim('phao'),tb=[0,1,2].map(i=>tim('thuyen'+i)),kh=diDao(tim,khachBen(),BEN.di);let on=0,het=0,sau=6;return{
    vui(){het=6;phao.no()},
    chay(t,dt){kh(t,dt);tb.forEach((g,i)=>{g.position.y=sin(t*.8+i)*.06;g.rotation.z=sin(t*.6+i)*.012;const g0=g.userData.g??=g.position.clone(),u=sin(t*.03+i*1.9)*7;g.position.x=g0.x+sin(g.rotation.y)*u;g.position.z=g0.z+cos(g.rotation.y)*u});sau-=dt;if(sau<0){sau=26;het=4.2}het-=dt;on+=((het>0?1:0)-on)*min(1,dt*3);lua.visible=on>.01;lua.material.uniforms.k.value=on;
      if(!xq)return;const a=xq.geometry.attributes.position;xe.forEach((e,i)=>{e.x+=e.v*e.s*dt*-1;if(e.x>230)e.x=-210;if(e.x<-210)e.x=230;const z=e.s*e.l,d=e.s>0?PI:0;xm.setMatrixAt(i,Ms(e.x,D+.04,z,0,d,0));a.setXYZ(i*2,e.x-e.s*1.5,D+.62,z);a.setXYZ(i*2+1,e.x+e.s*1.4,D+.62,z)});a.needsUpdate=true;xm.instanceMatrix.needsUpdate=true}}
}
// Đầu rồng: khối sọ nặn từ hàm khoảng cách, bờm là các mảnh thép hình ngọn lửa xếp lớp ngược về sau. Mõm hướng +x, gốc ở gáy.
function dauRong(q){const k=new Khoi(),s=new Khoi(),el=(x,y,z,a,b)=>{const u=(x-a[0])/b[0],v=(y-a[1])/b[1],w=(z-a[2])/b[2];return(hypot(u,v,w)-1)*min(b[0],b[1],b[2])},cat=(a,b,k)=>-nhap(-a,b,k);
  const f=(x,y,z)=>{const w=abs(z);let d=el(x,y,z,[0,.1,0],[3.3,2.5,2.3]);d=nhap(d,thuon(x,y,z*1.0,[1,.2,0],[5.2,.35,0],2,1.25),.9);// sọ, mõm
    d=nhap(d,thuon(x,y,w,[5.7,.95,.55],[5.2,.8,.8],.62,.5),.45);// cánh mũi
    d=nhap(d,thuon(x,y,w,[-.2,1.7,1.35],[3.1,1.55,1.5],.55,.42),.4);// gờ mày
    d=nhap(d,thuon(x,y,w,[1,-.75,2.0],[5.6,-.45,1.05],.5,.4),.4);// môi trên
    d=nhap(d,el(x,y,w,[-.4,-.6,1.9],[1.5,1.3,.8]),.5);// gò má
    d=cat(d,el(x,y,w,[2.05,.85,2.3],[.95,.75,.6]),.22);d=cat(d,el(x,y,w,[6.2,.95,.62],[.42,.3,.28]),.12);// hốc mắt, lỗ mũi
    let h=nhap(thuon(x,y,z,[-1,-1.9,0],[4.9,-2.75,0],1.5,.78),thuon(x,y,z,[4.9,-2.75,0],[5.6,-2.2,0],.7,.42),.4);// hàm dưới há nhẹ
    d=nhap(d,h,.35);d=cat(d,max(abs(y+1.42+.17*(x-1))-.1-.09*(x-1.2),1.2-x,w-2.8)*.8,.14);
    return d+.05*sin(x*3.1)*sin(w*2.6+y*2.2)};
  const g=luoiSdf(f,[-4.2,-4.6,-3.4],[7.4,3.6,3.4],q.nhe?.2:.13),A=mau('#ffc93e'),B=mau('#e8740c');toKhuat(g,f,(x,y,z,n)=>A.map((c,i)=>mix(B[i],c,clamp(.5+n*.5+.12*sin(x*2.2+y*3)))));
  // mảnh lửa: cong chữ S, mũi nhọn vểnh
  const lua=(P,h,o,dai,rong,m,cong=.45)=>{const t=V(...h).normalize(),u=V(...o).normalize(),b=V().crossVectors(t,u).normalize();u.crossVectors(b,t);const n=6,c1=mau(m),c2=mau('#ffe58a'),at=(i,e)=>{const v=i/n,w=rong*(v<.3?.55+v*1.5:1)*pow(1-v,.75)*(1+.18*sin(v*9)),c=cong*dai*(v*v*.9-.22*sin(v*PI));return V(...P).addScaledVector(t,v*dai).addScaledVector(u,c+(e?0:.16*rong)).addScaledVector(b,e*w)};
    for(let i=0;i<n;i++)for(const e of[-1,1]){const a=at(i,0),c=at(i+1,0),d=at(i,e),f_=at(i+1,e),m_=tron2(c1,c2,(i+.5)/n*.9);k.tam(a.toArray(),c.toArray(),f_.toArray(),d.toArray(),e>0?m_:m_.map(x=>x*.86))}};
  const R=ngau(19);// bờm quanh cổ: năm vòng, vòng sau dài hơn
  for(let v=0;v<5;v++){const n=9,x=-.2-v*1.1,r=2.2+.1*v;for(let i=0;i<n;i++){const a=-.62+(i+.5*(v%2))/(n-1)*(PI+1.24),y=sin(a),z=cos(a);lua([x,y*r*.95+.05-v*.16,z*r*.92],[-1,y*.34-.16*v*.3,z*.34],[0,y,z],(2.5+v*.36)*(.85+R()*.3)*(1+.25*max(0,y)),1.02,['#ff9d1c','#ffb52a','#f5860f'][(i+v)%3],.32)}}
  // mào trán, lông mày, râu cằm, sừng
  for(const z of[-1,1]){lua([2.6,1.9,z*1.45],[-1,.62,z*.12],[0,.35,z],3.1,.85,'#ffc23a',.5);lua([1.2,2.1,z*.9],[-1,.8,z*.1],[0,.35,z],3.4,.9,'#ffae22',.42);lua([5.3,1.35,z*.5],[-1,.75,z*.1],[0,.35,z],1.7,.6,'#ffc93e',.6);
    for(let i=0;i<4;i++)lua([3.6-i*1.35,-3.1+i*.1,z*.55],[-.9,-.62,z*.2],[0,-.3,z],1.6+i*.3,.62,'#ffb52a',.3);
    const h=new T.CatmullRomCurve3([V(-.2,2,z*1.1),V(-1.8,3.2,z*1.5),V(-3.6,3.9,z*1.9),V(-5.2,4.9,z*2)]);k.them(new T.TubeGeometry(h,12,.26,6),'#ffe08a');k.thanh(V(-3.2,3.75,z*1.8),V(-3.4,5,z*2.2),.2,'#ffe08a',5,.06);
    const r=new T.CatmullRomCurve3([V(5.4,-.1,z*1.1),V(6.3,-.9,z*2),V(5.6,-2.4,z*2.7),V(6.2,-3.9,z*2.9),V(5.3,-5,z*2.6)]);k.them(new T.TubeGeometry(r,16,.09,5),'#ffe08a');
    // mắt hình trái tim, ngoài đời cũng vậy
    const t=new T.Shape();t.moveTo(0,-1.05);t.bezierCurveTo(-1.7,.2,-1.15,1.35,-.45,1.2);t.bezierCurveTo(-.15,1.12,0,.85,0,.7);t.bezierCurveTo(0,.85,.15,1.12,.45,1.2);t.bezierCurveTo(1.15,1.35,1.7,.2,0,-1.05);s.them(new T.ExtrudeGeometry(t,{depth:.2,bevelEnabled:false}),'#fff3cf',M(2.05,.86,z*2.02,0,z>0?.12:PI-.12,0,.5));
    for(let i=0;i<6;i++)k.them(new T.ConeGeometry(.13,i==5?.75:.42,5),'#fff8e6',M(2.3+i*.62,-1.12+i*.02,z*(1.62-i*.12),PI,0,0));for(let i=0;i<5;i++)k.them(new T.ConeGeometry(.12,i==4?.7:.38,5),'#fff8e6',M(2.5+i*.6,-2.02-i*.05,z*(1.2-i*.12)))}
  return{k,s,g}}
export const DONG={cauRong:dongRong};
