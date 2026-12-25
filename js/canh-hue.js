// Ba cảnh Huế: Ngọ Môn, cầu Trường Tiền, chùa Thiên Mụ. 1 đơn vị = 1 m.
import {T,PI,sin,cos,abs,min,max,sqrt,pow,floor,hypot,atan2,exp,clamp,mix,smooth,ngau,nhieu,fbm,V,mau,srgb,tron2,M,MM,Khoi,loang,mo,bong,sang,troi,nuoc,quang,nang,hoaDang,dat as dv,ten,aoDai,xeDap,tangDa,cay,phuong,thong,tre,dua,bui,layLa,rai,O,mai,hoaSen,laSen,HAI_MAT} from './nen3d.js';
import {xepDoan,dungDoan,diDao,loi} from './nguoi.js';

const HV='#f0b22a',HV2='#a8600f',TL='#3f9a5e',TL2='#1d4f38',SON='#a3291d',VT='#e8c26a';
// lối đi của du khách trong ba cảnh
const LN=[loi([-13,-.18,66],[-7,-.18,34],[-1,-.18,3]),loi([13,-.18,64],[9,-.18,34],[-15,-.18,10]),loi([-16,-.18,44],[16,-.18,24])],khachNgo=()=>xepDoan(47,17,LN.map(l=>l.dai),{lan:1.1,loai:[0,1,5,3,6,2,1,4,7,0]}),
  LM=[loi([-56,1.62,32.6],[56,1.62,32.6]),loi([2.3,1.62,31.5],[2.3,1.62,29.4],[1.9,9.22,14.7],[1.6,9.32,11],[-9,9.32,8.6]),loi([-2.4,1.62,31.5],[-2.4,1.62,29.4],[-2,9.22,14.7],[-1.4,9.32,10.5],[9.5,9.32,8])],khachMu=()=>xepDoan(29,18,LM.map(l=>l.dai),{lan:.7,loai:[1,0,5,3,1,6,2,4]});
