// Vũng Tàu: buổi sớm ở Bãi Sau, nhìn dọc bãi cát cong về phía Núi Nhỏ có tượng Chúa Kitô Vua, hải đăng và Hòn Bà.
// 1 đơn vị = 1 m ở gần; Núi Nhỏ và các tòa nhà được kéo lại gần cho vừa khung hình. Máy nhìn về tây nam (−z), biển ở bên trái, nắng sớm từ biển chiếu vào.
import {T,PI,sin,cos,abs,min,max,sqrt,pow,floor,hypot,exp,clamp,mix,smooth,ngau,nhieu,fbm,V,mau,srgb,tron2,M,Khoi,loang,mo,bong,troi,nuoc,nang,dat as dv,ten,tangDa,cay,dua,thong,bui,layLa,La,rai,O,HAI_MAT,bong_} from './nen3d.js';
import {duKhach,nguoiNam,xepDoan,dungDoan,diDao} from './nguoi.js';

// đường mép nước theo z, và độ cao bãi cát theo khoảng cách tới mép nước
const bo=z=>-8-.16*z-.00036*z*z+2.2*sin(z*.021+1)+1.1*sin(z*.057);
const caoCat=(x,z)=>{const s=x-bo(z);if(s<0)return s*.045-.00035*s*s;const g=(fbm(x*.09+3,z*.09,3)-.45)*.5*smooth(8,24,s);return min(s,20)*.045+max(0,s-20)*.045+g};
const KE=50,Y1=3.9;// chân kè cách mép nước 50 m, mặt đường dạo cao 3,9 m
// Núi Nhỏ thoải và rộng: đỉnh cao nhất có hải đăng, mỏm thấp hơn phía biển (núi Tao Phùng) có tượng Chúa, đuôi núi đâm ra mũi Nghinh Phong
const gs=(x,z,a,b,r,s)=>exp(-(((x-a)/r)**2+((z-b)/s)**2));
const TC=[-170,-800],HD=[34,-888];
const caoNui=(x,z)=>{const h=132*gs(x,z,HD[0],HD[1],158,120)+44*gs(x,z,150,-930,90,90)+76*gs(x,z,TC[0],TC[1],70,66)+34*gs(x,z,-262,-812,64,54)+22*gs(x,z,-345,-812,46,30);return h-13+(fbm(x*.017+4,z*.017+2,5)-.47)*38*smooth(4,60,h)};
const khachDi=()=>xepDoan(31,14,250,{loai:[4,5,6,7,5,4],w:[-1.2,1.2]});
const loiDi=(u,r)=>{const z=22-u,x=bo(z)+6.5+r,a=bo(z-1)-bo(z+1);return[x,caoCat(x,z),z,Math.atan2(a,-2)]};
const THUYEN=[[-62,-70,.5,1],[-104,-150,2.3,1.1],[-86,-240,1.1,1.2],[-168,-250,.2,1.2],[-150,-390,2.8,1.3],[-250,-420,.9,1.4],[-210,-560,1.9,1.4]];
// Tháp Tam Thắng: 143 cột trắng xếp hình chữ V, cao dần từ 3 m ở hai cánh tới hơn 30 m ở đỉnh, khánh thành cuối năm 2025
const TT=[bo(-236)+KE+21,Y1,-236];
const thapTT=()=>{const k=new Khoi(),l=new Khoi(),n=[];for(let i=0;i<20&&n.length<143;i++)for(const e of i?[-1,1]:[0])for(let j=0;j<(i<3?3:4)&&n.length<143;j++){const u=i/19,a=.4;n.push([e*i*1.18*cos(a)+0,i*1.18*sin(a)+j*1.35-2.2,3+28.5*pow(1-u,1.55)*(1-j*.09)])}
  n.forEach(([a,b,h],q)=>{k.hop(a,h/2,b,.9,h,.9,q%2?'#eceae6':'#d6d9de',0);k.hop(a,h+.05,b,.96,.12,.96,'#f4f3f0',0);for(let y=h-1.4,i=0;y>1.5&&i<2;y-=3.4,i++)l.hop(a,y,b+.55,.5,.16,.16,'#e8b45a',0)});return[k,l]};
const DIEU=[[16,66,-150,3.2],[2,92,-230,4.4],[58,88,-230,4],[-62,58,-150,2.4]];

// dù che nắng tám múi có diềm
function du(ms){const k=new Khoi(),v=[[0,2.62],[.5,2.5],[1,2.28],[1.42,1.98],[1.44,1.82]];for(let i=0;i<8;i++){const a=i*PI/4,b=a+PI/4;for(let j=0;j<4;j++){const p=(q,g)=>[cos(g)*q[0],q[1]-(j==3&&q==v[4]?0:0),sin(g)*q[0]],c=mau(ms[i%ms.length]).map(e=>e*(j==3?.86:1));k.tam(p(v[j],a),p(v[j],b),p(v[j+1],b),p(v[j+1],a),c)}k.thanh(V(cos(a)*.05,2.3,sin(a)*.05),V(cos(a)*1.38,1.99,sin(a)*1.38),.012,'#d9d5cc',3)}k.thanh(V(0,-.3,0),V(0,2.72,0),.028,'#f3f1ea',6);k.them(new T.SphereGeometry(.05,6,5),ms[0],M(0,2.74,0));return k}
// dù ở xa: chỉ tán và cột, trông y hệt mà nhẹ bằng một phần năm
function duXa(ms){const k=new Khoi(),v=[[0,2.62],[.98,2.29],[1.44,1.86]];for(let i=0;i<8;i++){const a=i*PI/4,b=a+PI/4,p=(q,g)=>[cos(g)*q[0],q[1],sin(g)*q[0]],c=mau(ms[i%ms.length]);k.tam(p(v[0],a),p(v[0],b),p(v[1],b),p(v[1],a),c);k.tam(p(v[1],a),p(v[1],b),p(v[2],b),p(v[2],a),c.map(e=>e*.95))}k.thanh(V(0,-.3,0),V(0,2.72,0),.034,'#f3f1ea',3);return k}
// ghế nằm vải xanh, khung gỗ, đầu ghế về phía −z
function ghe(m){const k=new Khoi(),g='#b98a56';for(const s of[-.31,.31]){k.thanh(V(s,.36,-.1),V(s,.3,.95),.028,g,4);k.thanh(V(s,.36,-.1),V(s,.98,-.72),.028,g,4);k.thanh(V(s,.62,-.4),V(s,0,-.62),.024,g,4);k.thanh(V(s,.32,.7),V(s,0,.86),.024,g,4);k.thanh(V(s,.34,.1),V(s,0,-.05),.024,g,4)}
  const c=mau(m),e=c.map(x=>x*.8);k.tam([-.3,.36,-.1],[-.3,.29,.45],[.3,.29,.45],[.3,.36,-.1],c);k.tam([-.3,.29,.45],[-.3,.33,.95],[.3,.33,.95],[.3,.29,.45],e);k.tam([-.3,.97,-.72],[-.3,.36,-.1],[.3,.36,-.1],[.3,.97,-.72],c);k.hop(0,.9,-.68,.5,.1,.16,'#f4f1ea');return k}
