// Hội An: Chùa Cầu, nhà cổ tường vàng, đèn lồng lụa và thuyền hoa đăng trên sông Hoài đêm rằm. 1 đơn vị = 1 m.
import {T,PI,sin,cos,abs,min,max,sqrt,pow,floor,hypot,atan2,clamp,mix,smooth,ngau,fbm,V,mau,srgb,tron2,M,MM,Khoi,loang,mo,bong,sang,troi,nuoc,quang,nang,hoaDang,dat,ten,aoDai,cay,dua,tre,bui,layLa,La,O,laV,maiAmDuong,denLong,MAU_DEN,thuyenGo,hoaSen,laSen,rai,HAI_MAT,bong_} from './nen3d.js';
import {xepDoan,dungDoan,diDao,loi} from './nguoi.js';

const GO='#4a2a1c',GO2='#6b3d26',NGOI={mau:'#54433e',mau2:'#876553',reu:'#5a6338'};
// Chùa Cầu nằm dọc trục x, giữa lạch, mặt chính nhìn về +z
const san=x=>2.05+.72*(1-pow(clamp(abs(x)/9),2));
// khách dạo phố đêm: bến trái rẽ dọc kênh, bến phải, và qua Chùa Cầu
const // lối đi: mép bến bờ trái, bến trước nhà, bến bờ phải, hai nửa hành lang Chùa Cầu (chừa hai cô đang đứng ngắm)
LOI=[loi([-42,1.13,20.05],[-16.4,1.13,20.05]).rong(-.32,.32),loi([-11.25,1.13,17.4],[-11.25,1.13,-3.4]).rong(-.4,.38),loi([11.25,1.13,13.4],[11.25,1.13,-5]).rong(-.38,.38),loi(...[-8.4,-6.5,-4.5,-2.3].map(x=>[x,san(x),1.05])).rong(-.32,.32),loi(...[.7,2.5,4.5,6.5,8.4].map(x=>[x,san(x),1.05])).rong(-.32,.32)],khachHoi=()=>xepDoan(83,17,LOI);
function chuaCau(den){const da=new Khoi(),go=new Khoi(),ngoi=new Khoi(),sg=new Khoi(),lo=new Khoi(),w=1.95,vua=loang('#c4694a',.18,.7,'#b98a6a');
  // thân cầu xây gạch trát vữa, năm vòm nước chảy qua
  for(const s of[-1,1]){const h=new T.Shape();h.moveTo(-9.6,-1);h.lineTo(9.6,-1);for(let i=0;i<=24;i++){const x=9.6-i*.8;h.lineTo(x,san(x)-.05)}h.closePath();for(const[x,r]of[[0,1.45],[-3.7,1.2],[3.7,1.2],[-7,.95],[7,.95]]){const p=new T.Path(),y=san(x)-.75-r;p.moveTo(x-r,-.9);p.lineTo(x-r,y);p.absarc(x,y,r,PI,0,true);p.lineTo(x+r,-.9);p.closePath();h.holes.push(p)}
    da.them(new T.ExtrudeGeometry(h,{depth:.5,bevelEnabled:false,curveSegments:10}),vua,M(0,0,s>0?w-.35:-w-.15))}
  for(const x of[-5.35,-1.95,1.95,5.35]){da.hop(x,.1,0,.95,2.4,w*2+.3,vua,0,{ch:.6});for(const s of[-1,1])da.them(new T.CylinderGeometry(.5,.58,1.5,3,1),loang('#8d8074',.2,1),M(x,.1,s*(w+.42),0,s>0?0:PI,0))}
  da.hop(0,1.75,0,19,.3,w*2,loang('#7d5a48',.1,1));
  for(let i=0;i<48;i++){const x=-9.4+i*.4;go.hop(x+.2,san(x+.2)+.02,0,.38,.09,w*2+.25,i%2?'#7a4a30':'#6d4029')}
  // gờ mặt cầu
  for(let i=0;i<24;i++){const x=-9.6+i*.8,a=atan2(san(x+.8)-san(x),.8);for(const s of[-1,1])da.them(new T.BoxGeometry(.83,.2,.3),'#d8a184',M(x+.4,(san(x)+san(x+.8))/2,s*(w+.18),0,0,a))}
  // cột, xà, lan can con tiện, chấn song
  const C=[-9,-6.7,-4.5,-2.35,2.35,4.5,6.7,9],cao=x=>abs(x)<3?3.15:2.62;
  for(const x of C)for(const s of[-1,1]){const y=san(x);go.them(new T.CylinderGeometry(.115,.13,cao(x),10),loang(GO2,.2,3),M(x,y+cao(x)/2,s*w));da.tru(x,y-.02,s*w,.2,.17,.16,'#a99c8c',10)}
  for(const x of[-1,1])for(const s of[-1,1])go.tru(x*.95,san(0),s*w,.1,.09,3.1,GO2,8);
  for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],giua=i==3,ya=san(a),yb=san(b);for(const s of[-1,1]){const T1=(h,r,m)=>go.thanh(V(a,ya+h,s*w),V(b,yb+h,s*w),r,m,6);T1(.95,.06,GO);T1(.2,.05,GO);T1(cao(a)-.12,.1,GO);if(!giua)T1(cao(a)-.5,.05,GO);
      const n=giua?22:11;for(let j=1;j<n;j++){const x=mix(a,b,j/n),y=mix(ya,yb,j/n)+(giua?.72*0+san(x)-mix(ya,yb,j/n):0);go.them(new T.CylinderGeometry(.026,.034,.76,6),'#8a5234',M(x,y+.57,s*w));if(j%2==0)go.hop(x,y+cao(a)-.32,s*w,.045,.34,.045,'#8a5234')}
      // diềm gỗ chạm và vách nửa kín hai đầu
      go.hop((a+b)/2,(ya+yb)/2+cao(a)-.02,s*(w+.03),abs(b-a),.2,.07,'#7d2f22')}
    // ánh đèn trong lòng cầu hắt ra
    lo.hop((a+b)/2,(ya+yb)/2+1.72,0,abs(b-a)-.2,1.35,.05,giua?'#ffb35c':'#e8904a')}
  for(const x of[-6.8,-4.6,-1.6,1.6,4.6,6.8])den.push([x,san(x)+1.9,0,5.5,'#ffa850',3.2]);
  // mái: hai mái bên thấp, mái giữa nhô cao, chùa Bắc Đế phía sau cao nhất
  const dm=(k,w_,d,h,o,m)=>{const r=maiAmDuong(w_,d,h,{...NGOI,...o});for(let i=0;i<r.p.length;i++);k.gop(r,m)};
  for(const s of[-1,1])dm(ngoi,7.5,5.3,1.25,{vong:u=>-s*u*.33+.16*u*u,dau:.18,hech:.12,s:s*3,gan:.25},M(s*6.15,san(6.1)+2.6,0));
  dm(ngoi,6.6,5.9,1.65,{vong:u=>.26*u*u,dau:.34,hech:.3,s:9,gan:.25},M(0,san(0)+3.2,0));
  for(const s of[-1,1]){go.tam([s*3.05,san(3)+3.15,s*2.5],[s*3.05,san(3)+3.15,s*-2.5],[s*3.05,san(3)+4.7,0],[s*3.05,san(3)+4.7,0],'#8c3a28');go.tam([s*3.05,san(3)+3.15,s*-2.5],[s*3.05,san(3)+3.15,s*2.5],[s*3.05,san(3)+4.7,0],[s*3.05,san(3)+4.7,0],'#8c3a28')}
  // bờ nóc: lưỡng long chầu nguyệt bằng sành sứ, đĩa sứ men lam
  {const y=san(0)+5.05,sv='#d8c79a';ngoi.them(new T.CylinderGeometry(.27,.27,.07,20).rotateX(PI/2),'#f0b43a',M(0,y+.42,0));for(let i=0;i<8;i++){const a=i/8*6.28;ngoi.them(new T.ConeGeometry(.05,.22,5),'#e2552f',M(cos(a)*.36,y+.42+sin(a)*.36,0,0,0,a-PI/2))}
    for(const s of[-1,1]){const c=new T.CatmullRomCurve3([[.65,.5],[1.0,.72],[1.35,.36],[1.75,.62],[2.15,.42],[2.55,.86],[2.4,1.05]].map(([a,b])=>V(s*a,y+b+.12*(a/2.6)**2,0)));ngoi.them(new T.TubeGeometry(c,30,.085,7),v=>mau(fbm(v.x*9,v.y*9,2)>.45?'#3f8f7a':sv));ngoi.them(new T.SphereGeometry(.14,8,6),'#3f8f7a',M(s*.62,y+.55,0,0,0,0,1.3,1,1));for(let i=0;i<9;i++){const p=c.getPoint(i/9);ngoi.them(new T.ConeGeometry(.045,.17,4),'#e8b84a',M(p.x,p.y+.12,0))}}
    for(let i=0;i<9;i++)ngoi.them(new T.CylinderGeometry(.13,.13,.03,14).rotateX(PI/2),i%2?'#e9eef5':'#3f69b0',M(-2.4+i*.6,y+.02+.26*pow((-2.4+i*.6)/3.3,2),.15))}
  // chùa phía sau
  da.hop(0,3.4,-4.6,8.6,5,4.6,vua,0,{ch:.8});dm(ngoi,10,7.2,2.3,{vong:u=>.3*u*u,dau:.4,hech:.34,s:17},M(0,5.95,-4.6));for(const s of[-1,1]){go.tam([s*4.3,5.9,-2.3],[s*4.3,5.9,-6.9],[s*4.3,8,-4.6],[s*4.3,8,-4.6],'#b0604a');go.tam([s*4.3,5.9,-6.9],[s*4.3,5.9,-2.3],[s*4.3,8,-4.6],[s*4.3,8,-4.6],'#b0604a')}
  // hai cổng đầu cầu và bệ tượng Hầu (Khỉ) - Cẩu (Chó) đặc trưng của Chùa Cầu
  for(const s of[-1,1]){da.hop(s*9.75,3.55,w+.05,.5,3.2,.7,vua,0,{ch:.5});da.hop(s*9.75,3.55,-w-.05,.5,3.2,.7,vua);da.hop(s*9.75,5.05,0,.5,.6,w*2+.8,vua);
    da.hop(s*9.75,5.42,0,.72,.16,w*2+1.05,'#d9c5a2');
    // bệ thờ nhỏ hai đầu cầu với tượng gỗ Hầu (trái) và Cẩu (phải)
    const bx=s*8.25,by=san(bx);go.hop(bx,by+.36,-w+.38,.78,.72,.58,'#6a3122');go.hop(bx,by+.74,-w+.38,.86,.08,.64,'#8f422c');
    go.them(new T.CylinderGeometry(.14,.18,.38,8),'#b78650',M(bx,by+.96,-w+.38));go.them(new T.SphereGeometry(.14,8,7),'#c7955c',M(bx,by+1.24,-w+.38));
    if(s>0)go.them(new T.ConeGeometry(.07,.16,6),'#c7955c',M(bx-.14,by+1.22,-w+.46,0,0,.9))}
  // vì kèo chồng rường gỗ bên trong cầu và bình hồ lô sứ đỉnh hai đầu mái
  for(const x of[-6.7,-4.5,-2.35,2.35,4.5,6.7]){const y=san(x)+cao(x)-.24;go.hop(x,y,0,.16,.18,w*2-.1,GO);go.hop(x,y+.22,0,.12,.14,w*1.3,GO2)}
  for(const s of[-1,1]){ngoi.them(new T.SphereGeometry(.14,8,6),'#e8b84a',M(s*9.55,san(9.5)+3.88,0));ngoi.them(new T.ConeGeometry(.08,.24,6),'#e8b84a',M(s*9.55,san(9.5)+4.1,0))}
  // hoành phi
  go.hop(0,san(0)+2.72,w+.1,1.7,.5,.07,'#7a1c14');go.hop(0,san(0)+2.72,w+.15,1.55,.36,.03,'#2a130c');for(let i=0;i<3;i++){const x=.5-i*.5;sg.hop(x,san(0)+2.72,w+.18,.24,.035,.02,'#ffcf62');sg.hop(x,san(0)+2.8,w+.18,.2,.03,.02,'#ffcf62');sg.hop(x,san(0)+2.72,w+.18,.035,.26,.02,'#ffcf62');sg.hop(x+.06,san(0)+2.63,w+.18,.16,.03,.02,'#ffcf62')}
  return{da,go,ngoi,sg,lo}}

