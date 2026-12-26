// Phộng và Mai 3D ở từng ga: hai bé đứng ngay trong cảnh, ở chỗ có thật (mái Chùa Cầu, đầu ngón tay Cầu Vàng, lan can Ngọ Môn...),
// nhỏ và xa như một phần của cảnh, không che danh thắng. Hai bé thở, chớp mắt, vẫy đuôi, ngó nghiêng, một bé đi dạo.
// datMeo chạy ở luồng dựng cảnh, dongMeo chạy ở luồng chính.
import {T,PI,sin,cos,abs,min,max,exp,V,M,Khoi,loang,mo,dat,ten,HAI_MAT,mix,clamp} from './nen3d.js';
import {MEO} from './nen3d.js';import {meoSong} from './meo3d.js';
const DEM=[[-.55,.95,.55,5,'#ffc98a',1.5],[2.6,1.5,1.4,6,'#ffb070',1.5],[1.2,2.2,2.6,7,'#cdbcff',.9]];// đèn đêm rọi lên lông: [x,y,z,tầm,màu,độ mạnh]
// mỗi bé: [dáng, chỗ đứng màn ngang, chỗ đứng màn dọc nếu khác]. Chỗ đứng: p vị trí, r hướng nhìn, s cỡ, di quãng đi dạo dọc trục x, cha vật chở bé (thuyền thì bé nhấp nhô theo)
const CH={
  hoiAn:{den:DEM,xam:['nam',{cha:'thuyen0',p:[0,.47,1.95],r:1.6,s:1.75},{p:[3.9,6.36,.1],r:-.2,s:2.9}],cam:['ngoi',{cha:'thuyen0',p:[0,.47,2.95],r:1.95,s:1.6},{p:[6.1,6.12,.1],r:-.3,s:2.8}]},
  cauRong:{den:DEM.map(x=>[...x.slice(0,5),x[5]*1.8]),xam:['ngoi',{cha:'thungmeo',p:[-1.35,.95,0],r:-.2,s:5.4}],cam:['nguaco',{cha:'thungmeo',p:[1.35,.95,.1],r:-.6,s:5.2}]},
  sonTra:{den:DEM,xam:['ngoi',{p:[4.95,119.97,-5.6],r:-.2,s:2.3},{p:[2.5,119.97,-5.7],r:.2,s:3}],cam:['nguaco',{p:[3.85,119.97,-5.6],r:.1,s:2.2},{p:[4.4,119.97,-5.7],r:-.25,s:2.9}]},
  cauVang:{cam:['ngoi',{p:[5.75,6.98,-1.35],r:.5,s:3}],xam:['dung',{p:[9.2,.03,10],r:-.8,s:2.3,di:[-1,.8]}]},
  haiVan:{xam:['ngoi',{cha:'thungmeo',p:[-1.35,.95,0],r:-.5,s:5.4}],cam:['nguaco',{cha:'thungmeo',p:[1.35,.95,.1],r:-.9,s:5.2}]},
  ngoMon:{xam:['ngoi',{p:[9.9,-.18,31],r:.35,s:3.3}],cam:['dung',{p:[14.6,-.18,32.5],r:0,s:3.3,di:[-.3,.15]}]},
  truongTien:{den:DEM,xam:['ngoi',{p:[50.7,1.01,54.5],r:.45,s:2.9}],cam:['dung',{p:[52.75,1.01,57.5],r:-1.03,s:2.8,di:[-.2,.2]}]},
  thienMu:{cam:['ngoi',{p:[4.5,1.6,34.4],r:-.3,s:3.6}],xam:['dung',{p:[6.8,1.6,34.4],r:0,s:3.5,di:[-.2,.6]}]},
  vungTau:{xam:['nam',{p:[4.5,.62,2],r:.3,s:3.9}],cam:['dung',{p:[6.75,.68,2.4],r:0,s:3.8,di:[-.05,.25]}]},
};
const CO={xam:1,cam:.98};

/* ---------- vài món đồ nhỏ cho hai bé: sàn mũi thuyền, thuyền thúng, chiếu trên cát ---------- */
const thungMeo=(sc,p,s,den)=>{const k=new Khoi(),g=new T.Group();k.them(new T.SphereGeometry(1,28,10,0,PI*2,PI/2,PI/2),loang('#8a6238',.2,3),M(0,1.1,0,0,0,0,3.4,1.5,3.4));k.them(new T.TorusGeometry(3.38,.17,7,40).rotateX(PI/2),'#c79a5a',M(0,1.1,0));k.hop(0,.9,.05,6.2,.12,1.9,loang('#a87c4c',.2,2));k.thanh(V(2.4,1.1,1.9),V(4.6,-.3,3.2),.08,'#a5744a',5);
    if(den)k.nuong(den);g.add(k.luoi(mo({side:HAI_MAT})));g.position.set(...p);g.scale.setScalar(s);g.rotation.y=.2;sc.add(ten(g,'thungmeo'))};
