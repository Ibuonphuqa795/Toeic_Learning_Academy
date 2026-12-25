// Ba cảnh Đà Nẵng: Cầu Rồng, Cầu Vàng, đèo Hải Vân.
import {T,PI,sin,cos,abs,min,max,sqrt,pow,floor,hypot,atan2,exp,clamp,mix,smooth,ngau,nhieu,fbm,V,mau,srgb,tron2,M,Khoi,loang,mo,bong,sang,troi,nuoc,quang,nang,hoaDang,dat as dv,ten,aoDai,tangDa,cay,phuong,dua,thong,bui,layLa,rai,mai,O,mauDinh,HAI_MAT,denLong,MAU_DEN,bong_} from './nen3d.js';
import {thuyenRong} from './canh-hue.js';
import {xepDoan,dungDoan,diDao,loi} from './nguoi.js';

/* ---------- Cầu Rồng: dài 666 m, năm nhịp 64+128+200+128+72 m, năm ống thép uốn thành thân rồng, đầu ở bờ đông hướng ra biển. 1 đơn vị = 2 m.
   Góc nhìn: bến thuyền bờ đông, phía nam cầu, ngó lên hướng bắc: phố Bạch Đằng bên trái, cầu Sông Hàn, cầu Thuận Phước và Sơn Trà phía sau ---------- */
const RD=8,TRU=[-148,-116,-52,48,112,148],BEN=loi([171,1.12,147.4],[157,1.12,146.6],[146,1.12,147.2],[131,1.12,149.5]),khachBen=()=>xepDoan(31,9,BEN.dai,{co:.5,lan:.55});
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
  // trụ bê tông và cặp sừng cong nâng dầm, chân trụ rọi đèn cam tím
  for(const x of TRU){const lon=abs(x)!=148;be.hop(x,2,0,lon?9:5,5.4,15,loang('#8b8398',.08,.2),0,{ch:1.6});be.hop(x,-.2,0,lon?12:7,1.4,18,loang('#6f6981',.08,.2),0,{ch:2});if(!lon){be.hop(x,4.9,0,3.4,3,12,bt);continue}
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
        if(i%5==2){const nx=(s>0?-1:1)*na[0]*.42,nz=(s>0?-1:1)*na[1]*.42;ben.thanh(V(u[0],1.1,u[2]),V(u[0],3.05,u[2]),.035,'#4a3428',5);ben.thanh(V(u[0],3.03,u[2]),V(u[0]+nx,3.03,u[2]+nz),.025,'#4a3428',4);u[0]+=nx;u[2]+=nz;const h=MAU_DEN[(i*3+(s>0?5:0))%MAU_DEN.length];denLong(i%5,h,bl,bs,M(u[0],3.02,u[2],0,0,0,.44));ld.push([u[0],2.7,u[2],4.4,h,2.6]);qs.push([u[0],2.72,u[2],1.3,h])}
        if(i%4==0&&s>0)bong_(ben,u[0],1.5,u[2],.34,{R,t1:mau('#2f5a2c'),t2:mau('#7fa345'),sl:15,co:.95,o:O.LATHUA,hoa:'#ff4fa0',hoa2:'#ff9ad0',tyHoa:.7,oHoa:O.GIAY,lay:.02,loi:false})}}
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
      if(!xq)return;const a=xq.geometry.attributes.position;xe.forEach((e,i)=>{e.x+=e.v*e.s*dt*-1;if(e.x>230)e.x=-210;if(e.x<-210)e.x=230;const z=e.s*e.l,d=e.s>0?PI:0;xm.setMatrixAt(i,M(e.x,D+.04,z,0,d,0));a.setXYZ(i*2,e.x-e.s*1.5,D+.62,z);a.setXYZ(i*2+1,e.x+e.s*1.4,D+.62,z)});a.needsUpdate=true;xm.instanceMatrix.needsUpdate=true}}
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