/* ---------- Ngọ Môn: nền chữ U rộng gần 58 m, năm lối đi, lầu Ngũ Phụng chín bộ mái, mái giữa lợp ngói vàng ---------- */
export function ngoMon(q){
  const sc=new T.Scene(),R=ngau(31);
  const mt={sun:V(-.55,.23,.42).normalize(),fa:srgb('#f2cbc0'),fb:srgb('#ffd59a'),fd:.0021,fh:.0,fy:0,gio:1.1,sac:{no:.3,nguong:.92,toi:[.02,.0,.03],am:[1.05,1.0,.93],bh:1.12,tp:1.08,vi:.14}};
  sc.add(troi({dinh:'#2f62bc',giua:'#8fb2ea',may:'#fff0d4',mayToi:'#e0a0a4',doMay:.6,matTroi:0,mayCao:1.3}));
  sc.add(nang({troi:'#c9d2ff',dat:'#9a6844',kt:1.55,nang:'#ffd092',kn:3.9,tu:[-84,52,96],den:[0,4,14],bong:72,xa:300,net:q.net,nb:.09,phu:{mau:'#ffd9c0',k:.4,tu:[80,30,60]}}));
  const da=new Khoi(),go=new Khoi(),ngoi=new Khoi(),H=5.2,gach=loang('#cdb08c',.15,.42,'#9c8671');
  // nền: khối giữa và hai cánh
  const vom=(w,h,r)=>{const p=new T.Path();p.moveTo(-w/2,0);p.lineTo(-w/2,h-r);p.absarc(0,h-r,w/2,PI,0,true);p.lineTo(w/2,0);p.lineTo(-w/2,0);return p};
  const tuong=(x0,x1,z,lo)=>{const s=new T.Shape();s.moveTo(x0,-.6);s.lineTo(x1,-.6);s.lineTo(x1,H);s.lineTo(x0,H);for(const[x,w,h,v]of lo){const p=new T.Path();if(v){p.moveTo(x-w/2,0);p.lineTo(x-w/2,h-w/2);p.absarc(x,h-w/2,w/2,PI,0,true);p.lineTo(x+w/2,0)}else{p.moveTo(x-w/2,0);p.lineTo(x-w/2,h);p.lineTo(x+w/2,h);p.lineTo(x+w/2,0)}p.closePath();s.holes.push(p)}da.them(new T.ExtrudeGeometry(s,{depth:3,bevelEnabled:false}),gach,M(0,0,z-3))};
  tuong(-17,17,0,[[0,3.7,4.2],[-7.4,2.6,3.7],[7.4,2.6,3.7]]);da.hop(0,H/2,-9.5,57.8,H,13,gach);
  da.hop(0,2.05,-3.05,3.8,4.2,.3,'#4d2418');for(const x of[-7.4,7.4])da.hop(x,1.85,-3.05,2.7,3.8,.3,'#4d2418');
  for(const s of[-1,1]){da.hop(s*23,H/2-.3,12,11.8,H+.6,30,gach);
    // cửa vòm hai cánh (Tả, Hữu Dịch Môn)
    da.them(new T.CylinderGeometry(1.3,1.3,.2,18,1,false,0,PI).rotateX(PI/2).rotateZ(0),'#40221a',M(s*17.05,2.2,9,0,PI/2,PI/2));da.hop(s*17.05,1.1,9,.2,2.2,2.6,'#40221a')}
  // gờ, diềm, lan can gốm men
  const go1=(x,z,w,d)=>{da.hop(x,H+.1,z,w+.5,.35,d+.5,'#d9c4a0');da.hop(x,H-.55,z,w+.18,.16,d+.18,'#e0caa4');for(const yy of[1.6,2.7,3.8])da.hop(x,yy,z,w+.03,.035,d+.03,'#a48d74');da.hop(x,.35,z,w+.35,.7,d+.35,loang('#8f8578',.12,.5))};go1(0,-7.9,57.8,16);for(const s of[-1,1])go1(s*23,12.1,11.8,30.2);
  const lc=(x0,z0,x1,z1)=>{const L=hypot(x1-x0,z1-z0),n=max(1,Math.round(L/1.7)),ry=atan2(x1-x0,z1-z0);for(let i=0;i<n;i++){const t=(i+.5)/n,x=mix(x0,x1,t),z=mix(z0,z1,t);da.hop(x,H+.78,z,.16,.62,L/n-.34,i%2?'#3f8f6a':'#d6a63c',ry);da.hop(mix(x0,x1,i/n),H+.85,mix(z0,z1,i/n),.34,1.15,.34,'#dcc8a4',ry)}da.hop((x0+x1)/2,H+1.18,(z0+z1)/2,.3,.14,L,'#e4d2b0',ry)};
  lc(-17,-.1,17,-.1);for(const s of[-1,1]){lc(s*17,0,s*17,26.9);lc(s*17,26.9,s*28.8,26.9);lc(s*28.8,26.9,s*28.8,-15.5)}
  // chữ đại tự trên cửa giữa
  go.hop(0,4.62,.1,4.6,.72,.16,'#7a1f17');for(let i=0;i<2;i++){go.hop(-.9+i*1.8,4.62,.2,.62,.1,.05,'#ffd45c');go.hop(-.9+i*1.8,4.62,.2,.1,.5,.05,'#ffd45c');go.hop(-.9+i*1.8,4.42,.2,.5,.07,.05,'#ffd45c')}
  // lầu: hàng cột son, cửa, hai tầng mái
  const cot=(x,z,h,y=H)=>{go.tru(x,y+.12,z,.2,.18,h,SON,9);go.tru(x,y+.05,z,.3,.27,.2,'#cbb795',9)};
  const lau=(x,z,w,d,h1,w2,d2,h2,cao,vang,nx,nz)=>{const c=vang?HV:TL,ct=vang?HV2:TL2,y=H+.25;
    da.hop(x,y,z,w+.3,.3,d+.3,'#c9b28a');for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++)if(i==0||j==0||i==nx||j==nz)cot(x-w/2+.35+i*(w-.7)/nx,z-d/2+.35+j*(d-.7)/nz,h1,y);
    // vách tầng dưới lùi vào trong
    const wi=w-2.6,di=d-2.6;go.hop(x,y+h1/2,z,wi,h1,di,'#7d2318');const nn=max(3,floor(wi/1.15));for(let i=0;i<nn;i++)for(const s of[-1,1]){const X=x-wi/2+(i+.5)*wi/nn;go.hop(X,y+h1*.45,z+s*(di/2+.03),wi/nn*.8,h1*.72,.06,vang?'#d9a43a':'#b8442c');go.hop(X,y+h1*.58,z+s*(di/2+.07),wi/nn*.58,h1*.36,.04,'#5b1a14');go.hop(X,y+h1*.2,z+s*(di/2+.07),wi/nn*.58,h1*.14,.04,'#e8bf62')}
    const n2=max(3,floor(di/1.15));for(let i=0;i<n2;i++)for(const s of[-1,1])go.hop(x+s*(wi/2+.04),y+h1*.45,z-di/2+(i+.5)*di/n2,.06,h1*.7,di/n2*.78,'#b8442c');
    go.hop(x,y+h1-.1,z,w-.4,.34,d-.4,'#c9952f');go.hop(x,y+h1+.12,z,w-.1,.18,d-.1,SON);
    mai(ngoi,x,y+h1+.15,z,w+2.6,d+2.6,1.75,{mau:c,toi:ct,ri:w2+.4,up:.62,rong:false,rv:.4,gan:.6});
    // tầng trên
    const y2=y+h1+1.35;go.hop(x,y2+h2/2,z,w2,h2,d2,'#8a261a');const n3=max(4,floor(w2/.95));for(let i=0;i<n3;i++)for(const s of[-1,1]){const X=x-w2/2+(i+.5)*w2/n3;go.hop(X,y2+h2*.52,z+s*(d2/2+.03),w2/n3*.78,h2*.72,.05,vang?'#e0ab3e':'#c25a34');go.hop(X,y2+h2*.52,z+s*(d2/2+.06),w2/n3*.52,h2*.5,.04,'#4a1712')}
    for(let i=0;i<=max(3,floor(w2/2.4));i++)for(const s of[-1,1])go.tru(x-w2/2+i*w2/max(3,floor(w2/2.4)),y2-.2,z+s*(d2/2+.12),.14,.13,h2+.2,SON,8);for(const a of[-1,1])for(const s of[-1,1])go.tru(x+a*w2/2,y2-.2,z+s*d2/2,.17,.16,h2+.2,SON,8);
    go.hop(x,y2+h2,z,w2+.3,.3,d2+.3,'#c9952f');mai(ngoi,x,y2+h2+.1,z,w2+2.7,d2+2.7,cao,{mau:c,toi:ct,ri:w2*.72,up:.85,rv:.45,gan:.55,rs:.17})};
  // chín bộ mái: một vàng ở giữa, tám xanh
  lau(0,-7.6,15.5,11.5,4.1,11.6,7.4,2.7,2.7,true,6,4);
  for(const s of[-1,1]){lau(s*12.3,-7.6,8,9.4,3.7,6.4,5.6,1.25,1.8,false,3,3);lau(s*22.6,-6.6,9.6,10,3.7,6.6,6.8,2.15,2.1,false,4,4);lau(s*22.8,5.4,7.6,12,3.5,4.6,10.4,1.15,1.7,false,3,5);lau(s*22.8,19.2,9.2,10.6,3.7,6.2,7.2,2.1,2.1,false,4,4)}
  sc.add(da.luoi(mo({},{c:'gach'})),go.luoi(bong({specular:'#7a4a2a',shininess:30},{c:'go'})),ngoi.luoi(bong({side:HAI_MAT,specular:'#fff0c0',shininess:90},{c:'ngoi'})));
  // sân, hào Kim Thủy, tường Hoàng thành
  const dat=new Khoi(),san=loang('#d8bd96',.08,.22,'#c4a47e'),ke=loang('#9a8a76',.16,.6,'#7c6e60'),co=loang('#7ea04c',.14,.2,'#5d8440');
  dat.hop(0,-1.4,20,38,2.4,72,san);dat.hop(0,-1.4,-60,240,2.4,120,co);
  for(const s of[-1,1]){dat.hop(s*73,-1.4,-9,90,2.4,21,co);dat.hop(s*72,2.1,-6,86,5.2,1.6,loang('#a5785c',.16,.5,'#84705f'));dat.hop(s*72,4.85,-6,86.6,.5,2.2,'#c8b496');for(let i=0;i<34;i++)dat.hop(s*(30.4+i*2.55),5.4,-6,1.5,.7,.5,'#b99a7c')}
  dat.hop(0,-1.4,97,260,2.4,40,co);dat.hop(0,-1.38,86,38,2.42,62,san);
  // bờ kè hào hai bên
  for(const s of[-1,1]){dat.hop(s*19.4,-.6,52,.8,1.9,52,ke);dat.hop(s*19.4,.62,52,.5,.7,52,'#cbb798');for(let i=0;i<20;i++)dat.hop(s*19.4,.8,26+i*2.6,.62,1.15,.42,'#d8c6a6')}
  for(const s of[-1,1])dat.hop(s*75,-.7,77.2,112,1.8,.8,ke);
  // bậc và bồn cây sứ, cây cổ thụ
  const cy=new Khoi();for(const s of[-1,1]){for(let i=0;i<4;i++){const x=s*(36+i*13),z=-1.6;i%2?phuong(cy,x,-.2,z,7+R()*1.5,5):cay(cy,x,-.2,z,7+R()*2,4,{la:'#3d6a30',la2:'#a9b850',n:6})}for(let i=0;i<11;i++)cay(cy,s*(16+i*12)+R()*6,0,-22-R()*30,12+R()*6,6.6,{la:'#355f30',la2:'#95ad4a',n:6,sl:18});phuong(cy,s*62,-.2,84,9,8,{n:11});cay(cy,s*80,-.2,88,10,6,{la:'#3f6d35',la2:'#a4b84e',n:6})}
  // liễu, sứ và cỏ ven hào
  {const l=layLa(cy),c=[],h=[];for(let i=0;i<(q.nhe?500:1300);i++){const s=R()<.5?-1:1,x=s*(29.5+R()*60),z=R()<.5?1.6-R()*8:78+R()*14;c.push([x,-.2,z,.5+R()*.6])}for(let i=0;i<240;i++){const s=R()<.5?-1:1;h.push([s*(29.5+R()*60),-.2,1.2-R()*3,.5+R()*.3])}bui(l,c,R,'#5b8436','#c2c45c');bui(l,h,R,'#ff8f5a','#ffd9ec',O.HOA,.04)}
  sc.add(dat.luoi(mo({},{c:'lat'})),cy.luoi(mo({},{c:'go'})));
  // cờ hội ngũ sắc dọc thành và quanh sân
  {const co_=new Khoi(),mc=['#d8261c','#ffd23f','#2f8f5a','#f5f0e6','#2f5fb0'],n=14;for(let b=0;b<5;b++){const k=1-b*.2,z=b*.004;for(let i=0;i<n;i++){const x0=.02+(1-k)*.8+i/n*1.6*k,x1=x0+1.6*k/n,y0=-.8*k,y1=.8*k;for(const e of[1,-1]){const t=z*e;e>0?co_.tam([x0,y0,t],[x1,y0,t],[x1,y1,t],[x0,y1,t],mc[b]):co_.tam([x0,y1,t],[x1,y1,t],[x1,y0,t],[x0,y0,t],mc[b])}}}for(let i=0;i<10;i++){const u=i/10*1.6;for(const s of[-1,1])co_.tam([u,s*.8,0],[u+.16,s*.8,0],[u+.08,s*.96,0],[u+.08,s*.96,0],mc[0])}for(let i=0;i<10;i++)co_.tam([1.62,-.8+i*.16,0],[1.62,-.64+i*.16,0],[1.8,-.72+i*.16,0],[1.8,-.72+i*.16,0],mc[0]);
   const cs=[],cot2=new Khoi(),add=(x,y,z,h,k)=>{cot2.thanh(V(x,y,z),V(x,y+h,z),.045,'#a03422',6);cot2.them(new T.ConeGeometry(.09,.3,6),'#ffd45c',M(x,y+h+.12,z));cs.push(M(x,y+h-.95*k,z,0,-.35,0,k))};for(const s of[-1,1]){for(let i=0;i<5;i++)add(s*17.15,H+1.2,3+i*5.4,3.4,1);for(let i=0;i<(s>0?2:4);i++)add(s*18.6,-.2,33+i*10.5,5.2,1.25)}for(const x of[-13,-4.2,4.2,13])add(x,H+1.2,-.2,3.2,.95);
   const im=new T.InstancedMesh(co_.hinh(),mo({side:HAI_MAT},{v:'float gv=position.x;transformed.z+=(sin(uT*4.2-gv*4.6+float(gl_InstanceID)*1.7)*.16+sin(uT*2.3-gv*2.+float(gl_InstanceID))*.12)*gv;transformed.y+=-gv*gv*.05+sin(uT*3.1-gv*3.)*.03*gv;'}),cs.length);cs.forEach((d,i)=>im.setMatrixAt(i,d));im.castShadow=im.receiveShadow=true;im.frustumCulled=false;sc.add(im,cot2.luoi(mo()))}
  // diều phượng hoàng, diều bướm xứ Huế
  {const ve=(m1,m2,m3)=>{const k=new Khoi(),c=[m1,m2,m3],T3=(a,b,d,m)=>{k.tam(a,b,d,d,m);k.tam(d,b,a,a,m)};for(const s of[-1,1]){for(let i=0;i<7;i++){const a=.25+i*.23,b=.25+(i+1)*.23,L=2.5-abs(i-2)*.3;T3([0,.25,0],[s*cos(a)*L,sin(a)*L*.55+.1,-.1],[s*cos(b)*L,sin(b)*L*.55+.1,-.1],c[i%3]);T3([0,.15,0],[s*cos(a)*L*.55,sin(a)*L*.3+.08,.02],[s*cos(b)*L*.55,sin(b)*L*.3+.08,.02],c[(i+1)%3])}k.thanh(V(0,.2,.03),V(s*2.35,.75,-.08),.025,'#7a5a3a',4)}T3([-.22,.9,.02],[.22,.9,.02],[0,-1,.02],m1);k.them(new T.SphereGeometry(.2,10,8),m2,M(0,1.08,0,0,0,0,.8,1.1,.5));T3([-.05,1.16,.05],[.05,1.16,.05],[0,1.5,.12],m3);for(let i=-2;i<=2;i++)for(let j=0;j<7;j++){const x0=i*.13*(1+j*.32),x1=i*.13*(1+(j+1)*.32),y0=-.8-j*.46,y1=y0-.46,w=.12-.008*j;k.tam([x0-w,y0,0],[x0+w,y0,0],[x1+w,y1,0],[x1-w,y1,0],c[(j+i+3)%3]);k.tam([x1-w,y1,0],[x1+w,y1,0],[x0+w,y0,0],[x0-w,y0,0],c[(j+i+3)%3])}return k};
   [['#e0362a','#ffd23f','#2f9f6a',2,25,-26,1.5],['#8a4fd0','#ff8fc0','#ffe08a',-15,28,-34,1.3],['#2f7fd0','#fff0c0','#ff7a3a',17,31,-42,1.4]].forEach(([a,b,c,x,y,z,k],i)=>{const g=new T.Group();g.add(ve(a,b,c).luoi(mo({side:HAI_MAT,emissive:'#2a1410'}),{bong:false}));g.position.set(x,y,z);g.scale.setScalar(k);sc.add(ten(g,'dieu'+i))})}
  // bồ câu, cánh phượng bay trong nắng chiều
  sc.add(dv('chim',[[-4,15,-2,17,.34,.62],[-6,16,-4,18,.34,.55],[-1,14.4,0,16,.35,.6],[4,19,-10,24,-.26,.7],[7,20,-12,25,-.26,.6],[1,17,-6,20,.33,.55]],{mau:'#fff6ea'}));sc.add(dv('canhRoi',{n:q.nhe?50:120,tam:[10,6,40],rong:[60,14,56],mau:['#ff4a2a','#ff7a3a','#ffb06a'],co:.13,gio:[-.7,-.34,.2]}));
  // đèn lồng
  const dl=new Khoi(),qs=[];for(const s of[-1,1])for(const x of[2.7,11.2]){dl.them(new T.SphereGeometry(.38,12,8),'#ff5a35',M(s*x,3.95,.75,0,0,0,1,1.18,1));dl.hop(s*x,4.45,.75,.3,.1,.3,'#ffd45c');dl.hop(s*x,3.4,.75,.05,.4,.05,'#ffd45c');qs.push([s*x,3.95,1,2,'#ff7a3a'])}
  sc.add(dl.luoi(sang({},{sang:1.4}),{bong:false}),quang(qs,{k:.42}));
  // sen
  const L=[],Ho=[];for(let i=0;i<(q.nhe?620:1300);i++){const s=R()<.5?-1:1,x=s*(20.8+pow(R(),.8)*58),z=28+R()*48;if(fbm(x*.09+5,z*.12,3)<.4&&R()<.8)continue;const cao=R()<.35?.3+R()*.35:.03;L.push(M(x,-.75+cao,z,(R()-.5)*.35,R()*6,(R()-.5)*.35,.5+R()*.6));if(R()<.24)Ho.push(M(x+.4,.0+R()*.35,z,(R()-.5)*.3,R()*6,0,.8+R()*.5))}
  for(let i=0;i<(q.nhe?150:300);i++){const x=21.3+pow(R(),.8)*17,z=30+R()*37,cao=R()<.4?.25+R()*.5:.03;L.push(M(x,-.75+cao,z,(R()-.5)*.35,R()*6,(R()-.5)*.35,.5+R()*.6));if(R()<.3)Ho.push(M(x+.4,.15+R()*.55,z,(R()-.5)*.3,R()*6,0,.8+R()*.5))}
  {const cg=new Khoi();cg.gop(hoaSen(),M());cg.tru(0,-1.1,0,.035,.03,1.1,'#5f8a45',5);const nu=new Khoi();nu.gop(hoaSen('#e84f93','#ffb3d2',.32),M(0,0,0,0,0,0,.8,1.1,.8));nu.tru(0,-1.1,0,.035,.03,1.1,'#5f8a45',5);rai(sc,laSen(),L,{vl:mo({side:HAI_MAT})});rai(sc,cg,Ho.filter((_,i)=>i%3),{vl:mo({side:HAI_MAT,emissive:'#33101c'})});rai(sc,nu,Ho.filter((_,i)=>i%3==0),{vl:mo({side:HAI_MAT,emissive:'#33101c'})})}
  // người dạo sân
  dungDoan(sc,khachNgo(),{bong:{huong:[84,-96],dai:2.1,k:.42,mau:'#4a2f2a'}});
  [['#8f5ad0',true,13.6,46,.5,'non'],['#fbf6ff',true,14.8,45.2,.2]].forEach(([m,n,x,z,r,tay])=>{const k=aoDai(m,n,{tay}).luoi(mo({side:HAI_MAT}));k.position.set(x,-.2,z);k.rotation.y=r;sc.add(k)});['#fbf7ff','#f4eefb'].forEach((m,i)=>sc.add(ten(xeDap(m).luoi(mo({side:HAI_MAT}),{bong:false}),'xedap'+i)));sc.add(ten(dv('bongChan',2,{huong:[84,-96],dai:2.1,k:.42,mau:'#4a2f2a'}),'xedapb'));
  sc.add(nuoc({y:-.8,sau:'#263f36',nong:'#5a6b46',song:.4,guong:.4,lapLanh:'#ffe2a6',nang:.5,keo:.8}));
  const vt=[],K=ngau(4);for(let i=0;i<60;i++){vt.push(V(21.2+pow(K(),.8)*24,-.74,32+K()*40))}vt.sort((a,b)=>b.z-a.z);sc.add(hoaDang(vt,.85));
  return{sc,mt,khung:{cam:{o:[25.5,3.6,72],n:[-6.5,9.6,-2],f:38},doc:{o:[22,3.6,74],n:[3,11,0],f:58},ga:[-.09,-.06],gd:.02,lech:.2}}
}

