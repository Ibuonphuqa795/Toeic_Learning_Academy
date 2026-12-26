// Người đi dạo: dựng mẫu người (luồng riêng), xếp đoàn, rồi cho bước đi (luồng chính).
// Chân, tay, tà áo cử động trong shader (chi tiết `di` ở vat-lieu.js); ở đây chỉ dời chỗ và đếm nhịp bước.
import {T,PI,sin,cos,abs,min,max,hypot,atan2,ngau,V,M,Ms,Khoi,mau,mo,dat,ten,aoDai,fbm,HAI_MAT} from './nen3d.js';

const DEM=new T.SphereGeometry(1,7,5);
// Du khách: o.ao, o.quan (màu), o.vay: váy, o.dui: quần đùi, o.toc: màu tóc, o.dai: tóc dài, o.mu: 'rong' | 'luoi', o.balo, o.may: máy ảnh trước ngực
export function duKhach(o){const k=new Khoi(),bp=k.bp=[],gan=n=>{while(bp.length<k.p.length/3)bp.push(n)},da=o.da||'#e3b08a',toc=o.toc||'#2a1a16',ao=v=>{const c=mau(o.ao),t=.88+.24*fbm(v.x*9+v.y*3,v.z*9,2);return c.map(q=>q*t)};
  const S=(o.vay?[[0,1.4],[.07,1.4],[.165,1.345],[.175,1.24],[.15,1.06],[.165,.95],[.21,.78],[.26,.55],[.275,.5]]:[[0,1.4],[.075,1.4],[.185,1.345],[.19,1.24],[.172,1.06],[.178,.9],[.17,.84]]).map(([r,y])=>new T.Vector2(r,y)).reverse();k.them(new T.LatheGeometry(S,14),ao,M(0,0,0,0,0,0,1,1,.68));
  for(const s of[-1,1]){const x=s*.088;if(!o.vay)k.them(new T.CylinderGeometry(.092,o.dui?.098:.066,o.dui?.42:.82,8),o.quan||'#3d4a66',M(x,o.dui?.72:.49,0));gan(0);if(o.vay||o.dui)k.them(new T.CylinderGeometry(.062,.044,.5,7),da,M(x,.32,0));k.hop(x,.04,.045,.09,.08,.25,o.giay===0?da:o.giay||'#f1ece4');gan(s*2);
    k.thanh(V(s*.17,1.32,0),V(s*.215,1.07,.0),.052,ao,7,.046);k.thanh(V(s*.215,1.07,0),V(s*.21,.82,.07),.036,da,6,.03);k.them(new T.SphereGeometry(.036,6,5),da,M(s*.21,.8,.08));gan(s)}
  k.them(new T.CylinderGeometry(.048,.058,.12,7),da,M(0,1.43,0));k.them(new T.SphereGeometry(.102,12,9),da,M(0,1.575,.012,0,0,0,.95,1.18,1.02));k.them(new T.SphereGeometry(.116,12,9),toc,M(0,1.606,-.024,0,0,0,1,1.06,1));for(const s of[-1,1]){k.them(DEM,'#2a1a1c',M(s*.036,1.592,.104,0,s*.32,0,.0145,.009,.007));k.them(DEM,toc,M(s*.037,1.616,.105,0,s*.3,s*-.12,.02,.004,.005))}k.them(DEM,'#c2564c',M(0,1.522,.106,0,0,0,.021,.0075,.007));k.them(DEM,da,M(0,1.56,.117,.2,0,0,.011,.019,.012));
  if(o.dai)k.them(new T.CapsuleGeometry(.075,.26,3,8),toc,M(0,1.42,-.095,.08,0,0,1.2,1,.5));
  if(o.mu=='rong'){k.them(new T.CylinderGeometry(.3,.31,.018,20),'#ecd9a6',M(0,1.665,-.01,-.08));k.them(new T.SphereGeometry(.125,12,6,0,6.3,0,PI/2),'#ecd9a6',M(0,1.665,-.01));k.them(new T.CylinderGeometry(.128,.128,.035,12),'#c8436a',M(0,1.69,-.01))}
  if(o.mu=='luoi'){const c=o.mauMu||'#d8443c';k.them(new T.SphereGeometry(.123,12,6,0,6.3,0,PI/2),c,M(0,1.63,-.005));k.hop(0,1.64,.15,.16,.014,.14,c)}
  if(o.balo){k.them(new T.CapsuleGeometry(.12,.2,3,8),o.balo,M(0,1.17,-.19,0,0,0,1.05,1,.72));for(const s of[-1,1])k.thanh(V(s*.1,1.36,-.06),V(s*.11,1.1,.115),.014,o.balo,4)}
  if(o.may){k.hop(0,1.12,.155,.12,.08,.07,'#23222a');k.tru(0,1.12,.2,.03,.03,.001,'#0d0d12',8);for(const s of[-1,1])k.thanh(V(s*.09,1.37,.02),V(s*.05,1.15,.14),.007,'#23222a',3)}
  return k}