/* ---------- Cầu Vàng: dài khoảng 150 m, 8 nhịp, hai bàn tay đá, cao khoảng 1.400 m trên núi Bà Nà. 1 đơn vị = 1 m ---------- */
// Tim cầu: cung cong ôm sườn núi, tâm cung nằm phía sườn; u 0..1 dọc cầu
const VR=78,VX=62,VZ=-46,VG0=2.02,VG1=4.12,VL=VR*(VG1-VG0),VW=2.6,timV=u=>{const a=mix(VG0,VG1,u);return V(VX+cos(a)*VR,0,VZ+sin(a)*VR)},huV=u=>{const a=mix(VG0,VG1,u);return V(cos(a),0,sin(a))};
const khachVang=()=>xepDoan(23,15,VL,{lan:1.7});
export function cauVang(q){
  const sc=new T.Scene(),R=ngau(11),tim=timV,hu=huV,RR=VR,CX=VX,CZ=VZ,W=VW,L=VL;
  const mt={sun:V(-.50,.150,-.86).normalize(),fa:srgb('#e9b9b4'),fb:srgb('#ffb47c'),fd:.0021,fh:.55,fy:-34,sac:{no:.30,nguong:.94,xa:150,tia:.30,toi:[.016,.004,.018],am:[1.05,1.0,.93],bh:1.14,tp:1.08,vi:.2}};
  sc.add(troi({dinh:'#4f7fd8',giua:'#a9b2ea',may:'#fff0d6',mayToi:'#d99bb4',doMay:.53,matTroi:.00055,mauMatTroi:'#fff3cc',mayCao:1.1}));
  sc.add(nang({troi:'#c9d8ff',dat:'#9a7a52',kt:1.45,nang:'#ffdca8',kn:2.9,tu:[-36,52,52],den:[0,0,-22],bong:78,xa:230,net:q.net,nb:.12,phu:{mau:'#ffb060',k:1.9,tu:[-50,20,-86],den:[0,0,0]}}));
  const cau=new Khoi(),go=new Khoi(),hoa=new Khoi(),tru=new Khoi(),hl=layLa(hoa),N=q.nhe?90:150;
  const vang=v=>{const k=.86+.2*nhieu(v.x*2,v.z*2+v.y*5);return[1*k,.60*k,.12*k]},P=(p,h,r,y)=>[p.x+h.x*r,y,p.z+h.z*r],VP=(...a)=>V(...P(...a));
  for(let i=0;i<N;i++){const a=tim(i/N),b=tim((i+1)/N),ha=hu(i/N),hb=hu((i+1)/N);
    // mặt cầu lát gỗ sẫm, hai dải mép sáng hơn
    for(const[r0,r1,m]of[[-W,-1.5,'#9c7148'],[-1.5,1.5,i%2?'#6f523a':'#7b5b40'],[1.5,W,'#9c7148']])go.tam(P(b,hb,r0,0),P(b,hb,r1,0),P(a,ha,r1,0),P(a,ha,r0,0),m);
    for(const s of[-1,1]){const r0=s*(W+.05),r1=s*(W+.95),f=(A,B,C,D,m)=>s>0?cau.tam(A,B,C,D,m):cau.tam(D,C,B,A,m);
      f(P(b,hb,r0,.22),P(b,hb,r1,.22),P(a,ha,r1,.22),P(a,ha,r0,.22),'#6b4a2a');f(P(a,ha,r1,.35),P(b,hb,r1,.35),P(b,hb,r1,-.75),P(a,ha,r1,-.75),vang);f(P(a,ha,r1,-.75),P(b,hb,r1,-.75),P(b,hb,s*W*.55,-1.5),P(a,ha,s*W*.55,-1.5),'#c98418');f(P(b,hb,r0,.22),P(a,ha,r0,.22),P(a,ha,r0,0),P(b,hb,r0,0),vang)}
    cau.tam(P(a,ha,W*.55,-1.5),P(b,hb,W*.55,-1.5),P(b,hb,-W*.55,-1.5),P(a,ha,-W*.55,-1.5),'#a66c14');
    for(const s of[-1,1]){for(const y of[.5,.8,1.14])cau.thanh(VP(a,ha,s*W,y),VP(b,hb,s*W,y),y>1?.07:.026,vang,y>1?6:4);
      if(i%2==0)cau.thanh(VP(a,ha,s*W,.1),VP(a,ha,s*W,1.14),.05,vang,5);else if(!q.nhe)cau.thanh(VP(a,ha,s*W,.1),VP(a,ha,s*W,1.1),.022,vang,4);
      for(let j=0;j<(q.nhe?5:11);j++){const u=(i+R())/N,p=tim(u),hh=hu(u),r=s*(W+.2+R()*.65);const mh=['#8d5bd0','#b07cf0','#7a49bd','#d7a6ff','#4f7a3a','#e58ad8','#fff0a8'][floor(R()*7)];hl.tam(p.x+hh.x*r,.32+R()*.3,p.z+hh.z*r,hh.x*s*.4,.9,hh.z*s*.4,mau(mh).map(c=>c*(.75+R()*.5)),mh=='#4f7a3a'?O.LATHUA:O.HOA,.36+R()*.28,R()*6,.03)}}}
  // trụ thép: thân thẳng, bốn cành xòe đỡ dầm như thân cây
  for(let i=1;i<8;i++){const p=tim(i/8),h=hu(i/8),t=V(-h.z,0,h.x),g='#6f6a44';tru.tru(p.x,-40,p.z,.62,.5,34,g,12);tru.tru(p.x,-6.4,p.z,.72,.72,.5,'#8a834f',12);for(const a of[-1,1])for(const b of[-1,1])tru.thanh(V(p.x,-6.1,p.z),V(p.x+h.x*a*1.3+t.x*b*2.9,-1.5,p.z+h.z*a*1.3+t.z*b*2.9),.24,g,8,.17)}
  sc.add(cau.luoi(bong({specular:'#fff0b8',shininess:90,emissive:'#4a2600'})),go.luoi(mo({},{c:'go'})),hoa.luoi(mo(),{bong:false,la:{xuyen:.6}}),tru.luoi(bong({specular:'#6a6440',shininess:30})));
  // hai bàn tay ngửa đỡ cầu, soi gương nhau: ngón cái phía sườn núi, bốn ngón xòe ra thung lũng
  const tay=banTay(q.nhe?.44:.29),tm=mo({},{c:'tay',n:'da'}),dat=(u,lat,k)=>{const p=tim(u),h=hu(u),m=new T.Mesh(tay,tm);m.position.set(p.x,-.15,p.z);m.rotation.set(0,atan2(h.x,h.z),0);m.scale.set(lat*k,k,k);m.castShadow=m.receiveShadow=true;sc.add(m)};
  dat(.262,1,1.06);dat(.665,-1,1.12);
  // sườn núi phía trong, thung lũng phía ngoài
  const dau=[tim(1.02),tim(-.03)],cao=(x,z)=>{const d=hypot(x-CX,z-CZ),v=d-RR,n=fbm(x*.045+3,z*.045,5)-.48;let h=v<0?mix(-11.5,24,smooth(0,-66,v))+n*9:mix(-11.5,-74,smooth(0,64,v))+n*(9+min(16,v*.4));for(const p of dau)h=mix(h,-.9+n*2,exp(-(((x-p.x)**2+(z-p.z)**2)/420)));for(const u of[.262,.665]){const p=tim(u),w=hu(u),c=p.x-w.x*19,e=p.z-w.z*19;h=mix(h,-10.6,exp(-(((x-c)**2+(z-e)**2)/60)))}return h};
  const nui=new Khoi(),G=q.nhe?58:86,B=330/G,at=(a,b)=>[a,cao(a,b),b];for(let i=0;i<G;i++)for(let j=0;j<G;j++){const x=-130+i*B,z=-215+j*B;nui.tam(at(x,z),at(x,z+B),at(x+B,z+B),at(x+B,z),loang('#4d6b35',.16,.09,'#a59a4a'))}
  sc.add(nui.luoi(mo({},{c:'co',n:'co'})));
  // tảng đá đỡ cổ tay
  const da=new Khoi();for(const u of[.262,.665]){const p=tim(u),w=hu(u),t=V(-w.z,0,w.x);for(let i=0;i<13;i++){const a=(R()-.5)*15,b=13+R()*13,r=1.5+R()*2.3,x=p.x-w.x*b+t.x*a,z=p.z-w.z*b+t.z*a;da.them(tangDa(r,i+u*9,2),'#ffffff',M(x,cao(x,z)+r*.25,z,R(),R()*6,R()))}}sc.add(da.luoi(mo({},{c:'tay',n:'da'})));
  // rừng: tán tròn, thông, điểm vài cây hoa; không che lối nhìn dọc cầu
  const mc=[['#2f5a30','#9bb04e'],['#466f35','#c9b757'],['#28503c','#7da058']],xaCau=(x,z)=>abs(hypot(x-CX,z-CZ)-RR);
  for(const xaXa of[0,1])mc.forEach((m,mi)=>{const o=new Khoi();mi==2?thong(o,0,0,0,9,{la:'#1f4a36',la2:'#8fa75c',R:ngau(5),n:xaXa?5:6,sl:xaXa?6:13,...(xaXa?{co:1.5}:{})}):cay(o,0,0,0,7,3.2,{la:m[0],la2:m[1],R:ngau(m[0].length+mi*9),n:xaXa?4:5,sl:xaXa?10:15,co:xaXa?1.35:1.05,xa:xaXa});const ds=[];
    for(let i=0,g=0;i<(xaXa?(q.nhe?150:330):(q.nhe?55:85))&&g<9000;g++){const x=-96+R()*270,z=-200+R()*290,d=xaCau(x,z),y=cao(x,z);if(y<-58||d<6||x-z*.2>112||hypot(x-20,z-24)<52==!!xaXa)continue;let s=.62+R()*.8;const trong=hypot(x-CX,z-CZ)<RR;if(d<(trong?30:16))s=min(s,((trong?mix(-2.6,3,smooth(12,30,d)):-1.6)-y)/7.6);if(s<.45||[.262,.665].some(u=>{const p=tim(u),w=hu(u);return hypot(x-p.x+w.x*14,z-p.z+w.z*14)<13})||hypot(x-dau[1].x,z-dau[1].z)<13||z>40)continue;ds.push(M(x,y-.8,z,0,R()*6,0,s));i++}rai(sc,o,ds)});
  // bụi hoa cúc tím, vàng ven sườn
  {const k=new Khoi(),l=layLa(k);for(let i=0;i<(q.nhe?260:620);i++){const u=.05+R()*.92,p=tim(u),w=hu(u),r=7+pow(R(),.7)*15,x=p.x-w.x*r,z=p.z-w.z*r,y=cao(x,z);if(y>-1)continue;const m=['#a874e8','#8a55cf','#ffd45c','#f3a0d0','#5f8a3c'][floor(R()*5)];l.tam(x,y+.45,z,0,1,0,mau(m).map(c=>c*(.8+R()*.4)),m=='#5f8a3c'?O.CO:O.HOA,1+R()*.9,R()*6,.04)}sc.add(k.luoi(mo(),{bong:false,la:{xuyen:.5}}))}
  // núi xa nhiều lớp
  const xa=new Khoi();[[250,'#7c8a5c',30,-52],[390,'#b0926c',58,-46],[590,'#cf9f7e',96,-40],[860,'#e2b392',150,-40]].forEach(([r,m,h,y0],l)=>{let pr;const n=q.nhe?70:120,mN=mau(m),suongN=tron2(mN,mau('#ffe2c4'),.62);for(let i=0;i<=n;i++){const a=-PI*1.06+i/n*PI*1.16,p=[cos(a)*r,sin(a)*r-20,y0+h*(.2+1.25*fbm(i*13/n+l*7,l*5+1,5))];if(pr)xa.tam([pr[0],-120,pr[1]],[p[0],-120,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],v=>tron2(suongN,mN,smooth(y0-8,y0+h*.75,v.y)));pr=p}});
  sc.add(xa.luoi(sang({side:HAI_MAT}),{bong:false}));
  // biển mây dưới thung lũng, sương vắt ngang sườn, chim liệng, cánh hoa bay
  for(const[y,o,s,p]of[[-46,.94,.010,0],[-38,.72,.015,40]])sc.add(dv('bienMay',{y,dam:o,co:s,lech:p,sang:'#fff6ea',toi:'#c9a2c4'}));
  sc.add(dv('suong',[[-52,-20,-40,90,20,.5],[-70,-16,-110,150,26,.55],[10,-14,-130,110,20,.4],[-30,-26,20,70,18,.45]],{sang:'#fff0d8'}));
  sc.add(dv('chim',[[-34,20,-60,18,.2,1.1],[-32,21.5,-62,19,.2,1],[-35,22,-58,17,.2,1],[-60,30,-120,28,-.14,1.4],[-57,31,-118,30,-.14,1.3]],{mau:'#fffaf0'}));
  sc.add(dv('canhRoi',{n:q.nhe?40:90,tam:[8,4,4],rong:[44,14,44],mau:['#b07cf0','#e6b8ff','#ffd0ea','#ffe9b0'],co:.11,gio:[.9,-.22,.3]}));
  dungDoan(sc,khachVang(),{bong:{huong:[36,-60],dai:1.1,k:.45}});
  const vt=[];for(let i=0;i<60;i++){const u=.03+(i>>1)/30*.86,s=i%2?1:-1,p=tim(u),h=hu(u);vt.push(V(p.x+h.x*s*W,1.2,p.z+h.z*s*W))}sc.add(hoaDang(vt,.34,false));
  return{sc,mt,khung:{cam:{o:[23.5,8.6,27.5],n:[-10.5,1.2,-31],f:46},doc:{o:[25,9.4,31],n:[-7,2,-22],f:62},ga:[-.27,0],gd:0,lech:.27,thap:6}}
}
function dongVang(tim){const d=khachVang(),b=diDao(tim,d,(u,r)=>{const a=VG0+u/VR,R=VR+r;return[VX+cos(a)*R,.03,VZ+sin(a)*R,atan2(-sin(a),cos(a))]});return{chay:b}}
// Lưới bề mặt từ hàm khoảng cách (surface nets). Khối nào ở xa bề mặt thì bỏ qua cho nhanh.
function luoiSdf(f,lo,hi,s){const K=4,nx=Math.ceil((hi[0]-lo[0])/s),ny=Math.ceil((hi[1]-lo[1])/s),nz=Math.ceil((hi[2]-lo[2])/s),X=nx+1,Y=ny+1,Z=nz+1,D=new Float32Array(X*Y*Z),id=(i,j,k)=>i+X*(j+Y*k),ng=s*K*1.35+.4;
  for(let c=0;c<Z;c+=K)for(let b=0;b<Y;b+=K)for(let a=0;a<X;a+=K){const d=f(lo[0]+(a+1.5)*s,lo[1]+(b+1.5)*s,lo[2]+(c+1.5)*s),xa=abs(d)>ng;for(let k=c;k<min(Z,c+K);k++)for(let j=b;j<min(Y,b+K);j++)for(let i=a;i<min(X,a+K);i++)D[id(i,j,k)]=xa?d:f(lo[0]+i*s,lo[1]+j*s,lo[2]+k*s)}
  const vi=new Int32Array(X*Y*Z).fill(-1),p=[],ix=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const d=[];let n=0;for(let c=0;c<8;c++){const v=D[id(i+(c&1),j+(c>>1&1),k+(c>>2))];d.push(v);if(v<0)n++}if(!n||n==8)continue;
    let x=0,y=0,z=0,m=0;for(const[a,b]of E)if(d[a]<0!=d[b]<0){const t=d[a]/(d[a]-d[b]);x+=mix(a&1,b&1,t);y+=mix(a>>1&1,b>>1&1,t);z+=mix(a>>2,b>>2,t);m++}vi[id(i,j,k)]=p.length/3;p.push(lo[0]+(i+x/m)*s,lo[1]+(j+y/m)*s,lo[2]+(k+z/m)*s)}
  const qd=(a,b,c,d,f)=>f?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c);
  for(let k=1;k<nz;k++)for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const a=D[id(i,j,k)]<0;if(a!=D[id(i+1,j,k)]<0)qd(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],a);if(a!=D[id(i,j+1,k)]<0)qd(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],a);if(a!=D[id(i,j,k+1)]<0)qd(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],a)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}