/* ---------- Cầu Trường Tiền: 402,6 m, sáu nhịp mỗi nhịp 67 m, dầm thép vòm hình vành lược, sông Hương lúc hoàng hôn tím ---------- */
export function truongTien(q){
  const sc=new T.Scene(),R=ngau(41),D=7.6;
  const mt={sun:V(-.93,.062,-.28).normalize(),fa:srgb('#8a68b8'),fb:srgb('#ffa882'),fd:.0026,fh:.05,fy:0,sac:{no:.38,nguong:.86,tia:.3,toi:[.015,.0,.04],am:[1.05,.99,.96],bh:1.12,tp:1.05,vi:.36}};
  sc.add(troi({dinh:'#241c62',giua:'#a05fb8',may:'#ffc6a4',mayToi:'#8450a4',doMay:.58,sao:.6,matTroi:.0012,mauMatTroi:'#ffe6b0',mayCao:1.2}));
  sc.add(nang({troi:'#b59af0',dat:'#8a5a78',kt:1.5,nang:'#ffa878',kn:2.9,tu:[-200,34,-40],den:[0,5,0],bong:150,xa:520,net:q.net,phu:{mau:'#d9b8ff',k:1,tu:[120,60,140]}}));const dl=[];
  // cầu chạy theo trục z (bắc nam), nhìn từ phía đông về phía tây
  const S=67.1,n=6,Z0=-S*4.35,th=new Khoi(),be=new Khoi(),ds=new Khoi(),qs=[],thep=loang('#c3bcd8',.05,.3),B=3.4,AN=['#b46bff','#ff7ab8','#ffb347','#7ad0ff','#c98bff','#ff8f6b'];
  be.hop(0,D-.35,Z0+S*n/2,B*2+.8,.55,S*n+40,'#8d84a8');for(const s of[-1,1]){be.hop(s*(B+1.6),D-.2,Z0+S*n/2,2.2,.25,S*n+40,'#a79ec2');th.hop(s*(B+2.6),D+.95,Z0+S*n/2,.09,.09,S*n+40,thep);th.hop(s*(B+2.6),D+.5,Z0+S*n/2,.05,.05,S*n+40,thep);for(let z=0;z<S*n;z+=2.24)th.hop(s*(B+2.6),D+.42,Z0+z,.06,1.05,.06,thep);th.hop(s*B,D-.15,Z0+S*n/2,.4,.95,S*n+4,thep)}
  for(let i=0;i<n;i++){const za=Z0+i*S,m=12,h=u=>2.1+8.1*pow(sin(PI*clamp(u*.94+.03)),.78);
    for(const s of[-1,1]){let p;for(let j=0;j<=m;j++){const u=j/m,z=za+.6+u*(S-1.2),y=D+h(u),t=V(s*B,y,z),b=V(s*B,D+.2,z);th.thanh(b,t,.13,thep,5);if(p){th.thanh(p,t,.27,thep,7);const lo=V(s*B,D+.25,p.z);j<=m/2?th.thanh(V(s*B,p.y,p.z),V(s*B,D+.25,z),.1,thep,4):th.thanh(lo,t,.1,thep,4);
        for(let k=0;k<3;k++){const f=(k+.5)/3,X=V().lerpVectors(p,t,f);ds.them(new T.SphereGeometry(.13,5,4),'#fff4e0',M(X.x+s*.3,X.y+.1,X.z));}qs.push([s*(B+.3),(p.y+t.y)/2+.2,(p.z+t.z)/2,3.6,AN[i]]);dl.push([s*(B+1),(p.y+t.y)/2,(p.z+t.z)/2,9,AN[i],5])}p=t;
      if(s>0&&j>0&&j<m&&h(u)>5){th.thanh(V(-B,y,z),V(B,y,z),.12,thep,5);if(j<m-1){const u2=(j+1)/m,z2=za+.6+u2*(S-1.2);if(h(u2)>5)th.thanh(V(-B,y,z),V(B,D+h(u2),z2),.07,thep,4)}}}}
    qs.push([B+1,D+1.2,za+S/2,9,AN[i]])}
  const tru=loang('#a394a8',.14,.5,'#7d7088');for(let i=0;i<=n;i++){const z=Z0+i*S;be.hop(0,D/2-1.6,z,10.5,D+1.6,2.9,tru);for(const s of[-1,1])be.tru(s*5.2,-2.6,z,1.45,1.45,D+1.6,tru,14);be.hop(0,D-.9,z,13.6,.6,3.8,'#b8aac0');be.hop(0,.1,z,13,1.1,4.6,tru)}
  // người đi trên cầu: nữ sinh áo dài
  dungDoan(sc,khachTT(),{bong:{k:.4}});const ng=nguoiCau();for(const[ten_,k]of[['xe',xeDap('#f8f3ff')]]){const nm=new T.InstancedMesh(k.hinh(),mo({side:HAI_MAT}),ng[ten_].length);nm.frustumCulled=false;sc.add(ten(nm,ten_))}
  th.nuong(dl);be.nuong(dl);sc.add(th.luoi(bong({specular:'#fff',shininess:50,emissive:'#241a40'},{ld:1})),be.luoi(mo({},{c:'da',ld:1})),ds.luoi(sang({},{sang:1.6}),{bong:false}));
  // hai bờ
  const bo=new Khoi(),nha=new Khoi(),cs=new Khoi(),cy=new Khoi();
  const bac=Z0-6,nam=Z0+S*n+6;// bờ bắc xa, bờ nam gần
  bo.hop(-120,-.4,bac-60,900,4.4,120,loang('#5d5a6e',.12,.06,'#4d6152'));bo.hop(-120,.2,nam+60,900,4.4,120,loang('#5d5a6e',.12,.06,'#4d6152'));
  for(let i=0;i<46;i++){const x=70-i*11-R()*4,h=5+R()*9,w=8+R()*4;if(abs(x)<9)continue;nha.hop(x,1.8+h/2,bac-20-R()*12,w,h,9,loang(['#a88fb4','#c0a0a8','#9486b8'][i%3],.06,.1));nha.them(new T.ConeGeometry(w*.76,2.6,4),'#8a4a52',M(x,1.8+h+1.3,bac-22,0,PI/4,0,1,1,.8));for(let j=0;j<h/3;j++)for(let k=0;k<3;k++)if(R()<.55)cs.hop(x-w/3+k*w/3,3.4+j*3,bac-15.4+0*R(),1.1,1.3,8.9*0+.1,'#ffd08a')}
  // chợ Đông Ba: lầu chuông
  {const x=62,z=bac-26;nha.hop(x,8,z,16,13,14,'#d8b48c');nha.hop(x,18,z,9,8,9,'#e3c49a');mai(nha,x,21.6,z,13,13,4,{mau:'#b0503c',toi:'#6e2a28',up:1.2,rong:false,gan:1.2})}
  for(let i=0;i<34;i++){const x=80-i*13-R()*5;if(abs(x)<12)continue;const p=i%5==2;p?phuong(cy,x,1.6,bac-7-R()*4,6+R()*3,5.4,{sl:14,n:7,hoa:'#ff4a3a',hoa2:'#ff8f5a'}):cay(cy,x,1.6,bac-7-R()*4,6+R()*4,4.3,{la:'#2f4a50',la2:'#86a076',n:5,sl:12})}
  for(let i=0;i<20;i++){const x=-16-i*15-R()*6;cay(cy,x,2.2,nam+4+R()*6,8+R()*4,5.4,{la:'#2c4748',la2:'#7f9670',n:5,sl:16})}
  // cành phượng nở đỏ rủ vào khung hình từ bờ nam
  phuong(cy,58.6,.5,57,8.6,6.6,{n:13,sl:30,ty:.8});{const gd=new Khoi(),l=layLa(cy),c=[];gd.them(tangDa(1,3,2),loang('#55603a',.2,.6,'#6f7a44'),M(60.5,-.1,57,0,.4,0,7,.9,5));bo.gop(gd,M());for(let i=0;i<150;i++){const a=R()*6.28,d=pow(R(),.4);c.push([60.5+cos(a)*6.7*d,.62*sqrt(max(0,1-d*d))-.1,57+sin(a)*4.8*d,.7+R()*.9])}bui(l,c,R,'#4d6b3c','#b9a864',O.CO,.1)}
  // núi phía tây
  const nui=new Khoi();[[620,'#8361ae',44],[820,'#9a72b8',84],[1050,'#b384bc',122]].forEach(([r,m,h],l)=>{let pr;for(let i=0;i<=80;i++){const a=-PI*.93+i/80*PI*.95-PI*.32,p=[cos(a)*r,sin(a)*r,4+h*(.12+1.25*pow(fbm(i*.105+l*11,l*3+2),1.4))];if(pr)nui.tam([pr[0],-3,pr[1]],[p[0],-3,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],m);pr=p}});
  sc.add(bo.luoi(mo({},{c:'co'}),{bong:false}),nha.luoi(mo(),{bong:false}),cs.luoi(sang({},{sang:1.3}),{bong:false}),cy.luoi(mo({},{c:'go'}),{bong:false}),nui.luoi(sang({side:HAI_MAT}),{bong:false}));
  // thuyền rồng
  const tr=thuyenRong(),tg=tr.k.hinh(),sg=tr.s.hinh(),m1=bong({side:HAI_MAT,specular:'#ffdf9a',shininess:40,emissive:'#1c0f10'}),m2=sang({},{sang:1.5});
  [[27,52,-2.35,1.12],[4+30,8,-1.95,1],[-34,20,-1.5,1],[52,-46,-2.6,1]].forEach(([x,z,r,k],i)=>{const g=new T.Group(),a=new T.Mesh(tg,m1),b=new T.Mesh(sg,m2),c=quang([[0,2.2,2.2,3.2,'#ffb45a'],[0,2.2,-1.6,3.2,'#ffb45a'],[0,2.2,-5,3,'#ff9a4a'],[0,3.5,8.6,1.6,'#ffd27a']],{k:.5});a.castShadow=true;g.add(a,b,c);g.position.set(x,0,z);g.rotation.y=r;g.scale.setScalar(k);sc.add(ten(g,'thuyen'+i))});
  sc.add(quang(qs,{k:.34}));
  sc.add(dv('canhRoi',{n:q.nhe?50:130,tam:[58,8,66],rong:[52,16,44],mau:['#ff4a3a','#ff7a5a','#ff9ac0'],co:.15,gio:[-.9,-.4,-.2]}));sc.add(dv('chim',[[10,26,-10,34,-.17,1.3],[14,27.5,-13,36,-.17,1.2],[6,27,-7,33,-.17,1.2],[2,29,-4,35,-.17,1.1],[18,29,-16,38,-.17,1.1]],{mau:'#5a3f78'}));sc.add(dv('suong',[[-120,5,-30,260,16,.42],[-60,4,40,160,12,.3],[-200,8,-90,320,24,.5]],{sang:'#ffd0c8'}));
  sc.add(nuoc({sau:'#241850',nong:'#6a4488',song:.72,guong:.46,lapLanh:'#ffc79a',nang:1.5,keo:1.5}));
  const vt=[],K=ngau(8);for(let i=0;i<60;i++){const u=pow(K(),.7);vt.push(V(58-u*44,.05,78-u*52+(K()-.5)*30*(0.35+u)))}vt.sort((a,b)=>(b.x+b.z)-(a.x+a.z));sc.add(hoaDang(vt,1));
  return{sc,mt,khung:{cam:{o:[66,4.6,84],n:[8,8.8,28],f:45},doc:{o:[58,5,86],n:[10,9,40],f:62},ga:[-.04,-.05],gd:.05,lech:.1,bongDong:6}}
}
// nữ sinh áo dài tím đi bộ và đạp xe trên cầu
const S1=67.1,ZC=-S1*4.35,LT=loi([5.2,7.56,ZC+S1*3],[5.2,7.56,ZC+S1*5.9]),khachTT=()=>xepDoan(141,20,LT.dai,{lan:.16,co:1.08,loai:[0,1,0,3,0,1,6,5]}),nguoiCau=()=>{const R=ngau(141),o={xe:[]};for(let i=0;i<7;i++)o.xe.push({z:ZC+S1*3.4+R()*S1*2.4,v:(R()<.5?-1:1)*(2.4+R()*1.2),x:1.2+R()*1.3});return o};
function dongTruongTien(tim){const kh=diDao(tim,khachTT(),LT.di),o=nguoiCau(),D=7.6,b=[0,1,2,3].map(i=>tim('thuyen'+i)),m={xe:tim('xe')},g0=b.map(g=>({x:g.position.x,z:g.position.z}));return{chay(t,dt){kh(t,dt);b.forEach((g,i)=>{g.position.y=sin(t*.8+i)*.06;g.rotation.z=sin(t*.6+i)*.012;const u=sin(t*.02+i*1.7)*4;g.position.x=g0[i].x+sin(g.rotation.y)*u;g.position.z=g0[i].z+cos(g.rotation.y)*u});for(const k of['xe']){o[k].forEach((p,i)=>{p.z+=p.v*dt;if(p.z>ZC+S1*5.9)p.v=-abs(p.v);if(p.z<ZC+S1*3)p.v=abs(p.v);m[k].setMatrixAt(i,M(p.v>0?p.x:k=='xe'?-p.x+2.6:p.x,D-.06+(k=='xe'?0:abs(sin(t*2+i))*.03),p.z,0,p.v>0?0:PI,0,1.08))});m[k].instanceMatrix.needsUpdate=true}}}}
export function thuyenRong(){const k=new Khoi(),s=new Khoi(),n=14,w=z=>1.55*pow(max(0,1-pow(abs(z)/8.2,3)),.6)+.12,yk=z=>-.35+pow(abs(z)/8,3)*1.1,yt=z=>.75+pow(abs(z)/8,3)*.8;
  for(let i=0;i<n;i++){const a=-8+i/n*16,b=-8+(i+1)/n*16;for(const e of[-1,1]){const A=[e*w(a),yt(a),a],B=[e*w(b),yt(b),b],C=[e*w(b)*.55,yk(b),b],Dd=[e*w(a)*.55,yk(a),a];e>0?k.tam(A,Dd,C,B,'#2f8a5f'):k.tam(B,C,Dd,A,'#2f8a5f');const A2=[e*w(a)*1.03,yt(a)+.16,a],B2=[e*w(b)*1.03,yt(b)+.16,b];e>0?k.tam(A2,A,B,B2,'#f0b62e'):k.tam(B2,B,A,A2,'#f0b62e')}k.tam([-w(a),yt(a)-.06,a],[-w(b),yt(b)-.06,b],[w(b),yt(b)-.06,b],[w(a),yt(a)-.06,a],'#9a6a45')}
  for(let i=0;i<6;i++)for(const e of[-1,1])k.tru(e*1.25,.7,-5.6+i*1.85,.07,.07,2.05,'#c23a28',6);
  const m=12;for(let i=0;i<m;i++){const a=PI*i/m,b=PI*(i+1)/m,f=(t,z)=>[cos(t)*1.75,2.62+sin(t)*.82,z];const c=i%2?'#f2bb35':'#e29a1c';k.tam(f(b,-6.4),f(b,4.4),f(a,4.4),f(a,-6.4),c)}
  for(const z of[-6.4,4.4]){k.them(new T.CircleGeometry(1.75,16,0,PI),'#c8452c',M(0,2.62,z,0,z>0?0:PI,0,1,.47,1))}k.hop(0,2.6,-1,3.5,.12,10.9,'#b8321f');
  for(const e of[-1,1]){k.hop(e*1.22,1.05,-1,.08,.6,9.4,'#d8a03a');for(let i=0;i<5;i++){s.them(new T.SphereGeometry(.2,9,7),i%2?'#ff7048':'#ffd06a',M(e*1.55,2.25,-5+i*2,0,0,0,1,1.25,1))}}s.hop(0,1.75,-1,2,.05,8.6,'#ffcf87');
  // đầu rồng ở mũi, đuôi ở lái
  const c=new T.CatmullRomCurve3([V(0,.9,6.6),V(0,1.4,8),V(0,2.5,8.5),V(0,3.3,8.2),V(0,3.7,8.7)]);k.them(new T.TubeGeometry(c,16,.32,9),'#2f8a5f');k.them(new T.SphereGeometry(.46,10,8),'#f0b62e',M(0,3.75,8.75,0,0,0,.85,.85,1.25));k.hop(0,3.72,9.35,.5,.24,.8,'#f0b62e');k.hop(0,3.42,9.2,.42,.14,.7,'#d8452c');for(const e of[-1,1]){k.them(new T.ConeGeometry(.09,.95,6),'#ffe08a',M(e*.22,4.35,8.35,-.7,0,e*-.25));s.them(new T.SphereGeometry(.09,7,5),'#fff',M(e*.33,3.92,9.05));for(let i=0;i<4;i++)k.them(new T.ConeGeometry(.13,.8,5),i%2?'#ff7a3a':'#ffc23a',M(e*.3,3.55-i*.42,8.05-i*.04,-1.9,0,e*.5))}
  const d=new T.CatmullRomCurve3([V(0,1.1,-7),V(0,2,-8.2),V(0,3.1,-8.5),V(0,3.9,-8),V(0,4.5,-8.5)]);k.them(new T.TubeGeometry(d,16,.2,7),'#2f8a5f');for(let i=0;i<4;i++)k.them(new T.ConeGeometry(.17,1.1,5),i%2?'#ff7a3a':'#ffc23a',M(0,4.4-i*.3,-8.6,-.5-i*.35,0,0));return{k,s}}