// người ở xa: ít nét, đủ dáng
// gon: bản cho điện thoại và máy yếu, tay chân bốn cạnh không nắp
function nguoiXa(ao,qu,da='#d79a72',gon=false){const k=new Khoi(),bp=k.bp=[],gan=n=>{while(bp.length<k.p.length/3)bp.push(n)},t=o=>new T.CylinderGeometry(o[0],o[1],o[2],gon?4:6,1,gon);k.them(t([.17,.14,.5]),ao,M(0,1.1,0,0,0,0,1,1,.65));k.them(t([.15,.16,.3]),qu,M(0,.76,0,0,0,0,1,1,.7));gan(0);for(const s of[-1,1]){k.them(t([.075,.05,.66]),da,M(s*.08,.33,0));gan(s*2);k.them(t([.045,.035,.56]),da,M(s*.23,1.04,.03,0,0,s*.18));gan(s)}k.them(new T.SphereGeometry(.115,gon?5:7,gon?3:6),da,M(0,1.52,0,0,0,0,1,1.15,1));k.them(new T.SphereGeometry(.125,gon?5:7,gon?3:5),'#1d1512',M(0,1.56,-.03));return k}
// rải người biết cử động: ds = [[ma trận, kiểu, bán kính lượn, độ sâu]], xem TAM ở vat-lieu.js. Không nạp lại gì mỗi khung hình
function raiSong(sc,k,ds,R,{bong=false,lop}={}){if(!ds.length)return;const g=k.hinh(),n=g.attributes.position.count,bp=new Float32Array(n),ik=new Float32Array(ds.length*4);(k.bp||[]).forEach((x,i)=>{bp[i]=x});ds.forEach(([,kieu,r=1,sau=0],i)=>ik.set([kieu,R(),r,sau],i*4));g.setAttribute('bp',new T.BufferAttribute(bp,1));g.setAttribute('ik',new T.InstancedBufferAttribute(ik,4));
  const im=new T.InstancedMesh(g,mo({side:HAI_MAT},{tam:1}),ds.length);ds.forEach(([m],i)=>im.setMatrixAt(i,m));im.frustumCulled=false;im.castShadow=bong;im.receiveShadow=true;if(lop)im.userData.lop=lop;sc.add(im)}
// chùm giọt nước, mỗi giọt mang số thứ tự để bay theo hướng riêng
function giot(n){const k=new Khoi(),bp=k.bp=[];for(let i=0;i<n;i++){k.them(new T.TetrahedronGeometry(.04+.04*((i*7)%5)/4,0),'#f4fbff');while(bp.length<k.p.length/3)bp.push((i+.5)/n)}return k}
function phao(a,b){const k=new Khoi();k.them(new T.TorusGeometry(.42,.15,8,20).rotateX(PI/2),v=>mau(floor((Math.atan2(v.z,v.x)+PI)/PI*4)%2?a:b),M(0,.06,0));return k}
// thuyền câu Vũng Tàu: vỏ xanh, be đỏ, cabin nhỏ
export function thuyen(){const k=new Khoi(),L=9,n=14,w=t=>1.35*pow(max(0,1-pow(abs(t),2.4)),.6)+.04,y0=t=>-.5+.9*pow(abs(t),3),y1=t=>.75+(t>0?1.0:.45)*pow(abs(t),2.2);
  for(let i=0;i<n;i++){const a=i/n*2-1,b=(i+1)/n*2-1;for(const e of[-1,1]){const P=(t,h,q)=>[e*w(t)*q,mix(y0(t),y1(t),h),t*L/2],F=(h0,h1,q0,q1,c)=>e>0?k.tam(P(a,h0,q0),P(b,h0,q0),P(b,h1,q1),P(a,h1,q1),c):k.tam(P(a,h1,q1),P(b,h1,q1),P(b,h0,q0),P(a,h0,q0),c);F(0,.5,.45,.9,'#b8352a');F(.5,.86,.9,1,'#2a6fc0');F(.86,1,1,1.03,'#f2efe4')}k.tam([-w(a),y1(a)-.3,a*L/2],[-w(b),y1(b)-.3,b*L/2],[w(b),y1(b)-.3,b*L/2],[w(a),y1(a)-.3,a*L/2],'#a9794c')}
  k.hop(0,1.35,-2.1,1.5,1.5,2,'#eef0ea');k.hop(0,2.16,-2.1,1.9,.12,2.5,'#2f8f8a');for(const s of[-1,1])k.hop(s*.76,1.55,-2.1,.03,.5,1.3,'#22405a');k.hop(0,1.55,-1.08,1.1,.5,.03,'#22405a');k.thanh(V(0,.5,.7),V(0,4.6,.7),.05,'#7a5a40');for(const z of[4.2,-3])k.thanh(V(0,4.5,.7),V(0,1.3,z),.014,'#4a4038',3);k.tam([.02,4.5,.7],[.02,3.8,.7],[.02,3.8,-.4],[.02,4.5,-.4],'#e0302a');for(const s of[-1,1]){k.them(new T.SphereGeometry(.15,8,6),'#fff',M(s*.62,.95,3.1,0,0,0,.6,1,1.5));k.them(new T.SphereGeometry(.07,6,5),'#111',M(s*.7,.95,3.2))}return k}
// Tượng Chúa Kitô Vua: hai tay dang ngang, áo choàng rủ nhiều nếp, đứng trên bệ
function tuong(){const k=new Khoi(),da='#f2ede2',n=26,vong=(y,r,dx=.72)=>{const o=[];for(let i=0;i<n;i++){const a=i/n*6.2832,q=r*(1+.055*sin(a*9+y*.6)*smooth(20,4,y));o.push([cos(a)*q,y,sin(a)*q*dx])}return o};
  k.hop(0,2.2,0,11,4.4,11,'#d9cdb6');k.hop(0,5.2,0,8.4,2,8.4,'#e4dac6');k.hop(0,6.5,0,7,.7,7,'#efe7d8');const VG=[[7,3],[9,2.75],[13,2.45],[17,2.3],[21,2.35],[24.5,2.6],[27,2.7],[28.8,2.2],[29.8,1.05],[30.3,.72]].map(([y,r])=>vong(y,r));for(let j=1;j<VG.length;j++)for(let i=0;i<n;i++){const b=(i+1)%n;k.tam(VG[j-1][b],VG[j-1][i],VG[j][i],VG[j][b],da)}
  for(const s of[-1,1]){k.thanh(V(s*1.6,28,0),V(s*6,28.4,.3),1.15,da,10,.86);k.thanh(V(s*6,28.4,.3),V(s*9.2,28.6,.5),.92,da,10,.72);k.hop(s*10,28.65,.55,1.7,.34,.8,da);k.tam([s*2,27.6,.7],[s*2.3,21.5,1],[s*4.2,24.6,.8],[s*8.6,27.9,.9],da);k.tam([s*2,27.6,-.5],[s*8.6,27.9,0],[s*4.2,24.6,-.2],[s*2.3,21.5,-.4],da)}
  k.them(new T.SphereGeometry(1.15,14,12),da,M(0,31.8,.12,0,0,0,.86,1.2,.95));k.them(new T.SphereGeometry(1.3,14,12),'#e2dac9',M(0,31.9,-.25,0,0,0,.95,1.2,.95));k.them(new T.ConeGeometry(.75,1.4,10),da,M(0,30.7,.75,PI-.25));return k}