// Nhà cổ hình ống: mặt tiền nhìn về +z, tầng dưới ván gỗ, tầng trên tường vàng có ban công
function nhaCo(R,w,tang,o={}){const da=new Khoi(),go=new Khoi(),ngoi=new Khoi(),lo=new Khoi(),ld=[],dl=[],vang=['#eda63a','#e39a30','#f2b34a','#dc9038'][floor(R()*4)],vua=loang(vang,.14,.6,'#c98a3c'),h1=3.05,h2=2.75,sau=8,cua=['#2f6f6a','#3a6f8a','#5a3a28','#2f5f4a'][floor(R()*4)];
  da.hop(0,.12,.35,w+.1,.34,1.5,'#9a8d7c');da.hop(0,h1/2,-sau/2-.25,w,h1,sau,vua,0,{ch:.75});for(const s of[-1,1])da.hop(s*(w/2-.17),h1/2,.02,.36,h1,.5,vua,0,{ch:.4});
  // tầng dưới: cửa giữa mở, hai bên cửa bức bàn
  const wi=w-.7,b=wi/3;go.hop(0,h1-.24,.02,wi,.34,.3,GO);go.hop(0,h1-.52,.06,wi,.1,.36,'#7d4a2c');for(let i=0;i<=3;i++)go.hop(-wi/2+i*b,h1/2,.05,.17,h1-.1,.26,GO);
  for(let i=0;i<3;i++){const x=-wi/2+(i+.5)*b;if(i==1){lo.hop(x,1.28,-.12,b-.2,2.15,.04,'#ffb765');for(const s of[-1,1]){go.hop(x+s*(b/2-.16),1.26,.3,.07,2.2,.56,GO2);}go.hop(x,2.0,-.02,b-.3,.05,.05,GO);go.hop(x,.55,-.02,(b-.3)*.62,.62,.05,'#3a2015');go.hop(x,.9,.02,(b-.3)*.68,.07,.2,'#6b3d26');ld.push([x,1.5,.75,5,'#ffa24a',2.6]);
      // mắt cửa: đôi mắt gỗ canh nhà của phố Hội
      for(const s of[-1,1]){go.them(new T.CylinderGeometry(.13,.13,.08,16).rotateX(PI/2),'#a5281c',M(x+s*b*.24,h1-.24,.2));go.them(new T.CylinderGeometry(.055,.055,.1,12).rotateX(PI/2),'#f0c04a',M(x+s*b*.24,h1-.24,.22));for(let j=0;j<8;j++){const a=j/8*6.28;go.hop(x+s*b*.24+cos(a)*.095,h1-.24+sin(a)*.095,.24,.03,.03,.02,'#e8b03a')}}}
    else{const sangT=R()<.75;go.hop(x,.55,-.02,b-.17,1,.09,GO2);if(sangT)lo.hop(x,1.7,-.1,b-.25,1.25,.04,'#e08a3c');else go.hop(x,1.7,-.1,b-.25,1.25,.04,'#26140d');for(let j=0;j<8;j++)go.hop(x-(b-.3)/2+(j+.5)*(b-.3)/8,1.7,0,.045,1.3,.05,GO2);for(const y of[1.08,1.7,2.33])go.hop(x,y,0,b-.17,.06,.07,GO2)}}
  // mái hiên
  const mh=maiAmDuong(w+.35,4.1,1.1,{...NGOI,ben:[1],R,s:R()*20,gan:.25,net:5,hech:.05});ngoi.gop(mh,M(0,h1-.32,-.25));for(const s of[-1,1])go.thanh(V(s*(w/2-.15),h1-.25,.1),V(s*(w/2-.15),h1-.05,1.35),.055,GO,5);go.hop(0,h1-.2,1.4,w,.1,.1,GO);
  for(let i=0;i<=5;i++)go.hop(-w/2+.3+i*(w-.6)/5,h1+.0,.85,.07,.09,1.6,GO,0);
  let H=h1;if(tang==2){H=h1+h2+.15;da.hop(0,h1+h2/2+.1,-sau/2-.25,w,h2+.1,sau,vua,0,{ch:.7});da.hop(0,H-.08,-.2,w+.12,.18,.4,'#c98d3c');const n=w>5.6?3:2;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(w/n),y=h1+1.62,sg=R()<.62;go.hop(x,y,-.22,1.12,1.42,.1,GO);if(sg){lo.hop(x,y,-.155,.92,1.22,.03,['#ffc070','#ffab55','#ffd08a'][i%3]);ld.push([x,y,.6,3.6,'#ffb055',1.3])}else go.hop(x,y,-.155,.92,1.22,.03,'#1c1412');for(const e of[-.28,0,.28])go.hop(x+e,y,-.13,.035,1.24,.03,GO2);go.hop(x,y+.1,-.13,.95,.035,.03,GO2);for(const s of[-1,1]){go.them(new T.BoxGeometry(.5,1.3,.05),cua,M(x+s*.78,y,-.1,0,s*-.35,0));for(let j=0;j<7;j++)go.them(new T.BoxGeometry(.4,.03,.07),tron2(mau(cua),mau('#dfe8d8'),.18),M(x+s*.78,y-.5+j*.165,-.09,0,s*-.35,0))}}
    if(o.bancong){const y=h1+.62;go.hop(0,y-.02,.62,w-.3,.09,.95,GO2);go.hop(0,y+.78,1.06,w-.3,.07,.08,GO);for(let i=0;i<=(w-.4)/.2;i++)go.hop(-w/2+.2+i*.2,y+.38,1.06,.035,.74,.035,'#8a5234')}}
  // mái chính và đầu hồi
  const mc=maiAmDuong(w+.4,sau+1.3,2.15,{...NGOI,R,s:R()*30,gan:.29,vong:u=>.16*u*u,dau:.22,hech:.08});ngoi.gop(mc,M(0,H-.05,-sau/2-.25));for(const s of[-1,1]){const A=[s*w/2,H-.1,-.25],B=[s*w/2,H-.1,-sau-.25],C=[s*w/2,H+1.85,-sau/2-.25];s>0?da.tam(A,B,C,C,vua):da.tam(B,A,C,C,vua)}
  // đèn treo dưới hiên
  const nd=o.den??(w>5.6?4:3);for(let i=0;i<nd;i++)dl.push([(i-(nd-1)/2)*(w-.8)/nd,h1-.22,1.42,floor(R()*5),MAU_DEN[floor(R()*8)],.62+R()*.18]);if(tang==2)for(let i=0;i<2;i++)dl.push([(i-.5)*w*.55,H-.35,.45,floor(R()*5),MAU_DEN[floor(R()*8)],.6]);
  // biển hiệu
  if(R()<.7){go.hop(w*.0,h1+.32+(tang==2?0:.0),1.05,1.7,.42,.06,'#3a1a10');lo.hop(0,h1+.32,1.09,1.2,.05,.02,'#ffcf62');lo.hop(0,h1+.22,1.09,.8,.035,.02,'#ffcf62')}
  return{da,go,ngoi,lo,ld,dl}}

