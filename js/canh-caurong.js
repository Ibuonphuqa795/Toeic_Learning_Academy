// Cầu Rồng, Đà Nẵng: năm nhịp thân rồng, phố đêm sông Hàn.
import {T,PI,sin,cos,abs,min,max,pow,floor,hypot,atan2,exp,clamp,mix,smooth,ngau,fbm,V,mau,srgb,tron2,M,Ms,Khoi,loang,mo,bong,sang,troi,nuoc,quang,nang,hoaDang,dat as dv,ten,cay,rai,O,HAI_MAT,denLong,MAU_DEN,bong_} from './nen3d.js';
import {rongThep,tam3,manhLua} from './rong-thep.js';
import {xepDoan,dungDoan,diDao,loi} from './nguoi.js';
import {thuyenRong} from './thuyen-rong.js';
import {thuyen as thuyenCau} from './canh-vungtau.js';

/* ---------- Cầu Rồng: dài 666 m, năm nhịp 64+128+200+128+72 m, năm ống thép uốn thành thân rồng, đầu ở bờ đông hướng ra biển. 1 đơn vị = 2 m.
   Góc nhìn: bến thuyền bờ đông, phía nam cầu, ngó lên hướng bắc: phố Bạch Đằng bên trái, cầu Sông Hàn, cầu Thuận Phước và Sơn Trà phía sau ---------- */