// Người nằm phơi nắng. o.lung: độ dốc lưng ghế (0 là nằm phẳng), o.y: độ cao mặt nằm, o.sap: nằm sấp, o.co: co một chân, o.tay: 'dau' gối đầu | 'sach' đọc sách | 'quat' quạt nón | 'xuoi'
// Đầu về phía −z, chân về phía +z như chiếc ghế. Trả về khối kèm phần thân để shader cho thở và đung đưa chân
export function nguoiNam(o={}){const k=new Khoi(),bp=[],da=mau(o.da||'#e0ab84'),toc=o.toc||'#1f1512',gan=n=>{while(bp.length<k.p.length/3)bp.push(n)},g=o.lung||0,y=o.y??.06,d=V(0,sin(g),-cos(g)),nl=V(0,cos(g),sin(g)).multiplyScalar(o.sap?-1:1),H=V(0,y+.12,0),at=(u,x=0,h=0)=>H.clone().addScaledVector(d,u).addScaledVector(V(0,cos(g),sin(g)),h).add(V(x,0,0));
  const kh=(g3,m,c,r,sx,sy,sz)=>k.them(g3,m,new T.Matrix4().compose(c,new T.Quaternion().setFromUnitVectors(V(0,1,0),r),V(sx,sy,sz)));
  // mình: hông, bụng, ngực; đồ bơi tô theo khoảng cách dọc thân
  const doc=v=>(v.y-H.y)*d.y+(v.z-H.z)*d.z,vai=mau(o.ao||'#e8463c'),quan=mau(o.quan||o.ao||'#2f63c4'),than=v=>{const u=doc(v);return o.kin?(u<.52?vai:da):o.ao&&u>.3&&u<.43?vai:u<.07?quan:da};
  kh(new T.CapsuleGeometry(.125,.34,2,8),than,at(.26),d,1.3,1.02,.78);gan(5);kh(new T.SphereGeometry(.15,7,4),quan,at(.02),d,1.12,.95,.8);gan(0);
  if(o.ao&&!o.sap)for(const s of[-1,1])k.them(new T.SphereGeometry(.062,5,3),vai,M(...at(.36,s*.072,.075).toArray()));gan(5);
  // chân
  for(const s of[-1,1]){const co=o.co&&s>0,g0=at(-.02,s*.085),goi=co?V(s*.1,y+.46,.36):V(s*.1,y+(o.sap?.1:.13),.44),ban=co?V(s*.1,y+.06,.6):o.gac?V(s*.03,y+.1+(s>0?.09:0),.86):V(s*.13,y+.07,.87);k.thanh(g0,goi,.078,v=>v.z<(o.dui?.26:.05)?quan:da,5,.058);k.thanh(goi,ban,.056,da,5,.036);k.them(new T.SphereGeometry(.058,5,3),da,M(...goi.toArray()));gan(0);k.them(new T.SphereGeometry(.05,5,3),da,M(ban.x,ban.y+(o.sap?-.02:.05),ban.z+.03,0,0,0,.8,o.sap?.6:1.5,o.sap?1.7:.75));gan(co?0:6)}
  // đầu, tóc, kính, nón
  k.thanh(at(.47),at(.6),.05,da,5);const D=at(.7,0,o.sap?.02:.03);kh(new T.SphereGeometry(.103,8,5),da,D,d,.95,1.15,1);kh(new T.SphereGeometry(.117,8,5),toc,D.clone().addScaledVector(V(0,cos(g),sin(g)),o.sap?.03:-.03).addScaledVector(d,.02),d,1,1.1,.95);
  if(o.dai)for(const s of[-1,1])k.thanh(at(.76,s*.05,-.02),at(.5,s*.13,-.06),.05,toc,4,.03);
  if(!o.sap&&o.kinh!==0)for(const s of[-1,1])k.them(new T.SphereGeometry(.031,5,3),'#17141c',M(...at(.715,s*.04,.118).toArray(),0,0,0,1.15,.8,.8));
  if(o.mu){const c=at(.77,0,.02);kh(new T.CylinderGeometry(.27,.28,.016,10),'#ecd9a6',c,d,1,1,1);kh(new T.SphereGeometry(.125,8,3,0,6.3,0,PI/2),'#ecd9a6',c,d,1,1,1);kh(new T.CylinderGeometry(.128,.128,.03,8),o.no||'#c8436a',c.clone().addScaledVector(d,.02),d,1,1,1)}gan(0);
  // tay
  const tay=(a,b,c,p)=>{k.thanh(a,b,.044,da,4,.036);k.thanh(b,c,.036,da,4,.028);k.them(new T.SphereGeometry(.036,4,3),da,M(...c.toArray()));gan(p||0)};
  for(const s of[-1,1]){const a=at(.44,s*.17);if(o.sap)tay(a,at(.62,s*.32,-.06),at(.8,s*.08,-.06));else if(o.tay=='dau')tay(a,at(.68,s*.33,.02),at(.8,s*.06,-.04));else if(o.tay=='sach')tay(a,at(.24,s*.24,.1),at(.42,s*.09,.33));else if(o.tay=='quat'&&s>0)tay(a,at(.3,.27,.13),at(.5,.12,.33),7);else tay(a,at(.18,s*.25,.0),s>0&&o.gac?at(.12,.02,.13):at(-.06,s*.24,.02))}
  if(o.tay=='sach'){const c=at(.43,0,.36);for(const s of[-1,1]){const a=at(.33,s*.005,.4),b=at(.53,s*.005,.4),e=at(.53,s*.13,.35),f=at(.33,s*.13,.35);k.tam(a.toArray(),b.toArray(),e.toArray(),f.toArray(),s>0?'#d8463c':'#c43a34')}gan(0)}
  if(o.tay=='quat'){kh(new T.ConeGeometry(.2,.12,10,1,true),'#efe0b2',at(.56,.1,.38),V(0,cos(g),sin(g)),1,1,1);gan(7)}
  k.bp=bp;return k}

