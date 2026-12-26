// Chùa Thiên Mụ trên đồi Hà Khê, sông Hương. 1 đơn vị = 1 m.
import {T,PI,sin,cos,abs,max,pow,floor,hypot,atan2,mix,smooth,ngau,nhieu,fbm,V,mau,srgb,tron2,M,Khoi,loang,mo,bong,sang,troi,nuoc,nang,hoaDang,dat as dv,ten,aoDai,cay,phuong,thong,bui,layLa,rai,mai,O,HAI_MAT,bong_,tre} from './nen3d.js';
import {xepDoan,dungDoan,diDao,loi} from './nguoi.js';
import {thuyenRong} from './thuyen-rong.js';

// lối đi của khách viếng chùa
const LM=[loi([-56,1.62,32.3],[56,1.62,32.3]).rong(-.75,.95),loi([1.15,1.62,30.6],[1.15,1.62,29.4],[1.15,9.2,15.4],[1.15,9.3,14.7],[1.3,9.32,12.4],[2.4,9.32,11],[4.2,9.32,10],[9.5,9.32,8.8]).rong(-.75,.75),loi([-1.15,1.62,30.6],[-1.15,1.62,29.4],[-1.15,9.2,15.4],[-1.15,9.3,14.7],[-1.5,9.32,12.4],[-2.6,9.32,11],[-4.4,9.32,10],[-9.5,9.32,8.8]).rong(-.75,.75)],khachMu=()=>xepDoan(29,18,LM,{loai:[1,0,5,3,1,6,2,4]});
/* ---------- Chùa Thiên Mụ: tháp Phước Duyên bát giác bảy tầng, cao 21 m, trên đồi Hà Khê bên sông Hương ---------- */
export function thienMu(q){
  const sc=new T.Scene(),R=ngau(53),Y=9.2;
  const mt={sun:V(-.84,.2,-.42).normalize(),fa:srgb('#e9cfc4'),fb:srgb('#ffc27a'),fd:.0016,fh:.1,fy:0,gio:.8,sac:{no:.3,nguong:.93,toi:[.008,.004,.03],am:[1.05,1.0,.94],bh:1.16,tp:1.1,vi:.14}};
  sc.add(troi({dinh:'#3a72c4',giua:'#b9c3e2',may:'#ffe6c2',mayToi:'#c79ab4',doMay:.46,matTroi:0,mayCao:1.1,tich:{oc:q.nhe?4:5,k:.95,cao:1.55,mau:'#ffe0b4',toi:'#a992bd',lech:7.4}}));
  sc.add(nang({troi:'#bcd0f6',dat:'#7f7450',kt:1.2,nang:'#ffce86',kn:4.5,tu:[-84,42,40],den:[0,8,0],bong:62,xa:240,net:q.net,nb:.1,phu:{mau:'#ffd8d0',k:.35,tu:[60,20,80]}}));
  // đồi
  const cao=(x,z)=>{const s=smooth(35,13,z+abs(x)*.02),e=smooth(96,40,abs(x+6));return -1.4+s*(Y+1.4)*mix(.38,1,e)-(abs(x)<5&&z>13&&z<33?1.2:0)+(fbm(x*.06+1,z*.06+7,4)-.45)*2.4*(1-smooth(40,20,abs(x))*smooth(20,10,z))*s};
  const dat=new Khoi(),G=q.nhe?56:84,co=loang('#6b8f40',.18,.16,'#44702f');for(let i=0;i<G;i++)for(let j=0;j<G;j++){const X=a=>-130+a/G*260,Z=a=>-90+a/G*132,p=(a,b)=>[X(a),cao(X(a),Z(b)),Z(b)];dat.tam(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),(v,w)=>w.y>.72?co(v):loang('#a08a68',.14,.3,'#7c7a4c')(v))}
  // kè, đường ven sông, bậc lên chùa
  const da=new Khoi(),ke=loang('#a3988a',.14,.5,'#857a6c');da.hop(0,.1,35.4,260,2.8,1.2,ke);da.hop(0,1.0,32.6,260,1.2,6,loang('#b9ab98',.08,.2));
  const nB=22;for(let i=0;i<nB;i++)da.hop(0,1.5+(i+.5)*(Y-1.5)/nB-.5,29-i*.66,9.6,(Y-1.5)/nB+1,.72,i%2?'#cfc4b2':'#c0b4a2');for(const s of[-1,1]){const gx=atan2(Y-1.5,nB*.66),dl_=hypot(Y-1.5,nB*.66)+.6;da.them(new T.BoxGeometry(.8,2.6,dl_,1,2,16),loang('#b5a894',.16,.5,'#7f8060'),M(s*5.2,1.5+(Y-1.5)/2-.3,29.3-nB*.33,gx));da.them(new T.BoxGeometry(1.06,.2,dl_+.1,1,1,8),loang('#d6c8ae',.1,.6),M(s*5.2,1.5+(Y-1.5)/2+1.05,29.3-nB*.33-.6,gx));for(const[y,z]of[[2.6,29.6],[Y+.7,14.6]]){da.hop(s*5.2,y-.3,z,1.15,2.8,1.15,loang('#c9b79a',.12,.6));da.hop(s*5.2,y+1.2,z,1.4,.22,1.4,'#dccaa6');da.them(new T.ConeGeometry(.5,.8,8),'#c98a5a',M(s*5.2,y+1.7,z))}da.hop(s*2.2,1.5+Y/2-.3,21.8,.0001,.0001,.0001,'#fff')}
  for(let i=0;i<7;i++)da.hop(0,-.6+i*.28,38.6-i*.42,8,.6,.5,'#b8ad9c');
  // bốn trụ biểu
  for(const[x,h]of[[-6.4,8.2],[-2.9,9],[2.9,9],[6.4,8.2]]){da.hop(x,Y-.2+h/2-1.2,13.2,1.05,h,1.05,loang('#d9c39c',.12,.6,'#b89f7c'));da.hop(x,Y+h-1.6,13.2,1.5,.35,1.5,'#cdb48a');da.hop(x,Y+h-1.15,13.2,.95,.6,.95,'#e4d2ac');da.hop(x,Y+h-.75,13.2,1.35,.24,1.35,'#c9ae82');da.them(new T.SphereGeometry(.45,10,8),'#d9b76a',M(x,Y+h-.2,13.2,0,0,0,1,1.15,1));da.hop(x,Y+h*.45-1,13.76,.5,h*.55,.05,'#a35340');da.hop(x,Y-.6,13.2,1.5,1,1.5,'#b7a184')}
  // sân và tháp
  da.hop(0,Y-.35,1.5,34,.9,24,loang('#c7b293',.09,.3,'#b09a7c'));
  const th=new Khoi(),gm=loang('#d49a76',.16,.7,'#a9745a'),go=loang('#f2dcb6',.1,.7,'#d2b48c');let y=Y+.1;const bg=(r,h,yy,m,r2=r)=>th.them(new T.CylinderGeometry(r2,r,h,8,1).rotateY(PI/8),m,M(0,yy+h/2,-1),{phang:1});
  bg(5.2,.5,y,'#b9a68c');y+=.5;bg(4.6,.45,y,'#cdb99b');y+=.45;
  for(let f=0;f<7;f++){const r=3.75-f*.33,h=2.55-f*.13;bg(r,h,y,gm,r*.985);const ap=r*cos(PI/8);
    for(let i=0;i<8;i++){const a=i*PI/4,cx=sin(a),cz=cos(a),w=2*r*sin(PI/8),pm=(u,v,d)=>[cx*(ap+d)+cz*u,y+v,-1+cz*(ap+d)-cx*u];
      // gờ góc, cửa vòm và ô khám
      th.hop(cx*0+sin(a+PI/8)*r*.985,y+h/2,-1+cos(a+PI/8)*r*.985,.26,h,.26,go,a+PI/8);const tw=i%2?.26:.36,th1=h*.6,seg=7,c=i%2?'#8f5b46':'#4b2a24';const P=[pm(-w*tw/1.1,.18,.04),pm(w*tw/1.1,.18,.04)];for(let k=0;k<=seg;k++){const b=k/seg*PI;P.push(pm(cos(b)*w*tw/1.1,th1+sin(b)*w*tw/1.1*.9,.04))}for(let k=1;k<P.length-1;k++){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...P[0],...P[k],...P[k+1]],3));g.computeVertexNormals();th.them(g,c)}
      th.thanh(V(...pm(-w*.34,.15,.06)),V(...pm(-w*.34,h*.6,.06)),.05,go,4);th.thanh(V(...pm(w*.34,.15,.06)),V(...pm(w*.34,h*.6,.06)),.05,go,4)}
    y+=h;bg(r*1.03,.16,y-.16,go);bg(r*1.02,.2,y,gm,r*1.2);y+=.2;bg(r*1.24,.12,y,'#c98f70');y+=.12;bg(r*1.24,.34,y,loang('#a8583f',.16,1.2,'#7a5a42'),r*.93);
    // diềm ngói lưu ly xanh lục đặc trưng trên các tầng mái tháp Phước Duyên
    bg(r*1.27,.07,y-.03,'#3c8d64',r*1.25);
    for(let i=0;i<8;i++){const a=i*PI/4,W=r*sin(PI/8);for(let j=-2;j<=2;j++){const e=j/2.6;th.thanh(V(sin(a)*r*1.255*cos(PI/8)+cos(a)*W*1.24*e,y+.02,-1+cos(a)*r*1.255*cos(PI/8)-sin(a)*W*1.24*e),V(sin(a)*r*.95*cos(PI/8)+cos(a)*W*.93*e,y+.36,-1+cos(a)*r*.95*cos(PI/8)-sin(a)*W*.93*e),.055,j%2?'#c0714e':'#a35c40',4)}}y+=.34;
    for(let i=0;i<8;i++){const a=(i+.5)*PI/4;th.them(new T.ConeGeometry(.13,.55,5),'#d9b48a',M(sin(a)*r*1.24,y-.2,-1+cos(a)*r*1.24,0,a,0))}}
  bg(1.35,.4,y,go,1.0);y+=.4;bg(1.05,.8,y,'#c78a6a',.4);y+=.8;for(const[r,h]of[[.5,.5],[.34,.34],[.42,.5],[.2,.4]]){th.them(new T.SphereGeometry(r,12,9),'#e3b65a',M(0,y+h/2,-1,0,0,0,1,h/r/1.9,1));y+=h*.86}th.them(new T.ConeGeometry(.1,1.1,8),'#e3b65a',M(0,y+.4,-1));
  // lư hương đồng giữa sân trước tháp Phước Duyên
  da.hop(0,Y+.15,8.6,1.6,.42,1.6,'#c4b292');th.tru(0,Y+.36,8.6,.44,.32,.34,'#524a3e',10);th.them(new T.SphereGeometry(.54,12,8),'#645a4a',M(0,Y+.95,8.6,0,0,0,1,.85,1));th.tru(0,Y+1.22,8.6,.46,.56,.22,'#524a3e',10);
  // hai nhà lục giác: bên trái treo Đại Hồng Chung bằng đồng, bên phải dựng bia đá trên lưng rùa đá
  const nh=new Khoi();for(const s of[-1,1]){const x=s*11.5,z=1;nh.them(new T.CylinderGeometry(3.2,3.4,.35,6),'#c8b698',M(x,Y+.12,z,0,PI/6,0));for(let i=0;i<6;i++){const a=i*PI/3;nh.tru(x+cos(a)*2.3,Y+.2,z+sin(a)*2.3,.2,.2,2.7,'#c56a48',8)}
    if(s<0){nh.hop(x,Y+2.5,z,2.4,.2,.24,'#6d3424');nh.them(new T.CylinderGeometry(.55,.88,1.55,14),'#5c4f3d',M(x,Y+1.45,z));nh.them(new T.SphereGeometry(.56,12,8,0,PI*2,0,PI/2),'#5c4f3d',M(x,Y+2.2,z));nh.tru(x,Y+.65,z,.94,.88,.14,'#6f614c',14)}
    else{nh.them(new T.SphereGeometry(.95,12,8),'#969082',M(x,Y+.58,z,0,0,0,.95,.46,1.35));nh.them(new T.SphereGeometry(.26,8,6),'#9e9788',M(x,Y+.62,z+1.3));nh.hop(x,Y+1.82,z,1.25,2.15,.36,'#b3aa9a');nh.them(new T.CylinderGeometry(.62,.62,.36,12).rotateX(PI/2),'#b3aa9a',M(x,Y+2.88,z))}
    nh.them(new T.ConeGeometry(3.7,1.5,6),(v)=>mau(nhieu(v.x*4,v.z*4)>.5?'#c98a3a':'#a8662c'),M(x,Y+3.5,z,0,PI/6,0),{phang:1});nh.them(new T.CylinderGeometry(1.4,1.7,.7,6),'#d8b48a',M(x,Y+4.2,z,0,PI/6,0));nh.them(new T.ConeGeometry(2.3,1.3,6),'#b8742f',M(x,Y+5.1,z,0,PI/6,0),{phang:1});nh.them(new T.SphereGeometry(.25,8,6),'#e8c26a',M(x,Y+5.9,z))}
  nh.hop(0,Y+1.8,-15,22,3.8,3.4,loang('#c98f68',.1,.4));for(const x of[-6,0,6])nh.hop(x,Y+1.4,-13.2,2.3,2.9,.2,'#4b2a24');mai(nh,0,Y+5.4,-15,11.5,6,2,{mau:'#c9812f',toi:'#7a4418',up:.7});for(const s of[-1,1])mai(nh,s*8.4,Y+3.7,-15,8,5.6,1.6,{mau:'#c9812f',toi:'#7a4418',up:.6});nh.hop(0,Y+4.6,-15,8.6,1.8,3,'#b5563c');nh.hop(-32,Y+.6,-13,42,2.6,.7,loang('#d0a57c',.12,.4,'#b08a68'));nh.hop(32,Y+.6,-13,42,2.6,.7,loang('#d0a57c',.12,.4,'#b08a68'));
  mai(nh,0,Y+4.4,-40,26,14,4,{mau:'#b8742f',toi:'#6e3e18',up:1.1,gan:1});nh.hop(0,Y+2,-40,22,5,11,'#a8452f');
  // thông và cây bóng mát
  const cy=new Khoi();const thong_=(x,z,h)=>{thong(cy,x,cao(x,z)-.3,z,h,{R:ngau(floor(x*9+z*5)),sl:q.nhe?11:17})};
  for(let i=0;i<30;i++){const s=i%2?1:-1,x=s*(17+R()*42),z=-24+R()*(s<0?24:36);thong_(x,z,(s<0?7.5:9)+R()*5)}for(let i=0;i<8;i++){const s=i%2?1:-1;thong_(s*(9.5+R()*4),12.4+R()*2.4-20*(i>3),8+R()*4)}
  for(let i=0;i<46;i++){const x=-125+R()*250;if(x>-26&&x<12)continue;const z=22+R()*8;const p=R()<.12;p?phuong(cy,x,cao(x,z),z,5+R()*2,4.2,{sl:18}):cay(cy,x,cao(x,z),z,4.4+R()*4,3.4,{la:'#376a30',la2:'#aec255',n:5,sl:20})}for(let i=0;i<40;i++){const x=-125+R()*250,z=-85+R()*50;cay(cy,x,cao(x,z),z,10+R()*6,6.4,{la:'#2f5f36',la2:'#8fae55',n:5,sl:14,xa:1})}
  // phượng, sứ trên sườn đồi, hàng rào cắt tỉa hai bên bậc và ven đường, đèn đường
  for(const[x,z,h,r]of[[-14.5,25.5,6.2,4.6],[-31,22,6.6,5],[14.5,24.5,5.8,4.4],[34,24,6.4,4.8]])phuong(cy,x,cao(x,z)-.2,z,h,r,{n:10,sl:q.nhe?15:22,ty:.76,hoa:'#f0301e',hoa2:'#ff7a3a',R:ngau(floor(x*3+90))});
  for(const[x,z]of[[-9.6,19],[9.4,19.4],[-22.5,17.4],[23,18]])cay(cy,x,cao(x,z)-.2,z,4,2.5,{la:'#4a7a38',la2:'#a8c864',n:5,sl:q.nhe?12:18,hoa:'#fff6e0',hoa2:'#ffd9e6',tyHoa:.42,R:ngau(floor(x*5+200))});
  {const bk=new Khoi();for(const[x,z,r]of[[0,0,1],[.9,.2,.8],[-.85,.1,.82]])bong_(bk,x,r*.5,z,r,{R:ngau(91),t1:mau('#2f5e2c'),t2:mau('#98b84c'),sl:q.nhe?8:12,co:1,det:.8,tho:1,tc:V(0,.3,0),rt:1.6});const ds=[];for(let i=0;i<(q.nhe?70:130);i++){const x=-62+R()*124,z=29.2+R()*1.6;if(abs(x)<7.2)continue;ds.push(M(x,cao(x,z)-.1,z,0,R()*6,0,.5+R()*.55))}for(let i=0;i<15;i++)for(const s of[-1,1]){const z=28-i*.95,x=s*(6.5+R()*.5);ds.push(M(x,cao(x,z)-.15,z,0,R()*6,0,.5+R()*.3))}for(let i=0;i<(q.nhe?60:140);i++){const x=-60+R()*120,z=14+R()*14;if(abs(x)<8||fbm(x*.13,z*.13,2)<.42)continue;ds.push(M(x,cao(x,z)-.2,z,0,R()*6,0,.45+R()*.8))}rai(sc,bk,ds)}
  for(let i=-6;i<7;i++){if(!i)continue;const x=i*9.4;da.tru(x,1.5,34.6,.13,.08,.4,'#39443e',8);da.tru(x,1.9,34.6,.05,.04,2.6,'#39443e',6);da.them(new T.SphereGeometry(.2,10,8),'#fff2d0',M(x,4.6,34.6))}
  {const l=layLa(cy),c=[],h=[];for(let i=0;i<(q.nhe?1200:3200);i++){const x=-46+R()*96,z=14+R()*18.5;if(abs(x)<6.4)continue;const u=R()<.93;(u?c:h).push([x,cao(x,z)-.05,z,u?.55+R()*.7:.34+R()*.26])}bui(l,c,R,'#4c8034','#c0ca5e');bui(l,h,R,'#ffd9f0','#ffd45a',O.HOA,.05);const n=[];for(let i=0;i<150;i++){const x=-44+R()*92;if(abs(x)<6)continue;n.push([x,.1,36.4+R()*.7,1.2+R()*1.1])}bui(l,n,R,'#5a8a3c','#cdd06a',O.CO,.1)}
  for(const[x,z,h]of[[-34,30.5,11],[-38,29,12],[27,30.6,10.5],[31,29.5,12],[44,30,11]])tre(cy,x,1.4,z,h,{n:13});
  sc.add(dat.luoi(mo({},{c:'co',n:'co'})),da.luoi(mo({},{c:'da'})),th.luoi(mo({side:HAI_MAT},{c:'vua'})),nh.luoi(mo({side:HAI_MAT},{c:'ngoi'})),cy.luoi(mo({},{c:'go'})));
  // núi xa
  const nui=new Khoi();[[300,'#7f9c94',34,.2],[460,'#8d9fbe',104,.1],[640,'#aab0d0',176,.09],[860,'#c9c2d8',240,.08]].forEach(([r,m,h,b],l)=>{let pr;const A=mau(m),B=tron2(A,mau('#f6dcc2'),.72);for(let i=0;i<=110;i++){const a=-PI-.2+i/110*(PI+.4),p=[cos(a)*r,sin(a)*r,4+h*(.06+1.3*pow(fbm(i*b+l*7,l*3+5,5),1.45))];if(pr)nui.tam([pr[0],-3,pr[1]],[p[0],-3,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],v=>tron2(B,A,smooth(0,h*.42,v.y)));pr=p}});sc.add(nui.luoi(sang({side:HAI_MAT}),{bong:false}));
  // bến thuyền rồng
  const tr=thuyenRong(),tg=tr.k.hinh(),sg=tr.s.hinh(),m1=bong({side:HAI_MAT,specular:'#ffdf9a',shininess:40}),m2=sang();[[-24,41.5,1.5],[17.5,42,-1.62],[35,41,1.52],[-44,43,1.6]].forEach(([x,z,r],i)=>{const g=new T.Group(),a=new T.Mesh(tg,m1);a.castShadow=true;g.add(a,new T.Mesh(sg,m2));g.position.set(x,0,z);g.rotation.y=r;sc.add(ten(g,'thuyen'+i))});
  // đò nhỏ có cô lái áo tím, sương sớm trên sông, cò trắng, khói hương
  {const g=new T.Group(),t=doNho();g.add(t.luoi(mo({side:HAI_MAT})));g.position.set(-3.5,.02,53);g.rotation.y=-1.15;sc.add(ten(g,'do'))}
  sc.add(dv('suong',[[-30,2.2,37.5,90,5,.26],[40,2.4,37,90,5,.3],[0,1.2,46,120,3,.2],[-50,13,-22,120,15,.72],[56,14,-24,130,17,.72],[0,12,-46,160,16,.7],[-26,9,6,60,7,.42],[30,10,2,60,8,.45]],{sang:'#ffeccc',troi:.015}));
  sc.add(dv('khoi',[[0,Y+.5,8.6,.55]],{mau:'#fff8ee',k:.24}));
  sc.add(dv('chim',[[-16,30,-20,30,.14,1.35],[-19,31.4,-23,31,.14,1.25],[-13,31,-17,29,.14,1.25],[-22,33,-26,32,.14,1.15],[-10,32.5,-14,28,.14,1.15],[-25,34.6,-29,33,.14,1.1],[10,22,10,26,-.2,.9]],{mau:'#ffffff'}));
  sc.add(dv('canhRoi',{n:q.nhe?40:90,tam:[-6,7,46],rong:[50,14,34],mau:['#fff6e0','#ffe0f0','#ffd98a'],co:.13,gio:[.6,-.3,.2]}));
  sc.add(nuoc({sau:'#2c5f66',nong:'#7da38a',song:.55,guong:.46,lapLanh:'#ffe0a0',nang:1,keo:1}));
  const vt=[],K=ngau(6);for(let i=0;i<60;i++)vt.push(V(-24+K()*50,.05,44.5+pow(K(),1.3)*22));vt.sort((a,b)=>b.z-a.z);sc.add(hoaDang(vt,.9));
  dungDoan(sc,khachMu(),{bong:{huong:[84,-40],dai:2,k:.42,mau:'#33302c'}});
  return{sc,mt,khung:{cam:{o:[-13.5,3,80],n:[-7,12.2,0],f:36},doc:{o:[-4,3.6,78],n:[0,17,0],f:47},ga:[-.1,-.03],gd:-.03,lech:.2}}
}
// đò nhỏ sông Hương: cô lái đò áo dài tím đứng chèo
function doNho(){const k=new Khoi(),n=16,L=6.4,w=t=>.58*pow(max(0,1-pow(abs(t),2.4)),.6)+.03,y0=t=>-.14+.5*pow(abs(t),3.2),y1=t=>.3+.5*pow(abs(t),2.6),go=loang('#6a4a34',.25,1.4);for(let i=0;i<n;i++){const a=i/n*2-1,b=(i+1)/n*2-1;for(const e of[-1,1]){const A=[e*w(a),y1(a),a*L/2],B=[e*w(b),y1(b),b*L/2],C=[e*w(b)*.5,y0(b),b*L/2],D=[e*w(a)*.5,y0(a),a*L/2];e>0?k.tam(D,C,B,A,go):k.tam(A,B,C,D,go)}k.tam([-w(a)*.9,y1(a)-.14,a*L/2],[-w(b)*.9,y1(b)-.14,b*L/2],[w(b)*.9,y1(b)-.14,b*L/2],[w(a)*.9,y1(a)-.14,a*L/2],'#a07a52')}
  for(let i=0;i<8;i++){const a=PI*i/8,b=PI*(i+1)/8,f=(t,z)=>[cos(t)*.6,.32+sin(t)*.72,z];k.tam(f(b,-.7),f(b,1.3),f(a,1.3),f(a,-.7),i%2?'#c9a468':'#b78f55')}
  k.gop(aoDai('#7d3fc0',true),M(0,.2,-1.9,0,.1,0,1));k.thanh(V(.28,1.25,-1.6),V(1.15,-.3,-2.5),.024,'#a5744a',5);k.hop(1.2,-.36,-2.55,.05,.4,.16,'#a5744a',.5);return k}
export const DONG={thienMu:t_=>{const kh=diDao(t_,khachMu(),(u,r,i)=>LM[i].di(u,r));const b=[0,1,2,3].map(i=>t_('thuyen'+i)),d=t_('do');return{chay(t,dt){kh(t,dt);b.forEach((g,i)=>{g.position.y=sin(t*.8+i)*.05});d.position.set(-3.5+sin(t*.03)*5,.02+sin(t*.9)*.03,53+cos(t*.03)*1.6);d.rotation.z=sin(t*.9)*.02;d.rotation.y=-1.15+sin(t*.05)*.12}}}};