// Tô màu theo độ khuất: chỗ kẽ hẹp thì tối lại, đo ngay bằng hàm khoảng cách. to(x,y,z,n) trả màu gốc
function toKhuat(g,f,to){const a=g.attributes.position,n=g.attributes.normal,c=[];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),u=n.getX(i),v=n.getY(i),w=n.getZ(i);let k=0;for(const[h,t]of[[.5,.45],[1.4,.33],[3,.22]])k+=t*clamp(f(x+u*h,y+v*h,z+w*h)/h);c.push(...to(x,y,z,v).map(q=>q*(.3+.7*k)))}g.setAttribute('color',mauDinh(c));return g}
// Đoạn thuôn hai đầu tròn; nhập mềm hai khối
const thuon=(x,y,z,a,b,r1,r2)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return hypot(px-bx*t,py-by*t,pz-bz*t)-mix(r1,r2,t)},nhap=(a,b,k)=>{const h=clamp(.5+.5*(b-a)/k);return mix(b,a,h)-k*h*(1-h)};
// Bàn tay ngửa nâng mặt cầu. Gốc ở mặt cầu, x dọc cầu (+x phía ngón cái), +z phía thung lũng nơi bốn ngón vươn lên, −z phía sườn núi nơi cổ tay tựa vào đá.
function banTay(s){
  const NG=[// khớp bàn, khớp giữa, khớp ngọn, đầu ngón; bán kính bốn chỗ: trỏ, giữa, áp út, út
    [[4.9,-3.7,5.0],[5.9,1.7,6.7],[6.6,5.5,8.0],[6.9,8.2,8.5],1.5,1.36,1.26,1.06],[[1.6,-3.7,5.5],[1.9,2.3,7.3],[2.2,6.9,8.6],[2.3,10.0,8.9],1.55,1.42,1.3,1.1],
    [[-1.7,-3.8,5.3],[-2.2,1.9,7.0],[-2.6,6.1,8.3],[-2.8,8.9,8.7],1.48,1.35,1.23,1.03],[[-4.8,-4.1,4.6],[-6.0,.5,6.1],[-7.0,3.7,7.3],[-7.5,6.0,7.8],1.28,1.14,1.04,.86]],
   CAI=[[4.0,-6.4,-4.6],[6.3,-3.3,-6.6],[7.2,1.7,-6.9],[6.7,5.7,-6.1],2.35,1.92,1.62,1.2],CO=[-.3,-8.6,-8.2],TAY=[-.8,-11.6,-15.5],SAU=[-1.2,-15.5,-23];
  const ngon=([a,b,c,d,r0,r1,r2,r3],x,y,z)=>{let e=nhap(nhap(thuon(x,y,z,a,b,r0,r1),thuon(x,y,z,b,c,r1*1.03,r2),.35),thuon(x,y,z,c,d,r2*1.03,r3),.3);
    // ngấn đốt tay
    if(e<1.2)for(const[p,q]of[[b,a],[c,b]]){const l=hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),t=((x-p[0])*(p[0]-q[0])+(y-p[1])*(p[1]-q[1])+(z-p[2])*(p[2]-q[2]))/l;e+=.13*exp(-((t/.26)**2))}return e};
  const f=(x,y,z)=>{let d=nhap(thuon(x,y,z,SAU,TAY,4.6,3.5),thuon(x,y,z,TAY,CO,3.4,3.1),1.6);
    for(const g of NG)d=nhap(d,thuon(x,y,z,CO,g[0],2.5,1.72),1.5);
    d=nhap(d,thuon(x,y,z,CO,CAI[0],2.9,2.5),1.6);d=nhap(d,thuon(x,y,z,[-3.4,-7.6,-5.4],[-4.9,-5.4,1.6],2.3,1.8),1.4);
    let m=1e9;for(const g of NG)m=min(m,ngon(g,x,y,z));d=nhap(d,m,.8);d=nhap(d,ngon(CAI,x,y,z),1.3);
    return d+(fbm(x*.42+z*.31+9,y*.42+z*.25,3)-.45)*.42};
  const g=luoiSdf(f,[-10.5,-20,-27],[10.5,12.2,11.5],s);return toKhuat(g,f,()=>[1,1,1])}