const C0=[164,16.6,53],RD=8,TRU=[-148,-116,-52,48,112,148],BEN=loi([166,1.12,23.6],[152,1.12,24.8],[139,1.12,28.6],[125,1.12,35.8]).rong(-.9,1.3),khachBen=()=>xepDoan(31,9,BEN,{co:.5});
export function cauRong(q){
  const sc=new T.Scene(),R=ngau(7),D=RD;
  const mt={sun:V(-.62,.05,-.78).normalize(),fa:srgb('#4d4f9c'),fb:srgb('#ff9560'),fd:.00062,fh:.03,fy:0,sac:{no:.44,nguong:.8,toi:[.004,.002,.04],am:[1.05,1,.96],bh:1.2,tp:1.08,vi:.36}};
  sc.add(troi({dinh:'#101b56',giua:'#4a4aa6',may:'#ff9aa0',mayToi:'#46377f',doMay:.6,sao:.55,matTroi:0,mayCao:1.2}));
  sc.add(nang({troi:'#7f88e6',dat:'#5a3f5c',kt:1.2,nang:'#ffa27a',kn:1.9,tu:[-190,60,-210],den:[60,0,0],bong:170,xa:700,net:q.net,phu:{mau:'#ffd08a',k:1.35,tu:[210,60,240],den:[90,0,0]}}));
  const be=new Khoi(),van2=new Khoi(),den=new Khoi(),qs=[],dl=[],x0=-215,x1=235;
  // con rồng thép
  const Y=D,rg=rongThep(q,Y),N=rg.kh.length-1,fr=rg.kh;
  // mép cầu uốn sóng: chỗ phình ra là chỗ đặt cột đèn
  const E=x=>9.55+.55*cos(x/14.5*2*PI),bt=loang('#a7a3b8',.05,.12),gach=loang('#c4532c',.16,1.3),dx=q.nhe?2.9:1.45;
  be.hop(10,D-.35,0,x1-x0,.66,17.6,bt);be.hop(10,D-1.75,0,x1-x0,2.3,10.4,'#4b4a70');
  // sườn chéo đỡ cánh dầm, đèn LED xanh hắt từ dưới lên thành từng vệt
  const led=x=>{let m=0;for(const t of TRU)m=max(m,exp(-(((x-t)/26)**2)));return .22+.78*m};
  for(let x=x0;x<x1;x+=2.6)for(const s of[-1,1]){const A=[x,D-.7,s*8.9],B=[x+2.6,D-.7,s*8.9],C=[x+2.6,D-2.7,s*5.3],E_=[x,D-2.7,s*5.3],k=led(x+1.3),to=v=>{const t=clamp((v.y-(D-2.7))/2),u=clamp((v.x-x)/2.6),g=k*(.04+1.1*pow(max(0,1-abs(u-.3-t*.4)*1.9),1.5))*(.35+.8*t);return[.012+.05*g,.018+.17*g,.07+1.05*g]};s>0?den.tam(A,E_,C,B,to):den.tam(B,C,E_,A,to);be.thanh(V(x,D-.72,s*8.8),V(x,D-2.7,s*5.2),.13,'#55557c',4)}
  const lan='#2f9c8a',vach='#e9e6f2',H1=D+.14;
  for(const s of[-1,1]){
    // lòng đường, vạch làn, bó vỉa, vỉa hè gạch cam, gờ bê tông uốn sóng, lan can xanh ngọc
    be.hop(10,D+.02,s*4.7,x1-x0,.06,4.8,loang('#3c3b4c',.08,.4));for(const z of[2.42,6.98])be.hop(10,D+.055,s*z,x1-x0,.02,.09,vach);for(let x=x0;x<x1;x+=5)for(const z of[3.95,5.55])be.hop(x,D+.055,s*z,2,.02,.1,vach);
    be.hop(10,D+.08,s*7.2,x1-x0,.18,.18,'#d8d4e0');
    for(let x=x0;x<x1;x+=dx){const x2=min(x1,x+dx),a=E(x),b=E(x2),t=(p,r,m)=>s>0?be.tam(p[0],p[1],p[2],p[3],m):be.tam(p[3],p[2],p[1],p[0],m);
      t([[x,H1,7.28*s],[x,H1,(a-.3)*s],[x2,H1,(b-.3)*s],[x2,H1,7.28*s]],0,gach);t([[x,H1+.06,(a-.3)*s],[x,H1+.06,a*s],[x2,H1+.06,b*s],[x2,H1+.06,(b-.3)*s]],0,'#d8d4e0');
      t([[x,H1+.06,a*s],[x,D-.62,a*s],[x2,D-.62,b*s],[x2,H1+.06,b*s]],0,bt);t([[x,D-.62,a*s],[x,D-.7,8.7*s],[x2,D-.7,8.7*s],[x2,D-.62,b*s]],0,'#6a6786');
      for(const y of q.nhe?[.62]:[.24,.42,.62])be.thanh(V(x,H1+y,(a-.14)*s),V(x2,H1+y,(b-.14)*s),y>.5?.045:.026,lan,q.nhe?3:4);be.hop(x,H1+.33,(a-.14)*s,.07,.66,.07,lan);
      den.tam(...(s>0?[[x,D-.3,a*s+.02],[x2,D-.3,b*s+.02],[x2,D-.2,b*s+.02],[x,D-.2,a*s+.02]]:[[x2,D-.3,b*s-.02],[x,D-.3,a*s-.02],[x,D-.2,a*s-.02],[x2,D-.2,b*s-.02]]),'#ffe2a0')}
    // cột đèn uốn lượn, cờ phướn
    for(let i=-14;i<=15;i++){const x=i*14.5,z=s*(E(x)-.42),X=(y,w)=>V(x,H1+y,z-s*w),c='#cfcbd8';be.thanh(X(0,0),X(3.1,0),.1,c,6,.07);be.thanh(X(3.1,0),X(5.3,.1),.07,c,6,.05);be.tru(x,H1,z,.2,.14,.35,c,8);
      const g=new T.CatmullRomCurve3([X(3.4,.02),X(4.1,.55),X(4.75,.42),X(4.7,-.12),X(4.2,-.18),X(4.1,.16)]);for(let j=0;j<8;j++)be.thanh(g.getPoint(j/8),g.getPoint((j+1)/8),.045,c,4);be.thanh(X(5.3,.1),X(5.2,1.9),.045,c,5);den.hop(x,H1+5.12,z-s*1.75,.24,.1,.62,'#fff0c4');
      den.hop(x+.42,H1+2.5,z,.62,1.35,.05,['#c9932a','#b8382c','#2f7fa8'][(i+20)%3]);qs.push([x,H1+5,z-s*1.75,3.2,'#ffc46e']);dl.push([x,H1+4.8,z-s*1.8,11,'#ffb765',8])}}
  // dải phân cách: dưới vòm là dàn dầm bê tông trắng, chỗ trống lát gạch cam; chân vòm là bệ bê tông vát
  for(const s of[-1,1])be.hop(10,D+.1,s*2.22,x1-x0,.2,.16,'#d8d4e0');be.hop(10,D+.03,0,x1-x0,.1,4.3,'#55526a');
  {const vom=[[-168,-124],[-109,-59],[-45,41],[55,104]],o=x=>vom.some(([a,b])=>x>a&&x<b);for(let x=x0;x<x1;x+=2.3)o(x)?be.hop(x,D+.12,0,.7,.18,4.2,'#c9c5d4'):be.hop(x+1.15,D+.1,0,2.3,.1,4.2,gach);
   for(const[x,a,b]of[[-168,7,3.6],[-116,10.4,6.6],[-52,10.4,6.6],[48,10.4,6.6],[111.6,10.4,6.6]]){const h=1.05,z0=2.55,z1=2.1,m=loang('#dcd8e2',.06,.5),p=(e,f,u)=>u?[x+e*b,D+h,f*z1]:[x+e*a,D+.04,f*z0];
     const n=q.nhe?3:8,mx=(A,B,t)=>A.map((v,i)=>mix(v,B[i],t)),dai=(A,B,C,F)=>{for(let i=0;i<n;i++)be.tam(mx(A,B,i/n),mx(A,B,(i+1)/n),mx(F,C,(i+1)/n),mx(F,C,i/n),m)};
     dai(p(-1,1,0),p(1,1,0),p(1,1,1),p(-1,1,1));dai(p(1,-1,0),p(-1,-1,0),p(-1,-1,1),p(1,-1,1));dai(p(-1,1,1),p(1,1,1),p(1,-1,1),p(-1,-1,1));be.tam(p(1,1,0),p(1,-1,0),p(1,-1,1),p(1,1,1),m);be.tam(p(-1,-1,0),p(-1,1,0),p(-1,1,1),p(-1,-1,1),m)}}
  // trụ bê tông sáu cạnh trên bệ lớn; hai bên trụ là những dải thép cam cong như bụng rồng nâng dầm
  for(const x of TRU){const lon=abs(x)!=148,m=loang('#9a93a8',.08,.2);be.hop(x,.1,0,lon?13:7,1.5,19.5,loang('#7f7a92',.08,.2),0,{ch:1.8});be.hop(x,.95,0,lon?11.6:6,.3,18,'#a7a3b8',0,{ch:1.8});
    be.them(new T.CylinderGeometry(1,1.06,D-2.9-1,6,5).rotateY(PI/6),m,M(x,(D-2.9+1)/2,0,0,0,0,lon?4.6:2.6,1,8.6),{phang:true});
    for(const z of[-9,9]){dl.push([x-7,1.6,z,13,'#8a5cff',12],[x+7,1.6,z,13,'#b05cff',12],[x,2,z*1.35,12,'#8a6cff',13]);qs.push([x+6,2.4,z,5,'#ff9a3a'],[x-6,2.4,z,5,'#ff8a3a'])}
    if(!lon)continue;
    for(const s of[-1,1]){const L=24,C=(t,z)=>V(x+s*(3.6+L*t),1.7+(D-4.4)*pow(t,1.7),z),n=q.nhe?7:12;
      for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,k=pow(1-t,1.5),mm=[.62*k+.05,.2*k+.022,.018*k+.02];for(const z of[-3.9,-1.95,0,1.95,3.9])van2.thanh(C(t,z),C(u,z),mix(.62,.3,t),v=>mm,q.nhe?5:8,mix(.62,.3,u));
        const a=C(t,-3.9),b=C(u,-3.9),c=C(u,3.9),e=C(t,3.9),d=mm.map(v=>v*.42);s>0?van2.tam([a.x,a.y+.2,a.z],[e.x,e.y+.2,e.z],[c.x,c.y+.2,c.z],[b.x,b.y+.2,b.z],d):van2.tam([e.x,e.y+.2,e.z],[a.x,a.y+.2,a.z],[b.x,b.y+.2,b.z],[c.x,c.y+.2,c.z],d)}}
  }
  qs.push(...rg.quang);for(const m of rg.mat)qs.push([m.x,m.y,m.z,2.4,'#fff0c0']);
  for(const f of fr)if(f.p.y>Y+1)dl.push([f.p.x,f.p.y-.8,0,9,'#ffb04a',5]);dl.push([rg.dau.x,Y+5,5,16,'#ffb04a',12],[rg.dau.x,Y+5,-5,16,'#ffb04a',12]);
  // người đứng xem rồng dọc vỉa hè, đông nhất quanh đầu rồng
  {const mx=[['#e8463c','#2a3550'],['#f4f1ea','#33405e'],['#2f8fb0','#222a3a'],['#ffb23f','#3a2f4a'],['#ff7ab0','#4a3a5a'],['#3fa06a','#26263a']],ds=mx.map(()=>[]),cu=[];let g=0;const so=q.nhe?90:230;
   while(cu.length<so&&g++<4000){const gan=R()<.72,x=gan?116+R()*64:-190+R()*390,s=R()<.62?1:-1,z=s*(7.75+R()*(E(x)-8.45)),k=(x/14.5%1+1)%1;if(k<.06||k>.94||cu.some(c=>hypot(c[0]-x,c[1]-z)<.62))continue;cu.push([x,z]);
     ds[floor(R()*6)].push(M(x,H1,z,0,gan?atan2(rg.dau.x-x,-z)+(R()-.5)*.7:R()*6.28,0,.5+R()*.05))}
   mx.forEach((m,i)=>lop1(rai(sc,nguoiNho(...m,i%2),ds[i],{bong:false}).children[0]))}
  be.nuong(dl);
  sc.add(be.luoi(mo({},{c:'da',ld:1})),rg.van.luoi(bong({side:HAI_MAT,emissive:'#3a1800',specular:'#ffdf9a',shininess:46},{ld:1})),rg.vd.luoi(mo({side:HAI_MAT,emissive:'#331500'},{ld:1})),van2.luoi(sang({side:HAI_MAT},{sang:1.05}),{bong:false}),lop1(rg.toi.luoi(mo(),{bong:false})),lop1(rg.cap.luoi(sang({},{sang:.8}),{bong:false,nhan:false})),rg.sang.luoi(sang({},{sang:1.7}),{bong:false,nhan:false}),den.luoi(sang({},{sang:1.5}),{bong:false,nhan:false}));
  // xe chạy trên cầu: ô tô, taxi, xe buýt, xe tải, xe máy; đi bên phải, mỗi làn một tốc độ nên không xe nào đâm xe nào
  {const xe=doanXe();mauXe().forEach((k,i)=>{const n=xe.filter(e=>e.k==i).length,m=new T.InstancedMesh(k.hinh(),sang({},{sang:1.05}),n);m.frustumCulled=false;sc.add(ten(lop1(m),'xe'+i))});sc.add(ten(quang(xe.flatMap(e=>e.k>4?[[0,0,0,1.5,'#fff0c0'],[0,0,0,1,'#ff3a2a']]:[[0,0,0,2.8,'#fff0c0'],[0,0,0,1.8,'#ff3a2a']]),{k:.6}),'xeq'))}
  // phố bờ tây và bờ đông: nhà, cửa sổ sáng đèn, biển hiệu
  const nha=new Khoi(),cs=new Khoi(),dat=new Khoi(),mc=[['#ffd98f','#ffc46b','#fff0c8','#ffb85a'],['#ffe9c0','#cfe4ff','#fff6e0','#ffd08a']],o4=(a,b,c,d,m)=>cs.tam(a,b,c,d,m);
  // một tòa nhà: thân + ô cửa ở hai mặt nhìn thấy (mặt nam +z và mặt hướng sông)
  const toa=(x,z,w,h,d,mt_,ty,o={})=>{const s=o.dong?-1:1,y0=1.6;nha.hop(x,y0+h/2,z,w,h,d,loang(mt_,.05,.05));const b=mc[o.b||0].map(c=>tron2(mau(c),mau(mt_),clamp((-440-z)/900)*.55)),tg=o.tg||2.1,nx=max(2,floor(w/(o.o||2))),nz=max(2,floor(d/(o.o||2))),ny=floor(h/tg)-1,Z=z+d/2+.5,X=x+s*(w/2+.5);/* cửa phải cách tường 0,5 m, sát hơn thì nhìn từ xa máy lẫn trước sau nên đèn chớp */
    for(let j=0;j<ny;j++){const y=y0+1.1+j*tg,yy=y+tg*.52;for(let i=0;i<nx;i++)if(R()<ty){const a=x-w/2+(i+.18)*w/nx,c=a+w/nx*.64;o4([a,y,Z],[c,y,Z],[c,yy,Z],[a,yy,Z],b[floor(R()*4)])}for(let i=0;i<nz;i++)if(R()<ty){const a=z-d/2+(i+.18)*d/nz,c=a+d/nz*.64;s>0?o4([X,y,c],[X,y,a],[X,yy,a],[X,yy,c],b[floor(R()*4)]):o4([X,y,a],[X,y,c],[X,yy,c],[X,yy,a],b[floor(R()*4)])}}
    if(o.net){for(let j=1;j<=ny;j+=2)nha.hop(x,y0+j*tg,z,w+.7,.22,d+.7,'#8d88b0');nha.hop(x,y0+3,z,w+5,6,d+4,loang('#6d6590',.05,.05));for(let i=0;i<floor(w/2.4);i++)o4([x-w/2-1+i*2.4,y0+1,Z+2],[x-w/2+.6+i*2.4,y0+1,Z+2],[x-w/2+.6+i*2.4,y0+4.6,Z+2],[x-w/2-1+i*2.4,y0+4.6,Z+2],'#ffd9a0');
      nha.hop(x,y0+h+2.4,z,w*.62,4.8,d*.62,'#5f5a86');nha.tru(x,y0+h+4.8,z,.3,.08,9,'#b9b5cc',5);qs.push([x,y0+h+14,z,4,'#ff4a4a']);if(o.dinh)for(const e of[-1,1])cs.hop(x+e*(w/2+.2),y0+h/2,z+d/2+.2,.3,h,.3,o.dinh)}
    if(o.dinh){cs.hop(x,y0+h+.35,z,w+.3,.5,d+.3,o.dinh);qs.push([x+s*w*.4,y0+h+.6,z+d*.4,w*1.1,o.dinh])}else if(h>30&&R()<.5)qs.push([x,y0+h+1.4,z,3,'#ff4a4a'])};
  dat.hop(-420,-1.6,-560,400,6,1600,loang('#4a4668',.1,.02));dat.hop(-219.4,.8,-560,3,2.6,1600,'#8a80a0');dat.hop(262,-1.6,-690,120,6,1540,loang('#4a4668',.1,.02));dat.hop(201,.8,-690,3,2.6,1540,'#8a80a0');
  const MN=['#6a6496','#7b6c98','#5d6394','#86729a','#565387'];for(let z=170;z>-1250;z-=10+R()*8){const w=9+R()*8,h=7+pow(R(),2)*32,d=9+R()*5;toa(-238-R()*8,z,w,h,d,MN[floor(R()*5)],.5,{b:R()<.3?1:0,dinh:R()<.2?['#ff7a4a','#7fd0ff','#ffd45c','#c98bff'][floor(R()*4)]:0})}
  for(let i=0;i<(q.nhe?70:120);i++){const w=10+R()*9,h=12+R()*R()*52,x=-268-R()*150,z=150-R()*1300;toa(x,z,w,h,w,MN[floor(R()*5)],.32,{o:3,b:R()<.35?1:0,dinh:R()<.12?'#ffcf87':0})}
  // những khối cao dễ nhận ra bên bờ tây
  for(const[x,z,w,h,d,m,ty,b,dn]of[[-262,40,17,58,15,'#3d3a63',.22,0,'#ff5a4a'],[-256,-60,14,44,13,'#7a6a90',.7,0,'#ffe2a0'],[-270,-140,15,56,14,'#5a5a90',.5,1,0],[-250,-196,13,40,13,'#8a7294',.6,0,'#ffb85a'],[-274,-236,16,62,14,'#4f5488',.45,1,'#9fd0ff'],[-256,-392,16,78,15,'#7b5f6c',.86,0,'#ffd27a'],[-280,-470,15,50,15,'#5d6394',.5,1,0],[-262,-560,14,46,14,'#7b6c98',.55,0,'#ff9a5a'],[-300,-300,18,68,16,'#48497c',.4,0,0]])toa(x,z,w,h,d,m,ty,{b,dinh:dn,tg:1.9,o:1.7,net:1});
  // Trung tâm Hành chính: tháp cong hình ngọn hải đăng, cao 167 m
  {const X=-264,Z=-330,rr=u=>(9.6+2*sin(u*PI*.9))*(1-.5*pow(u,3.4)),pr=[];for(let i=0;i<=24;i++){const u=i/24;pr.push(new T.Vector2(rr(u),u*81))}nha.them(new T.LatheGeometry(pr,30),v=>{const s=.62+.38*sin(atan2(v.z-Z,v.x-X)*30);return mau('#6f86c8').map(c=>c*s)},M(X,1.6,Z));
   for(let j=1;j<40;j++){const u=j/41,r=rr(u)+.5,y=1.6+u*81;for(let a=0;a<22;a++)if(R()<.72){const g=-PI*.42+a/22*PI*1.05,g2=g+.09;cs.tam([X+cos(g2)*r,y,Z+sin(g2)*r],[X+cos(g)*r,y,Z+sin(g)*r],[X+cos(g)*r,y+1,Z+sin(g)*r],[X+cos(g2)*r,y+1,Z+sin(g2)*r],R()<.7?'#bfe0ff':'#fff0c8')}}for(let i=0;i<12;i++){const a=i/12*6.28;cs.thanh(V(X+cos(a)*5.2,82,Z+sin(a)*5.2),V(X+cos(a)*3,90,Z+sin(a)*3),.18,'#9fe0ff',4)}qs.push([X,87,Z,20,'#8fd0ff'])}
  // bờ đông nhìn về bắc
  for(const[x,z,w,h,d,m,ty,b,dn]of[[238,-170,16,38,14,'#8a7294',.6,0,'#ffcf87'],[226,-300,15,62,14,'#5a5a90',.6,1,'#6fb0ff'],[244,-380,18,44,14,'#7b6c98',.5,0,0],[222,-470,14,34,13,'#6a6496',.6,0,'#ff7a9a'],[232,-590,16,54,15,'#565387',.5,1,'#ffe2a0'],[218,-720,14,40,14,'#7b6c98',.5,0,0],[226,-860,16,48,14,'#5d6394',.5,0,'#ff9a5a']])toa(x,z,w,h,d,m,ty,{b,dinh:dn,dong:1,net:1});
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
   // tượng Cá Chép Hóa Rồng bằng đá trắng bên Cầu Tình Yêu: cao 7,5 m, thân cá uốn chữ S, đầu rồng phun nước ra sông
   {const cx=146,cz=21.5,m=loang('#e9e6ee',.07,1.1),m2=mau('#b9b4c8'),t=new Khoi(),c=new T.CatmullRomCurve3([V(.9,.5,0),V(.2,.75,0),V(-.55,1.35,0),V(-.35,2.2,0),V(.25,2.9,0),V(.2,3.65,0),V(-.35,4.05,0)]),n=q.nhe?14:26,r=u=>.16+.62*pow(sin(clamp(u*.86+.1)*PI),.8);
     for(const[y,a,h]of[[0,1.75,.5],[.45,1.35,.35]])t.tru(0,y,0,a,a*.94,h,'#8a8298',q.nhe?12:20);for(let i=0;i<9;i++){const a=i/9*6.28;t.them(new T.SphereGeometry(.42,8,6),m,M(cos(a)*1.05,.75,sin(a)*1.05,0,-a,.5,.7,1.15,.5))}
     for(let i=0;i<n;i++){const a=c.getPoint(i/n),b=c.getPoint((i+1)/n),d=V().subVectors(b,a).normalize(),nn=V(-d.y,d.x,0),R0=r(i/n),k=q.nhe?6:9;t.thanh(a,b,R0,m,14,r((i+1)/n));
       // vảy xếp so le quanh thân, vây lưng dọc sống
       for(let g=0;g<k;g++){const f=(g+.5*(i%2))/k*2*PI,o=V(nn.x*cos(f),nn.y*cos(f),sin(f));t.them(new T.SphereGeometry(.17*(R0/.7+.25),6,4),i%2?m:m2,new T.Matrix4().makeBasis(d,o,V().crossVectors(d,o)).scale(V(1.25,.42,1)).setPosition(a.clone().addScaledVector(o,R0*.97)))}
       if(i>2&&i<n-3){const A=a.clone().addScaledVector(nn,-R0*.8),B=b.clone().addScaledVector(nn,-R0*.8),C=a.clone().addScaledVector(nn,-R0-.5-.18*(i%2)).addScaledVector(d,-.22);for(const z of[-.03,.03])t.tam([A.x,A.y,z],[B.x,B.y,z],[C.x,C.y,z],[C.x,C.y,z],m2)}}
     // đuôi cá xòe hai nhánh, vây bụng, đầu rồng có mõm, sừng, bờm
     for(const s of[-1,1]){tam3(t,manhLua([.8,.5],[2.3,.9+s*.75],.75,s*.4),-.07,.14,m);t.them(new T.ConeGeometry(.34,1.1,4),m2,M(-.55,1.75,s*.75,s*1.9,0,.5,1,1,.35));t.thanh(V(-.2,4.35,s*.2),V(.55,5.0,s*.42),.09,m,6,.03);t.them(new T.SphereGeometry(.09,8,6),'#2a2634',M(-.62,4.28,s*.3));for(let i=0;i<3;i++)tam3(t,manhLua([.05,4.1-i*.25],[.95,4.35-i*.4],.36,.3),s*(.2+i*.08)-.03,.06,m)}
     t.them(new T.SphereGeometry(.5,14,10),m,M(-.42,4.08,0,0,0,.1,1.15,.88,.85));t.them(new T.SphereGeometry(.3,12,8),m,M(-.98,4.02,0,0,0,.1,1.35,.62,.9));t.them(new T.SphereGeometry(.24,10,6),m2,M(-.85,3.74,0,0,0,-.2,1.4,.4,.85));
     ben.gop(t,M(cx,.4,cz,0,-.5,0));ben.tru(cx,-2,cz,2.1,2.1,2.45,'#6f6981',18);
     // tia nước phun ra sông rồi rơi thành vòng cung
     let p;for(let i=0;i<=12;i++){const u=i/12,a=V(-1.3-u*3.4,3.95+u*1.3-u*u*4.9,0).applyMatrix4(M(cx,.4,cz,0,-.5,0));if(p)bs.thanh(p,a,.05+u*.05,'#8fb4d8',5,.05+(u+.08)*.05);p=a}
     ld.push([cx-1.5,2.2,cz+3,7,'#fff2d6',5],[cx-2.5,4.5,cz+1.5,6,'#cfe0ff',4],[cx+2,3,cz+2,6,'#b48cff',3])}
   ben.nuong(ld);sc.add(ben.luoi(mo({side:HAI_MAT},{c:'go',ld:1})),bl.luoi(mo(),{bong:false}),bs.luoi(sang({},{sang:1.6}),{bong:false,nhan:false}));dungDoan(sc,khachBen(),{vl:{emissive:'#2a1a18'},bong:{k:.5}})}
  sc.add(nha.luoi(mo({emissive:'#15112e'}),{bong:false}),cs.luoi(sang({side:HAI_MAT},{sang:1.3}),{bong:false,nhan:false}),dat.luoi(mo({},{c:'da'}),{bong:false}));
  sc.add(quang(qs,{k:.4}));
  // vệt đèn loang trên sông: đèn cầu, thân rồng, chân trụ, các tòa nhà
  {const v=[];for(let x=-206;x<=196;x+=14.5)v.push([x,10,12.6,.9,'#ffc06a',.8*(.2+.8*smooth(-170,60,x))]);for(let i=1;i<N;i+=q.nhe?2:1){const f=fr[i],h=f.p.y;if(h>D+1)v.push([f.p.x,11,h,2.4,i%2?'#ff9a22':'#ffb93a',.5*(.22+.78*smooth(-150,60,f.p.x))])}v.push([rg.dau.x-3,11,22,3.6,'#ffb93a',1],[rg.dau.x+4,11,20,2.4,'#ff8a2a',.7]);
   for(const x of TRU){const g=.22+.78*smooth(-160,60,x);v.push([x-3,11,5,2.2,'#ff6a3a',.9*g],[x+3,11,6.5,2.4,'#4a6aff',.95*g],[x,12,5,3,'#a04aff',.8*g])};for(let x=-190;x<190;x+=9)v.push([x,10,7,2,'#2450ff',.55*(.25+.75*smooth(-150,60,x))]);
   for(let z=160;z>-560;z-=13)v.push([-216,z,8+R()*22,1.4+R()*2,['#ffbe62','#ffd9a0','#ff8a4a','#7fb0ff','#ff7ab0','#8fe0c0'][floor(R()*6)],.7]);for(const[z,h,m]of[[-330,80,'#8fd0ff'],[-392,78,'#ffc870'],[-236,62,'#9fc4ff'],[-60,44,'#ffcf87'],[40,56,'#ffb070'],[-196,40,'#ffb85a']])v.push([-215,z,h,5,m,.75]);
   for(let i=0;i<17;i++)v.push([i*11-88,-612,10,2.4,i%3?'#ffd08a':'#7f9aff',.8]);v.push([0,-612,44,5,'#9fb0ff',1.3]);for(let z=-120;z>-620;z-=34)v.push([199,z,8+R()*30,2.4,'#ffbe62',.7]);sc.add(dv('vet',v,{k:.6}))}
  // thuyền rồng chở khách dạo sông Hàn, pháo hoa phía xa
  {const tr=thuyenRong(),h=tr.k.hinh(),g2=tr.s.hinh();[[92,43,-1.05,1],[64,-46,1.9,1.1],[20,-96,1.45,1.2]].forEach(([x,z,ry,k],i)=>{const g=new T.Group(),a=new T.Mesh(h,bong({side:HAI_MAT,specular:'#ffdf9a',shininess:40,emissive:'#24140a'}));g.add(a,new T.Mesh(g2,sang({},{sang:.95})),quang([[0,2.2,2.2,3,'#ffb45a'],[0,2.2,-2,3,'#ffb45a'],[0,2.2,-5.4,2.8,'#ff9a4a']],{k:.26}));g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(k);sc.add(ten(g,'thuyen'+i))})}
  sc.add(ten(dv('phaoHoa',[[-60,96,-250,30,'#ff5a8a','#fff0c0'],[30,118,-280,38,'#ffb52e','#ff6a3a'],[-120,120,-300,34,'#7ad0ff','#ffffff'],[80,92,-240,26,'#c98bff','#ffd0f0'],[-20,134,-310,42,'#ff4a3a','#ffe08a'],[60,124,-290,30,'#7dffb0','#ffffff'],[-90,100,-260,32,'#ffd23f','#ff8a3a']]),'phao'));
  // lửa phun từ miệng rồng
  sc.add(ten(dv('lua',[rg.mieng.x,rg.mieng.y,0]),'lua'));
  sc.add(nuoc({sau:'#0f1a52',nong:'#2c3076',song:.55,guong:.56,lapLanh:'#ff9a6a',nang:.22,keo:3,coSong:1.1}));
  // thuyền câu neo phía bắc cầu
  {const g=thuyenCau().hinh();[[128,-40,.5,.8],[137,-47,.35,.75],[120,-52,.7,.85],[150,-58,.2,.8],[108,-66,.9,.8]].forEach(([x,z,r,k],i)=>{const m=new T.Mesh(g,mo({side:HAI_MAT,emissive:'#1c1420'}));m.position.set(x,0,z);m.rotation.y=r;m.scale.setScalar(k);m.castShadow=false;sc.add(ten(m,'cau'+i))});sc.add(quang([[128,3,-40,3,'#ffd08a'],[137,3,-47,3,'#ffd08a'],[120,3,-52,3,'#ffb45a'],[150,3,-58,3,'#ffe0a0'],[108,3,-66,3,'#ffb45a']],{k:.4}))}
  const ben_=Array.from({length:15},(_,i)=>BEN.di(i/14*BEN.dai,0)),vt=[],L=ngau(3);let g=0;while(vt.length<60&&g++<6000){const b=-.62+L()*1.2,d=34+pow(L(),1.2)*82,x=C0[0]-cos(b+.64)*d,z=C0[2]-sin(b+.64)*d;if(z<15&&z>-15||hypot(x-92,z-43)<11||ben_.some(p=>hypot(p[0]-x,p[2]-z)<4)||hypot(x-146,z-21.5)<6||vt.some(p=>hypot(p.x-x,p.z-z)<2.6))continue;vt.push(V(x,.05,z))}vt.sort((a,b)=>b.z-a.z);sc.add(hoaDang(vt,.85));
  return{sc,mt,khung:{cam:{o:C0,n:[101,12.2,-11],f:38},doc:{o:[160,15,46],n:[114,23,-6],f:55},ga:[-.09,-.03],gd:.02,lech:.12,thap:2.6}}
}
// kiểu xe: 0 ô tô trắng, 1 ô tô đỏ, 2 taxi xanh lá, 3 xe buýt, 4 xe tải, 5-6 xe máy
const lop1=o=>{o.userData.lop=1;return o};// nhỏ quá, khỏi soi bóng dưới nước cho nhẹ máy
const doanXe=()=>{const R=ngau(77),xe=[],L=445;for(const s of[-1,1])for(const[l,v,n,ks]of[[3.15,6.6,8,[0,1,2,0]],[4.75,5,8,[2,3,0,4,1,3]],[6.3,4.3,15,[5,6]]])for(let i=0;i<n;i++)xe.push({x:-210+((i+.2+R()*.45)/n)*L,s,l:l+(ks[0]==5?(R()-.5)*.5:0),v,k:ks[floor(R()*ks.length)]});return xe.sort((a,b)=>a.k-b.k)};
const mauXe=()=>{const S=(h)=>{const c=mau(h);return(v,w)=>c.map(x=>x*(.5+.5*clamp(w.y*.7+.35)))},banh=(k,xs,r,z)=>{for(const x of xs)for(const s of[-1,1])k.them(new T.CylinderGeometry(r,r,.16,9).rotateX(PI/2),'#14141c',M(x,r,s*z))},den=(k,x,z,y,w=.2)=>{for(const s of[-1,1]){k.hop(x,y,s*z,.05,.14,w,'#fffbe0');k.hop(-x,y,s*z,.05,.12,w,'#ff4a3a')}};
  const oto=m=>{const k=new Khoi();k.hop(0,.42,0,2.2,.4,.94,S(m));k.hop(-.12,.76,0,1.25,.3,.84,'#1f2436');k.hop(-.12,.93,0,1.1,.06,.8,S(m));k.hop(.62,.63,0,.7,.05,.86,S(m));banh(k,[-.68,.7],.21,.42);den(k,1.11,.33,.45);return k};
  const bus=new Khoi();bus.hop(0,.85,0,5.2,1.3,1.16,S('#eef2f6'));bus.hop(0,.5,0,5.24,.22,1.2,S('#2f86c8'));bus.hop(0,1.08,0,5.0,.5,1.2,'#ffe3a8');for(let i=0;i<8;i++)bus.hop(-2.2+i*.63,1.08,0,.09,.52,1.22,'#dfe6ee');bus.hop(2.6,1.05,0,.06,.6,1.02,'#28324a');banh(bus,[-1.6,1.6],.27,.52);den(bus,2.62,.42,.5);
  const tai=new Khoi();tai.hop(-.5,1.0,0,3,1.4,1.14,S('#f0eee8'));tai.hop(1.55,.75,0,.9,.95,1.08,S('#2f6fc0'));tai.hop(1.9,.95,0,.3,.4,.96,'#1f2436');banh(tai,[-1.4,1.45],.26,.48);den(tai,2.02,.38,.5);
  const may=(m,ao)=>{const k=new Khoi();k.hop(0,.3,0,.8,.18,.16,S(m));k.hop(.32,.46,0,.1,.36,.14,S(m));k.thanh(V(.34,.62,-.22),V(.34,.62,.22),.025,'#20202a',4);for(const x of[-.36,.4])k.them(new T.CylinderGeometry(.17,.17,.07,9).rotateX(PI/2),'#14141c',M(x,.17,0));k.hop(-.08,.66,0,.2,.42,.28,S(ao));k.hop(.08,.42,0,.34,.12,.26,'#2a2f44');for(const s of[-1,1])k.thanh(V(-.04,.78,s*.15),V(.3,.62,s*.2),.035,'#d9a07a',4);k.them(new T.SphereGeometry(.12,7,5),S('#f4f1ea'),M(-.04,1,0));k.hop(.42,.52,0,.04,.09,.1,'#fffbe0');k.hop(-.44,.36,0,.04,.07,.1,'#ff4a3a');return k};
  return[oto('#f2f2f4'),oto('#c8362c'),oto('#2f9c5a'),bus,tai,may('#2f63c4','#e8463c'),may('#c8362c','#2f8fb0')]};
