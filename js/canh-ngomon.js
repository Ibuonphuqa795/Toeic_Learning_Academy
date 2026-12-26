// Ngọ Môn, Hoàng thành Huế. 1 đơn vị = 1 m.
import {T,PI,sin,cos,abs,max,pow,floor,hypot,atan2,mix,ngau,fbm,V,mau,srgb,M,Khoi,loang,mo,bong,sang,troi,nuoc,quang,nang,hoaDang,dat as dv,ten,aoDai,cay,phuong,bui,layLa,rai,mai,O,HAI_MAT,bong_,sign,xeDap,hoaSen,laSen} from './nen3d.js';
import {xepDoan,dungDoan,diDao,loi,linhTrieu} from './nguoi.js';

const HV='#f0b22a',HV2='#a8600f',TL='#3f9a5e',TL2='#1d4f38',SON='#a3291d';
// lối đi của du khách
const LN=[loi([-13,-.18,66],[-11.6,-.18,34],[-10.7,-.18,9]).rong(-1.2,1.2),loi([11.7,-.18,64],[11.7,-.18,34],[11.4,-.18,9]).rong(-.8,.95),loi([-8.4,-.18,41.6],[8.4,-.18,41.6]).rong(-1,1)],khachNgo=()=>xepDoan(47,17,LN,{loai:[0,1,5,3,6,2,1,4,7,0]});
// đội đổi gác đi vòng quanh sân theo hàng đôi, hai cờ dẫn đầu
const LG=(()=>{const p=[];for(let i=0;i<=56;i++){const a=i/56*2*PI,c=cos(a),s=sin(a),e=v=>sign(v)*pow(abs(v),.62);p.push([1+e(c)*7.2,-.18,23.5+e(s)*14.5])}return loi(...p)})(),doiGac=()=>{const ng=[];for(let r=0;r<7;r++)for(const s of[-1,1])ng.push({l:r?8:9,i:(r?r-1:0)*2+(s>0),du:-r*1.45,dr:s*.62,co:1.02,ph:s>0?0:.12});return{ds:[{tu:0,dai:1e9,u:LG.dai*1.2,s:1,v:.72,r:0,di:1e9,dung:0,nhin:1,hang:1,ng}],dem:[0,0,0,0,0,0,0,0,12,2]}},vongG=(u,r)=>LG.di(u%LG.dai,r);
// đôi rồng chầu mặt nhật trên nóc lầu giữa
function rongNoc(k,x,y,z,r){for(const s of[-1,1]){let p;const n=26;for(let i=0;i<=n;i++){const t=i/n,v=V(x+s*mix(.95,r,t),y+.34+.24*sin(t*15+1.2)*(1-t*.3)+.5*pow(t,6),z);if(p){k.thanh(p,v,mix(.15,.05,t),i%2?'#f2c24a':'#3f9a5e',7,mix(.15,.05,t+1/n));if(i%2)k.them(new T.ConeGeometry(.06,.26,4),'#e8502c',M(v.x,v.y+.2,z))}p=v}k.them(new T.SphereGeometry(.2,9,7),'#f2c24a',M(x+s*.86,y+.72,z,0,0,0,1.25,.9,.85));k.hop(x+s*.62,y+.68,z,.24,.13,.16,'#f2c24a');for(const e of[-1,1])k.thanh(V(x+s*.92,y+.86,z+e*.08),V(x+s*1.28,y+1.22,z+e*.16),.035,'#ffe08a',4,.012)}
  k.them(new T.TorusGeometry(.3,.06,6,20),'#ffd45c',M(x,y+.72,z));k.them(new T.SphereGeometry(.22,10,8),'#e8402c',M(x,y+.72,z,0,0,0,1,1,.6));for(let i=0;i<7;i++){const a=PI*(i+.0)/6;k.them(new T.ConeGeometry(.05,.24,4),'#ff8a3a',M(x+cos(a)*.44,y+.72+sin(a)*.44,z,0,0,a-PI/2))}}