/* ---------- Đèo Hải Vân: tàu di sản men vách núi, biển phía đông, mây vắt ngang Hải Vân Quan, xa xa là vịnh Đà Nẵng và Sơn Trà ---------- */
const RAY=15,bo=z=>14*sin(z*.021+.6)+9*sin(z*.047+2)+(z<-150?(-150-z)*.16:0)-6,duong=z=>bo(z)*.72+17+3*sin(z*.03),khe=z=>exp(-(((z+38)/15)**2));// đường bờ, tim ray, khe suối có cầu vòm đá
// núi: sườn dốc từ mép biển, hai ngọn hai bên yên ngựa nơi đặt Hải Vân Quan, sống núi và khe suối chạy xuống biển
const ngon=(x,z,a,b,r,s)=>exp(-(((x-a)/r)**2+((z-b)/s)**2)),YEN=[93,-94];
const cao0=(x,z)=>{const d=x-bo(z);if(d<0)return -3+d*.5;const v=min(1,d/9);let h=v*v*(3-2*v)*8+44*(1-exp(-max(0,d-4)/50));const xa=smooth(16,78,d)*(1-.75*ngon(x,z,YEN[0],YEN[1],20,18));
  h+=50*ngon(x,z,150,-50,54,50)+80*ngon(x,z,78,-272,72,86)+44*ngon(x,z,262,-70,80,70)+15*ngon(x,z,YEN[0],YEN[1],26,24);const sn=1-abs(2*fbm(x*.013+z*.021+5,z*.017-x*.007+2,4)-1);h+=(sn-.62)*62*xa+(fbm(x*.03+2,z*.03+4,5)-.42)*min(d,60)*.5;return h*(1-.72*khe(z)*exp(-max(0,d-20)/42))};
const caoG=(x,z)=>{const c=duong(z),d=x-c,h=cao0(x,z),k=khe(z);if(abs(d)<14&&z>-155){const nn=RAY-1-10.5*smooth(.1,.62,k);return d>0?mix(nn,h,smooth(3.2,13,d)):mix(nn,min(h,nn),smooth(3,9,-d))}return h};
const huong=z=>atan2(duong(z-.5)-duong(z+.5),-1);
// đường đèo quanh co lên yên ngựa: 170 đoạn, độ dốc được làm đều rồi cắt vào sườn núi
const DEO=[[112,46],[66,22],[38,-14],[33,-46],[50,-60],[64,-40],[82,-34],[90,-54],[76,-74],YEN];let DD;
const deoP=()=>DD??=(()=>{const c=new T.CatmullRomCurve3(DEO.map(([x,z])=>V(x,0,z))),n=170;c.arcLengthDivisions=600;const p=[];for(let i=0;i<=n;i++){const q=c.getPointAt(i/n);q.y=caoG(q.x,q.z);p.push(q)}for(let l=0;l<60;l++){const y=p.map(q=>q.y);for(let i=1;i<n;i++)p[i].y=(y[i-1]+2*y[i]+y[i+1])/4}p.dai=c.getLength();return p})();
const cao=(x,z)=>{const h=caoG(x,z);if(x<20||x>124||z<-108||z>58)return h;let m=1e9,y=0;for(const q of deoP()){const e=(q.x-x)**2+(q.z-z)**2;if(e<m){m=e;y=q.y}}m=sqrt(m);return m<12?mix(y-.55,h,smooth(4,12,m)):h};
// xe máy chở hai người đi phượt, dài 1,9 m, đầu xe hướng +z
function xeMay(){const k=new Khoi();for(const z of[-.6,.62])k.them(new T.TorusGeometry(.26,.07,6,14),'#1d1c22',M(0,.3,z,0,PI/2,0));k.hop(0,.62,-.25,.26,.26,.9,'#d8362c');k.hop(0,.52,.3,.2,.2,.4,'#d8362c');k.thanh(V(0,.4,.62),V(0,1,.42),.05,'#c9ccd4',5);k.thanh(V(-.32,1.02,.4),V(.32,1.02,.4),.03,'#2a2a30',5);k.them(new T.SphereGeometry(.1,8,6),'#fff3c8',M(0,.88,.54));
  for(const[z,a,m]of[[-.12,'#3f7fd0','#f4c33c'],[-.55,'#f3efe6','#2f9f7a']]){k.them(new T.CapsuleGeometry(.17,.34,3,8),a,M(0,1.08,z,.12));k.them(new T.SphereGeometry(.15,9,7),m,M(0,1.52,z+.04));for(const s of[-1,1]){k.thanh(V(s*.12,.82,z),V(s*.2,.62,z+.34),.08,'#39435c',5);k.thanh(V(s*.2,.62,z+.34),V(s*.2,.3,z+.2),.06,'#39435c',5)}}k.hop(0,.98,-.92,.4,.42,.3,'#5c6a3a');return k}
