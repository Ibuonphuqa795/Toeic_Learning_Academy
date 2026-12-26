// Cầu Trường Tiền, sông Hương lúc hoàng hôn tím. 1 đơn vị = 1 m.
import {T,PI,sin,cos,abs,min,pow,hypot,atan2,clamp,ngau,fbm,V,mau,srgb,tron2,M,Ms,Khoi,loang,mo,bong,sang,troi,nuoc,quang,nang,hoaDang,dat as dv,ten,cay,phuong,bui,layLa,rai,mai,O,HAI_MAT,xeDap,hoaSen,laSen} from './nen3d.js';
import {xepDoan,dungDoan,diDao,loi} from './nguoi.js';
import {thuyenRong} from './thuyen-rong.js';

/* ---------- Cầu Trường Tiền: 402,6 m, sáu nhịp mỗi nhịp 67 m, dầm thép vòm hình vành lược, sông Hương lúc hoàng hôn tím ---------- */
export function truongTien(q){
  const sc=new T.Scene(),R=ngau(41),D=7.6;
  const mt={sun:V(-.93,.066,-.28).normalize(),fa:srgb('#a583bd'),fb:srgb('#ffa468'),fd:.0019,fh:.04,fy:0,sac:{no:.27,nguong:.94,tia:.26,toi:[.012,.0,.035],am:[1.04,.99,.97],bh:1.16,tp:1.08,vi:.22}};
  sc.add(troi({dinh:'#22306f',giua:'#b978b4',may:'#ffb98e',mayToi:'#8a5a9c',doMay:.42,sao:.4,matTroi:.0011,mauMatTroi:'#ffe2a0',mayCao:1.2,tich:{oc:q.nhe?4:5,k:.9,cao:1.25,mau:'#f2937c',toi:'#6d4f98',lech:2.1}}));
  sc.add(nang({troi:'#b3a6ea',dat:'#8a6070',kt:1.55,nang:'#ffab70',kn:3.3,tu:[-200,34,-40],den:[0,5,0],bong:150,xa:520,net:q.net,phu:{mau:'#d9b8ff',k:1,tu:[120,60,140]}}));const dl=[];
  // cầu chạy theo trục z (bắc nam), nhìn từ phía đông về phía tây
  const S=67.1,n=6,Z0=-S*4.35,th=new Khoi(),be=new Khoi(),ds=new Khoi(),qs=[],thep=loang('#d7dbe6',.05,.3),B=3.4,AN=['#b46bff','#ff7ab8','#ffb347','#7ad0ff','#c98bff','#ff8f6b'];
  be.hop(0,D-.35,Z0+S*n/2,B*2+.8,.55,S*n+40,'#8d84a8');for(const s of[-1,1]){be.hop(s*(B+1.6),D-.2,Z0+S*n/2,2.2,.25,S*n+40,'#a79ec2');th.hop(s*(B+2.6),D+.95,Z0+S*n/2,.09,.09,S*n+40,thep);th.hop(s*(B+2.6),D+.5,Z0+S*n/2,.05,.05,S*n+40,thep);for(let z=0;z<S*n;z+=2.24)th.hop(s*(B+2.6),D+.42,Z0+z,.06,1.05,.06,thep);th.hop(s*B,D-.15,Z0+S*n/2,.4,.95,S*n+4,thep)}
  for(let i=0;i<n;i++){const za=Z0+i*S,m=12,h=u=>2.1+8.1*pow(sin(PI*clamp(u*.94+.03)),.78);
    for(const s of[-1,1]){let p;for(let j=0;j<=m;j++){const u=j/m,z=za+.6+u*(S-1.2),y=D+h(u),t=V(s*B,y,z),b=V(s*B,D+.2,z);th.thanh(b,t,.13,thep,5);if(p){th.thanh(p,t,.27,thep,7);const lo=V(s*B,D+.25,p.z);j<=m/2?th.thanh(V(s*B,p.y,p.z),V(s*B,D+.25,z),.1,thep,4):th.thanh(lo,t,.1,thep,4);
        for(let k=0;k<3;k++){const f=(k+.5)/3,X=V().lerpVectors(p,t,f);ds.them(new T.SphereGeometry(.12,5,4),tron2(mau('#fff0d8'),mau(AN[i]),.45),M(X.x+s*.3,X.y+.1,X.z));}qs.push([s*(B+.3),(p.y+t.y)/2+.2,(p.z+t.z)/2,3.6,AN[i]]);dl.push([s*(B+1),(p.y+t.y)/2,(p.z+t.z)/2,9,AN[i],8])}p=t;
      if(s>0&&j>0&&j<m&&h(u)>5){th.thanh(V(-B,y,z),V(B,y,z),.12,thep,5);if(j<m-1){const u2=(j+1)/m,z2=za+.6+u2*(S-1.2);if(h(u2)>5)th.thanh(V(-B,y,z),V(B,D+h(u2),z2),.07,thep,4)}}}}
    qs.push([B+1,D+1.2,za+S/2,9,AN[i]])}
  const tru=loang('#a394a8',.14,.5,'#7d7088');for(let i=0;i<=n;i++){const z=Z0+i*S;be.hop(0,D/2-1.6,z,10.5,D+1.6,2.9,tru);for(const s of[-1,1]){be.them(new T.CylinderGeometry(1.5,1.65,D+1.8,3),tru,M(s*5.9,D/2-1.6,z,0,s>0?PI/2:-PI/2,0));
    // bệ ngắm cảnh bán nguyệt nhô ra hai bên trụ cầu Trường Tiền và đèn cầu cổ
    be.them(new T.CylinderGeometry(2.15,2.15,.32,12,1,false,0,PI),loang('#b7adc4',.06,.3),M(s*(B+2.6),D-.24,z,0,s>0?0:PI,0));
    for(let a=0;a<=6;a++){const g=a/6*PI,px=s*(B+2.6+sin(g)*2.05),pz=z+cos(g)*2.05;th.hop(px,D+.42,pz,.06,1.02,.06,thep);if(a>0){const g0=(a-1)/6*PI;th.thanh(V(s*(B+2.6+sin(g0)*2.05),D+.94,z+cos(g0)*2.05),V(px,D+.94,pz),.045,thep,4)}}
    th.tru(s*(B+4.4),D+.9,z,.05,.04,2.4,'#3c3852',6);ds.them(new T.SphereGeometry(.2,9,7),'#ffe8b0',M(s*(B+4.4),D+3.4,z));qs.push([s*(B+4.4),D+3.4,z,2.8,'#ffd28a'])}
    be.hop(0,D-.9,z,13.6,.6,3.8,'#b8aac0');be.hop(0,.1,z,13,1.1,4.6,tru)}
  // người đi trên cầu: nữ sinh áo dài
  dungDoan(sc,khachTT(),{bong:{k:.4}});const ng=nguoiCau();for(const[ten_,k]of[['xe',xeDap('#f8f3ff')]]){const nm=new T.InstancedMesh(k.hinh(),mo({side:HAI_MAT},{xe:1}),ng[ten_].length);nm.frustumCulled=false;sc.add(ten(nm,ten_))}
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
  // bến sông bờ nam gần máy: bậc đá xuống nước, lối dạo lát gạch, đèn đường, phượng vĩ và thảm hoa rụng
  const ben=new Khoi(),dv2=[],vet=[],den=new Khoi(),dn=new Khoi(),da1=loang('#b7aeb0',.14,1.1,'#8f8a86'),ga=loang('#b98776',.14,1.6,'#9a7468'),co=loang('#4f6f3c',.22,.35,'#7f9450'),MC=[[-3,-1.6],[0,.12],[.02,.36],[.6,.36],[.62,.68],[1.2,.68],[1.22,1.0],[1.8,1.0],[1.82,1.34],[5.6,1.36],[5.62,1.52],[5.9,1.52],[5.92,1.42],[10,1.75],[22,2.5],[60,3.4]];
  for(let z=78;z>-44;z-=1.5)for(let i=1;i<MC.length;i++){const a=BS(z,MC[i-1][0],MC[i-1][1]),b=BS(z,MC[i][0],MC[i][1]),c=BS(z-1.5,MC[i][0],MC[i][1]),d=BS(z-1.5,MC[i-1][0],MC[i-1][1]);ben.tam(a,b,c,d,i==9?ga:i>12?co:da1)}
  for(let i=0,z=70;z>-30;z-=8.5,i++){const p=BS(z,5.75,1.5),v=V(...p);den.tru(p[0],1.4,p[2],.16,.1,.5,'#2f3a3a',8);den.tru(p[0],1.9,p[2],.055,.045,2.9,'#2f3a3a',7);const[tx,,tz]=BS(z-1,5.75,0),h=atan2(tx-p[0],tz-p[2]);for(const e of[-1,1]){const x=p[0]+sin(h)*.52*e,q=p[2]+cos(h)*.52*e;den.thanh(V(p[0],4.5,p[2]),V(x,4.75,q),.03,'#2f3a3a',5);dn.them(new T.SphereGeometry(.2,12,9),'#ffe2a6',M(x,4.98,q))}dn.them(new T.SphereGeometry(.22,12,9),'#ffe9ba',M(p[0],5.12,p[2]));dv2.push([p[0],5,p[2],13,'#ffc987',9]);qs.push([p[0],5,p[2],3.4,'#ffc07a']);vet.push([p[0]-7.5,p[2],5,.3,'#ffc07a',.8])}
  // ghế đá, bồn hoa
  for(const z of[60,47,38.5,29]){const p=BS(z,5,1.36),q=BS(z-1,5,0),h=atan2(q[0]-p[0],q[2]-p[2]);ben.hop(p[0],1.8,p[2],.55,.12,1.7,'#cfc6c4',h);for(const e of[-.6,.6])ben.hop(p[0]+sin(h)*e,1.58,p[2]+cos(h)*e,.4,.44,.16,'#a59c9a',h)}
  {const l=layLa(cy),c=[],h=[],hd=[],r=[];for(let i=0;i<(q.nhe?420:900);i++){const z=70-R()*84,o=6+pow(R(),1.3)*17,p=BS(z,o,1.45+(o-6)*.075);(R()<.8?c:h).push([...p,.45+R()*.6])}for(let i=0;i<(q.nhe?200:420);i++)hd.push([...BS(70-R()*80,6.05+R()*.9,1.45),.42+R()*.34]);for(let i=0;i<(q.nhe?500:1100);i++)r.push([...BS(64-R()*44,.3+pow(R(),.7)*5.2,0),.05+R()*.05]);bui(l,c,R,'#48682f','#a9b552',O.CO,.08);bui(l,h,R,'#ffd0dc','#ffe27a',O.HOA,.04);bui(l,hd,R,'#ff6f9a','#ffc84a',O.HOA,.04);r.forEach(([x,,z,k])=>{const o=(x-XB(z))/hypot(1,1.05)*1.2,y=o<.6?.37:o<1.2?.69:o<1.85?1.01:1.36;if(x-XB(z)>.3)ben.them(new T.CircleGeometry(k,5).rotateX(-PI/2),tron2(mau('#e8261a'),mau('#ff6a3a'),R()),M(x,y+.02,z,(R()-.5)*.25,R()*6,(R()-.5)*.25))})}
  phuong(cy,...BS(58,8.6,1.4),8.2,6.4,{n:13,sl:q.nhe?20:28,ty:.8,R:ngau(5),hoa:'#ee261a',hoa2:'#ff5a30'});phuong(cy,...BS(39,9.2,1.5),7.6,5.8,{n:11,sl:q.nhe?16:24,ty:.76,R:ngau(8),hoa:'#ee261a',hoa2:'#ff5a30'});phuong(cy,...BS(22,9.4,1.5),7.4,5.6,{n:10,sl:q.nhe?14:20,ty:.72,R:ngau(12)});
  for(let i=0;i<9;i++){const p=BS(66-i*10,17+R()*7,2);cay(cy,p[0],p[1],p[2],8+R()*3,4.6,{la:'#29483a',la2:'#8aa35c',n:5,sl:q.nhe?11:16})}
  // sen gần bờ
  {const la=[],hoa=[],nu=[];for(let i=0;i<(q.nhe?60:120);i++){const z=62-pow(R(),.8)*30,o=-1.2-R()*4.6,p=BS(z,o,0),k=.42+R()*.42;la.push(M(p[0],.1+R()*.22,p[2],(R()-.5)*.24,R()*6.28,(R()-.5)*.24,k));if(R()<.24)(R()<.7?hoa:nu).push(M(p[0]+R(),.42+R()*.3,p[2]+R(),(R()-.5)*.3,R()*6,0,.42+R()*.12))}rai(sc,laSen(),la,{vl:mo({side:HAI_MAT},{c:'laSen'})});rai(sc,hoaSen(),hoa,{vl:mo({side:HAI_MAT})});rai(sc,hoaSen('#f06aa6','#ffd0e2',.35),nu,{vl:mo({side:HAI_MAT})})}
  ben.nuong(dv2);den.nuong(dv2);sc.add(ben.luoi(mo({side:HAI_MAT},{c:'da',ld:1})),den.luoi(bong({specular:'#fff',shininess:30},{ld:1})),dn.luoi(sang({},{sang:1.35}),{bong:false}));
  dungDoan(sc,khachBen(),{ten:'dao',bong:{k:.42}});
  // núi phía tây
  const nui=new Khoi();[[620,'#8361ae',44],[820,'#9a72b8',84],[1050,'#b384bc',122]].forEach(([r,m,h],l)=>{let pr;for(let i=0;i<=80;i++){const a=-PI*.93+i/80*PI*.95-PI*.32,p=[cos(a)*r,sin(a)*r,4+h*(.12+1.25*pow(fbm(i*.105+l*11,l*3+2),1.4))];if(pr)nui.tam([pr[0],-3,pr[1]],[p[0],-3,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],m);pr=p}});
  sc.add(bo.luoi(mo({},{c:'co'}),{bong:false}),nha.luoi(mo(),{bong:false}),cs.luoi(sang({},{sang:1.3}),{bong:false}),cy.luoi(mo({},{c:'go'}),{bong:false}),nui.luoi(sang({side:HAI_MAT}),{bong:false}));
  // thuyền rồng
  const tr=thuyenRong(),tg=tr.k.hinh(),sg=tr.s.hinh(),m1=bong({side:HAI_MAT,specular:'#ffdf9a',shininess:40,emissive:'#1c0f10'}),m2=sang({},{sang:1.5});
  [[20,44,1.32,1.1],[13,8,-1.95,1],[-34,20,-1.5,1],[30,-66,-2.6,1],[39.4,31,.16,1]].forEach(([x,z,r,k],i)=>{const g=new T.Group(),a=new T.Mesh(tg,m1),b=new T.Mesh(sg,m2),c=quang([[0,2.2,2.2,3.2,'#ffb45a'],[0,2.2,-1.6,3.2,'#ffb45a'],[0,2.2,-5,3,'#ff9a4a'],[0,3.5,8.6,1.6,'#ffd27a']],{k:.5});a.castShadow=true;g.add(a,b,c);g.position.set(x,0,z);g.rotation.y=r;g.scale.setScalar(k);sc.add(ten(g,'thuyen'+i))});
  for(let i=0;i<n;i++)for(let j=0;j<5;j++)vet.push([B+2,Z0+i*S+(j+.7)*S/5.4,D+6.5,1.1,AN[i],.55]);for(let i=0;i<40;i++)vet.push([66-i*9-R()*6,bac+7,5+R()*5,1.2,['#ffc27a','#ff9a5a','#ffd9a0'][i%3],.9]);
  sc.add(quang(qs,{k:.34}),dv('vet',vet,{k:.5}));
  sc.add(dv('canhRoi',{n:q.nhe?50:130,tam:[52,8,62],rong:[44,16,44],mau:['#ff4a3a','#ff7a5a','#ff9ac0'],co:.15,gio:[-.9,-.4,-.2]}));sc.add(dv('chim',[[10,26,-10,34,-.17,1.3],[14,27.5,-13,36,-.17,1.2],[6,27,-7,33,-.17,1.2],[2,29,-4,35,-.17,1.1],[18,29,-16,38,-.17,1.1]],{mau:'#5a3f78'}));sc.add(dv('suong',[[-120,5,-30,260,16,.42],[-60,4,40,160,12,.3],[-200,8,-90,320,24,.5]],{sang:'#ffd0c8'}));
  sc.add(nuoc({sau:'#241850',nong:'#6a4488',song:.72,guong:.46,lapLanh:'#ffc79a',nang:1.5,keo:1.5}));
  const vt=[],K=ngau(8);for(let i=0;i<54;i++){const u=pow(K(),.8),z=70-u*52+(K()-.5)*10;vt.push(V(min(XB(z)-3-K()*8,55-u*22-K()*16*(.5+u)),.05,z))}vt.sort((a,b)=>(b.x+b.z)-(a.x+a.z));sc.add(hoaDang(vt,1));
  return{sc,mt,khung:{cam:{o:[66,4.6,84],n:[8,8.8,28],f:45},doc:{o:[64,5,86],n:[24,9,38],f:62},ga:[-.04,-.05],gd:.05,lech:.1,bongDong:6}}
}
// mép nước bến sông bờ nam (hàm của z) và điểm cách mép o mét về phía bờ
const XB=z=>44+(z>40?(z-40)**2*.0226:(40-z)**2*.008),BS=(z,o,y)=>{const d=z>40?(z-40)*.0452:(z-40)*.016,l=hypot(1,d);return[XB(z)+o/l,y,z-o*d/l]},LB=loi(...[66,60,54,48,42,36,30,24,17,9,0,-10].map(z=>BS(z,3.5,1.37))).rong(-.75,.6),khachBen=()=>xepDoan(77,11,LB,{loai:[1,0,5,3,0,6,1,2,4]});
// nữ sinh áo dài tím đi bộ và đạp xe trên cầu
const S1=67.1,ZC=-S1*4.35,LT=loi([4.7,7.56,ZC+S1*3],[4.7,7.56,ZC+S1*5.9]).rong(-.68,.6),khachTT=()=>xepDoan(141,20,LT,{co:1.08,loai:[0,1,0,3,0,1,6,5]}),nguoiCau=()=>{const R=ngau(141),o={xe:[]};for(let i=0;i<7;i++){const s=i%2?-1:1;o.xe.push({z:ZC+S1*3.2+(i+R()*.5)/7*S1*2.5,v:s*(2.4+(i%4)*.3),lan:[-.7+(i>>1)*.62,1.75+(i%4>1?.62:0)],l:s>0?1:0})}return o};
function dongTruongTien(tim){const kh0=diDao(tim,khachTT(),LT.di),kb=diDao(tim,khachBen(),LB.di,{ten:'dao'}),kh=(t,dt)=>{kh0(t,dt);kb(t,dt)},o=nguoiCau(),D=7.6,b=[0,1,2,3].map(i=>tim('thuyen'+i)),m={xe:tim('xe')},g0=b.map(g=>({x:g.position.x,z:g.position.z}));return{chay(t,dt){kh(t,dt);b.forEach((g,i)=>{g.position.y=sin(t*.8+i)*.06;g.rotation.z=sin(t*.6+i)*.012;const u=sin(t*.02+i*1.7)*4;g.position.x=g0[i].x+sin(g.rotation.y)*u;g.position.z=g0[i].z+cos(g.rotation.y)*u});for(const k of['xe']){o[k].forEach((p,i)=>{p.z+=p.v*dt;if(p.z>ZC+S1*5.9)p.v=-abs(p.v);if(p.z<ZC+S1*3)p.v=abs(p.v);p.x??=p.lan[p.l];p.x+=(p.lan[p.v>0?1:0]-p.x)*min(1,dt*1.5);m[k].setMatrixAt(i,Ms(p.x,D-.06+(k=='xe'?0:abs(sin(t*2+i))*.03),p.z,0,p.v>0?0:PI,0,1.08))});m[k].instanceMatrix.needsUpdate=true}}}}
export const DONG={truongTien:dongTruongTien};