// Lính triều Nguyễn trong lễ đổi gác: nón dấu chóp đỏ, áo nẹp vàng, thắt lưng xanh, xà cạp. o.co_: vác cờ đuôi nheo, không thì vác giáo
export function linhTrieu(o={}){const k=new Khoi(),da='#d9a27a',A=mau(o.ao||'#c42f26'),N=mau('#f0bf3e'),ao=v=>{const t=.88+.24*fbm(v.x*9+v.y*3,v.z*9,2),c=v.y<.66||v.z>.08&&abs(v.x)<.05?N:A;return c.map(q=>q*t)};
  k.them(new T.LatheGeometry([[0,1.4],[.075,1.4],[.19,1.335],[.198,1.22],[.172,1.03],[.18,.95],[.215,.76],[.235,.67],[.25,.56]].map(([r,y])=>new T.Vector2(r,y)).reverse(),14),ao,M(0,0,0,0,0,0,1,1,.7));k.them(new T.CylinderGeometry(.18,.182,.075,14),'#2c5aa8',M(0,.99,0,0,0,0,1,1,.72));k.tam([-.05,.96,.135],[.05,.96,.135],[.07,.62,.19],[-.07,.62,.19],'#2c5aa8');
  for(const s of[-1,1]){const x=s*.088;k.them(new T.CylinderGeometry(.085,.075,.36,8),'#f3ede0',M(x,.48,0));k.them(new T.CylinderGeometry(.066,.05,.26,8),'#26304c',M(x,.19,0));k.hop(x,.04,.045,.09,.08,.24,'#1c1a20')}
  // tay phải giữ cán, tay trái buông
  k.thanh(V(-.17,1.32,0),V(-.22,1.07,0),.054,ao,7,.05);k.thanh(V(-.22,1.07,0),V(-.212,.84,.06),.05,'#f0bf3e',6,.042);k.them(new T.SphereGeometry(.036,6,5),da,M(-.21,.81,.07));k.thanh(V(.17,1.32,0),V(.2,1.08,.08),.054,ao,7,.05);k.thanh(V(.2,1.08,.08),V(.14,1.06,.23),.048,'#f0bf3e',6,.04);k.them(new T.SphereGeometry(.038,6,5),da,M(.135,1.06,.25));
  k.them(new T.CylinderGeometry(.048,.058,.12,7),da,M(0,1.43,0));k.them(new T.SphereGeometry(.102,12,9),da,M(0,1.575,.012,0,0,0,.95,1.18,1.02));k.them(new T.SphereGeometry(.112,10,7),'#17120f',M(0,1.59,-.024));for(const s of[-1,1]){k.them(DEM,'#241a18',M(s*.036,1.59,.104,0,s*.32,0,.0145,.008,.007));k.them(DEM,'#17120f',M(s*.037,1.613,.105,0,s*.3,s*-.12,.022,.005,.005))}k.them(DEM,'#a8503f',M(0,1.522,.106,0,0,0,.019,.006,.007));
  k.them(new T.ConeGeometry(.235,.15,20,1,true),v=>v.y>.02?mau('#c42f26'):mau('#e6c878'),M(0,1.745,0));k.them(new T.ConeGeometry(.23,.02,20,1,true),'#8a6a3a',M(0,1.67,0,PI));k.them(new T.CylinderGeometry(.238,.238,.022,20,1,true),'#f0bf3e',M(0,1.672,0));k.them(new T.ConeGeometry(.02,.13,6),'#ffd45c',M(0,1.87,0));
  const a=V(.13,1.0,.27),b=o.co_?V(.142,3.1,.02):V(.142,2.75,-.1);k.thanh(a,b,.017,'#8a3a22',5);if(o.co_){for(const e of[0,1])for(let i=0;i<5;i++){const u0=i*.17,u1=(i+1)*.17,y=u=>.36*(1-u/.95),z=u=>-.02-u+(e?-.004:.004)*0,w=u=>.05*sin(u*7);const P=[[.142+w(u0),3.0+0-(.36-y(u0)),z(u0)],[.142+w(u1),3.0-(.36-y(u1)),z(u1)],[.142+w(u1),3.0-.36-y(u1)*.6,z(u1)],[.142+w(u0),3.0-.36-y(u0)*.6,z(u0)]],m=i%2?'#ffd23f':'#d8261c';e?k.tam(P[3],P[2],P[1],P[0],m):k.tam(P[0],P[1],P[2],P[3],m)}k.them(new T.ConeGeometry(.03,.16,6),'#ffd45c',M(.142,3.17,.01))}
  else{k.them(new T.ConeGeometry(.035,.3,4),'#dfe4ea',M(.143,2.9,-.12,-.16,0,0,1,1,.45));k.them(new T.ConeGeometry(.055,.2,8),'#d8261c',M(.142,2.68,-.09,PI-.16))}return k}