function chuDo(k,s,o={}){// người chèo đò ngồi cuối thuyền
  const da='#d9a07a',ao=o.ao||'#5a4468';k.them(new T.CapsuleGeometry(.17,.36,4,10),ao,M(0,.72,0,.18,0,0,1,1,.8));k.them(new T.SphereGeometry(.11,10,8),da,M(0,1.14,.06));k.them(new T.ConeGeometry(.33,.23,22,2,true),'#f0dda8',M(0,1.3,.05,.1,0,0));k.them(new T.ConeGeometry(.32,.21,22,1,true),'#b08d55',M(0,1.19,.05,.1,0,0,.98,-.03,.98));for(const e of[-1,1]){k.thanh(V(e*.17,.95,0),V(e*.26,.72,.24),.05,ao,6);k.thanh(V(e*.26,.72,.24),V(e*.12,.72,.46),.04,da,6);k.thanh(V(e*.1,.45,.05),V(e*.13,.45,.5),.085,'#26202c',7);k.thanh(V(e*.13,.45,.5),V(e*.13,.3,.72),.07,'#26202c',7)}k.thanh(V(-.25,1.05,.5),V(1.15,-.2,.62),.022,'#a5744a',5);k.them(new T.BoxGeometry(.05,.5,.16),'#a5744a',M(1.25,-.28,.62,0,0,.85))}