/* ---------- Chùa Thiên Mụ: tháp Phước Duyên bát giác bảy tầng, cao 21 m, trên đồi Hà Khê bên sông Hương ---------- */
export function thienMu(q){
  const sc=new T.Scene(),R=ngau(53),Y=9.2;
  const mt={sun:V(.72,.26,.3).normalize(),fa:srgb('#e6d2e0'),fb:srgb('#ffcf96'),fd:.0032,fh:.3,fy:0,gio:.8,sac:{no:.34,nguong:.9,toi:[.0,.012,.03],am:[1.05,1.0,.93],bh:1.18,tp:1.1,vi:.14}};
  sc.add(troi({dinh:'#3f78cc',giua:'#a9c2f0',may:'#fff0d8',mayToi:'#d6a8bc',doMay:.62,matTroi:0,mayCao:1.2}));
  sc.add(nang({troi:'#cfe4ff',dat:'#7f8450',kt:1.35,nang:'#ffdc9c',kn:3.6,tu:[84,44,62],den:[0,8,0],bong:62,xa:240,net:q.net,nb:.1,phu:{mau:'#ffe4c4',k:.4,tu:[-60,20,80]}}));
  // đồi
  const cao=(x,z)=>{const s=smooth(35,13,z+abs(x)*.02),e=smooth(96,40,abs(x+6));return -1.4+s*(Y+1.4)*mix(.38,1,e)-(abs(x)<5&&z>13&&z<33?1.2:0)+(fbm(x*.06+1,z*.06+7,4)-.45)*2.4*(1-smooth(40,20,abs(x))*smooth(20,10,z))*s};
  const dat=new Khoi(),G=q.nhe?56:84,co=loang('#7da24a',.16,.16,'#56823f');for(let i=0;i<G;i++)for(let j=0;j<G;j++){const X=a=>-130+a/G*260,Z=a=>-90+a/G*132,p=(a,b)=>[X(a),cao(X(a),Z(b)),Z(b)];dat.tam(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),(v,w)=>w.y>.72?co(v):loang('#a08a68',.14,.3,'#7c7a4c')(v))}
  // kè, đường ven sông, bậc lên chùa
  const da=new Khoi(),ke=loang('#a3988a',.14,.5,'#857a6c');da.hop(0,.1,35.4,260,2.8,1.2,ke);da.hop(0,1.0,32.6,260,1.2,6,loang('#b9ab98',.08,.2));
  const nB=22;for(let i=0;i<nB;i++)da.hop(0,1.5+(i+.5)*(Y-1.5)/nB-.5,29-i*.66,9.6,(Y-1.5)/nB+1,.72,i%2?'#cfc4b2':'#c0b4a2');for(const s of[-1,1]){for(let i=0;i<nB;i++)da.hop(s*5.2,1.5+(i+.5)*(Y-1.5)/nB-.9,29-i*.66,.8,3.7,.72,loang('#b5a894',.12,.5));da.hop(s*2.2,1.5+Y/2-.3,21.8,.0001,.0001,.0001,'#fff')}
  for(let i=0;i<7;i++)da.hop(0,-.6+i*.28,38.6-i*.42,8,.6,.5,'#b8ad9c');
  // bốn trụ biểu
  for(const[x,h]of[[-6.4,8.2],[-2.9,9],[2.9,9],[6.4,8.2]]){da.hop(x,Y-.2+h/2-1.2,13.2,1.05,h,1.05,loang('#d9c39c',.12,.6,'#b89f7c'));da.hop(x,Y+h-1.6,13.2,1.5,.35,1.5,'#cdb48a');da.hop(x,Y+h-1.15,13.2,.95,.6,.95,'#e4d2ac');da.hop(x,Y+h-.75,13.2,1.35,.24,1.35,'#c9ae82');da.them(new T.SphereGeometry(.45,10,8),'#d9b76a',M(x,Y+h-.2,13.2,0,0,0,1,1.15,1));da.hop(x,Y+h*.45-1,13.76,.5,h*.55,.05,'#a35340');da.hop(x,Y-.6,13.2,1.5,1,1.5,'#b7a184')}
  // sân và tháp
  da.hop(0,Y-.35,1.5,34,.9,24,loang('#c7b293',.09,.3,'#b09a7c'));
  const th=new Khoi(),gm=loang('#d9a888',.12,.7,'#b98a70'),go=loang('#ecd2ac',.08,.7);let y=Y+.1;const bg=(r,h,yy,m,r2=r)=>th.them(new T.CylinderGeometry(r2,r,h,8,1).rotateY(PI/8),m,M(0,yy+h/2,-1),{phang:1});
  bg(5.2,.5,y,'#b9a68c');y+=.5;bg(4.6,.45,y,'#cdb99b');y+=.45;
  for(let f=0;f<7;f++){const r=3.75-f*.33,h=2.55-f*.13;bg(r,h,y,gm,r*.985);const ap=r*cos(PI/8);
    for(let i=0;i<8;i++){const a=i*PI/4,cx=sin(a),cz=cos(a),w=2*r*sin(PI/8),pm=(u,v,d)=>[cx*(ap+d)+cz*u,y+v,-1+cz*(ap+d)-cx*u];
      // gờ góc, cửa vòm và ô khám
      th.hop(cx*0+sin(a+PI/8)*r*.985,y+h/2,-1+cos(a+PI/8)*r*.985,.26,h,.26,go,a+PI/8);const tw=i%2?.26:.36,th1=h*.6,seg=7,c=i%2?'#8f5b46':'#4b2a24';const P=[pm(-w*tw/1.1,.18,.04),pm(w*tw/1.1,.18,.04)];for(let k=0;k<=seg;k++){const b=k/seg*PI;P.push(pm(cos(b)*w*tw/1.1,th1+sin(b)*w*tw/1.1*.9,.04))}for(let k=1;k<P.length-1;k++){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...P[0],...P[k],...P[k+1]],3));g.computeVertexNormals();th.them(g,c)}
      th.thanh(V(...pm(-w*.34,.15,.06)),V(...pm(-w*.34,h*.6,.06)),.05,go,4);th.thanh(V(...pm(w*.34,.15,.06)),V(...pm(w*.34,h*.6,.06)),.05,go,4)}
    y+=h;bg(r*1.03,.16,y-.16,go);bg(r*1.02,.2,y,gm,r*1.2);y+=.2;bg(r*1.24,.12,y,'#c98f70');y+=.12;bg(r*1.24,.34,y,loang('#a8604c',.12,1.2),r*.93);y+=.34;
    for(let i=0;i<8;i++){const a=(i+.5)*PI/4;th.them(new T.ConeGeometry(.13,.55,5),'#d9b48a',M(sin(a)*r*1.24,y-.2,-1+cos(a)*r*1.24,0,a,0))}}
  bg(1.35,.4,y,go,1.0);y+=.4;bg(1.05,.8,y,'#c78a6a',.4);y+=.8;for(const[r,h]of[[.5,.5],[.34,.34],[.42,.5],[.2,.4]]){th.them(new T.SphereGeometry(r,12,9),'#e3b65a',M(0,y+h/2,-1,0,0,0,1,h/r/1.9,1));y+=h*.86}th.them(new T.ConeGeometry(.1,1.1,8),'#e3b65a',M(0,y+.4,-1));
  // hai nhà bia lục giác, cổng tam quan phía sau
  const nh=new Khoi();for(const s of[-1,1]){const x=s*11.5,z=1;for(let i=0;i<6;i++){const a=i*PI/3;nh.tru(x+cos(a)*2.3,Y,z+sin(a)*2.3,.2,.2,2.8,'#c56a48',8)}nh.hop(x,Y+1.3,z,1.3,2.4,.5,'#8d8a80');nh.them(new T.ConeGeometry(3.7,1.5,6),(v)=>mau(nhieu(v.x*4,v.z*4)>.5?'#c98a3a':'#a8662c'),M(x,Y+3.5,z,0,PI/6,0),{phang:1});nh.them(new T.CylinderGeometry(1.4,1.7,.7,6),'#d8b48a',M(x,Y+4.2,z,0,PI/6,0));nh.them(new T.ConeGeometry(2.3,1.3,6),'#b8742f',M(x,Y+5.1,z,0,PI/6,0),{phang:1});nh.them(new T.SphereGeometry(.25,8,6),'#e8c26a',M(x,Y+5.9,z))}
  nh.hop(0,Y+1.8,-15,22,3.8,3.4,loang('#c98f68',.1,.4));for(const x of[-6,0,6])nh.hop(x,Y+1.4,-13.2,2.3,2.9,.2,'#4b2a24');mai(nh,0,Y+5.4,-15,11.5,6,2,{mau:'#c9812f',toi:'#7a4418',up:.7});for(const s of[-1,1])mai(nh,s*8.4,Y+3.7,-15,8,5.6,1.6,{mau:'#c9812f',toi:'#7a4418',up:.6});nh.hop(0,Y+4.6,-15,8.6,1.8,3,'#b5563c');nh.hop(-32,Y+.6,-13,42,2.6,.7,loang('#d0a57c',.12,.4,'#b08a68'));nh.hop(32,Y+.6,-13,42,2.6,.7,loang('#d0a57c',.12,.4,'#b08a68'));
  mai(nh,0,Y+4.4,-40,26,14,4,{mau:'#b8742f',toi:'#6e3e18',up:1.1,gan:1});nh.hop(0,Y+2,-40,22,5,11,'#a8452f');
  // thông và cây bóng mát
  const cy=new Khoi();const thong_=(x,z,h)=>{thong(cy,x,cao(x,z)-.3,z,h,{R:ngau(floor(x*9+z*5)),sl:q.nhe?11:17})};
  for(let i=0;i<30;i++){const s=i%2?1:-1,x=s*(17+R()*42),z=-24+R()*(s<0?24:36);thong_(x,z,(s<0?7.5:9)+R()*5)}for(let i=0;i<8;i++){const s=i%2?1:-1;thong_(s*(9.5+R()*4),12.4+R()*2.4-20*(i>3),8+R()*4)}
  for(let i=0;i<46;i++){const x=-125+R()*250;if(x>-26&&x<12)continue;const z=22+R()*8;const p=R()<.12;p?phuong(cy,x,cao(x,z),z,5+R()*2,4.2,{sl:18}):cay(cy,x,cao(x,z),z,4.4+R()*4,3.4,{la:'#376a30',la2:'#aec255',n:5,sl:20})}for(let i=0;i<40;i++){const x=-125+R()*250,z=-85+R()*50;cay(cy,x,cao(x,z),z,10+R()*6,6.4,{la:'#2f5f36',la2:'#8fae55',n:5,sl:14,xa:1})}
  {const l=layLa(cy),c=[],h=[];for(let i=0;i<(q.nhe?1200:3200);i++){const x=-46+R()*96,z=14+R()*18.5;if(abs(x)<6.4)continue;const u=R()<.93;(u?c:h).push([x,cao(x,z)-.05,z,u?.55+R()*.7:.34+R()*.26])}bui(l,c,R,'#4c8034','#c0ca5e');bui(l,h,R,'#ffd9f0','#ffd45a',O.HOA,.05);const n=[];for(let i=0;i<150;i++){const x=-44+R()*92;if(abs(x)<6)continue;n.push([x,.1,36.4+R()*.7,1.2+R()*1.1])}bui(l,n,R,'#5a8a3c','#cdd06a',O.CO,.1)}
  for(const[x,z,h]of[[-34,30.5,11],[-38,29,12],[27,30.6,10.5],[31,29.5,12],[44,30,11]])tre(cy,x,1.4,z,h,{n:13});
  sc.add(dat.luoi(mo({},{c:'co',n:'co'})),da.luoi(mo({},{c:'da'})),th.luoi(mo({side:HAI_MAT},{c:'vua'})),nh.luoi(mo({side:HAI_MAT},{c:'ngoi'})),cy.luoi(mo({},{c:'go'})));
  // núi xa
  const nui=new Khoi();[[300,'#9dc0ae',26],[430,'#b0cfc0',50]].forEach(([r,m,h],l)=>{let pr;for(let i=0;i<=70;i++){const a=-PI-.2+i/70*(PI+.4),p=[cos(a)*r,sin(a)*r,6+h*(.15+1.2*fbm(i*.13+l*7,l*3+5))];if(pr)nui.tam([pr[0],-3,pr[1]],[p[0],-3,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],m);pr=p}});sc.add(nui.luoi(sang({side:HAI_MAT}),{bong:false}));
  // bến thuyền rồng
  const tr=thuyenRong(),tg=tr.k.hinh(),sg=tr.s.hinh(),m1=bong({side:HAI_MAT,specular:'#ffdf9a',shininess:40}),m2=sang();[[-24,41.5,1.5],[17.5,42,-1.62],[35,41,1.52],[-44,43,1.6]].forEach(([x,z,r],i)=>{const g=new T.Group(),a=new T.Mesh(tg,m1);a.castShadow=true;g.add(a,new T.Mesh(sg,m2));g.position.set(x,0,z);g.rotation.y=r;sc.add(ten(g,'thuyen'+i))});
  // đò nhỏ có cô lái áo tím, sương sớm trên sông, cò trắng, khói hương
  {const g=new T.Group(),t=doNho();g.add(t.luoi(mo({side:HAI_MAT})));g.position.set(-3.5,.02,53);g.rotation.y=-1.15;sc.add(ten(g,'do'))}
  sc.add(dv('suong',[[-30,2.6,37.5,90,7,.6],[40,2.8,37,90,8,.62],[0,1.8,46,120,4.5,.42],[-50,13,-22,120,15,.72],[56,14,-24,130,17,.72],[0,12,-46,160,16,.7],[-26,9,6,60,7,.42],[30,10,2,60,8,.45]],{sang:'#fff8ea',troi:.015}));
  sc.add(dv('khoi',[[0,Y+.5,8.6,.55]],{mau:'#fff8ee',k:.24}));
  sc.add(dv('chim',[[-16,30,-20,30,.14,1.35],[-19,31.4,-23,31,.14,1.25],[-13,31,-17,29,.14,1.25],[-22,33,-26,32,.14,1.15],[-10,32.5,-14,28,.14,1.15],[-25,34.6,-29,33,.14,1.1],[10,22,10,26,-.2,.9]],{mau:'#ffffff'}));
  sc.add(dv('canhRoi',{n:q.nhe?40:90,tam:[-6,7,46],rong:[50,14,34],mau:['#fff6e0','#ffe0f0','#ffd98a'],co:.13,gio:[.6,-.3,.2]}));
  sc.add(nuoc({sau:'#2f6a68',nong:'#86b49a',song:.55,guong:.42,lapLanh:'#fff0c0',nang:.7,keo:1}));
  const vt=[],K=ngau(6);for(let i=0;i<60;i++)vt.push(V(-24+K()*50,.05,44.5+pow(K(),1.3)*22));vt.sort((a,b)=>b.z-a.z);sc.add(hoaDang(vt,.9));
  dungDoan(sc,khachMu(),{bong:{huong:[-84,-62],dai:1.8,k:.4,mau:'#33402c'}});
  return{sc,mt,khung:{cam:{o:[-13.5,3,80],n:[-7,12.2,0],f:36},doc:{o:[-4,3.6,78],n:[0,17,0],f:47},ga:[-.1,-.03],gd:-.03,lech:.2}}
}
// đò nhỏ sông Hương: cô lái đò áo dài tím đứng chèo
function doNho(){const k=new Khoi(),n=16,L=6.4,w=t=>.58*pow(max(0,1-pow(abs(t),2.4)),.6)+.03,y0=t=>-.14+.5*pow(abs(t),3.2),y1=t=>.3+.5*pow(abs(t),2.6),go=loang('#6a4a34',.25,1.4);for(let i=0;i<n;i++){const a=i/n*2-1,b=(i+1)/n*2-1;for(const e of[-1,1]){const A=[e*w(a),y1(a),a*L/2],B=[e*w(b),y1(b),b*L/2],C=[e*w(b)*.5,y0(b),b*L/2],D=[e*w(a)*.5,y0(a),a*L/2];e>0?k.tam(D,C,B,A,go):k.tam(A,B,C,D,go)}k.tam([-w(a)*.9,y1(a)-.14,a*L/2],[-w(b)*.9,y1(b)-.14,b*L/2],[w(b)*.9,y1(b)-.14,b*L/2],[w(a)*.9,y1(a)-.14,a*L/2],'#a07a52')}
  for(let i=0;i<8;i++){const a=PI*i/8,b=PI*(i+1)/8,f=(t,z)=>[cos(t)*.6,.32+sin(t)*.72,z];k.tam(f(b,-.7),f(b,1.3),f(a,1.3),f(a,-.7),i%2?'#c9a468':'#b78f55')}
  k.gop(aoDai('#7d3fc0',true),M(0,.2,-1.9,0,.1,0,1));k.thanh(V(.28,1.25,-1.6),V(1.15,-.3,-2.5),.024,'#a5744a',5);k.hop(1.2,-.36,-2.55,.05,.4,.16,'#a5744a',.5);return k}