// Các mẫu người dùng chung cho mọi cảnh. Hai phần ba mặc áo dài hoặc đội nón, còn lại là khách phương xa.
const MAU=[()=>aoDai('#8a4fc8',true),()=>aoDai('#f7f2fb',true),()=>aoDai('#d8466c',false),()=>aoDai('#3f9ec0',true),
  ()=>duKhach({ao:'#f4f1ea',quan:'#39506e',dui:1,toc:'#7a4d2c',mu:'luoi',balo:'#2f7a6a',da:'#efbf9c'}),()=>duKhach({ao:'#ffc94d',vay:1,toc:'#4a2b1c',dai:1,mu:'rong'}),
  ()=>duKhach({ao:'#5c8fd6',quan:'#cdb58c',toc:'#1d1614',may:1}),()=>duKhach({ao:'#ff7f6b',quan:'#f3efe6',toc:'#c08a4a',dai:1,da:'#f0c3a2',balo:'#7a4a8c'}),()=>linhTrieu(),()=>linhTrieu({co_:1,ao:'#e2a52c'})];
// Xếp đoàn: đi một mình, đi đôi, hoặc cả nhà có trẻ nhỏ. dai: chiều dài đường (đơn vị cảnh), đưa mảng thì chia đoàn đều cho từng tuyến; o.co: tỉ lệ người; o.lan: nửa bề rộng lối đi
export const xepDoan=(hat,so,dai,o={})=>{const R=ngau(hat),co=o.co||1,ds=[],dem=MAU.map(()=>0),D=[dai].flat(),T_=D.length;let so_=0;for(let i=0;i<so;i++){const tu=i%T_,dg=D[tu];const n=R()<.28?1:R()<.76?2:3,s=o.chieu||(R()<.5?-1:1),nh={tu,dai:dg,u:(Math.floor(i/T_)+.15+R()*.7)/Math.ceil(so/T_)*dg,s,v:(.5+R()*.4)*co,r:s*(o.lan??.8)*(.25+R()*.6),di:4+R()*26,dung:0,nhin:R()<.5?-1:1,ng:[]};
    for(let j=0;j<n;j++){const L=o.loai||[0,5,1,6,3,4,2,7],l=L[(so_++*3+(R()<.3))%L.length],be=j==2;nh.ng.push({l,i:dem[l]++,du:(R()-.5)*.5*co,dr:(j-(n-1)/2)*.62*co,co:co*(be?.66:.95+R()*.1),ph:R()*6.28})}ds.push(nh)}return{ds,dem}};