const DO={
  hoiAn(sc){const k=new Khoi();for(let i=0;i<5;i++)k.hop((i-2)*.15,.445,2.42,.14,.045,1.42-abs(i-2)*.1,loang(i%2?'#7d583d':'#8a6446',.25,2.4));k.nuong([[0,1.6,1.4,4,'#ffc98a',1.3],[0,1.2,3.4,3,'#ff8a5a',.8]]);sc.getObjectByName('thuyen0')?.add(k.luoi(mo({},{ld:1}),{bong:false}))},
  haiVan:sc=>thungMeo(sc,[-3,0,-1],1),cauRong:sc=>thungMeo(sc,[141.5,0,118],.44,[[0,2.6,.5,7,'#ffc98a',1.6]]),
  vungTau(sc){const k=new Khoi();for(let i=0;i<8;i++)k.hop(3.5+i*.38,.62,2,.38,.06,2.2,i%2?'#f6efe2':'#e4574a');sc.add(k.luoi(mo(),{bong:false}))}};

export function datMeo(tenCanh,c,q){const C=CH[tenCanh];if(!C)return c;DO[tenCanh]?.(c.sc);
  ['xam','cam'].forEach((con,i)=>{const[dang,A]=C[con],g=new T.Group(),s=CO[con],den=C.den?.map(([X,Y,Z,r,m,k])=>[X/s,Y/s,Z/s,r/s,m,k*.8]),m=meoSong(con,dang,{nhe:q.nhe,den});m.scale.setScalar(s);g.add(ten(m,'meo'+i));const b=dat('bongChan',1,{k:.5,mau:'#120c14'});b.position.y=.012;g.add(ten(b,'bongmeo'+i));cho(g,A);c.sc.add(ten(g,'chomeo'+i))});return c}
const cho=(g,A)=>{g.position.set(...A.p);g.rotation.y=A.di?A.r:0;g.scale.setScalar(A.s)};

