// Cầu Vàng, Bà Nà: cầu cong trên đôi bàn tay đá, biển mây dưới thung lũng.
import {T,PI,sin,cos,abs,min,pow,floor,hypot,atan2,exp,mix,smooth,ngau,nhieu,fbm,V,mau,srgb,tron2,M,Khoi,loang,mo,bong,sang,troi,nang,hoaDang,dat as dv,tangDa,cay,thong,layLa,rai,O,HAI_MAT} from './nen3d.js';
import {luoiSdf,toKhuat,thuon,nhap} from './nan-khoi.js';
import {xepDoan,dungDoan,diDao} from './nguoi.js';

/* ---------- Cầu Vàng: dài khoảng 150 m, 8 nhịp, hai bàn tay đá, cao khoảng 1.400 m trên núi Bà Nà. 1 đơn vị = 1 m ---------- */
// Tim cầu: cung cong ôm sườn núi, tâm cung nằm phía sườn; u 0..1 dọc cầu
const VR=78,VX=62,VZ=-46,VG0=2.02,VG1=4.12,VL=VR*(VG1-VG0),VW=2.6,timV=u=>{const a=mix(VG0,VG1,u);return V(VX+cos(a)*VR,0,VZ+sin(a)*VR)},huV=u=>{const a=mix(VG0,VG1,u);return V(cos(a),0,sin(a))};
// bé Phộng dạo ở quãng 20 đến 31 m nên khách đi hai lối riêng, tới gần bé thì quay lại
const QV=[0,31],khachVang=()=>xepDoan(23,15,[20,VL-31],{lan:1.75});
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
  // mảng rêu phong bám tự nhiên quanh cổ tay và kẽ đá bàn tay
  {const reu=new Khoi(),rl=layLa(reu);for(const[u,lat,k]of[[.262,1,1.06],[.665,-1,1.12]]){const p=tim(u),h=hu(u),t=V(-h.z,0,h.x);for(let i=0;i<(q.nhe?36:72);i++){const a=(R()-.5)*9*k*lat,b=2+R()*16*k,y=-3-b*.6+(R()-.5)*3;rl.tam(p.x-h.x*b+t.x*a,y,p.z-h.z*b+t.z*a,0,1,0,mau(i%2?'#4f6f32':'#6c863c').map(c=>c*(.8+R()*.35)),O.CO,.55+R()*.75,R()*6,.02)}}sc.add(reu.luoi(mo(),{bong:false,la:{xuyen:.3}}))}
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
  // bóng chóp Làng Pháp Bà Nà thấp thoáng trên đỉnh núi xa phía sườn trong
  {const lp=new Khoi(),x=165,z=-195,y=28;lp.hop(x,y,z,26,14,14,'#d8c2b2');for(const[dx,dz,r,h]of[[-10,0,3.8,14],[0,-2,4.6,20],[11,2,3.4,13],[5,5,2.8,10]]){lp.tru(x+dx,y+5,z+dz,r,r*.92,h*.55,'#e2cfc0',10);lp.them(new T.ConeGeometry(r*1.18,h*.58,10),'#5a647a',M(x+dx,y+5+h*.55+h*.29,z+dz))}sc.add(lp.luoi(mo(),{bong:false}))}
  // biển mây dưới thung lũng, sương vắt ngang sườn, chim liệng, cánh hoa bay
  for(const[y,o,s,p]of[[-46,.94,.010,0],[-38,.72,.015,40]])sc.add(dv('bienMay',{y,dam:o,co:s,lech:p,sang:'#fff6ea',toi:'#c9a2c4'}));
  sc.add(dv('suong',[[-52,-20,-40,90,20,.5],[-70,-16,-110,150,26,.55],[10,-14,-130,110,20,.4],[-30,-26,20,70,18,.45]],{sang:'#fff0d8'}));
  sc.add(dv('chim',[[-34,20,-60,18,.2,1.1],[-32,21.5,-62,19,.2,1],[-35,22,-58,17,.2,1],[-60,30,-120,28,-.14,1.4],[-57,31,-118,30,-.14,1.3]],{mau:'#fffaf0'}));
  sc.add(dv('canhRoi',{n:q.nhe?40:90,tam:[8,4,4],rong:[44,14,44],mau:['#b07cf0','#e6b8ff','#ffd0ea','#ffe9b0'],co:.11,gio:[.9,-.22,.3]}));
  dungDoan(sc,khachVang(),{bong:{huong:[36,-60],dai:1.1,k:.45}});
  const vt=[];for(let i=0;i<60;i++){const u=.03+(i>>1)/30*.86,s=i%2?1:-1,p=tim(u),h=hu(u);vt.push(V(p.x+h.x*s*W,1.2,p.z+h.z*s*W))}sc.add(hoaDang(vt,.34,false));
  return{sc,mt,khung:{cam:{o:[23.5,8.6,27.5],n:[-10.5,1.2,-31],f:46},doc:{o:[25,9.4,31],n:[-7,2,-22],f:62},ga:[-.27,0],gd:0,lech:.27,thap:6}}
}
function dongVang(tim){const d=khachVang(),b=diDao(tim,d,(u,r,i)=>{const a=VG0+(u+QV[i])/VR,R=VR+r;return[VX+cos(a)*R,.03,VZ+sin(a)*R,atan2(-sin(a),cos(a))]});return{chay:b}}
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
export const DONG={cauVang:dongVang};