// Dựng: mỗi mẫu một lưới nhân bản, thêm bóng đổ mềm dưới chân
export function dungDoan(sc,d,o={}){const tong=d.dem.reduce((a,b)=>a+b,0),t=o.ten||'doan';d.dem.forEach((n,l)=>{if(!n)return;const m=new T.InstancedMesh(MAU[l]().hinh(),mo({side:HAI_MAT,...(o.vl||{})},{di:1}),n);for(let i=0;i<n;i++)m.setMatrixAt(i,M());m.frustumCulled=false;m.castShadow=false;m.receiveShadow=o.nhan!==false;sc.add(ten(m,t+l))});sc.add(ten(dat('bongChan',tong,o.bong||{}),t+'b'))}
// Chạy: duong(u,r,tuyến) trả [x,y,z,hướng đi]. Đến cuối đường thì quay lại; thỉnh thoảng dừng chân ngắm cảnh.
export function diDao(tim,d,duong,o={}){const t=o.ten||'doan',ms=d.dem.map((n,l)=>{const m=n&&tim(t+l);if(!m)return null;const a=new T.InstancedBufferAttribute(new Float32Array(n*2),2);a.setUsage(T.DynamicDrawUsage);m.geometry.setAttribute('bc',a);m.bc=a;return m}),bg=tim(t+'b');
  for(const g of d.ds){g.k=1;g.h=null}
  return(t_,dt)=>{let b=0;for(const g of d.ds){
      if(g.dung>0){g.dung-=dt;if(g.dung<=0)g.di=7+((g.u*7.3)%1)*24}else{g.di-=dt;if(g.di<0){g.dung=3.5+((g.u*3.7)%1)*6;g.nhin=-g.nhin}}
      const dich=g.dung>0?0:1;g.k+=(dich-g.k)*min(1,dt*3.5);g.u+=g.s*g.v*g.k*dt;if(g.u<.5&&g.s<0||g.u>g.dai-.5&&g.s>0){if(o.vong)g.u=g.s<0?g.dai-.5:.5;else{g.s=-g.s;g.r=-g.r}}
      const e=duong(g.u,g.r,g.tu),ho=e[3]+(g.s<0?PI:0),hg=g.dung>0?e[3]+g.nhin*PI/2:ho;if(g.h==null)g.h=hg;let dh=(hg-g.h)%(2*PI);if(dh>PI)dh-=2*PI;if(dh<-PI)dh+=2*PI;g.h+=dh*min(1,dt*2.6);
      for(const p of g.ng){const q=duong(min(g.dai,max(0,g.u+p.du)),g.r+p.dr,g.tu);p.ph+=g.v*g.k*dt*4.4/p.co;const m=ms[p.l],w=Ms(q[0],q[1],q[2],0,g.hang?q[3]:g.h+sin(t_*.23+p.du*20)*.12,0,p.co);if(m){m.setMatrixAt(p.i,w);m.bc.setXY(p.i,p.ph,g.k)}bg?.setMatrixAt(b++,w)}}
    for(const m of ms)if(m){m.instanceMatrix.needsUpdate=true;m.bc.needsUpdate=true}if(bg)bg.instanceMatrix.needsUpdate=true}}
// Đường gấp khúc trơn qua các điểm [x,y,z]; trả hàm đi theo mét và tổng chiều dài
export const loi=(...p)=>{const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+hypot(p[i][0]-p[i-1][0],p[i][2]-p[i-1][2]));return{dai:L[L.length-1],di:(u,r)=>{let i=1;while(i<p.length-1&&u>L[i])i++;const a=p[i-1],b=p[i],n=L[i]-L[i-1]||1,k=min(1,max(0,(u-L[i-1])/n)),dx=(b[0]-a[0])/n,dz=(b[2]-a[2])/n;return[a[0]+(b[0]-a[0])*k-dz*r,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k+dx*r,atan2(dx,dz)]}}};