export function haiVan(q){
  const sc=new T.Scene(),R=ngau(23);
  const mt={sun:V(-.66,.2,-.5).normalize(),fa:srgb('#a9cbe4'),fb:srgb('#ffd6a0'),fd:.0021,fh:.0,fy:0,gio:1.2,sac:{no:.32,nguong:.92,tia:.32,toi:[.0,.008,.03],am:[1.05,1.0,.93],bh:1.12,tp:1.07,vi:.14}};
  sc.add(troi({dinh:'#2467bd',giua:'#86bfe8',may:'#fff6e6',mayToi:'#a5b2dc',doMay:.42,matTroi:.0008,mauMatTroi:'#fff2cc',mayCao:.8,tich:{oc:q.nhe?4:5,k:.96,cao:2.1,mau:'#fff6e4',toi:'#a7b4d6',lech:1.3}}));
  sc.add(nang({troi:'#b8dcff',dat:'#6f7f52',kt:1.15,nang:'#ffdc9e',kn:4.3,tu:[-160,104,-20],den:[30,0,-60],bong:150,xa:480,net:q.net,nb:.4,phu:{mau:'#ffe8d0',k:.35,tu:[-60,40,120]}}));
  const dat=new Khoi(),G=q.nhe?120:176,xs=[],zs=[];for(let i=0;i<=G;i++){xs.push(-46+pow(i/G,1.35)*330);zs.push(74-pow(i/G,1.4)*640)}
  const c1=mau('#1f4f2c'),c2=mau('#6d9440'),da=mau('#a08b72'),da2=mau('#5f5852'),cat=mau('#f0dcaa'),H=xs.map(x=>zs.map(z=>cao(x,z)));
  const md=(v,w)=>{const s=smooth(.12,.36,w.y+.16*(fbm(v.x*.13+7,v.z*.13+v.y*.1,3)-.5)),n=fbm(v.x*.07+3,v.z*.07,4),n2=fbm(v.x*.32+v.y*.3,v.z*.32+v.y*.5,3);let g=tron2(c1,c2,clamp(n*1.7-.3+n2*.35)),r=tron2(da2,da,clamp(n2*1.7-.2));if(v.y<1.6&&v.z>-150)r=tron2(cat,r,clamp(v.y*.6+n2*.4));g=v.y<2.2?r:g;return tron2(r,g,s)};
  for(let i=0;i<G;i++)for(let j=0;j<G;j++){const P=(a,b)=>[xs[a],H[a][b],zs[b]];(i+j)%2?dat.tam(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),md):dat.tam(P(i+1,j),P(i+1,j+1),P(i,j+1),P(i,j),md)}
  // pháp tuyến mượt để sườn núi không lộ mặt tam giác
  {const N=new Map(),k=i=>dat.p[i].toFixed(1)+','+dat.p[i+2].toFixed(1);for(let i=0;i<dat.p.length;i+=3){const a=N.get(k(i))||[0,0,0];for(let j=0;j<3;j++)a[j]+=dat.n[i+j];N.set(k(i),a)}for(let i=0;i<dat.p.length;i+=3){const a=N.get(k(i)),l=hypot(...a);for(let j=0;j<3;j++)dat.n[i+j]=a[j]/l;const m=md({x:dat.p[i],y:dat.p[i+1],z:dat.p[i+2]},{y:a[1]/l});for(let j=0;j<3;j++)dat.c[i+j]=m[j]}}
  sc.add(dat.luoi(mo({},{c:'co',n:'co'})));
  // đường ray khổ 1 m, tường chắn, cầu vòm đá qua khe
  const ray=new Khoi(),pt=z=>V(duong(z),RAY,z),Z0=78,Z1=-330;
  for(let z=Z0;z>Z1;z-=2.2){const a=pt(z),b=pt(z-2.2),ry=huong(z-1.1),L=hypot(b.x-a.x,2.2),X=(a.x+b.x)/2,zz=z-1.1,nx=cos(ry),nz=-sin(ry);ray.hop(X,RAY-.32,zz,3.9,.5,L+.15,loang('#a69a8c',.12,.9),ry);for(const s of[-1,1])ray.hop(X+nx*s*.55,RAY+.12,zz+nz*s*.55,.1,.16,L+.05,'#c7b3a2',ry);
    const kk=khe(zz);ray.hop(X-nx*2.15,RAY-.1-(kk<.1?2.2:.35),zz-nz*2.15,.5,kk<.1?4.6:.9,L+.15,loang('#b9ab95',.14,.5),ry);if(kk>.08)ray.hop(X+nx*2.15,RAY-.45,zz+nz*2.15,.5,.9,L+.15,loang('#b9ab95',.14,.5),ry)}
  for(let z=Z0;z>-190;z-=1.1)ray.hop(duong(z),RAY-.03,z,2,.14,.36,'#6b5344',huong(z));
  for(let i=0;i<5;i++){const z=-38+(i-2)*8.4,ry=huong(z),x=duong(z),y0=min(cao(x,z),RAY-3)-3;ray.hop(x,(RAY-1+y0)/2,z,3.9,RAY-1-y0,1.7,loang('#b3a48c',.16,.5),ry);ray.hop(x,RAY-1.4,z,4.5,.5,2.2,'#c4b69e',ry);
    if(i<4){const z2=z-4.2;for(let j=0;j<8;j++){const a=j/8*PI,b=(j+1)/8*PI,ra=3.4,za=z2+cos((a+b)/2)*ra,yy=RAY-4.2+sin((a+b)/2)*ra;ray.hop(duong(za),(yy+RAY-.6)/2,za,3.9,RAY-.6-yy,ra*PI/8+.25,loang('#ab9c84',.16,.5),huong(za))}}}
  {const z=-154,x=duong(z),ry=huong(z),k=new Khoi(),h=new T.Shape();h.moveTo(-6,-3);h.lineTo(-6,8);h.lineTo(6,8);h.lineTo(6,-3);h.lineTo(2.3,-3);h.lineTo(2.3,2.5);h.absarc(0,2.5,2.3,0,PI,false);h.lineTo(-2.3,-3);k.them(new T.ExtrudeGeometry(h,{depth:1.6,bevelEnabled:false}),loang('#b8aa94',.14,.4));k.hop(0,8.3,.8,12.8,.7,2.2,'#cdbfa8');k.hop(0,1,-.1,4.6,8,.2,'#15181c');ray.gop(k,M(x,RAY,z,0,ry+PI,0))}
  // đường đèo quanh co cắt vào sườn núi, tường hộ lan thấp phía vực, lên tới Hải Vân Quan
  const deo=new Khoi(),tranh=deoP();{let pv;const w=2.3,L2=v=>v.toArray();tranh.forEach((p,i)=>{const a=tranh[max(0,i-1)],b=tranh[min(tranh.length-1,i+1)],t=V(b.x-a.x,0,b.z-a.z).normalize(),y=p.y+.12,c=[-1,-.05,.05,1].map(k=>V(p.x-t.z*w*k,y,p.z+t.x*w*k));if(pv){const q=(m,n,h)=>deo.tam(L2(pv[m]),L2(pv[n]),L2(c[n]),L2(c[m]),h);const mt=loang('#8e8a8c',.08,.3);for(const[m,n,h]of[[0,1,mt],[2,3,mt],[1,2,i%6<3?'#f0e2b0':mt]]){deo.tam(L2(c[m]),L2(c[n]),L2(pv[n]),L2(pv[m]),h);q(m,n,h)}
      for(const k of[0,3]){const A=pv[k],B=c[k],o=k?1:-1,la=(v,d,e)=>[v.x-t.z*o*e,v.y+d,v.z+t.x*o*e],da_=loang('#9a917c',.16,.6,'#66704c');deo.tam(la(A,-3.4,.9),la(B,-3.4,.9),la(B,.1,.0),la(A,.1,.0),da_);deo.tam(la(A,.1,0),la(B,.1,0),la(B,-3.4,.9),la(A,-3.4,.9),da_)}
      const m=caoG(p.x-t.z*7,p.z+t.x*7)<caoG(p.x+t.z*7,p.z-t.x*7)?3:0,ry=atan2(t.x,t.z);if(i%3)deo.hop((c[m].x+pv[m].x)/2,y+.32,(c[m].z+pv[m].z)/2,.28,.62,pv[m].distanceTo(c[m])*.96,i%6<3?'#efe9dc':'#e3dccd',ry)}pv=c})}
  const p1=V(YEN[0],0,YEN[1]);
  {const n=9,m=new T.InstancedMesh(xeMay().hinh(),mo({side:HAI_MAT}),n);for(let i=0;i<n;i++)m.setMatrixAt(i,M(0,-50,0));m.frustumCulled=false;m.castShadow=false;sc.add(ten(m,'xemay'))}
  {const p=p1,y=cao(p.x,p.z)-.3,k=new Khoi(),gach=loang('#a8705a',.2,.6,'#6f6358'),h=new T.Shape();h.moveTo(-5.4,0);h.lineTo(-5,8.2);h.lineTo(5,8.2);h.lineTo(5.4,0);h.lineTo(1.8,0);h.lineTo(1.8,3.6);h.absarc(0,3.6,1.8,0,PI,false);h.lineTo(-1.8,0);k.them(new T.ExtrudeGeometry(h,{depth:5,bevelEnabled:false}).translate(0,0,-2.5),gach);k.hop(0,8.5,0,11.2,.6,6,gach);for(let i=0;i<6;i++)for(const s of[-1,1])k.hop(-4.8+i*1.92,9.2,s*2.8,.9,.9,.4,gach);k.hop(0,6.6,2.6,3.4,1.1,.2,'#e6dccb');for(const s of[-1,1]){k.hop(s*10.5,-1.6,0,11,12.4,1.6,gach);k.tru(s*17,-9,0,2.9,2.6,14.4,loang('#8d8a80',.16,.5,'#5f6b4a'),14)}
    k.thanh(V(3.6,8.8,0),V(3.6,15,0),.07,'#e8e2d2',5);k.tam([3.65,14.9,0],[3.65,12.9,0],[6.7,12.7,.4],[6.7,14.7,.4],'#d8261c');k.tam([6.7,14.7,.4],[6.7,12.7,.4],[3.65,12.9,0],[3.65,14.9,0],'#d8261c');{const s=new T.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.24:.6;s[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}for(const e of[0,PI])k.them(new T.ShapeGeometry(s),'#ffd23f',M(5.15,13.8,.2+(e?-.05:.05),0,e-.13,0))}
    for(const[x,z,w]of[[-13,-7,8],[12,-9,6.4]]){k.hop(x,1.5,z,w,3.6,4.4,loang('#d9b48a',.12,.5));k.hop(x,1.2,z+2.25,1.2,2.2,.1,'#5a2a1c');mai(k,x,3.3,z,w+1.4,5.8,1.9,{mau:'#a8573a',toi:'#5e2c1e',up:.3})}deo.gop(k,M(p.x+1,y+.5,p.z-3,0,-.72,0,1.62))}
  sc.add(ray.luoi(mo({},{c:'da'})),deo.luoi(mo({side:HAI_MAT},{c:'da'})));
  // rừng già phủ núi: ba giống cây, lá mềm quay theo máy; cây xa ít lá hơn
  const gan=[[],[],[],[]],xaa=[[],[],[],[]],nT=q.nhe?3000:6400,cam0=V(-66,20,62),gx=p1.x-cam0.x,gz=p1.z-cam0.z,gl=hypot(gx,gz),gy=cao(p1.x,p1.z)-cam0.y,tr2=tranh.filter((_,i)=>i%3==0),bu=[[],[]];
  for(let i=0;i<nT;i++){const z=72-pow(R(),1.2)*470,d=6+pow(R(),1.05)*230,x=bo(z)+d,c=duong(z);if(abs(x-c)<5.2&&z>-158)continue;const y=cao(x,z);if(y<2.6)continue;if(x<c&&z>-150&&(R()<.4||y>RAY-3.6))continue;const t=((x-cam0.x)*gx+(z-cam0.z)*gz)/gl/gl;const gn=hypot(x-p1.x,z-p1.z);if(tr2.some(p=>hypot(p.x-x,p.z-z)<4.6))continue;if(gn<21||t>.3&&t<1.02&&abs((x-cam0.x)*gz-(z-cam0.z)*gx)/gl<27&&(y+7.4-cam0.y)/t>gy){if(gn>13)for(let j=0;j<3;j++){const a=R()*6.28,b=x+cos(a)*2.6*j,e=z+sin(a)*2.6*j;if(tr2.every(p=>hypot(p.x-b,p.z-e)>4)&&hypot(b-p1.x,e-p1.z)>13)bu[R()<.85?0:1].push(M(b,cao(b,e)-.5,e,0,R()*6,0,1.1+R()*1.1))}continue}const L=hypot(x-cam0.x,y-cam0.y,z-cam0.z),k=R()<.05?3:floor(R()*3);(L<98?gan:xaa)[k].push(M(x,y-1.1,z,0,R()*6,0,.62+R()*R()*.9+smooth(110,360,L)*1.15))}
  // bụi cây thấp phủ taluy phía biển và ven đường đèo cho khỏi trọc
  for(let i=0;i<(q.nhe?800:2300);i++){const z=74-pow(R(),1.25)*230,x=bo(z)+3.2+R()*(duong(z)-bo(z)-5.8),y=cao(x,z);if(y<1.5||x>duong(z)-3)continue;bu[R()<.8?0:1].push(M(x,y-.35,z,0,R()*6,0,.7+R()*.9))}for(let i=0;i<(q.nhe?160:420);i++){const p=tranh[floor(R()*170)],a=R()*6.28,r=3.9+R()*2.4,x=p.x+cos(a)*r,z=p.z+sin(a)*r;if(tr2.some(p=>hypot(p.x-x,p.z-z)<3.4))continue;bu[R()<.7?0:1].push(M(x,cao(x,z)-.3,z,0,R()*6,0,.6+R()*.7))}
  // vá những khoảng trống trên sườn núi trong tầm nhìn
  {const c=[...gan.flat(),...bu.flat()].map(m=>[m.elements[12],m.elements[14]]);for(let i=0;i<(q.nhe?900:2600);i++){const z=60-R()*200,x=duong(z)+4+R()*96;if(hypot(x-p1.x,z-p1.z)<13||c.some(p=>hypot(p[0]-x,p[1]-z)<3)||tr2.some(p=>hypot(p.x-x,p.z-z)<4))continue;c.push([x,z]);bu[R()<.9?0:1].push(M(x,cao(x,z)-.5,z,0,R()*6,0,1.2+R()*.9))}}
  for(const[i,o]of[[0,{t1:mau('#2c5a2c'),t2:mau('#93ad46')}],[1,{t1:mau('#3a5f30'),t2:mau('#b8b850'),hoa:'#ff8a4a',hoa2:'#ffd0e0',tyHoa:.35}]]){const k=new Khoi();for(const[x,z,r]of[[0,0,1],[.95,.4,.72],[-.8,.5,.66]])bong_(k,x,r*.55,z,r,{R:ngau(71+i),sl:9,co:1.15,det:.72,tho:1,tc:V(0,.4,0),rt:1.8,...o});rai(sc,k,bu[i],{lop:i?1:undefined})}
  const giong=[['#23562f','#86ad48'],['#2f6a33','#aebf55'],['#1f5038','#639a52'],['#4a5a2a','#c98a3a']];giong.forEach((m,mi)=>{let o=new Khoi();cay(o,0,0,0,4.9,2.9,{la:m[0],la2:m[1],R:ngau(50+mi),n:5,sl:q.nhe?12:17,co:1,tho:1,...(mi==3?{hoa:'#ff5a2a',hoa2:'#ffa04a',tyHoa:.5}:{})});rai(sc,o,gan[mi]);o=new Khoi();cay(o,0,0,0,4,3.5,{la:m[0],la2:m[1],R:ngau(60+mi),n:3,sl:7,co:1.3,xa:1});rai(sc,o,xaa[mi],{lop:1})});
  // cỏ lau, bụi hoa dại, đá trên triền dốc gần máy quay
  {const k=new Khoi(),l=layLa(k),c=[],h=[],lau=[];for(let i=0;i<(q.nhe?1500:4200);i++){const z=70-R()*130,x=bo(z)+7+R()*46,y=cao(x,z);if(y<2.4||abs(x-duong(z))<3)continue;const u=R();(u<.72?c:u<.86?h:lau).push([x,y-.1,z,u<.72?1+R()*1.1:u<.86?.9+R()*.6:2+R()*1.3])}bui(l,c,R,'#4f7f34','#b9c45a');bui(l,h,R,'#c65ad0','#ffd45a',O.HOA,.05);bui(l,lau,R,'#a98a6a','#fff0d0',O.LAU,.12);
    for(let i=0;i<46;i++){const z=66-R()*110,x=bo(z)+8+R()*30,y=cao(x,z);if(abs(x-duong(z))<4||y<2)continue;k.them(tangDa(.6+R()*1.3,R(),1),loang('#8f8474',.18,.7,'#66704c'),M(x,y,z,R(),R()*6,0),{phang:1})}sc.add(k.luoi(mo({},{c:'da'}),{la:{xuyen:.9}}))}
  // dừa và phượng ven bờ
  {const k=new Khoi();for(const[z,d,h,n]of[[30,11,11,-3],[25,14,12.5,-2.4],[8,10.5,10,-3],[-6,12,12,-2],[44,12,11,-2.6],[-70,11,12,-3],[-78,13,11,-2]]){const x=bo(z)+d;dua(k,x,cao(x,z)-.4,z,h,{ng:n,r:4.2})}for(const[z,d]of[[16,17],[-14,17],[52,16]]){const x=bo(z)+d;phuong(k,x,cao(x,z)-.4,z,6.4,5)}sc.add(k.luoi(mo({},{c:'go'})))}
  // đá ven bờ và bọt sóng
  {const k=new Khoi();for(let i=0;i<300;i++){const z=76-R()*330,x=bo(z)-3.5+R()*8,r=.6+R()*R()*2.9;k.them(tangDa(r,R(),r>1.4?3:2),(v,w)=>tron2(mau('#4b4640'),mau('#a3978a'),clamp(v.y*.45+.25+fbm(v.x,v.z+v.y,3)*.5)),M(x,-.3+max(0,cao(x,z))*.8,z,R(),R()*6,R(),1,.75,1.1))}sc.add(k.luoi(mo({},{c:'da',n:'da'})))}
  {const d=[];for(let z=80;z>-420;z-=2)d.push([bo(z)-11,bo(z)+4.5,z]);sc.add(dv('botSong',d))}
  // bán đảo Sơn Trà, tượng Phật Bà chùa Linh Ứng và phố biển phía chân trời
  {const k=new Khoi(),w=new Khoi();[[-680,400,-640,64,'#6d9cbe',2],[-760,430,-860,104,'#86aecb',7],[-960,900,-1150,170,'#a2c0d8',15],[-1100,1500,-1500,250,'#bdd2e2',29]].forEach(([x0,x1,z,h,m,g],l)=>{let pr;const n=q.nhe?70:130,a=mau(m),b=tron2(a,mau('#eef0ec'),.75);for(let i=0;i<=n;i++){const u=i/n,x=mix(x0,x1,u),p=[x,z+40*sin(u*7),h*(l?smooth(-.02,.4,u):pow(sin(clamp(u*1.02)*PI),.9))*(.18+1.25*pow(fbm(u*9+g,g*2,5),1.25))];if(pr)k.tam([pr[0],-3,pr[1]],[p[0],-3,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],v=>tron2(b,a,smooth(0,h*.42,v.y)));pr=p}});
    // doi cát trắng và rặng dừa Lăng Cô
    for(let i=0;i<70;i++){const x=-470+i*7.5,z=-520-26*sin(i*.05+1);w.hop(x,.5,z,9,1.6,12,'#f4e6c0');k.them(new T.IcosahedronGeometry(1,1),i%3?'#7fa892':'#8fb596',M(x,3.4+2*nhieu(i*.6,3),z-6,0,i,0,7,3+2.6*nhieu(i*.4,8),5))}
    w.tru(-330,22,-628,2.6,1.2,17,'#ffffff',8);w.them(new T.SphereGeometry(1.7,8,6),'#ffffff',M(-330,41,-628));sc.add(k.luoi(sang({side:HAI_MAT}),{bong:false}),w.luoi(sang(),{bong:false}))}
  // thuyền câu và thuyền thúng
  const ty=new Khoi();ty.them(new T.SphereGeometry(1,18,10,0,PI*2,PI/2,PI/2),v=>v.y>-.18?mau('#e6483a'):mau('#2f6fae'),M(0,.75,0,0,0,0,1.25,.95,3.6));ty.hop(0,.78,0,2.1,.1,6.3,'#caa27a');ty.hop(0,1.5,-.9,1.4,1.4,1.9,'#f3efe6');for(const s of[-1,1])ty.hop(s*.71,1.7,-.9,.03,.5,1.2,'#2b4a66');ty.hop(0,2.28,-.9,1.7,.14,2.3,'#2f6fae');ty.thanh(V(0,.8,1.4),V(0,4.2,1.4),.05,'#7a5a40');ty.thanh(V(0,4.1,1.4),V(0,1.1,3.4),.015,'#4a4038',3);ty.thanh(V(0,4.1,1.4),V(0,2.3,-1.6),.015,'#4a4038',3);ty.tam([.02,4,1.4],[.02,3.3,1.4],[.02,3.3,.4],[.02,4,.4],'#e0302a');for(const s of[-1,1])ty.them(new T.SphereGeometry(.13,8,6),'#fff',M(s*.62,.62,3.1));
  const th=new Khoi();th.them(new T.SphereGeometry(1,20,8,0,PI*2,PI/2,PI/2),loang('#8a6238',.2,3),M(0,.52,0,0,0,0,1.05,.62,1.05));th.them(new T.TorusGeometry(1.04,.07,6,24).rotateX(PI/2),'#c79a5a',M(0,.52,0));th.them(new T.CapsuleGeometry(.17,.34,4,8),'#7a4a3a',M(0,.72,0));th.them(new T.SphereGeometry(.11,8,6),'#d9a07a',M(0,1.12,.04));th.them(new T.ConeGeometry(.33,.23,18,1,true),'#f0dda8',M(0,1.27,.03));th.thanh(V(.15,.9,.3),V(.75,-.1,1.1),.025,'#a5744a',4);
  const tg=ty.hinh(),hg=th.hinh();[[-52,-46,.7],[-86,-92,2.2],[-40,-120,1.2],[-120,-190,.4]].forEach(([x,z,r],i)=>{const m=new T.Mesh(tg,mo({side:HAI_MAT}));m.position.set(x,0,z);m.rotation.y=r;m.scale.setScalar(1.25);sc.add(ten(m,'thuyen'+i))});[[-31,18,.6],[-37,8,2.1],[-28,-8,4]].forEach(([x,z,r],i)=>{const m=new T.Mesh(hg,mo({side:HAI_MAT}));m.position.set(x,0,z);m.rotation.y=r;m.scale.setScalar(1.15);sc.add(ten(m,'thuyen'+(4+i)))});
  // đoàn tàu: đầu máy và sáu toa
  for(let i=0;i<7;i++)sc.add(ten((i?toa(i):dauMay()).luoi(bong({specular:'#8a93a8',shininess:60})),'toa'+i));
  // mây vắt ngang lưng đèo, hải âu, nước
  sc.add(dv('suong',[[74,78,-122,150,30,.86],[118,96,-104,120,26,.74],[30,62,-196,190,42,.8],[96,112,-236,230,46,.72],[150,116,-88,150,26,.62],[58,50,-96,90,13,.42],[-10,18,-300,260,34,.6],[180,92,-40,130,26,.5],[14,30,-128,120,20,.46]],{sang:'#fffaf2',troi:.014}));
  sc.add(dv('chim',[[-34,27,-8,18,.3,1.5],[-30,30,-14,21,.3,1.35],[-38,25,-4,15,.32,1.4],[-46,34,-40,26,-.24,1.7],[-50,37,-46,28,-.24,1.5],[-26,28,-20,19,.3,1.3]],{mau:'#ffffff'}));
  sc.add(nuoc({sau:'#0b6488',nong:'#36bfc0',song:1.35,guong:.2,lapLanh:'#fff0c4',nang:.9,coSong:.8,keo:.7}));
  // hoa đăng (mỗi từ thuộc một ngọn) trôi trong vũng nước lặng sát ghềnh
  const vt=[],L=ngau(9);while(vt.length<60){const z=44-L()*62,x=bo(z)-5.5-pow(L(),1.3)*17;if([[-31,18],[-37,8],[-28,-8]].some(([a,b])=>hypot(a-x,b-z)<3)||vt.some(p=>hypot(p.x-x,p.z-z)<1.7))continue;vt.push(V(x,.08,z))}vt.sort((a,b)=>hypot(a.x+21,a.z-13)-hypot(b.x+21,b.z-13));sc.add(hoaDang(vt,1.15));
  return{sc,mt,khung:{cam:{o:[-66,19,62],n:[14,27,-40],f:46},doc:{o:[-58,20,70],n:[22,33,-40],f:62},ga:[-.17,-.02],gd:.07,lech:.12,bongDong:5}}}
