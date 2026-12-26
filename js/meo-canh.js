// Phộng và Mai 3D ở từng ga: một bệ ngồi hợp cảnh đặt sát máy, hai bé thở, chớp mắt, vẫy đuôi, ngó nghiêng, một bé đi dạo.
// datMeo chạy ở luồng dựng cảnh, dongMeo chạy ở luồng chính. Chỗ đặt tính theo màn hình nên máy tính, iPad và điện thoại đều thấy.
import {T,PI,sin,cos,abs,min,max,exp,floor,ngau,nhieu,mau,V,M,Khoi,loang,bong_,mo,sang,dat,ten,O,denLong,tangDa,tron2,mix,clamp} from './nen3d.js';
import {MEO} from './nen3d.js';import {meoSong} from './meo3d.js';
// be: kiểu bệ. ds: [bé, dáng, chỗ ngồi x, hướng nhìn]; dáng 'dung' thì đi dạo. den: đèn đêm [x,y,z,tầm,màu,độ mạnh]
const DEM=[[-.55,.95,.55,5,'#ffc98a',1.5],[2.6,1.5,1.4,6,'#ffb070',1.5],[1.2,2.2,2.6,7,'#cdbcff',.9]];
const CH={
  hoiAn:{be:'go',den:DEM,ds:[['xam','nam',.42,.25],['cam','dung',1.2,0]]},
  cauRong:{be:'da',den:DEM,mau:['#a9a39c','#8d8780'],ds:[['cam','ngoi',.40,.15],['xam','dung',1.2,0]]},
  sonTra:{be:'ghenh',den:DEM,mau:['#6d6a70','#8f8a86'],ds:[['xam','ngoi',.42,.35],['cam','nguaco',1.02,-.35]]},
  cauVang:{be:'da',hoa:['#d86ad0','#ffd35a'],mau:['#cbb38c','#a58c68'],ds:[['cam','nam',.42,.2],['xam','dung',1.2,0]]},
  haiVan:{be:'ghenh',hoa:['#ff8fb8','#ffe08a'],mau:['#8f8678','#b3a88f'],ds:[['xam','ngoi',.42,.3],['cam','dung',1.2,0]]},
  ngoMon:{be:'gach',mau:['#a4604a','#7c4a3c'],ds:[['xam','ngu',.44,.1],['cam','ngoi',1.05,-.25]]},
  truongTien:{be:'da',den:DEM,mau:['#b9a99c','#93857b'],ds:[['xam','nam',.42,.25],['cam','dung',1.2,0]]},
  thienMu:{be:'gach',mau:['#9a8a72','#746852'],hoa:['#f2a0c0','#fff0c8'],ds:[['cam','ngoi',.40,.2],['xam','dung',1.2,0]]},
};
const CO={xam:1.22,cam:1.2},D0=4.3;