export const DONG={ngoMon:t_=>{const kh=diDao(t_,khachNgo(),(u,r,i)=>LN[i].di(u,r)),xd=[0,1].map(i=>t_('xedap'+i)),xb=t_('xedapb');const d=[0,1,2].map(i=>t_('dieu'+i)),g=d.map(x=>x.position.clone());return{chay(t,dt){kh(t,dt);xd.forEach((x,i)=>{if(!x)return;const a=2.2-t*.155-i*.17,rx=10.5-i*1.3,rz=13.5-i*1.3,hx=sin(a)*rx,hz=-cos(a)*rz;x.position.set(cos(a)*rx,-.2,38+sin(a)*rz);x.rotation.set(0,atan2(hx,hz),-.05);x.updateMatrix();xb?.setMatrixAt(i,x.matrix)});if(xb)xb.instanceMatrix.needsUpdate=true;d.forEach((x,i)=>{x.position.set(g[i].x+sin(t*.27+i*2)*2.4,g[i].y+sin(t*.41+i)*1.1,g[i].z);x.rotation.set(-.25+sin(t*.7+i)*.08,sin(t*.33+i)*.25,sin(t*.52+i*1.3)*.16)})}}},truongTien:dongTruongTien,
  thienMu:t_=>{const kh=diDao(t_,khachMu(),(u,r,i)=>LM[i].di(u,r));const b=[0,1,2,3].map(i=>t_('thuyen'+i)),d=t_('do');return{chay(t,dt){kh(t,dt);b.forEach((g,i)=>{g.position.y=sin(t*.8+i)*.05});d.position.set(-3.5+sin(t*.03)*5,.02+sin(t*.9)*.03,53+cos(t*.03)*1.6);d.rotation.z=sin(t*.9)*.02;d.rotation.y=-1.15+sin(t*.05)*.12}}}};