function dongHaiVan(tim){const doan=[0,1,2,3,4,5,6].map(i=>tim('toa'+i)),tn=[0,1,2,3,4,5,6].map(i=>tim('thuyen'+i));let s=2;const dv=()=>doan.forEach((m,i)=>{const z=s-i*14.2-(i?.6:0),x=duong(z),a=duong(z+4.6),b=duong(z-4.6);m.position.set((a+b)/2,RAY+.2,z);m.rotation.y=atan2(a-b,9.2);m.visible=z<95&&z>-164});dv();
  // xe trên đèo: đi đúng mặt đường, chậm lại ở khúc cua, giữ bên phải
  const pd=deoP(),n=170,Ld=pd.dai,R=ngau(61),xe=[];for(let i=0;i<9;i++)xe.push({u:R()*n,s:i%2?1:-1,v:6.5+R()*1.6,h:null});const mx=tim('xemay');
  const diXe=dt=>{xe.forEach((e,j)=>{const i=min(n-1,max(0,floor(e.u))),k=e.u-i,a=pd[i],b=pd[i+1],q=pd[min(n,max(0,i+e.s*6))],c1=atan2((b.x-a.x)*e.s,(b.z-a.z)*e.s),c2=atan2((q.x-a.x)||1e-6,(q.z-a.z)||1e-6);let cua=abs(c2-c1)%(2*PI);cua=min(cua,2*PI-cua);e.u+=e.s*e.v*dt*n/Ld*(1-.5*min(1,cua));if(e.u>n-1||e.u<1){e.s=-e.s;e.u=min(n-1,max(1,e.u))}
    if(e.h==null)e.h=c1;let d=(c1-e.h)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;e.h+=d*min(1,dt*3);const X=mix(a.x,b.x,k)-cos(e.h)*.95,Z=mix(a.z,b.z,k)+sin(e.h)*.95,dy=(b.y-a.y)*e.s/hypot(b.x-a.x,b.z-a.z);mx?.setMatrixAt(j,M(X,mix(a.y,b.y,k)+.14,Z,0,e.h,0,1.35).multiply(M(0,0,0,-Math.atan(dy))))});if(mx)mx.instanceMatrix.needsUpdate=true};
  return{chay(t,dt){s+=dt*3.2;if(s>175)s=-172;dv();diXe(dt);tn.forEach((m,i)=>{m.position.y=sin(t*.9+i)*.14;m.rotation.z=sin(t*.7+i*2)*(i>3?.09:.045)})}}}
export const DONG={cauRong:dongRong,cauVang:dongVang,haiVan:dongHaiVan};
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