export function hoiAn(q){
  const sc=new T.Scene(),R=ngau(1593),den=[],da=new Khoi(),go=new Khoi(),ngoi=new Khoi(),lo=new Khoi(),dk=new Khoi(),dsg=new Khoi(),qs=[];
  const mt={sun:V(.2,.3,-1).normalize(),fa:srgb('#33407e'),fb:srgb('#b87a9a'),fd:.0062,fh:.10,fy:0,gio:.8,sac:{no:.27,nguong:.98,tia:0,toi:[.004,.006,.03],am:[1.05,1.0,.94],bh:1.2,tp:1.1,vi:.24}};
  sc.add(troi({dinh:'#0c1240',giua:'#3a4390',may:'#d99aa6',mayToi:'#3d3f7e',doMay:.44,sao:1,matTroi:0,trang:{huong:[.2,.34,-1],co:.05,mau:'#ffe6b4'},mayCao:.7,tich:{oc:q.nhe?4:5,k:.8,cao:1.5,mau:'#8f86c8',toi:'#2b2f6c',lech:5.4}}));
  sc.add(nang({troi:'#7d8ee6',dat:'#6b4650',kt:1.25,nang:'#a9b8ff',kn:1.35,tu:[26,52,-22],den:[0,2,6],bong:44,xa:150,net:q.net,nb:.05,phu:{mau:'#ff9c66',k:.55,tu:[-10,9,40],den:[2,3,0]}}));
  const cc=chuaCau(den);da.gop(cc.da,M());go.gop(cc.go,M());ngoi.gop(cc.ngoi,M());lo.gop(cc.lo,M());dsg.gop(cc.sg,M());
  const treo=(m,ds,k=dk,s=dsg)=>{for(const[x,y,z,kieu,h,c]of ds){const p=V(x,y,z).applyMatrix4(m);denLong(kieu,h,k,s,M(p.x,p.y,p.z,0,0,0,c));den.push([p.x,p.y-.55*c,p.z,5.2,h,1.9*c]);qs.push([p.x,p.y-.55*c,p.z,1.9*c,h])}};
  const dat_=(x,z,ry,w,t,o)=>{const n=nhaCo(R,w,t,o),m=M(x,1.12,z,0,ry,0);da.gop(n.da,m);go.gop(n.go,m);ngoi.gop(n.ngoi,m);lo.gop(n.lo,m);for(const[a,b,c,...r]of n.ld){const p=V(a,b,c).applyMatrix4(m);den.push([p.x,p.y,p.z,...r])}treo(m,n.dl)};
  // bờ phải: nhà nhìn ra lạch (−x); bờ trái: nhìn ra +x; góc trái quay ra sông
  for(const[z,w,t,b]of[[6.4,5.6,2,1],[12.3,5.9,1],[18.4,6,2,1],[24.6,6,1],[30.6,5.6,2]])dat_(13.1,z,-PI/2,w,t,{bancong:b});
  for(const[z,w,t,b]of[[6.6,5.8,1],[12.6,6,2,1]])dat_(-13.1,z,PI/2,w,t,{bancong:b});
  for(const[x,w,t,b]of[[-17.6,6,2,1],[-24,6.2,1],[-30.2,5.8,2],[-36.4,6,1],[-42.6,6,2,1],[-49,6.2,1],[-55.2,6,2]])dat_(x,17.2,0,w,t,{bancong:b});
  for(const[z,w,t]of[[-13,6,2],[-19.5,6,1],[-26,6,2],[-32.5,6,1]]){dat_(12.8,z,-PI/2,w,t);dat_(-12.8,z-1,PI/2,w,t)}dat_(4.5,-46,0,6,2);dat_(-2,-46,0,6,1);dat_(-8.4,-46,0,6,2);
  // bờ kè, đường lát, bậc xuống bến
  const nen=new Khoi(),ke=loang('#8c7f74',.2,.8,'#6a6258'),lat=loang('#a08a78',.12,.4);for(const s of[-1,1]){nen.hop(s*23.4,.55,-14,27.4,1.1,s>0?96:67.5,lat);nen.hop(s*9.62,.1,-14+(s>0?0:0),.45,2.05,s>0?96:67.5,ke);nen.hop(s*9.7,1.16,-14,.62,.14,s>0?96:67.5,'#b3a596')}
  nen.hop(-37,.55,-2,55,1.1,43.5,lat);nen.hop(-37,.1,19.95,55,2.05,.5,ke);nen.hop(-37,1.16,20,55,.14,.7,'#b3a596');nen.hop(0,.5,-60,60,1.1,20,lat);
  for(let i=0;i<6;i++){nen.hop(9.2-i*.3,.92-i*.2,16.2,.34,.22,3,'#a3968a');nen.hop(-14-.0*i,.92-i*.2,20.3+i*.3,4,.22,.34,'#a3968a')}
  // cột đèn sắt cổ ven kè sông Hoài và cụm chậu cây phố cổ
  for(const[x,z]of[[10.2,10.5],[10.2,24.8],[-10.2,10.5],[-18.2,19.4],[-28.6,19.4]]){
    go.tru(x,1.16,z,.11,.07,.45,'#2a2220',8);go.tru(x,1.6,z,.045,.035,2.55,'#2a2220',7);go.hop(x,4.18,z,.32,.07,.32,'#3a2e2a');
    dsg.them(new T.CylinderGeometry(.13,.1,.28,6),'#ffe09a',M(x,3.98,z));den.push([x,3.95,z,4.8,'#ffb862',1.6]);qs.push([x,3.98,z,1.35,'#ffb862'])}
  // đèn lồng căng ngang lạch, mỗi dây đung đưa riêng
  const vet=[],day=[[21.5,7.3,1.35,13],[16.2,8.3,1.35,12],[11.2,8.9,1.25,12],[6.6,9.3,1.1,11]];day.forEach(([z,y,v,n],j)=>{const k=new Khoi(),s=new Khoi(),y0=y,f=u=>-v*(1-u*u),g=new T.Group();let p;for(let i=0;i<=26;i++){const u=i/26*2-1,a=V(u*12.6,f(u),0);if(p)k.thanh(p,a,.012,'#2a1c1a',3);p=a}
    for(let i=0;i<n;i++){const u=((i+.5)/n*2-1)*.93,h=MAU_DEN[(i*3+j*5+floor(R()*2))%MAU_DEN.length],c=.82+R()*.34,x=u*12.6;denLong((i+j*2)%5,h,k,s,M(x,f(u),0,0,R()*3,0,c));den.push([x,y0+f(u)-.6,z,5.6,h,1.7]);qs.push([x,y0+f(u)-.62*c,z,2.3*c,h]);if(abs(x)<9.2)vet.push([x,z,y0+f(u)-.7,.34*c,h,1])}
    g.add(k.luoi(mo(),{bong:false}),s.luoi(sang({},{sang:1.34}),{bong:false,nhan:false}));g.position.set(0,y0,z);sc.add(ten(g,'day'+j))});
  // hoa giấy leo hiên, cau, dừa, cây bàng
  const cy=new Khoi(),hg=(x,y,z,d,n,m1='#e0218a',m2='#ff7ac8',tr=.75)=>{for(let i=0;i<n;i++){const t=i/n;bong_(cy,x+(R()-.5)*d[0],y+(R()-.5)*d[1]-t*.2,z+(R()-.5)*d[2],.42+R()*.34,{R,t1:mau('#2f5a2c'),t2:mau('#7fa345'),sl:16,co:.8,o:O.LATHUA,hoa:m1,hoa2:m2,tyHoa:tr,oHoa:O.GIAY,lay:.035})}};
  hg(11.9,4.25,20.4,[.9,.7,3.4],15);hg(12.0,3.2,17.2,[.5,2,.6],6);hg(11.9,4.1,10.2,[.7,.6,2.4],9,'#ff8a1f','#ffc04a');hg(-11.8,4.2,14.6,[.8,.7,2.6],10);hg(-16,4.3,18.9,[3,.7,.8],11);hg(-29,4.2,18.8,[3,.6,.7],8,'#e84a9a','#ffb0d8');hg(9.9,2.3,1.2,[.8,1.2,1.4],6);hg(-9.9,2.4,3.0,[.8,1.2,1.2],6,'#ff8a1f','#ffc04a');
  dua(cy,16.5,1,3.4,11.5,{ng:-2.2,r:3.2});dua(cy,-16,1,2.5,12.5,{ng:1.8,r:3.3});dua(cy,-12.2,1,-9,10,{ng:1.4,r:2.9});dua(cy,19,1,-8,13,{ng:-2.4,r:3.3});dua(cy,-21.5,1,8,13,{ng:-1.4,r:3.2});dua(cy,-34,1,9,12,{ng:1.8,r:3.2});cay(cy,11.2,1,-6.4,8,3.8,{la:'#274d34',la2:'#6d9a4a',sl:30,n:7});cay(cy,-11.4,1,-5.4,7.4,3.6,{la:'#274d34',la2:'#6d9a4a',sl:30,n:7});tre(cy,-6.6,1,-33,9);
  for(let i=0;i<9;i++)cay(cy,-32+i*8,1,-58-R()*8,9+R()*4,5,{la:'#1f3f3a',la2:'#4c7452',xa:1,sl:14});
  // thuyền hoa đăng
  const gt=new Khoi(),gs=new Khoi(),tg=thuyenGo();gt.gop(tg.k,M());chuDo(gt,gs,{});{const p=gt;const u=new Khoi();chuDo(u,null);}
  const thuyen=(x,z,ry,mauD,ao,cho,i)=>{const k=new Khoi(),s=new Khoi(),g=new T.Group();k.gop(tg.k,M());const c=new Khoi();chuDo(c,s,{ao});k.gop(c,M(0,.02,-2.35,0,0,0));
    for(const e of[-1,1])k.thanh(V(0,.3,e*2.5*(e>0?1:.55)),V(0,2.25,e*2.5*(e>0?1:.55)),.03,GO2,5);k.thanh(V(0,2.25,-1.4),V(0,2.25,2.5),.026,GO2,5);mauD.forEach((h,j)=>{const zz=-1.0+j*3.1/(mauD.length-1);denLong(j%5,h,k,s,M(0,2.24,zz,0,0,0,.62))});
    if(cho)cho.forEach(([m1,zz,r])=>{const n=aoDai(m1,false),ng=new Khoi();ng.gop(n,M());const nua=new Khoi();for(let t=0;t<ng.p.length;t+=9){const y=(ng.p[t+1]+ng.p[t+4]+ng.p[t+7])/3;if(y>.78)for(let j=0;j<9;j++){nua.p.push(ng.p[t+j]);nua.n.push(ng.n[t+j]);nua.c.push(ng.c[t+j])}}k.gop(nua,M(0,-.42,zz,0,r,0));k.them(new T.SphereGeometry(.26,10,8),m1,M(0,.38,zz+.12*cos(r),0,r,0,1,.6,1.35))});
    k.nuong([...mauD.map((h,j)=>[0,1.7,-1.0+j*3.1/(mauD.length-1),4,h,1.5]),[0,1.2,.6,3,'#ffb060',1]]);g.add(k.luoi(mo({side:HAI_MAT},{ld:1})),s.luoi(sang({},{sang:1.2}),{bong:false}),quang(mauD.map((h,j)=>[0,1.85,-1.0+j*3.1/(mauD.length-1),1.5,h]),{k:.42}));g.position.set(x,.02,z);g.rotation.y=ry;sc.add(ten(g,'thuyen'+i))};
  thuyen(1.7,18.6,-2.05,['#ff4f38','#ffc03a','#ff6aa0','#ffd98a'],'#4a3a66',[['#f7f0fb',.35,.3],['#e8447a',1.35,-2.9]],0);thuyen(-7.2,12.2,.45,['#ffb01e','#ff5a36','#4fa8e8'],'#6a3a3a',[['#8f5ad0',.6,.2]],1);thuyen(-20,27,1.25,['#ff7a1a','#ffd84a','#ff4f7a','#5ac07a'],'#3a4a66',[['#f3c14a',.5,.1]],2);thuyen(7.2,6.2,.12,['#ffd84a','#ff4f38','#b457e6'],'#4a4a3a',null,3);
  // người trên bến và trên cầu
  const ng=new Khoi();for(const[m1,non,x,y,z,ry,tay]of[['#f8f3fb',true,10.4,1.22,15.6,-1.9,'den'],['#c8295a',false,10.9,1.22,14.4,-1.4,'non'],['#7a45b0',true,-15.2,1.22,19.3,.4,'den'],['#f8f3fb',true,-1.2,san(1.2),.9,.1,''],['#d8486a',false,-.5,san(.5),.9,-.4,'non'],['#fbf7ff',true,-11.2,1.22,19.0,.75,'den'],['#e2417a',false,-12.4,1.22,18.7,.35,'den']]){ng.gop(aoDai(m1,non,{tay}),M(x,y,z,0,ry,0,1.02));if(tay=='den'){const a=x+sin(ry)*.36,c=z+cos(ry)*.36;dsg.them(new T.SphereGeometry(.09,8,6),'#ffd27a',M(a,y+1.08,c));den.push([a,y+1.1,c,2.4,'#ffb050',.75]);qs.push([a,y+1.1,c,.7,'#ffb050'])}}
  // sạp đèn lồng góc bến
  {const x=10.9,z=22.6;for(const e of[-1,1])for(const f of[-1,1])go.thanh(V(x+e*.6,1.1,z+f*1.1),V(x+e*.6,3.4,z+f*1.1),.04,GO2,5);for(let i=0;i<14;i++){const a=x-.55+(i%3)*.5,b=z-1+floor(i/3)*.48,y=3.4-(i*7%4)*.42,h=MAU_DEN[(i*7)%9],c=.42+R()*.16;denLong(i%5,h,dk,dsg,M(a,y,b,0,0,0,c));den.push([a,y-.3,b,3,h,.8]);if(i%2)qs.push([a,y-.3,b,1,h])}}
  // sen ven bờ
  const ls=[],hs=[];for(let i=0;i<78;i++){const x=i<54?-15-R()*34:-13.5+R()*6.5,z=i<54?21.4+R()*3.2:20.6+R()*1.5+R()*(i%3==0?4.5:0);ls.push(M(x,.05+R()*.12,z,(R()-.5)*.2,R()*6,(R()-.5)*.2,.3+R()*.34));if(R()<.22)hs.push(M(x+.2,.36+R()*.2,z,(R()-.5)*.2,R()*6,0,.42))}rai(sc,laSen(),ls,{vl:mo({side:HAI_MAT})});rai(sc,hoaSen('#e85f9c','#ffd9e8',.9),hs,{vl:mo({side:HAI_MAT,emissive:'#2a0c18'})});
  // tường hồi nhà góc bến: cửa sổ sáng đèn, biển gỗ chữ vàng, đèn treo, giàn hoa giấy rủ
  {const x=-14.52,z=17.2;lo.hop(x,2.75,z-.2,.08,1.25,1.1,'#ffcf7a');for(let i=0;i<3;i++)go.hop(x+.05,2.75,z-.57+i*.37,.05,1.25,.05,GO2);go.hop(x+.05,2.75,z-.2,.05,.05,1.1,GO2);for(const e of[-1,1])go.hop(x+.06,2.75,z-.2+e*.86,.07,1.35,.56,'#2f6f6a');go.hop(x+.05,3.45,z-.2,.14,.1,2.5,GO2);go.hop(x+.05,2.05,z-.2,.2,.1,1.6,GO2);
   go.hop(x+.06,4.35,z-.1,.09,.62,2.3,'#4a1c14');go.hop(x+.1,4.35,z-.1,.04,.5,2.16,'#6e2a1c');for(let i=0;i<4;i++){const c=z-.86+i*.52;for(const[a,b,w,h]of[[0,.12,.28,.05],[0,-.02,.05,.3],[0,-.14,.24,.05],[.08,.02,.05,.16]])dsg.hop(x+.13,4.35+b,c+a,.02,h,w,'#e8b34a')}
   treo(M(),[[x+.42,4.05,z+1.55,1,'#ff5a36',.62],[x+.42,4.05,z-1.8,0,'#ffb01e',.62]]);hg(x+.3,5.45,z+.2,[.5,.55,3.4],12);hg(x+.35,3.9,z-2.3,[.4,1.7,.5],5)}
  // thuyền bán hoa đăng neo bên kè, đèn giấy vuông năm màu thả trôi
  {const MG=['#ff5a4a','#ffc23a','#5ac88a','#58a8f0','#ff7ab8','#c07af0'],giay=(s,k,x,y,z,i,c,h=0)=>{const a=mau(MG[i%6]),b=new Khoi();for(let j=0;j<4;j++)b.them(new T.PlaneGeometry(c,c*1.15,1,3),v=>{const t=clamp((v.y+c*.575)/(c*1.15));return a.map((e,r)=>min(1.1,e*(1.2-.75*t)+[.22,.12,.02][r]*(1-t)))},M(sin(j*PI/2)*c/2,0,cos(j*PI/2)*c/2,0,j*PI/2,0));s.gop(b,M(x,y+c*.6,z,0,h,0));k.hop(x,y,z,c*1.25,.05,c*1.25,'#6a4630',h)};
   const k=new Khoi(),s=new Khoi();k.gop(tg.k,M());for(let i=0;i<12;i++)giay(s,k,-.26+(i%3)*.26,.38,-.4+floor(i/3)*.52,i*5+1,.2);
   const n=aoDai('#f3c14a',true),nua=new Khoi();for(let t=0;t<n.p.length;t+=9)if((n.p[t+1]+n.p[t+4]+n.p[t+7])/3>.78)for(let j=0;j<9;j++){nua.p.push(n.p[t+j]);nua.n.push(n.n[t+j]);nua.c.push(n.c[t+j])}k.gop(nua,M(0,-.42,-1.5,0,.7,0));k.them(new T.SphereGeometry(.26,10,8),'#f3c14a',M(.05,.38,-1.42,0,.7,0,1,.6,1.35));k.nuong([[0,1,.4,4.5,'#ffb45a',1.8],[0,.8,-1,2.6,'#ff9a5a',1.2]]);
   const g=new T.Group();g.add(k.luoi(mo({side:HAI_MAT},{ld:1})),s.luoi(sang({side:HAI_MAT},{sang:1.1}),{bong:false}),quang([[0,.62,.35,1.5,'#ffb45a']],{k:.4}));g.position.set(-7.6,.02,22.7);g.rotation.y=1.12;sc.add(ten(g,'thuyen4'));vet.push([-7.6,22.9,.8,1,'#ffb45a',1.1]);
   const k2=new Khoi(),s2=new Khoi(),K=ngau(33),q2=[],cho=[];for(let i=0;i<900&&cho.length<(q.nhe?16:26);i++){const x=-11.5+K()*19,z=21.2+K()*8.6,m=cho.length;if(hypot(x+7.6,z-22.7)<3||x>4&&z<23||x<-4.2&&z>26.6||cho.some(p=>hypot(p[0]-x,p[1]-z)<1.15))continue;cho.push([x,z]);giay(s2,k2,x,.06,z,m,.19+K()*.05,K()*3);q2.push([x,.2,z,.8,MG[m%6]]);vet.push([x,z+.1,.25,.2,MG[m%6],.8])}
   sc.add(s2.luoi(sang({side:HAI_MAT},{sang:1.1}),{bong:false}),k2.luoi(mo(),{bong:false}),quang(q2,{k:.4}))}
  // nướng ánh đèn vào tường, cầu, đường
  for(const k of[da,go,ngoi,ng])k.nuong(den);
  const nk=new Khoi();{const G=(x0,x1,z0,z1,y)=>{for(let x=x0;x<x1;x+=.9)for(let z=z0;z<z1;z+=.9)nk.tam([x,y,z],[x,y,z+.9],[x+.9,y,z+.9],[x+.9,y,z],lat)};G(9.9,13.4,-8,33,1.125);G(-13.4,-9.9,-8,20,1.125);G(-58,-13.4,16,19.8,1.125)}nk.nuong(den);
  {const m={ld:1};sc.add(da.luoi(mo({},{...m,c:'vua',n:'vua'})),go.luoi(mo({side:HAI_MAT},{...m,c:'go'})),ngoi.luoi(mo({side:HAI_MAT},{...m,c:'ngoi'})),nk.luoi(mo({},{...m,c:'lat'}),{bong:false}),nen.luoi(mo({},{c:'da'})),ng.luoi(mo({side:HAI_MAT},m)),lo.luoi(sang({},{sang:1.15}),{bong:false}),dk.luoi(mo(),{bong:false}),dsg.luoi(sang({},{sang:1.22}),{bong:false,nhan:false}),cy.luoi(mo({},{c:'go'}),{la:{xuyen:.5}}))}
  sc.add(quang(qs,{k:.25}));sc.add(dat('khoi',[[2.6,3.4,2.4,.32]],{mau:'#d8d0e8',k:.2}));
  sc.add(dat('canhRoi',{n:q.nhe?50:110,tam:[2,5,17],rong:[34,10,30],mau:['#ff5fb0','#ff8fcb','#e0218a','#ffc04a'],co:.1,gio:[.35,-.32,.12]}));
  sc.add(nuoc({sau:'#101a4e',nong:'#3a3f86',song:.5,guong:.52,lapLanh:'#ffcf9a',nang:.4,keo:1.9,coSong:1.3}));
  const vt=[],K=ngau(15);let g=0;while(vt.length<60&&g++<4000){const u=pow(K(),.85),x=-13+K()*21.6,z=8+u*22;if(x<-9&&z<21.5)continue;if([[1.7,18.6],[-7.2,12.2],[7.2,6.2]].some(([a,b])=>hypot(a-x,b-z)<2.6)||vt.some(p=>hypot(p.x-x,p.z-z)<1.05))continue;vt.push(V(x,.05,z))}vt.sort((a,b)=>hypot(a.x-1,a.z-23)-hypot(b.x-1,b.z-23));sc.add(hoaDang(vt,.52));
  for(const[x,z]of[[1.7,18.6],[7.2,6.2],[-7.2,12.2]])for(const[d,h]of[[-1,'#ff8a4a'],[0,'#ffc86a'],[1,'#ff6a90']])vet.push([x+d*.9,z+d*.4,1.7,.3,h,.9]);for(let i=0;i<7;i++)vet.push([-6+i*2,4.2,3,.55,'#ffcf7a',.7]);sc.add(dat('vet',vet,{k:.42}));
  dungDoan(sc,khachHoi(),{vl:{emissive:'#2c1810'},bong:{k:.5}});
  sc.add(dat('saoBang',{tam:[-60,205,-560],rong:[340,50,1],huong:[-120,-62,0],ky:17}));
  return{sc,mt,khung:{cam:{o:[-5.4,2.5,34.5],n:[.6,4.5,4],f:43},doc:{o:[-1.5,2.6,36],n:[.8,5.2,4],f:60},ga:[-.17,.02],gd:.02,lech:.27,thap:1.2}}}
export const DONG={hoiAn:t_=>{const kh=diDao(t_,khachHoi(),(u,r,i)=>LOI[i].di(u,r));const d=[0,1,2,3].map(i=>t_('day'+i)),b=[0,1,2,3,4].map(i=>t_('thuyen'+i)),g=b.map(x=>({x:x.position.x,z:x.position.z,r:x.rotation.y}));return{chay(t,dt){kh(t,dt);d.forEach((x,i)=>{x.rotation.x=sin(t*.75+i*1.9)*.035+sin(t*1.7+i)*.012;x.position.y=x.userData.y??=x.position.y});b.forEach((x,i)=>{const u=t*.045+i*2;x.position.y=.02+sin(t*.85+i)*.03;x.rotation.z=sin(t*.7+i*2)*.018;const nh=i==4?.12:1;x.position.x=g[i].x+sin(u)*(i==0?.7:1.1)*nh;x.position.z=g[i].z+cos(u*.8)*.5*nh;x.rotation.y=g[i].r+sin(u*.6)*.08*nh})}}}};