/* ---------- bệ: đầu trái ở x=0, chạy dài sang phải, mặt trên ở y=0, mặt trước ở z=.34 ---------- */
// phần chân bệ (mong) chỉ hiện ở màn ngang: màn dọc để trống cho thấy cảnh phía dưới tấm vé
function be(g,C,nhe){const k=new Khoi(),mong=new Khoi(),R=ngau(41),[m1,m2]=C.mau||['#6b4a34','#543826'],L=9,lu=C.den,them=(kh,o={})=>{if(lu)kh.nuong(lu);g.add(kh.luoi(mo({},lu?{ld:1}:{}),{bong:false,...o}))};
  if(C.be=='go'){// cầu gỗ bến sông: ván dọc, cọc tròn quấn dây, một chiếc đèn lồng
    for(let i=0;i<4;i++)k.hop(L/2,-.045-.004*(i%2),-.30+i*.2,L,.07,.188,loang(i%2?'#7d583d':'#8a6446',.28,2.4),0,{ch:.25});k.hop(L/2,-.16,.33,L,.17,.07,loang('#5d3f2b',.25,2),0,{ch:.3});
    for(let i=0;i<5;i++){const x=.10+i*2.1;k.tru(x,-2.4,.44,.085,.095,i?2.42:2.72,loang('#5a4030',.3,3),12);if(!i){k.tru(x,.315,.44,.1,.09,.035,'#7a5a42',12);for(let j=0;j<4;j++)k.them(new T.TorusGeometry(.098,.013,6,16),'#c9ad7c',M(x,.12+j*.026,.44,PI/2,0,0))}}
    mong.hop(L/2,-1.3,.30,L,.12,.05,'#4a3224');const d=new Khoi(),s=new Khoi();k.thanh(V(.1,.33,.44),V(.1,1.02,.40),.016,'#3b281c',7);k.thanh(V(.1,1.0,.40),V(-.20,1.06,.40),.012,'#3b281c',6);denLong(0,'#ff4a24',k,s,M(-.20,1.06,.40,0,0,0,.20));g.add(s.luoi(sang(),{bong:false,nhan:false}))}
  else if(C.be=='ghenh'){// ghềnh đá: vài tảng lớn chồng nhau, mặt trên phẳng, cỏ mọc kẽ
    for(let i=0;i<11;i++){const x=.42+i*.80,r=.66+R()*.16,h=tangDa(1,i*3+2,nhe?2:3),p=h.attributes.position,q=1/(r*.62);for(let j=0;j<p.count;j++)if(p.getY(j)>.46)p.setY(j,.46+(p.getY(j)-.46)*.05);h.computeVertexNormals();const a=mau(m1),b=mau(m2),re=mau('#5f7a3e');
      k.them(h,(v,n)=>{const t=clamp(.5+(nhieu(v.x*5+9,v.z*5+v.y*4)-.5)*1.5+n.y*.25),re_=clamp((nhieu(v.x*2.3+3,v.z*2.3+v.y)-.56)*5)*clamp(n.y+.3);return tron2(tron2(a,b,t),re,re_*.75).map(c=>c*(.78+.3*nhieu(v.x*22,v.y*22+v.z*17)))},M(x,-.46*r*.86-.004,-.02+(R()-.5)*.06,0,R()*.5-.25,0,r,r*.86,r*.72))}
    for(let i=0;i<9;i++)mong.them(tangDa(.8,i+30,2),loang(m1,.3,2),M(.3+i*1.0,-1.25,.1,0,R()*6,0,.95,1,.8))}
  else{const gach=C.be=='gach';// tường gạch cổ hoặc lan can đá: phiến mặt trên nhô ra, thân dưới
    k.hop(L/2,-.055,0,L,.11,.72,loang(gach?'#b8a58a':m1,.2,2.2),0,{ch:.22});k.hop(L/2,-.135,0,L-.04,.05,.64,loang(m2,.2,2),0,{ch:.3});
    if(gach){const a=mau(m1),b=mau(m2);for(let j=0;j<9;j++)for(let i=0;i<22;i++){const x=.03+(i+(j%2?.5:0))*.40,t=R();if(x>L-.2)continue;(j<6?k:mong).hop(x+.19,-.235-j*.15,.262,.382,.135,.06,tron2(a,b,t).map(c=>c*(.85+R()*.3)))}k.hop(L/2,-.61,-.02,L-.06,.92,.54,'#5d4a3c');mong.hop(L/2,-1.36,-.02,L-.06,.6,.54,'#5d4a3c')}
    else{for(let i=0;i<9;i++)k.hop(.5+i*1.0,-.62,0,.955,.90,.52,loang(tron2(mau(m1),mau(m2),R()*.6).reduce((s,c)=>s+Math.round(Math.sqrt(c)*255).toString(16).padStart(2,'0'),'#'),.18,2),0,{ch:.3});k.hop(L/2,-.60,0,L-.04,.86,.46,loang(m2,.2,2));mong.hop(L/2,-1.5,0,L,.9,.62,loang(m2,.2,1.6))}
    // trụ đầu tường
    const tr=gach?'#a89478':m1;k.hop(-.12,-.55,0,.34,1.42,.76,loang(tr,.18,2),0,{ch:.2});k.hop(-.12,.19,0,.42,.07,.84,loang(gach?'#b8a58a':m1,.15,2));k.hop(-.12,.245,0,.30,.05,.6,loang(m2,.15,2))}
  them(k);if(mong.p.length){const m=new T.Group();if(lu)mong.nuong(lu);m.add(mong.luoi(mo({},lu?{ld:1}:{}),{bong:false}));g.add(ten(m,'bemong'))}
  const h=new Khoi(),l=ngau(9);if(C.hoa)for(const[a,b,z,r]of[[2.75,.10,-.12,.20],[3.0,.16,-.05,.27],[3.35,.12,-.10,.23],[3.7,.2,0,.3],[4.3,.15,-.05,.28]])bong_(h,a,b,z,r,{R:l,t1:mau('#33602f'),t2:mau('#93b650'),sl:nhe?14:24,hoa:C.hoa[0],hoa2:C.hoa[1],tyHoa:.6,det:.8,co:.42});
  if(C.be=='ghenh')for(let i=0;i<10;i++)bong_(h,.05+i*.42+l()*.2,-.10-l()*.1,.42+l()*.08,.10+l()*.06,{R:l,t1:mau('#4b6b32'),t2:mau('#a5b85a'),sl:9,det:.8,co:.75,o:O.CO,loi:false});
  if(h.la||h.p.length)them(h,{la:{xuyen:.7}})}