/* ---------- Ngọ Môn: nền chữ U rộng gần 58 m, năm lối đi, lầu Ngũ Phụng chín bộ mái, mái giữa lợp ngói vàng ---------- */
export function ngoMon(q){
  const sc=new T.Scene(),R=ngau(31);
  const mt={sun:V(-.55,.23,.42).normalize(),fa:srgb('#f2cbc0'),fb:srgb('#ffd59a'),fd:.0021,fh:.0,fy:0,gio:1.1,sac:{no:.3,nguong:.92,toi:[.02,.0,.03],am:[1.05,1.0,.93],bh:1.12,tp:1.08,vi:.14}};
  sc.add(troi({dinh:'#2a5db8',giua:'#95b8ea',may:'#ffeacc',mayToi:'#dba0a8',doMay:.44,matTroi:0,mayCao:1.2,tich:{oc:q.nhe?4:5,k:.95,cao:1.75,mau:'#ffe6c2',toi:'#b59ac0',lech:11.2}}));
  sc.add(nang({troi:'#c9d2ff',dat:'#9a6844',kt:1.35,nang:'#ffcb88',kn:4.4,tu:[-98,48,84],den:[0,4,14],bong:72,xa:300,net:q.net,nb:.09,phu:{mau:'#ffd9c0',k:.4,tu:[80,30,60]}}));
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
  // chữ đại tự trên cửa giữa, khung đá thanh quanh ba cổng chính và đôi đỉnh đồng cổ trước sân
  go.hop(0,4.62,.1,4.6,.72,.16,'#7a1f17');for(let i=0;i<2;i++){go.hop(-.9+i*1.8,4.62,.2,.62,.1,.05,'#ffd45c');go.hop(-.9+i*1.8,4.62,.2,.1,.5,.05,'#ffd45c');go.hop(-.9+i*1.8,4.42,.2,.5,.07,.05,'#ffd45c')}
  for(const[x,w,h]of[[0,3.7,4.2],[-7.4,2.6,3.7],[7.4,2.6,3.7]]){da.hop(x,h+.12,.04,w+.6,.24,.28,'#9a938a');for(const s of[-1,1])da.hop(x+s*(w/2+.16),h/2,.04,.32,h,.28,'#9a938a')}
  for(let i=0;i<3;i++)da.hop(0,-.08+i*.12,1.6-i*.42,5.6-i*.4,.14,.46,'#cbb998');
  for(const s of[-1,1]){const vx=s*12.2,vz=6.2;da.hop(vx,.18,vz,1.5,.4,1.5,'#c7b594');go.tru(vx,.38,vz,.45,.34,.35,'#4a4438',10);go.them(new T.SphereGeometry(.56,12,9),'#5a5242',M(vx,1.08,vz,0,0,0,1,.88,1));go.tru(vx,1.35,vz,.48,.58,.24,'#4a4438',10);for(const e of[-1,1])go.them(new T.TorusGeometry(.16,.045,6,12),'#6c624d',M(vx+e*.56,1.38,vz,0,PI/2,0))}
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
    go.hop(x,y2+h2,z,w2+.3,.3,d2+.3,'#c9952f');mai(ngoi,x,y2+h2+.1,z,w2+2.7,d2+2.7,cao,{mau:c,toi:ct,ri:w2*.72,up:.85,rv:.45,gan:.55,rs:.17,song:'#d6c396'});if(vang)rongNoc(ngoi,x,y2+h2+.1+cao+.3,z,w2*.33)};
  // chín bộ mái: một vàng ở giữa, tám xanh
  lau(0,-7.6,15.5,11.5,4.1,11.6,7.4,2.7,2.7,true,6,4);
  for(const s of[-1,1]){lau(s*12.3,-7.6,8,9.4,3.7,6.4,5.6,1.25,1.8,false,3,3);lau(s*22.6,-6.6,9.6,10,3.7,6.6,6.8,2.15,2.1,false,4,4);lau(s*22.8,5.4,7.6,12,3.5,4.6,10.4,1.15,1.7,false,3,5);lau(s*22.8,19.2,9.2,10.6,3.7,6.2,7.2,2.1,2.1,false,4,4)}
  sc.add(da.luoi(mo({},{c:'gach'})),go.luoi(bong({specular:'#7a4a2a',shininess:30},{c:'go'})),ngoi.luoi(bong({side:HAI_MAT,specular:'#6e6444',shininess:46},{c:'ngoi'})));
  // sân, hào Kim Thủy, tường Hoàng thành
  const dat=new Khoi(),san=loang('#d8bd96',.08,.22,'#c4a47e'),ke=loang('#9a8a76',.16,.6,'#7c6e60'),co=loang('#7ea04c',.14,.2,'#5d8440');
  dat.hop(0,-1.4,20,38,2.4,72,san);dat.hop(0,-1.4,-60,240,2.4,120,co);
  for(const s of[-1,1]){dat.hop(s*73,-1.4,-9,90,2.4,21,co);dat.hop(s*72,2.1,-6,86,5.2,1.6,loang('#a5785c',.16,.5,'#84705f'));dat.hop(s*72,4.85,-6,86.6,.5,2.2,'#c8b496');for(let i=0;i<34;i++)dat.hop(s*(30.4+i*2.55),5.4,-6,1.5,.7,.5,'#b99a7c')}
  dat.hop(0,-1.4,97,260,2.4,40,co);dat.hop(0,-1.38,86,38,2.42,62,san);
  // bờ kè hào hai bên
  for(const s of[-1,1]){dat.hop(s*19.4,-.6,52,.8,1.9,52,ke);dat.hop(s*19.4,.62,52,.5,.7,52,'#cbb798');for(let i=0;i<20;i++){const z=26+i*2.6;dat.hop(s*19.4,.8,z,.58,1.15,.46,'#d8c6a6');dat.hop(s*19.4,1.42,z,.74,.12,.62,'#e6d6b8');dat.them(new T.SphereGeometry(.2,9,7),'#dcc9a6',M(s*19.4,1.62,z,0,0,0,1,1.25,1));dat.them(new T.ConeGeometry(.09,.2,8),'#e6d6b8',M(s*19.4,1.92,z))}}
  for(const s of[-1,1])dat.hop(s*75,-.7,77.2,112,1.8,.8,ke);
  // chậu sứ men lam trồng cây cảnh dọc hai mép sân; hàng rào cây cắt tỉa dưới chân tường thành
  {const ch=new Khoi();ch.them(new T.LatheGeometry([[0,0],[.34,0],[.4,.08],[.56,.42],[.6,.62],[.68,.7],[.68,.76],[.56,.76],[.5,.66],[0,.66]].map(([r,y])=>new T.Vector2(r,y)),18),v=>v.y>.68?mau('#f4f1e8'):v.y<.1?mau('#3f69b0'):sin(atan2(v.z,v.x)*6)*sin(v.y*14)>.25?mau('#4a78c0'):mau('#eef0ee'));ch.hop(0,-.16,0,.95,.34,.95,'#c4b294');cay(ch,0,.6,0,1.35,.72,{la:'#2f5f2c',la2:'#9cc052',n:5,sl:q.nhe?9:14,R:ngau(17),hoa:'#fff4e0',hoa2:'#ffd0dc',tyHoa:.28});const ds=[];for(const s of[-1,1])for(let i=0;i<(s>0?3:8);i++)ds.push(M(s*17.6,.1,30.5+i*4.6,0,i*1.3,0,1));rai(sc,ch,ds,{vl:mo({side:HAI_MAT})});
   const bk=new Khoi();for(const[x,z,r]of[[0,0,1],[.95,.1,.86],[-.9,.05,.88]])bong_(bk,x,r*.5,z,r,{R:ngau(93),t1:mau('#2f5e2c'),t2:mau('#a2bc50'),sl:q.nhe?8:12,co:1,det:.85,tho:1,tc:V(0,.3,0),rt:1.6});const db=[];for(const s of[-1,1])for(let i=0;i<30;i++)db.push(M(s*(30.6+i*1.9),-.25,-2.6+R()*.5,0,R()*6,0,.75+R()*.35));rai(sc,bk,db)}
  // lính đứng canh dọc chân thành
  {const a=[],b=[];for(const x of[-16,-14.4,-12.8,-11.2,-9.6,-4.9,-3.3,3.3,4.9,9.6,11.2,12.8,14.4,16])(abs(x)==3.3||abs(x)==16?b:a).push(M(x,-.18,1.7,0,0,0,1.04));for(const s of[-1,1])for(let i=0;i<8;i++)(i%4==0?b:a).push(M(s*15.9,-.18,4+i*2.8,0,-s*PI/2,0,1.04));rai(sc,linhTrieu(),a,{vl:mo({side:HAI_MAT})});rai(sc,linhTrieu({co_:1,ao:'#e2a52c'}),b,{vl:mo({side:HAI_MAT})})}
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
  dungDoan(sc,khachNgo(),{bong:{huong:[98,-84],dai:2.1,k:.42,mau:'#4a2f2a'}});dungDoan(sc,doiGac(),{ten:'gac',bong:{huong:[98,-84],dai:2.1,k:.42,mau:'#4a2f2a'}});
  [['#8f5ad0',true,13.6,46,.5,'non'],['#fbf6ff',true,14.8,45.2,.2]].forEach(([m,n,x,z,r,tay])=>{const k=aoDai(m,n,{tay}).luoi(mo({side:HAI_MAT}));k.position.set(x,-.2,z);k.rotation.y=r;sc.add(ten(k,'dung'))});['#fbf7ff','#f4eefb'].forEach((m,i)=>sc.add(ten(xeDap(m,i*.37).luoi(mo({side:HAI_MAT},{xe:i?1.08:1.31}),{bong:false}),'xedap'+i)));sc.add(ten(dv('bongChan',2,{huong:[84,-96],dai:2.1,k:.42,mau:'#4a2f2a'}),'xedapb'));
  sc.add(nuoc({y:-.8,sau:'#263f36',nong:'#5a6b46',song:.4,guong:.4,lapLanh:'#ffe2a6',nang:.5,keo:.8}));
  const vt=[],K=ngau(4);for(let i=0;i<60;i++){vt.push(V(21.2+pow(K(),.8)*24,-.74,32+K()*40))}vt.sort((a,b)=>b.z-a.z);sc.add(hoaDang(vt,.85));
  return{sc,mt,khung:{cam:{o:[25.5,3.6,72],n:[-6.5,9.6,-2],f:38},doc:{o:[22,3.6,74],n:[3,11,0],f:58},ga:[-.09,-.06],gd:.02,lech:.2}}
}
export const DONG={ngoMon:t_=>{const kh1=diDao(t_,khachNgo(),(u,r,i)=>LN[i].di(u,r)),kg=diDao(t_,doiGac(),vongG,{ten:'gac'}),kh=(t,dt)=>{kh1(t,dt);kg(t,dt)},xd=[0,1].map(i=>t_('xedap'+i)),xb=t_('xedapb');const d=[0,1,2].map(i=>t_('dieu'+i)),g=d.map(x=>x.position.clone());return{chay(t,dt){kh(t,dt);xd.forEach((x,i)=>{if(!x)return;const a=2.2-t*.155-i*.17,rx=9.6-i*1.3,rz=7.6-i*1.3,hx=sin(a)*rx,hz=-cos(a)*rz;x.position.set(cos(a)*rx,-.2,52+sin(a)*rz);x.rotation.set(0,atan2(hx,hz),-.05);x.updateMatrix();xb?.setMatrixAt(i,x.matrix)});if(xb)xb.instanceMatrix.needsUpdate=true;d.forEach((x,i)=>{x.position.set(g[i].x+sin(t*.27+i*2)*2.4,g[i].y+sin(t*.41+i)*1.1,g[i].z);x.rotation.set(-.25+sin(t*.7+i)*.08,sin(t*.33+i)*.25,sin(t*.52+i*1.3)*.16)})}}}};