function haiDang(){const k=new Khoi();k.hop(0,1.8,0,13,3.6,8,'#f3efe5');k.hop(0,3.8,0,14,.5,9,'#b5523a');k.tru(0,0,0,2.7,2,18,'#fbf9f3',20);k.tru(0,18,0,3,3,.6,'#e9e4d8',20);for(let i=0;i<16;i++){const a=i/16*6.28;k.thanh(V(cos(a)*2.8,18.5,sin(a)*2.8),V(cos(a)*2.8,19.6,sin(a)*2.8),.06,'#fff',3)}k.tru(0,18.6,0,1.5,1.5,2.6,'#8fc0d8',14);k.them(new T.SphereGeometry(1.75,14,8,0,6.3,0,PI/2),'#c23a2c',M(0,21.2,0));k.tru(0,22.6,0,.12,.05,2,'#c23a2c',5);return k}
// diều: 0 diều quạt đuôi dài, 1 mực, 2 cá, 3 diều tam giác
function dieu(i){const k=new Khoi(),[a,b,c]=[['#ff4d3a','#ffd23f','#2f8fd8'],['#ff7ab0','#fff1c8','#8a4fd0'],['#2f9fd8','#ffffff','#ffb02e'],['#38b46a','#ffe14a','#ff4d3a']][i],T4=(p,q,r,s,m)=>k.tam(p,q,r,s,m);
  if(i==1){for(let j=0;j<10;j++){const g=j/10*6.28,h=(j+1)/10*6.28,m=j%2?a:b;T4([cos(g)*.1,1.5,sin(g)*.1],[cos(h)*.1,1.5,sin(h)*.1],[cos(h)*.55,.2,sin(h)*.55],[cos(g)*.55,.2,sin(g)*.55],m);T4([cos(g)*.55,.2,sin(g)*.55],[cos(h)*.55,.2,sin(h)*.55],[cos(h)*.4,-.5,sin(h)*.4],[cos(g)*.4,-.5,sin(g)*.4],m)}T4([0,1.5,0],[-.9,.8,0],[0,.5,0],[.9,.8,0],c)}
  else if(i==2){T4([-1.2,0,0],[0,.6,.3],[1,0,0],[0,-.6,.3],a);T4([-1.2,0,0],[0,.6,-.3],[1,0,0],[0,-.6,-.3],a);T4([-.6,.3,.32],[-.2,.5,.32],[-.2,-.5,.32],[-.6,-.3,.32],b);T4([.9,0,0],[1.7,.6,0],[1.45,0,0],[1.7,-.6,0],c)}
  else{T4([0,1,0],[-1.3,0,0],[0,-.55,.12],[0,1,0],a);T4([0,1,0],[0,-.55,.12],[1.3,0,0],[0,1,0],b);T4([0,.5,.03],[-.5,.05,.03],[0,-.3,.14],[.5,.05,.03],c)}
  const D=i==1?7:4;for(let q=0;q<D;q++){const x0=(q-(D-1)/2)*(i==1?.13:.26),m=[a,b,c][q%3];for(let j=0;j<8;j++){const y=-.5-j*.42,f=t=>x0*(1+t*.12)+.12*sin(t*1.1+q);T4([f(j)-.06,y,.05],[f(j)+.06,y,.05],[f(j+1)+.05,y-.42,.05],[f(j+1)-.05,y-.42,.05],j%2?m:b)}}return k}
// cao ốc: lõi kính, sàn từng tầng nhô ra làm ban công, trụ tường, rèm mở đóng khác nhau
// ô cửa chỉ thấy mặt trước nên vẽ một mặt thay vì cả khối: s 'z' là mặt quay về phía máy, 'x' là mặt quay ra biển
const oCua=(k,x,y,z,r,h,m,s)=>s=='z'?k.tam([x-r/2,y-h/2,z],[x+r/2,y-h/2,z],[x+r/2,y+h/2,z],[x-r/2,y+h/2,z],m):k.tam([x,y-h/2,z-r/2],[x,y-h/2,z+r/2],[x,y+h/2,z+r/2],[x,y+h/2,z-r/2],m);
function thap(k,kg,R,x,y,z,w,d,h,o={}){const tg=3.3,n=floor(h/tg),tr=o.m||'#eef0ee',kinh=o.kinh||'#5f8aa6',bc=o.bc??.9;kg.hop(x,y+h/2,z,w,h,d,kinh);k.hop(x,y+2.4,z,w+5,4.8,d+5,o.de||'#d8d2c6');
  for(let j=1;j<=n;j++){const Y=y+j*tg,q=.93+.07*nhieu(j*.7,x);k.hop(x,Y,z,w+bc*2,.34,d+bc*2,mau(tr).map(c=>c*q));if(j<n&&o.lan!==false){k.hop(x,Y+.72,z+d/2+bc,w+bc*2,.95,.07,o.lc||'#c4d6de');k.hop(x-w/2-bc,Y+.72,z,.07,.95,d+bc*2,o.lc||'#c4d6de')}
    if(j<n)for(let i=0;i<floor(w/3);i++)if(R()<.5){const a=x-w/2+(i+.5)*3;oCua(kg,a,Y+1.7,z+d/2+.055,1.1+R(),2.3,R()<.6?'#e9e4d6':'#29475c','z')}if(j<n)for(let i=0;i<floor(d/3);i++)if(R()<.5)oCua(kg,x-w/2-.055,Y+1.7,z-d/2+(i+.5)*3,1.1+R(),2.3,R()<.6?'#e9e4d6':'#29475c','x')}
  const t=o.tru||max(3,Math.round(w/9)),u=max(2,Math.round(d/9));for(let i=0;i<=t;i++)k.hop(x-w/2+i*w/t,y+h/2,z+d/2+bc*.5,o.day||.8,h,bc+.2,tr);for(let i=0;i<=u;i++)k.hop(x-w/2-bc*.5,y+h/2,z-d/2+i*d/u,bc+.2,h,o.day||.8,tr);
  k.hop(x,y+h+1,z,w+1,2,d+1,tr);k.hop(x+w*.12,y+h+4,z,w*.4,6,d*.5,o.nap||tr);if(o.cot)k.tru(x,y+h+7,z,.3,.1,12,'#c8ccd0',5);if(o.vm)k.hop(x,y+h+.6,z,w+3,.9,d+3,o.vm)}