export function datMeo(tenCanh,c,q){const C=CH[tenCanh];if(!C)return c;const g=new T.Group();be(g,C,q.nhe);
  C.ds.forEach(([con,dang,x,ry])=>{const s=CO[con],i=con=='xam'?0:1,den=C.den?.map(([X,Y,Z,r,m,k])=>[(X-x)/s,Y/s,Z/s,r/s,m,k*.8]),m=meoSong(con,dang,{nhe:q.nhe,den});m.position.set(x,0,.02);m.rotation.y=ry;m.scale.setScalar(s);g.add(ten(m,'meo'+i));const b=dat('bongChan',1,{k:.5,mau:'#120c14'});b.position.set(x,-.018,.02);g.add(ten(b,'bongmeo'+i))});
  g.visible=true;c.sc.add(ten(g,'bemeo'));return c}

/* ---------- cử động ---------- */
const ng=(a,b)=>a+Math.random()*(b-a),lo=(x,d,k,dt)=>x+(d-x)*(1-exp(-k*dt)),quanh=a=>{a%=2*PI;return a>PI?a-2*PI:a<-PI?a+2*PI:a};
const _f=V(),_r=V(),_u=V(),_p=V();
export function dongMeo(tenCanh,tim){const C=CH[tenCanh],g=tim('bemeo'),mong=tim('bemong'),lv=tim('lanvt'),bes=[0,1].map(i=>{const m=tim('meo'+i);if(!m)return null;const cf=C?.ds.find(x=>(x[0]=='xam'?0:1)==i),di=cf?.[1]=='dung';
    return{i,m,bong:tim('bongmeo'+i),di,ngu:cf?.[1]=='ngu',ry:m.rotation.y,y0:m.position.y,x0:m.position.x,s:m.scale.x,T:MEO[i],d:[0,0,0],D:[0,0,0],nhin:ng(.5,2),chop:ng(1,4),ch:0,duoi:ng(0,6),bd:.3,BD:.3,doiD:0,tai:[0,0],tt:ng(1,5),tho:ng(0,6),
      px:m.position.x,dich:null,cho:ng(2,4),h:m.rotation.y,pha:0,muc:0,nhay:0}}).filter(Boolean);
  let khoa='',goc=V(),yaw=0,W=0,H=0,vung=[.95,1.95];
  // đặt bệ vào đúng chỗ trống của màn hình: máy tính ở góc phải dưới, màn dọc ngay trên vé
  const datBe=(cam,K)=>{const v=cam.view;if(!v)return;const w=v.fullWidth,h=v.fullHeight,kh=w+'x'+h+cam.fov.toFixed(1);if(kh!=khoa){khoa=kh;W=w;H=h;const doc=w/h<.95,hep=w<=900,k=doc?K.doc:K.cam,q=K.ga||[0,0],x0=hep?0:q[0],y0=hep?(doc?K.gd||0:.04):q[1];
      g.visible=h>480;if(mong)mong.visible=!hep;// m: số điểm ảnh của một mét ở chỗ hai bé; màn ngang chật (iPad) thì nâng bệ lên trên nút thư
      const m=h/2.88,rg=max(970-.42*m,w*.6),nang=!hep&&rg+1.45*m>w,px=hep?-20:nang?min(w*.62,w-1.5*m):rg,py=hep?h-(w>560?428:384):nang?h-(w<1100?238:212):h-min(190,h*.2),ta=Math.tan(cam.fov*PI/360),X=(px/w+x0)*2-1,Y=1-(py/h+y0)*2;
      _f.set(k.n[0]-k.o[0],k.n[1]-k.o[1],k.n[2]-k.o[2]).normalize();_r.set(-_f.z,0,_f.x).normalize();_u.crossVectors(_r,_f);const phang=Math.hypot(_f.x,_f.z);
      // cỡ mèo trên màn hình giữ gần như nhau dù ống kính rộng hẹp khác nhau: chừng 1/6 chiều cao, màn hẹp nhỏ hơn
      const D=D0*(hep?clamp(860/h,.75,1.05)*.30/ta*1.95:.335/ta)*1.0;_p.copy(_f).addScaledVector(_r,ta*w/h*X).addScaledVector(_u,ta*Y);const t=D/max(.2,(_p.x*_f.x+_p.z*_f.z)/phang);
      goc.set(k.o[0],k.o[1],k.o[2]).addScaledVector(_p,t);yaw=Math.atan2(-_f.x,-_f.z);const rong=2*ta*(w/h)*D;vung=hep?[1.0,max(1.1,rong*.66)]:[.98,clamp(rong*(1-px/w)-.35,1.1,1.8)]}
    const k=W/H<.95?K.doc:K.cam;_p.copy(cam.position);_p.x-=k.o[0];_p.y-=k.o[1];_p.z-=k.o[2];g.position.copy(goc).addScaledVector(_p,.82);g.rotation.y=yaw};
  const chay=(t,dt,cam,K)=>{if(g&&cam)datBe(cam,K);if(lv&&cam?.view){const w=cam.view.fullWidth,h=cam.view.fullHeight,d=w>900&&w<1320&&w>h*.95;lv.position.set(d?.16:0,d?.30:0,0)}if(g&&!g.visible)return;dt=min(dt,.1);
    for(const b of bes){const{a,b:B,c:Q}=b.T,ban=bes.find(x=>x!=b);
      /* đi dạo: đứng một lúc, xoay người, đi tới chỗ khác, rồi quay ra nhìn */
      if(b.di){if(b.dich==null){b.cho-=dt;if(b.cho<0){const xa=b.px-vung[0]>(vung[1]-vung[0])*.5;b.dich=xa?ng(vung[0],mix(vung[0],vung[1],.25)):ng(mix(vung[0],vung[1],.65),vung[1]);if(abs(b.dich-b.px)<.18)b.dich=xa?vung[0]:vung[1]}}
        const huong=b.dich==null?b.ry+(b.px>mix(vung[0],vung[1],.5)?-.55:.45):b.dich>b.px?PI/2-.10:-PI/2+.10,l=quanh(huong-b.h),q=clamp(l*2.4,-1.9,1.9);b.h+=q*dt;let v=0;if(b.dich!=null&&abs(l)<.45){v=min(.30,.10+abs(b.dich-b.px)*1.1);const dx=b.dich-b.px;b.px+=Math.sign(dx)*min(abs(dx),v*dt);if(abs(dx)<.012){b.dich=null;b.cho=ng(4,10)}}
        const m=clamp(v/.2+abs(q)*.42);b.muc=lo(b.muc,m,7,dt);b.pha=(b.pha+(v/(.226*b.s)+abs(q)*.32)*dt)%64;b.m.position.x=b.px;b.m.rotation.y=b.h;b.bong?.position.setX(b.px);if(b.px<vung[0]-.4&&b.dich==null)b.dich=vung[0]}
      /* đầu: nhìn quanh, thỉnh thoảng nhìn bạn kia hoặc nhìn thẳng ra người xem */
      b.nhin-=dt;if(b.nhin<0){b.nhin=ng(1.6,5.2);const r=Math.random(),h=b.di?b.h:b.ry;if(b.ngu)b.D=[ng(-.05,.05),ng(-.02,.05),0];else if(b.di&&b.dich!=null)b.D=[ng(-.18,.18),ng(-.05,.12),0];else if(r<.42)b.D=[clamp(quanh(-h),-.75,.75),ng(-.06,.06),ng(-.10,.10)];else if(r<.62&&ban)b.D=[clamp(quanh((ban.m.position.x>b.m.position.x?1.15:-1.15)-h),-.8,.8),ng(-.05,.14),ng(-.06,.06)];else b.D=[ng(-.7,.7),ng(-.24,.18),ng(-.16,.16)]}
      for(let j=0;j<3;j++)b.d[j]=lo(b.d[j],b.D[j],b.di&&b.dich!=null?5:3.4,dt);
      /* mắt: chớp nhanh, có lúc nhắm lim dim lâu hơn */
      b.chop-=dt;if(b.chop<0){b.ch=Math.random()<.22?.75:.17;b.dai=b.ch;b.chop=ng(1.8,6)}let mi=0;if(b.ch>0){b.ch-=dt;const u=clamp(b.ch/b.dai);mi=min(1,sin(u*PI)*(b.dai>.5?2.6:1.5))}if(b.ngu)mi=0;
      /* tai giật, đuôi ve vẩy lúc mạnh lúc nhẹ, thở */
      b.tt-=dt;if(b.tt<0){b.tt=ng(2.4,7);b.tai[Math.random()<.5?0:1]=1}for(const j of[0,1])b.tai[j]=max(0,b.tai[j]-dt*2.6);const giat=x=>sin(x*PI*3)*x;
      b.doiD-=dt;if(b.doiD<0){b.doiD=ng(2.5,7);b.BD=b.ngu?ng(.02,.10):b.di?ng(.16,.42):ng(.12,.62)}b.bd=lo(b.bd,b.BD,1.2,dt);b.duoi+=dt*(b.ngu?.9:1.5+b.bd*2.2);b.tho+=dt*(b.ngu?1.35:b.muc>.4?3.2:2.0);
      let nh=0;if(b.nhay>0){b.nhay-=dt;const u=(b.nhay%.55)/.55;nh=max(0,sin(u*PI))*.16;b.m.position.y=b.y0+nh;b.bd=.7}else b.m.position.y=b.y0;
      a.value.set(b.d[0],b.d[1]+sin(b.tho)*.012,b.d[2],mi);B.value.set(sin(b.tho)*(b.ngu?1.25:1),b.bd,b.duoi,giat(b.tai[1]));Q.value.set(b.pha,b.muc,0,giat(b.tai[0]))}};
  return{chay,vui(){for(const b of bes)if(!b.ngu)b.nhay=1.6+b.i*.2}}}