// người nhỏ ở xa: ít mảnh, giơ là tay cầm điện thoại chụp hình
const nguoiNho=(ao,qu,gio)=>{const k=new Khoi(),da='#d9a07a',t=(a,b,h)=>new T.CylinderGeometry(a,b,h,5);k.them(t(.2,.17,.56),ao,M(0,1.12,0,0,0,0,1,1,.66));for(const s of[-1,1])k.them(t(.085,.06,.86),qu,M(s*.09,.43,0));k.them(new T.IcosahedronGeometry(.13,1),da,M(0,1.55,0));k.them(new T.IcosahedronGeometry(.138,0),'#1d1512',M(0,1.6,-.035));
  if(gio){for(const s of[-1,1])k.thanh(V(s*.2,1.33,0),V(s*.07,1.5,.34),.04,da,4);k.hop(0,1.54,.36,.2,.12,.02,'#bfe6ff')}else for(const s of[-1,1])k.thanh(V(s*.21,1.34,0),V(s*.25,.84,.03),.04,ao,4);return k};
function dongRong(tim){const D=RD,xe=doanXe(),so=[0,0,0,0,0,0,0],xm=so.map((_,i)=>tim('xe'+i)),xq=tim('xeq'),lua=tim('lua'),phao=tim('phao'),tb=[0,1,2].map(i=>tim('thuyen'+i)),tc=[0,1,2,3,4].map(i=>tim('cau'+i)),kh=diDao(tim,khachBen(),BEN.di);for(const e of xe)e.i=so[e.k]++;let on=0,het=0,sau=6;return{
    vui(){het=6;phao.no()},
    chay(t,dt){kh(t,dt);tc.forEach((g,i)=>{g.position.y=sin(t*.9+i*1.7)*.05;g.rotation.z=sin(t*.7+i)*.02});tb.forEach((g,i)=>{g.position.y=sin(t*.8+i)*.06;g.rotation.z=sin(t*.6+i)*.012;const g0=g.userData.g??=g.position.clone(),u=sin(t*.03+i*1.9)*7;g.position.x=g0.x+sin(g.rotation.y)*u;g.position.z=g0.z+cos(g.rotation.y)*u});sau-=dt;if(sau<0){sau=26;het=4.2}het-=dt;on+=((het>0?1:0)-on)*min(1,dt*3);lua.visible=on>.01;lua.material.uniforms.k.value=on;
      if(!xq)return;const a=xq.geometry.attributes.position,dai=[1.1,1.1,1.1,2.6,2,.42,.42];xe.forEach((e,i)=>{e.x+=e.v*e.s*dt;if(e.x>234)e.x-=445;if(e.x<-211)e.x+=445;const z=e.s*e.l,d=e.s>0?0:PI,L=dai[e.k];xm[e.k].setMatrixAt(e.i,Ms(e.x,D+.05,z,0,d,0));a.setXYZ(i*2,e.x+e.s*L,D+.5,z);a.setXYZ(i*2+1,e.x-e.s*L,D+.5,z)});a.needsUpdate=true;for(const m of xm)m.instanceMatrix.needsUpdate=true}}
}
export const DONG={cauRong:dongRong};