export function vungTau(q){
  const sc=new T.Scene(),R=ngau(77),nhe=q.nhe,cat=new Khoi();
  const mt={sun:V(-.74,.5,.3).normalize(),fa:srgb('#bcdcf0'),fb:srgb('#ffe9c8'),fd:.00042,fh:0,fy:0,gio:1.5,sac:{no:.24,nguong:.94,toi:[0,.006,.018],am:[1.04,1.0,.95],bh:1.14,tp:1.06,vi:.13,xa:3}};
  sc.add(troi({dinh:'#1c6fce',giua:'#7cc0ee',may:'#fffaf0',mayToi:'#b9c6e2',doMay:.34,matTroi:0,mayCao:.8,tich:{oc:nhe?4:5,k:.97,cao:1.7,mau:'#fffaf0',toi:'#a9bbdc',lech:2.4,phu:.6}}));
  sc.add(nang({troi:'#bfe0ff',dat:'#c9b48c',kt:1.15,nang:'#ffe6bd',kn:4.1,tu:[-128,92,20],den:[14,0,-34],bong:78,xa:330,net:q.net,nb:.35,phu:{mau:'#ffe8d0',k:.25,tu:[60,60,120]}}));

  /* ----- bãi cát, đáy biển nông ----- */
  {const nz=nhe?120:210,zs=[],ss=[-74,-52,-36,-24,-15,-9,-5,-2,1,4,7,11,15,19,24,29,34,39,44,49,52];if(!nhe)for(let i=ss.length-2;i>=5;i--)ss.splice(i+1,0,(ss[i]+ss[i+1])/2);for(let i=0;i<=nz;i++)zs.push(74-pow(i/nz,1.6)*800);
    const c1=mau('#e7d0a4'),c2=mau('#d0b083'),uot=mau('#a68c68'),P=(s,z)=>{const x=bo(z)+s;return[x,caoCat(x,z),z]},md=v=>{const s=v.x-bo(v.z);return tron2(tron2(c2,c1,clamp(fbm(v.x*.11+4,v.z*.11,3)*1.9-.4)),uot,.8*smooth(11.5,3,s+(fbm(v.x*.2,v.z*.05,3)-.5)*5))};// cát ướt sẫm và bóng ở mép nước khi triều rút
    for(let i=0;i<nz;i++)for(let j=1;j<ss.length;j++)cat.tam(P(ss[j-1],zs[i]),P(ss[j],zs[i]),P(ss[j],zs[i+1]),P(ss[j-1],zs[i+1]),md)}
  // pháp tuyến mượt để cát không lộ mặt gãy
  muot(cat);sc.add(ten(cat.luoi(mo({},{c:'cat'}),{bong:false}),'cat'));

  /* ----- kè, đường dạo, thảm cỏ, đường Thùy Vân ----- */
  const ke=new Khoi(),nen_=new Khoi(),nh=new Khoi(),co_=new Khoi();
  for(let z=74;z>-700;){const b=z>-200?4:10,w=z-b,X=(s,y,t)=>[bo(t)+s,y,t],dai=(k,a,ya,c,yb,m)=>k.tam(X(a,ya,z),X(c,yb,z),X(c,yb,w),X(a,ya,w),m);
    dai(ke,KE,1.2,KE+.7,Y1,'#d6cab2');dai(ke,KE+.7,Y1+.55,KE+1.3,Y1+.55,'#f1eadb');ke.tam(X(KE+.7,Y1-.2,z),X(KE+.7,Y1+.55,z),X(KE+.7,Y1+.55,w),X(KE+.7,Y1-.2,w),'#e6ddca');dai(nen_,KE+1.2,Y1,KE+11.5,Y1,floor(z/8)%2?'#cbc8c2':'#bdbab5');dai(co_,KE+11.5,Y1+.02,KE+36,Y1+.3,'#7fae4a');dai(nh,KE+36,Y1+.1,KE+50,Y1+.1,'#777880');dai(nen_,KE+50,Y1+.2,KE+56,Y1+.2,'#cfc4b2');dai(co_,KE+56,Y1+.1,KE+330,Y1+.1,'#93a56a');
    if(z>-420&&floor(z/4)%2==0)nh.hop(bo(z-1)+KE+43,Y1+.13,z-1,.2,.03,b*.55,'#f3f0e6');z=w}
  for(const z of[-6,-46,-92,-150,-220,-300]){const x=bo(z)+KE;for(let i=0;i<8;i++)ke.hop(x-1.9+i*.36,1.75+i*.27,z,.4,.3+i*.05,7,'#e2d8c4',0)}
  // lối đi uốn lượn trong công viên và quảng trường Tam Thắng lát đá sáng
  {const L=(z,l)=>KE+22+l*5+sin(z*.045+l*2)*6;for(let z=40;z>-560;z-=3)for(const l of[-.6,.7])nen_.tam([bo(z)+L(z,l),Y1+.36,z],[bo(z)+L(z,l)+1.8,Y1+.36,z],[bo(z-3)+L(z-3,l)+1.8,Y1+.36,z-3],[bo(z-3)+L(z-3,l),Y1+.36,z-3],'#d6d0c6');
    const[X,,Z]=TT;for(let i=0;i<40;i++){const a=i/40*PI*2,b=(i+1)/40*PI*2;for(let j=0;j<5;j++){const r=j*4.6,q=r+4.6,c=(i+j)%2?'#d9d6d0':'#c4c1bc';nen_.tam([X+cos(a)*r*.86,Y1+.42,Z+sin(a)*r*1.5],[X+cos(b)*r*.86,Y1+.42,Z+sin(b)*r*1.5],[X+cos(b)*q*.86,Y1+.42,Z+sin(b)*q*1.5],[X+cos(a)*q*.86,Y1+.42,Z+sin(a)*q*1.5],c)}}}
  sc.add(ke.luoi(mo({},{c:'da'})),nen_.luoi(mo({},{c:'lat'})),nh.luoi(mo({},{c:'nhua'})),co_.luoi(mo({},{c:'co',n:'co'})));

  /* ----- dù, ghế nằm, ghế nhựa, phao ----- */
  const KD=[['#e23a34','#fbf7ef'],['#2f63c4','#e8483f','#fbf7ef','#e8483f'],['#f0628e','#fbf7ef'],['#e23a34','#2f63c4'],['#f7b733','#e23a34','#fbf7ef','#2f63c4'],['#3aa7a0','#fbf7ef']],dD=KD.map(()=>[]),dX=KD.map(()=>[]),DX=nhe?-22:-110,dG=[[],[]],gN=[[],[]],R3=ngau(77),nG=[[],[],[],[]],nK=[[],[],[]],khan=[[],[],[]];
  for(let z=30;z>-560;z-=3.7)for(let h=0;h<7;h++){const s=17+h*4.4+(R()-.5)*1.3,p=z<-60?.8:h<1?.45:.72;if(R()>p||abs(z+38)<3.5&&h<2)continue;const Z=z+(R()-.5)*1.3,x=bo(Z)+s,y=caoCat(x,Z),xa=z<-190,t=R();(Z<DX?dX:dD)[t<.34?0:t<.58?1:t<.76?2:t<.88?3:t<.95?4:5].push(M(x,y,Z,(R()-.5)*.14,R()*6,(R()-.5)*.14,1.02+R()*.2+(xa?.12:0)));if(z<(nhe?-90:-240))continue;
    // ghế có người thì kéo ra phía biển cho đón nắng; giữa các dù có người trải khăn nằm trên cát
    for(const e of[-1,1])if(R()<.86){const nam=z>(nhe?-90:-125)&&R3()<.6,X=x-(nam?1.35+R3()*.5:.35)+(R()-.5)*.5,m=M(X,nam?caoCat(X,Z+e*.62):y,Z+e*.62,0,-PI/2+(R()-.5)*.3,0,1.08);dG[R()<.8?0:1].push(m);if(nam)nG[floor(R3()*4)].push([m,7])}
    if(z>(nhe?-75:-100)&&R3()<.4){const X=x-2.9-R3()*.7,Zk=Z+(R3()-.5)*1.4;if(hypot(X-5.6,Zk-2)>3.6&&X>bo(Zk)+9){const n=R3()<.4?2:1,g=-PI/2+(R3()-.5)*.5;for(let i=0;i<n;i++){const zz=Zk+(i-(n-1)/2)*1.05,m=M(X,caoCat(X,zz)+.02,zz,0,g,0,1.06);khan[floor(R3()*3)].push(m);nK[floor(R3()*3)].push([m,7])}}}
    if(R()<.5&&z>-120)gN[R()<.7?0:1].push(M(x-1.3,y,Z,0,R()*6,0))}
  // cả bãi (dù, ghế, người, cây) nằm ở lớp 1: mặt biển xa và gợn sóng không soi thấy, khỏi vẽ lại lần hai
  KD.forEach((m,i)=>{rai(sc,du(m),dD[i],{vl:mo({side:HAI_MAT}),lop:1,ca:1});rai(sc,duXa(m),dX[i],{vl:mo({side:HAI_MAT}),lop:1,ca:1})});['#2b62c8','#36a4c8'].forEach((m,i)=>rai(sc,ghe(m),dG[i],{vl:mo({side:HAI_MAT}),lop:1,ca:1}));
  [{da:'#dd9f78',quan:'#e8463c',dui:1,tay:'dau',gac:1},{da:'#edbd9b',ao:'#ff5f9a',dai:1,toc:'#2a1712',mu:1,tay:'xuoi',co:1},{da:'#e3ac86',ao:'#2f8fb0',quan:'#23365a',dui:1,kin:1,tay:'sach'},{da:'#e8b48f',ao:'#ffd23f',dai:1,toc:'#51301d',tay:'quat',gac:1}].forEach((o,i)=>raiSong(sc,nguoiNam({lung:.78,y:.36,...o}),nG[i],R3,{bong:true,lop:1}));
  [{da:'#e2ab85',ao:'#2fa89a',dai:1,sap:1},{da:'#cf9068',quan:'#2f63c4',dui:1,tay:'dau',co:1},{da:'#efc09f',ao:'#e8463c',dai:1,toc:'#5a3520',mu:1,no:'#2f63c4',tay:'xuoi',gac:1}].forEach((o,i)=>raiSong(sc,nguoiNam({y:.05,...o}),nK[i],R3,{bong:true,lop:1}));
  [['#e4574a','#f6efe2'],['#2f8fb0','#f6efe2'],['#ffc94d','#ff8a5c']].forEach(([a,b],q)=>{const k=new Khoi();for(let i=0;i<7;i++)k.hop(0,.02,-.96+i*.32,.86,.03,.32,i%2?b:a);rai(sc,k,khan[q],{lop:1,ca:1})});
  ['#d8342c','#2f7fd0'].forEach((m,i)=>{const k=new Khoi();k.tru(0,.38,0,.17,.15,.05,m,8);for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])k.thanh(V(a*.16,0,b*.16),V(a*.11,.38,b*.11),.025,m,4);rai(sc,k,gN[i],{lop:1,ca:1})});
  // giàn bóng và phao nhiều màu của người bán dạo, chòi cứu hộ, thuyền thúng trên cát
  {const k=new Khoi(),mb=['#ff4438','#ffd02e','#2f8fe0','#ff6fae','#38b86a','#ff8a2a','#8a5ad8','#fdfdfd'];for(const[z,s]of[[-8,13],[-31,14.5],[-57,12],[-88,14],[-128,13]]){const x=bo(z)+s,y=caoCat(x,z);k.thanh(V(x,y,z),V(x,y+2.3,z),.03,'#cfc8b8',5);for(let i=0;i<34;i++){const a=i*2.4,h=.5+i/34*1.9,r=.5*(1-.35*(i/34));k.them(new T.SphereGeometry(.2,...nhe||z<-60?[6,4]:[9,7]),mb[(i*5+floor(-z))%8],M(x+cos(a)*r,y+h,z+sin(a)*r))}for(let i=0;i<5;i++)k.them(new T.TorusGeometry(.34,.13,...nhe||z<-60?[5,10]:[7,16]),mb[(i*3)%8],M(x+.9+(i%2)*.2,y+.36+(i>2?.6:0),z-.9+i*.42,.1,PI/2+.3,0))}
    const z=-38,x=bo(z)+15,y=caoCat(x,z),c=new Khoi();for(const a of[-.8,.8])for(const b of[-.8,.8])c.thanh(V(a*1.3,0,b*1.3),V(a,3,b),.07,'#f3efe5',5);c.hop(0,3,0,2.1,.12,2.1,'#d8342c');for(const a of[-1,1]){c.hop(a,3.5,0,.06,.08,2.1,'#f3efe5');for(const b of[-1,1])c.thanh(V(a,3,b),V(a,5,b),.05,'#f3efe5',4)}c.hop(0,3.3,.2,.6,.6,.6,'#f3efe5');for(const[a,b,cc,d]of[[-1.4,-1.4,1.4,-1.4],[1.4,-1.4,1.4,1.4],[1.4,1.4,-1.4,1.4],[-1.4,1.4,-1.4,-1.4]])c.tam([0,5.8,0],[a,4.9,b],[cc,4.9,d],[0,5.8,0],'#e8483f');for(let i=0;i<8;i++)c.hop(-1.35-.02*i,.35+i*.34,0,.06,.05,.9,'#f3efe5');k.gop(c,M(x,y,z));
    const th=new Khoi();th.them(new T.SphereGeometry(1,20,8,0,PI*2,PI/2,PI/2),loang('#8a6238',.2,3),M(0,.62,0,0,0,0,1.1,.62,1.1));th.them(new T.TorusGeometry(1.09,.08,6,24).rotateX(PI/2),'#c79a5a',M(0,.62,0));for(const[z,s,g]of[[-20,9.6,.12],[-23,11,-.1],[-68,10,.1]]){const X=bo(z)+s;k.gop(th,M(X,caoCat(X,z)-.06,z,g))}sc.add(k.luoi(bong({side:HAI_MAT,specular:'#555555',shininess:40})))}

  /* ----- cột cờ trên đường dạo ----- */
  {const cot=new Khoi(),fl=[];['#d8261c','#f3f6f0','#2fa05a','#2f8fd8','#ff8a1e','#ffd02e','#d8261c'].forEach((m,i)=>{const z=-34-i*7.5,x=bo(z)+KE+3.2;cot.tru(x,Y1,z,.09,.05,13,'#f4f5f6',8);cot.them(new T.SphereGeometry(.12,8,6),'#ffd45c',M(x,Y1+13.05,z));cot.tru(x,Y1,z,.45,.4,.5,'#d9d3c6',10);fl.push([m,M(x+.08,Y1+12.8,z,0,.55,0)])});
    for(const[m,mx]of fl){const k=new Khoi(),n=10;for(let i=0;i<n;i++)k.tam([i*.3,0,0],[i*.3,-1.9,0],[(i+1)*.3,-1.9,0],[(i+1)*.3,0,0],m);if(m=='#d8261c'){const s=new T.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.2:.5;s[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}for(const e of[0,PI])k.them(new T.ShapeGeometry(s),'#ffd23f',M(1.5,-.95,e?-.03:.03,0,e,0))}rai(sc,k,[mx],{vl:mo({side:HAI_MAT},{v:'float gv=position.x;transformed.z+=(sin(uT*4.-gv*3.4+instanceMatrix[3].z)*.14+sin(uT*2.3-gv*1.7)*.12)*gv;transformed.y+=-gv*gv*.045+sin(uT*3.1-gv*2.6)*.03*gv;'})})}sc.add(cot.luoi(bong()))}

  /* ----- hàng cây: phi lao, dừa, bàng, bụi hoa ----- */
  {const pl=[[],[]],dd=[[],[]],bg=[[],[]],bh=[[],[]],n=nhe?260:480;for(let i=0;i<n;i++){const z=52-pow(R(),1.25)*740,s=KE+13+pow(R(),.8)*22,x=bo(z)+s,t=R(),xa=z<-190?1:0,m=(y,c)=>M(x,Y1+y,z,0,R()*6,0,c);if(z>-24&&s<KE+16||s<KE+14||hypot((x-TT[0])/20,(z-TT[2])/33)<1)continue;t<.34?pl[xa].push(m(-.2,.8+R()*.5)):t<.62?dd[xa].push(m(-.1,.8+R()*.4)):bg[xa].push(m(-.1,.75+R()*.5))}
    for(let z=60;z>-330;z-=2.6)if(R()<.8)bh[R()<.6?0:1].push(M(bo(z)+KE+8.8+R(),Y1,z,0,R()*6,0,.7+R()*.5));for(let i=0;i<(nhe?150:330);i++){const z=20-R()*700;bg[1].push(M(bo(z)+KE+58+R()*150,Y1,z,0,R()*6,0,.7+R()*.6))}
    for(const xa of[0,1]){let k=new Khoi();thong(k,0,0,0,11,{R:ngau(5),n:xa?7:15,sl:xa?7:15,la:'#2c5238',la2:'#86a65c'});rai(sc,k,pl[xa],{lop:1,ca:1});k=new Khoi();dua(k,0,0,0,9.5,{R:ngau(8),n:xa?11:19,r:3.9,trai:!xa});rai(sc,k,dd[xa],{lop:1,ca:1});k=new Khoi();cay(k,0,0,0,6.2,3.5,{R:ngau(12),la:'#2f6b34',la2:'#a4c050',n:xa?3:6,sl:xa?7:20,co:xa?1.3:1,xa:xa,o:xa?undefined:O.BANG});rai(sc,k,bg[xa],{lop:1,ca:1})}
    [['#ff5aa8','#ffb0d8'],['#ff8a3a','#ffe07a']].forEach((h,i)=>{const k=new Khoi();bong_(k,0,.55,0,.95,{R:ngau(20+i),t1:mau('#2f6230'),t2:mau('#8fb548'),sl:nhe?9:16,hoa:h[0],hoa2:h[1],tyHoa:.7,oHoa:i?O.HOA:O.GIAY,det:.75});rai(sc,k,bh[i],{lop:1,ca:1})})}

  /* ----- quảng trường và Tháp Tam Thắng, hàng chà là quanh công viên ----- */
  {const[a,b]=thapTT(),g=new T.Group();g.add(a.luoi(bong({specular:'#ffffff',shininess:30,emissive:'#1a1c20'})),b.luoi(bong({emissive:'#5a3a10'}),{bong:false}));g.position.set(TT[0],Y1+.4,TT[2]);g.rotation.y=-.72;sc.add(ten(g,'tamthang'));
    const d=[];for(let z=36;z>-520;z-=9)if(abs(z-TT[2])>30)d.push(M(bo(z)+KE+12.6,Y1,z,0,R()*6,0,.72+R()*.14));for(let i=0;i<12;i++){const a=i/12*PI*2;d.push(M(TT[0]+cos(a)*17,Y1+.4,TT[2]+sin(a)*31,0,R()*6,0,.8))}const k=new Khoi();dua(k,0,0,0,9,{R:ngau(31),n:nhe?11:16,r:2.9});rai(sc,k,d,{lop:1,ca:1})}

  /* ----- phố biển ----- */
  {const k=new Khoi(),kg=new Khoi(),R2=ngau(14),y=Y1,t=(s,z,w,d,h,o)=>thap(k,kg,R2,bo(z)+KE+s,y,z,w,d,h,o);
    t(96,-150,26,20,74,{m:'#f1f0ea',kinh:'#6d93a8'});t(150,-176,30,22,98,{m:'#dfe5ea',kinh:'#4c7896',tru:5,cot:1});t(92,-236,22,24,92,{m:'#f6f3ec',kinh:'#7ca0b0',vm:'#c86a3a'});t(176,-262,34,24,84,{m:'#e9e2d4',kinh:'#5b8198'});t(104,-318,30,22,86,{m:'#3f78c0',kinh:'#2a62b4',lc:'#5f95d6',bc:.4});t(170,-356,24,22,112,{m:'#f2f4f4',kinh:'#5585a4',tru:2,cot:1});t(98,-408,28,20,80,{m:'#f3ede0',kinh:'#7a9aa8',vm:'#3f7f9a'});t(120,-478,24,24,102,{m:'#e8edf0',kinh:'#56809c',cot:1});t(178,-500,30,22,76,{m:'#f4e9d8',kinh:'#7d97a0'});t(104,-560,22,20,88,{m:'#fbf9f3',kinh:'#6b93ab'});t(112,-640,24,20,66,{m:'#efe6d6',kinh:'#7391a0'});
    // khách sạn thấp tầng, nhà hàng mái ngói đỏ
    for(let i=0;i<(nhe?46:84);i++){const z=-60-R2()*620,s=62+R2()*R2()*230,x=bo(z)+KE+s,w=9+R2()*9,h=6+R2()*R2()*22,d=9+R2()*6,m=['#f6efe0','#f3dfc0','#e9eef0','#f4e6d8','#dfeae6','#f7d9b0'][floor(R2()*6)];k.hop(x,y+h/2,z,w,h,d,m);const n=floor(h/3.2);for(let j=0;j<n;j++){for(let a=0;a<floor(w/2.6);a++)oCua(kg,x-w/2+(a+.6)*2.6,y+1.9+j*3.2,z+d/2+.07,1.4,1.7,'#4f7386','z');for(let a=0;a<floor(d/2.6);a++)oCua(kg,x-w/2-.07,y+1.9+j*3.2,z-d/2+(a+.6)*2.6,1.4,1.7,'#4f7386','x');k.hop(x,y+3.3+j*3.2,z,w+.7,.2,d+.7,'#fffaf0')}
      if(R2()<.55){const H=y+h,e=.8,a=[x-w/2-e,H,z-d/2-e],b=[x+w/2+e,H,z-d/2-e],c=[x+w/2+e,H,z+d/2+e],f=[x-w/2-e,H,z+d/2+e],g=[x-w*.22,H+3,z],g2=[x+w*.22,H+3,z],r='#c4583a';k.tam(f,c,g2,g,r);k.tam(b,a,g,g2,r);k.tam(a,f,g,g,r);k.tam(c,b,g2,g2,r)}else k.hop(x,y+h+.5,z,w+.3,1,d+.3,m)}
    for(const[z,w]of[[-74,22],[-132,18],[-206,24],[-290,20]]){const x=bo(z)+KE+22;k.hop(x,y+1.8,z,9,3.4,w,'#fbf3e2');for(let a=0;a<w/3;a++)kg.hop(x-4.55,y+1.7,z-w/2+1.6+a*3,.1,2.4,2,'#5d6f70');k.tam([x-6.5,y+3.3,z-w/2-1.5],[x-6.5,y+3.3,z+w/2+1.5],[x,y+6.2,z+w/2-1],[x,y+6.2,z-w/2+1],'#cf5f3c');k.tam([x+6.5,y+3.3,z+w/2+1.5],[x+6.5,y+3.3,z-w/2-1.5],[x,y+6.2,z-w/2+1],[x,y+6.2,z+w/2-1],'#cf5f3c');k.tam([x-6.5,y+3.3,z+w/2+1.5],[x+6.5,y+3.3,z+w/2+1.5],[x,y+6.2,z+w/2-1],[x,y+6.2,z+w/2-1],'#c25534')}
    sc.add(k.luoi(mo({side:HAI_MAT},{c:'son'})),kg.luoi(bong({specular:'#cfe6f5',shininess:90}),{bong:false}))}

  /* ----- Núi Nhỏ, tượng Chúa, hải đăng, Hòn Bà ----- */
  {const k=new Khoi(),nx=nhe?84:140,nz=nhe?46:76,x0=-430,x1=230,z0=-610,z1=-1110,H=[];for(let i=0;i<=nx;i++){H.push([]);for(let j=0;j<=nz;j++)H[i].push(caoNui(mix(x0,x1,i/nx),mix(z0,z1,j/nz)))}
    const g1=mau('#3a6238'),g2=mau('#83964f'),d1=mau('#9b8a74'),d2=mau('#6a5f55'),P=(i,j)=>[mix(x0,x1,i/nx),max(-6,H[i][j]),mix(z0,z1,j/nz)],md=v=>{const n=fbm(v.x*.03+3,v.z*.03,4),e=clamp((9-v.y)/6+n*.8-.4);return tron2(tron2(g1,g2,clamp(n*1.9-.4)),tron2(d2,d1,n),e)};
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)if(max(H[i][j],H[i+1][j],H[i][j+1],H[i+1][j+1])>-5)k.tam(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),md);
    const hb=[-392,-712];for(let i=0;i<9;i++){const a=i*2.4,r=i?9+R()*8:0;k.them(tangDa(i?6+R()*5:14,i*1.7,3),v=>tron2(d2,d1,clamp(v.y*.08+fbm(v.x*.2,v.z*.2,3))),M(hb[0]+cos(a)*r*1.5,1,hb[1]+sin(a)*r,R(),R()*6,0,1,.8,1))}muot(k);sc.add(k.luoi(mo({},{c:'rung'}),{bong:false}));
    // cây trên sườn và sống núi để đường viền núi có tán lá
    const cx=[[],[]];for(let i=0;i<(nhe?520:1700);i++){const x=mix(-400,190,R()),z=mix(-705,-960,R()),h=caoNui(x,z);if(h<9||hypot(x-TC[0],z-TC[1])<17||hypot(x-HD[0],z-HD[1])<16||abs(x-TC[0])<13&&z>TC[1]&&z<TC[1]+34||abs(x-HD[0])<11&&z>HD[1]&&z<HD[1]+30)continue;cx[i%2].push(M(x,h-2,z,0,R()*6,0,1+R()*1.05))}for(let i=0;i<12;i++)cx[0].push(M(hb[0]+(R()-.5)*26,9,hb[1]+(R()-.5)*14,0,R()*6,0,.8+R()*.5));
    [['#2f5a33','#8a9f50'],['#456838','#a7a95c']].forEach((m,i)=>{const o=new Khoi();cay(o,0,0,0,4.6,3.6,{la:m[0],la2:m[1],R:ngau(90+i),n:3,sl:8,co:1.35,xa:1});rai(sc,o,cx[i],{lop:1,ca:1})});
    const w=new Khoi();w.gop(tuong(),M(TC[0],caoNui(...TC)-3,TC[1],0,-.5,0,1.42));w.gop(haiDang(),M(HD[0],caoNui(...HD)-2,HD[1],0,.1,0,1.45));w.hop(hb[0],15.5,hb[1],9,4,6,'#f1dcae');const r='#c4502f';w.tam([hb[0]-6,17.4,hb[1]+4.5],[hb[0]+6,17.4,hb[1]+4.5],[hb[0]+4,21,hb[1]],[hb[0]-4,21,hb[1]],r);w.tam([hb[0]+6,17.4,hb[1]-4.5],[hb[0]-6,17.4,hb[1]-4.5],[hb[0]-4,21,hb[1]],[hb[0]+4,21,hb[1]],r);
    // biệt thự, khách sạn trắng dưới chân núi và đường ven biển
    for(let i=0;i<(nhe?26:54);i++){const x=mix(-230,170,R()),z=mix(-700,-800,R()),h=caoNui(x,z);if(h<2||h>20)continue;const a=9+R()*8,b=6+R()*9,c=9,m=['#fbf6ea','#f4e3c8','#e8eef0','#f7e2bc'][i%4],H=h+b;w.hop(x,H/2,z,a,H,c,m);for(let j=0;j<floor(b/3.2);j++)for(let g=0;g<floor(a/2.6);g++)oCua(w,x-a/2+(g+.6)*2.6,h+1.7+j*3.2,z+c/2+.1,1.5,1.8,'#4a6b7c','z');const r='#c45a3a',e=1;w.tam([x-a/2-e,H,z+c/2+e],[x+a/2+e,H,z+c/2+e],[x+a*.25,H+3,z],[x-a*.25,H+3,z],r);w.tam([x-a/2-e,H,z-c/2-e],[x-a/2-e,H,z+c/2+e],[x-a*.25,H+3,z],[x-a*.25,H+3,z],r);w.tam([x+a/2+e,H,z+c/2+e],[x+a/2+e,H,z-c/2-e],[x+a*.25,H+3,z],[x+a*.25,H+3,z],r)}sc.add(w.luoi(mo({side:HAI_MAT}),{bong:false}))}
  // ghềnh đá chân núi và vài hòn đá bên mép nước
  {const k=new Khoi();for(let i=0;i<150;i++){const u=i/150,x=mix(-372,-70,u)+R()*8,a=[-700,-1000];let z=a[0];while(z>a[1]&&caoNui(x,z)<1)z-=4;k.them(tangDa(2+R()*4.5,R()*9,nhe?1:2),loang('#8a7a68',.2,.3),M(x,.2,z+4+R()*8,R(),R()*6,R()))}sc.add(k.luoi(mo({},{c:'da'}),{bong:false}))}
  // dải đất phía chân trời
  {const k=new Khoi();[[-1900,-500,-2300,70,'#a9c4d8'],[260,1700,-1750,150,'#9fbccf']].forEach(([a,b,z,h,m],l)=>{let p0;for(let i=0;i<=60;i++){const u=i/60,p=[mix(a,b,u),z,h*sin(u*PI)**.6*(.3+fbm(u*7+l*5,l*3,4))];if(p0)k.tam([p0[0],-4,z],[p[0],-4,z],[p[0],p[2],z],[p0[0],p0[2],z],m);p0=p}});sc.add(k.luoi(mo({side:HAI_MAT}),{bong:false,nhan:false}))}

  /* ----- biển ----- */
  {const X=-210,Z=-720,RG=300,DA=800,nx=nhe?192:320,nz=nhe?384:640,S=5.2,d=new Uint8Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=X+(i+.5)/nx*RG,z=Z+(j+.5)/nz*DA,s=x-bo(z);d[j*nx+i]=255*clamp(s>0?0:-caoCat(x,z)/S)}
    sc.add(nuoc({sau:'#176c88',nong:'#54ad9c',can:'#d3cfa6',song:1.15,guong:.1,lapLanh:'#fff4d4',nang:.9,coSong:.85,keo:.6,bot:1,nhipSong:1,bo:{x:X,z:Z,rong:RG,dai:DA,nx,nz,sau:S,d}}))}
  {const g=thuyen().hinh();THUYEN.forEach(([x,z,r,s],i)=>{const m=new T.Mesh(g,mo({side:HAI_MAT}));m.position.set(x,0,z);m.rotation.y=r;m.scale.setScalar(s);m.castShadow=false;sc.add(ten(m,'thuyen'+i))});
    // tàu hàng thả neo ngoài khơi: mũi vát nhọn, boong chất thùng hàng, buồng lái ở đuôi
    const k=new Khoi(),R=ngau(41);for(const[x,z,s,ry,m]of[[-1225,-1900,.8,.16,'#7d4a48'],[-560,-2050,.7,-.3,'#4a6078']]){const t=new Khoi(),L=[[-82,.6,15],[-70,6,13.4],[-52,9.4,12],[-30,10,11.4],[62,10,11.4],[74,8.6,12.4]];
      for(let i=0;i<5;i++){const[a,w,h]=L[i],[b,v,g]=L[i+1];for(const e of[-1,1]){const A=[a+(i?0:9),-1,e*w*.7],B=[b,-1,e*v*.8],C=[b,g,e*v],D=[a,h,e*w],q=p=>mau(p.y<3?'#8a5a52':m);e>0?t.tam(A,B,C,D,q):t.tam(B,A,D,C,q)}t.tam([a,h,w],[b,g,v],[b,g,-v],[a,h,-w],'#a89a8c')}
      t.tam([74,-1,7],[74,-1,-7],[74,12.4,-8.6],[74,12.4,8.6],m);for(let i=0;i<7;i++)for(let j=0;j<3;j++){const n=2+floor(R()*3);for(let u=0;u<n;u++)t.hop(-48+i*13.4,12.6+u*2.7,-6+j*6,12.4,2.6,5.6,['#b9705c','#6f8fa8','#c9a066','#7f9a88','#c4c0b8'][floor(R()*5)])}
      t.hop(58,20,0,11,16,17,'#e6e6e2');t.hop(57,29.4,0,9,3,20,'#d9dcdc');t.hop(52.4,29.6,0,.4,1.3,19,'#54697a');t.hop(65,32,0,5,8,5,'#c98a66');t.thanh(V(57,31,0),V(57,41,0),.5,'#c9ccd0',5);t.thanh(V(-66,13,0),V(-66,26,0),.5,'#c9ccd0',5);k.gop(t,M(x,0,z,0,ry,0,s))}sc.add(k.luoi(mo(),{bong:false}))}

  /* ----- người tắm biển, người dạo cát ----- */
  {const d=khachDi();dungDoan(sc,d,{bong:{huong:[.74,-.3],dai:1.1,mau:'#4a3a28',k:.4}});
    const da='#d9a07a',mg=[()=>duKhach({ao:da,quan:'#2f63c4',dui:1,da,toc:'#1a1310',giay:0}),()=>duKhach({ao:'#e8463c',quan:'#23365a',dui:1,da:'#e3b08a',dai:1,giay:0}),()=>duKhach({ao:'#c98a62',quan:'#e8483f',dui:1,da:'#c98a62',giay:0}),()=>duKhach({ao:'#ffd23f',vay:1,dai:1,mu:'rong',giay:0}),()=>duKhach({ao:'#2fa0b0',quan:'#f0f0ea',dui:1,mu:'luoi',giay:0})],mx=[['#d79a72','#2f63c4'],['#e8463c','#2a3550'],['#ffd23f','#d79a72'],['#f4f1ea','#d8342c'],['#2f8fb0','#222a3a'],['#ff7ab0','#ff7ab0'],['#c98a62','#1f7a5a']],
      G=mg.map(()=>[]),W=mg.map(()=>[]),X=mx.map(()=>[]),ph=[[],[],[]],gi=[],nN=nhe?90:240,nX=nhe?260:760;
    // dưới nước: đứng ngập chân tới ngực (kiểu 2, 3) hoặc bơi sát mặt nước (kiểu 1); hướng cho trục dài của vòng bơi chạy dọc bờ
    const co=be=>be?.62+R3()*.12:.94+R3()*.14,doc=z=>Math.atan2(bo(z+1)-bo(z-1),2),dung=(z,s,c,ry=R3()*6.28)=>{const x=bo(z)+s;return M(x,caoCat(x,z),z,0,ry,0,c)},sau=s=>-caoCat(bo(0)+s,0);
    // ai cũng có chỗ riêng: giữ sẵn từng khoảng tròn (kể cả cả vòng bơi, vòng chạy), chỗ mới chạm chỗ cũ thì tìm nơi khác
    const o_=new Map(),kh_=(x,z)=>floor(x/3)+','+floor(z/3),giu=ds=>{for(const[x,z,r]of ds)for(const a of[-1,0,1])for(const b of[-1,0,1])for(const q of o_.get(kh_(x+a*3,z+b*3))||[])if(hypot(q[0]-x,q[1]-z)<r+q[2])return false;for(const q of ds){const c=kh_(q[0],q[1]);o_.has(c)?o_.get(c).push(q):o_.set(c,[q])}return true};
    const vong=(x,z,g,a,b,r)=>{const n=Math.ceil((a+b)*3),ds=[],c=cos(g),s=sin(g);for(let i=0;i<n;i++){const t=i/n*2*PI,X=a*cos(t),Z=b*sin(t);ds.push([x+X*c+Z*s,z-X*s+Z*c,r])}return ds},thu=f=>{for(let i=0;i<9;i++)if(f())return},loiKhach=s=>s>4.7&&s<8.3;
    for(const[z,s,r]of[[-8,13,1.4],[-31,14.5,1.4],[-57,12,1.4],[-88,14,1.4],[-128,13,1.4],[-38,15,2.2],[-20,9.6,1.4],[-23,11,1.4],[-68,10,1.4]])giu([[bo(z)+s,z,r]]);for(const[x,z]of[[3.9,1.4],[6.2,1.4],[3.9,3],[6.2,3]])giu([[x,z,1.45]]);
    const xuong=(i,z,xa)=>{const u=R3(),be=R3()<.2,tho=xa||z<-34,D=tho?X:W,n=tho?7:3;// quá xa thì dùng mẫu ít nét
      if(u<.3){const s=-13-R3()*22,r=3+R3()*4,x=bo(z)+s,c=co(0);if(!giu(vong(x,z,doc(z),r*.45*c,r*c,.62)))return false;const m=M(x,0,z,0,doc(z),0,c);D[tho?[0,1,4,6][i%4]:i%3].push([m,1,r,1]);if(!xa)gi.push([m,9,r,1])}
      else if(u<.78||xa){const s0=-5-pow(R3(),1.2)*15,s=be?max(s0,-9):s0,c=co(be);if(!giu([[bo(z)+s,z,.62]]))return false;const m=dung(z,s,c),d=sau(s);D[i%n].push([m,2,1,d]);if(!xa&&R3()<.55)gi.push([m,10,1,d/c])}
      else{// hai người đứng đối mặt té nước
        const s=-6-R3()*8,a=R3()*6.28,x=bo(z)+s;if(!giu([[x,z,1.55]]))return false;for(const e of[0,PI]){const X_=x-sin(a+e)*.95,Z_=z-cos(a+e)*.95,c=co(e&&be),m=M(X_,caoCat(X_,Z_),Z_,0,a+e,0,c),d=-caoCat(X_,Z_);D[(i+(e?1:0))%n].push([m,3,1,d]);gi.push([m,11,1,d/c])}}return true};
    const canBo=(i,z,xa)=>{let s=1.9+R3()*9;if(loiKhach(s))s=R3()<.5?1.9+R3()*2.6:8.5+R3()*2.4;if(!giu([[bo(z)+s,z,.45]]))return false;(xa||z<-40?X[i%7]:G[i%5]).push([dung(z,s,co(R3()<.25)),6]);return true};
    for(let i=0;i<nN;i++){const u=R3();thu(()=>{const z=24-pow(R3(),.95)*135;if(u<.72)return xuong(i,z,false);if(u<.8){const x=bo(z)+.3,r=3.5+R3()*3,c=co(1);if(!giu(vong(x,z,doc(z),r*.12*c,r*c,.42)))return false;W[i%3].push([M(x,caoCat(x,z),z,0,doc(z),0,c),5,r,0]);return true}return canBo(i,z)})}
    for(let i=0;i<nX;i++){const u=R3();thu(()=>{const z=-105-pow(R3(),1.1)*480;return u<.72?xuong(i,z,true):canBo(i,z,true)})}
    mg.forEach((f,i)=>{const k=f();raiSong(sc,k,G[i],R3,{bong:true,lop:1});raiSong(sc,k,W[i],R3)});mx.forEach((m,i)=>raiSong(sc,nguoiXa(m[0],m[1],undefined,nhe),X[i],R3,{lop:1}));raiSong(sc,giot(nhe?12:20),gi,R3,{lop:1});
    for(let i=0;i<(nhe?20:46);i++)thu(()=>{const z=20-R3()*210,s=-10-R3()*24,r=.8+R3()*1.6,x=bo(z)+s;if(!giu(vong(x,z,0,r*1.05,r*1.05,.72)))return false;ph[i%3].push([M(x,.02,z,0,0,0,1.05),4,r,sau(s)]);return true});[['#ff4d3a','#ffffff'],['#ffd02e','#2f8fe0'],['#ff7ab0','#ffffff']].forEach((m,i)=>{const k=phao(...m),n=nguoiXa(mx[i][0],mx[i][1],undefined,nhe);k.bp=[...Array(k.p.length/3).fill(0),...n.bp];k.gop(n,M(0,-1.02,0));raiSong(sc,k,ph[i],R3)})}

  // diều và hải âu
  DIEU.forEach(([x,y,z,s],i)=>{const g=new T.Group();g.add(dieu(i).luoi(mo({side:HAI_MAT}),{bong:false}));g.position.set(x,y,z);g.scale.setScalar(s);sc.add(ten(g,'dieu'+i))});
  sc.add(dv('chim',[[-26,20,-24,16,.3,1.3],[-34,24,-40,22,.28,1.2],[-20,17,-12,14,.32,1.1],[-52,30,-80,30,-.22,1.4],[-44,27,-70,26,-.22,1.3],[-70,36,-130,34,.2,1.5]],{mau:'#ffffff'}));
  return{sc,mt,khung:{cam:{o:[20,15,52],n:[13,8.5,-60],f:46},doc:{o:[21.7,13.48,53.6],n:[12,16,-60],f:62},ga:[-.17,-.02],gd:.11,lech:.12}}}