/* ---------- cử động ---------- */
const ng=(a,b)=>a+Math.random()*(b-a),lo=(x,d,k,dt)=>x+(d-x)*(1-exp(-k*dt)),quanh=a=>{a%=2*PI;return a>PI?a-2*PI:a<-PI?a+2*PI:a};
const _p=V(),_q=V();
export function dongMeo(tenCanh,tim){const C=CH[tenCanh],bes=C?['xam','cam'].map((con,i)=>{const g=tim('chomeo'+i),m=tim('meo'+i);if(!g||!m)return null;const[dang,n,d]=C[con];
    return{i,g,m,n,d,goc:g.parent,bong:tim('bongmeo'+i),di:dang=='dung',ngu:dang=='ngu',s:m.scale.x,T:MEO[i],h:0,ry:0,d3:[0,0,0],D:[0,0,0],nhin:ng(.5,2),chop:ng(1,4),ch:0,duoi:ng(0,6),bd:.3,BD:.3,doiD:0,tai:[0,0],tt:ng(1,5),tho:ng(0,6),
      px:0,dich:null,cho:ng(2,4),pha:0,muc:0,nhay:0}}).filter(Boolean):[];
  const thung=tim('thungmeo');let huong=null,nguoi=0;
  // xoay ngang hay dọc máy thì đổi chỗ đứng; bé trên thuyền gắn vào thuyền nên nhấp nhô theo
  const datCho=doc=>{huong=doc;for(const b of bes){const A=b.A=doc&&b.d||b.n;(A.cha&&tim(A.cha)||b.goc).add(b.g);cho(b.g,A);b.vung=A.di||[0,0];b.ry=b.h=A.di?0:A.r;b.px=0;b.dich=null;b.m.position.x=0;b.bong?.position.setX(0);b.m.rotation.y=b.h}};
  // hướng từ bé tới một điểm, tính trong hệ của chỗ đứng
  const toi=(b,v)=>{b.g.getWorldPosition(_p);let y=0;for(let o=b.g;o;o=o.parent)y+=o.rotation.y;return quanh(Math.atan2(v.x-_p.x,v.z-_p.z)-y)};
  const chay=(t,dt,cam)=>{if(!bes.length)return;const doc=cam?.view?cam.view.fullWidth/cam.view.fullHeight<.95:cam?.aspect<.95;if(doc!==huong)datCho(!!doc);if(thung){thung.position.y=sin(t*.9)*.09;thung.rotation.z=sin(t*.7)*.035;thung.rotation.x=sin(t*.55+1)*.03}dt=min(dt,.1);
    for(const b of bes){const{a,b:B,c:Q}=b.T,ban=bes.find(x=>x!=b),vung=b.vung;
      /* đi dạo: đứng một lúc, xoay người, đi tới chỗ khác, rồi quay ra nhìn */
      if(b.di){if(b.dich==null){b.cho-=dt;if(b.cho<0){const xa=b.px-vung[0]>(vung[1]-vung[0])*.5;b.dich=xa?ng(vung[0],mix(vung[0],vung[1],.25)):ng(mix(vung[0],vung[1],.65),vung[1]);if(abs(b.dich-b.px)<.3)b.dich=xa?vung[0]:vung[1]}}
        const huong=b.dich==null?toi(b,cam?cam.position:_q)+(b.px>mix(vung[0],vung[1],.5)?-.6:.5):b.dich>b.px?PI/2-.10:-PI/2+.10,l=quanh(huong-b.h),q=clamp(l*2.4,-1.9,1.9);b.h+=q*dt;let v=0;if(b.dich!=null&&abs(l)<.45){v=min(.30,.10+abs(b.dich-b.px)*1.1);const dx=b.dich-b.px;b.px+=Math.sign(dx)*min(abs(dx),v*dt);if(abs(dx)<.012){b.dich=null;b.cho=ng(4,10)}}
        const m=clamp(v/.2+abs(q)*.42);b.muc=lo(b.muc,m,7,dt);b.pha=(b.pha+(v/(.226*b.s)+abs(q)*.32)*dt)%64;b.m.position.x=b.px;b.m.rotation.y=b.h;b.bong?.position.setX(b.px);if(b.px<vung[0]-.4&&b.dich==null)b.dich=vung[0]}
      /* đầu: nhìn quanh, thỉnh thoảng nhìn bạn kia hoặc nhìn thẳng ra người xem */
      b.nhin-=dt;if(b.nhin<0){b.nhin=ng(1.6,5.2);const r=Math.random(),h=b.di?b.h:b.ry;if(b.ngu)b.D=[ng(-.05,.05),ng(-.02,.05),0];else if(b.di&&b.dich!=null)b.D=[ng(-.18,.18),ng(-.05,.12),0];else if(r<.42)b.D=[clamp(quanh((cam?toi(b,cam.position):0)-h),-.75,.75),ng(-.06,.06),ng(-.10,.10)];else if(r<.62&&ban)b.D=[clamp(quanh(toi(b,ban.g.getWorldPosition(_q))-h),-.8,.8),ng(-.05,.14),ng(-.06,.06)];else b.D=[ng(-.7,.7),ng(-.24,.18),ng(-.16,.16)]}
      for(let j=0;j<3;j++)b.d3[j]=lo(b.d3[j],b.D[j],b.di&&b.dich!=null?5:3.4,dt);
      /* mắt: chớp nhanh, có lúc nhắm lim dim lâu hơn */
      b.chop-=dt;if(b.chop<0){b.ch=Math.random()<.22?.75:.17;b.dai=b.ch;b.chop=ng(1.8,6)}let mi=0;if(b.ch>0){b.ch-=dt;const u=clamp(b.ch/b.dai);mi=min(1,sin(u*PI)*(b.dai>.5?2.6:1.5))}if(b.ngu)mi=0;
      /* tai giật, đuôi ve vẩy lúc mạnh lúc nhẹ, thở */
      b.tt-=dt;if(b.tt<0){b.tt=ng(2.4,7);b.tai[Math.random()<.5?0:1]=1}for(const j of[0,1])b.tai[j]=max(0,b.tai[j]-dt*2.6);const giat=x=>sin(x*PI*3)*x;
      b.doiD-=dt;if(b.doiD<0){b.doiD=ng(2.5,7);b.BD=b.ngu?ng(.02,.10):b.di?ng(.16,.42):ng(.12,.62)}b.bd=lo(b.bd,b.BD,1.2,dt);b.duoi+=dt*(b.ngu?.9:1.5+b.bd*2.2);b.tho+=dt*(b.ngu?1.35:b.muc>.4?3.2:2.0);
      let nh=0;if(b.nhay>0){b.nhay-=dt;const u=(b.nhay%.55)/.55;nh=max(0,sin(u*PI))*.16;b.m.position.y=nh;b.bd=.7}else b.m.position.y=0;
      a.value.set(b.d3[0],b.d3[1]+sin(b.tho)*.012,b.d3[2],mi);B.value.set(sin(b.tho)*(b.ngu?1.25:1),b.bd,b.duoi,giat(b.tai[1]));Q.value.set(b.pha,b.muc,0,giat(b.tai[0]))}};
  return{chay,vui(){for(const b of bes)if(!b.ngu)b.nhay=1.6+b.i*.2}}}