// làm mượt pháp tuyến của lưới đất ghép từ nhiều ô
function muot(k){const N=new Map(),q=i=>k.p[i].toFixed(1)+','+k.p[i+1].toFixed(1)+','+k.p[i+2].toFixed(1);for(let i=0;i<k.p.length;i+=3){const a=N.get(q(i))||[0,0,0];for(let j=0;j<3;j++)a[j]+=k.n[i+j];N.set(q(i),a)}for(let i=0;i<k.p.length;i+=3){const a=N.get(q(i)),l=hypot(...a)||1;for(let j=0;j<3;j++)k.n[i+j]=a[j]/l}}
export const DONG={vungTau:tim=>{const di=diDao(tim,khachDi(),loiDi),tn=THUYEN.map((_,i)=>tim('thuyen'+i)),d=DIEU.map((_,i)=>tim('dieu'+i));return{chay(t,dt){di(t,dt);tn.forEach((m,i)=>{if(!m)return;m.position.y=sin(t*.8+i)*.16;m.rotation.z=sin(t*.65+i*2)*.05;m.rotation.x=sin(t*.5+i)*.03});d.forEach((x,i)=>{if(!x)return;const g=DIEU[i];x.position.set(g[0]+sin(t*.23+i*2)*3.4,g[1]+sin(t*.37+i)*1.8,g[2]);x.rotation.set(-.2+sin(t*.6+i)*.08,sin(t*.3+i)*.3,sin(t*.45+i*1.3)*.18)})}}}};
