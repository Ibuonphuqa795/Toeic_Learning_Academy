// Bán đảo Sơn Trà ban đêm: khúc cua có rào hộ lan lưng chừng núi, nhìn qua vịnh thấy trọn thành phố Đà Nẵng.
// Gần: 1 đơn vị = 1 m. Thành phố: 1 đơn vị khoảng 3 m. Máy nhìn về hướng tây nam (−z), biển Mỹ Khê bên trái, vịnh Đà Nẵng bên phải, sông Hàn ở giữa.
import {T,PI,sin,cos,abs,min,max,pow,floor,hypot,atan2,exp,clamp,mix,smooth,ngau,fbm,V,mau,srgb,tron2,M,Khoi,loang,mo,bong,sang,troi,nuoc,quang,nang,hoaDang,dat as dv,ten,aoDai,tangDa,cay,bui,layLa,rai,O,HAI_MAT,bong_} from './nen3d.js';
import {duKhach} from './nguoi.js';

const CAO=120,TX=0,TZ=32,BK=38;// mặt đường cao 120 m; tâm và bán kính khúc cua, tính tới rào hộ lan
const G0=-700,G1=-3300;// mép nước gần nhất và rìa xa của thành phố
// đường bờ: sông Hàn, bờ biển Mỹ Khê, bờ vịnh phía Thanh Khê và Liên Chiểu
const song=z=>95-.0006*min(850,G0-z)**2+14*sin((z-G0)*.0058),nua=z=>27+20*smooth(-900,G0,z)*1.6,dong=z=>-560+(z-G0)*.2+26*sin(z*.004),tay=z=>mix(150,2500,pow(clamp((G0-z)/1500),1.25))+40*sin(z*.006);
const daLien=(x,z)=>z<G0&&(x>dong(z)&&x<song(z)-nua(z)||x>song(z)+nua(z)&&x<tay(z));
const CAU=[-790,-1060,-1300,-1500];// Thuận Phước, cầu Sông Hàn, Cầu Rồng, Trần Thị Lý
const mayBay=t=>{const u=(t%46)/46;return[V(1500-2700*u,330-190*u,-2700+300*u),u]};

export function sonTra(q){
  const sc=new T.Scene(),R=ngau(41),nhe=q.nhe;
  const mt={sun:V(.27,.115,-1).normalize(),fa:srgb('#0a3044'),fb:srgb('#1f6072'),fd:.00016,fh:0,fy:0,gio:.8,sac:{no:.46,nguong:.74,toi:[0,.006,.02],am:[.97,1.02,1.04],bh:1.16,tp:1.08,vi:.34}};
  sc.add(troi({dinh:'#04111f',giua:'#082a3d',may:'#2c6c80',mayToi:'#071e2e',doMay:.46,sao:1.5,saoThap:.05,matTroi:0,mayCao:1.2,trang:{huong:[.27,.115,-1],co:.026,mau:'#fff0cf'}}));
  sc.add(nang({troi:'#3f7f9c',dat:'#16262e',kt:.9,nang:'#8cc4dc',kn:.55,tu:[-40,210,70],den:[0,CAO,0],bong:60,xa:260,net:q.net,phu:{mau:'#ffc06a',k:1.5,tu:[34,CAO+16,10],den:[-14,CAO-4,-20]}}));
  const qs=[],ql=[],vet=[];// quầng đèn lớn, đèn đường li ti, vệt loang trên nước

  /* ----- đất và lưới đèn đường ----- */
  const dat=new Khoi(),m1=mau('#0b1a24'),m2=mau('#1b3140'),md=v=>tron2(m1,m2,fbm(v.x*.012,v.z*.012,3)),B=26;
  for(let z=G0;z>G1;z-=B){const w=z-B;for(const[a,b]of[[dong,y=>song(y)-nua(y)],[y=>song(y)+nua(y),tay]]){const n=6,p=(k,y)=>[mix(a(y),b(y),k/n),2,y];for(let i=0;i<n;i++)dat.tam(p(i,z),p(i+1,z),p(i+1,w),p(i,w),md)}
    // kè đá sát mặt nước cho bờ không bị mỏng dính
    for(const f of[dong,y=>song(y)-nua(y),y=>song(y)+nua(y),tay])dat.thanh(V(f(z),1,z),V(f(w),1,w),1.6,'#1d3442',4)}
  for(const[a,b]of[[dong(G0),song(G0)-nua(G0)],[song(G0)+nua(G0),tay(G0)]])dat.hop((a+b)/2,1,G0,b-a,3,3,'#1d3442');
  const am=['#ffb765','#ffa04a','#ffc88a','#ff9238'],lanh=['#e8fbff','#bdf0ff','#8fe6ff','#fff4da','#62d8f2'],chon=k=>{const d=R()<k?am:lanh;return d[floor(R()*d.length)]};
  // đường ven biển, ven sông và ven vịnh: chuỗi đèn đều, sáng, có vệt loang xuống nước
  for(let z=G0-6;z>G1;z-=z>-1700?9:17){const s=z>-1700?3.1:5.4;
    for(const[f,d,m]of[[dong,7,'#ffd9a0'],[y=>song(y)-nua(y),-5,'#ffc070'],[y=>song(y)+nua(y),5,'#bdf0ff'],[tay,-7,'#ffbe6a']]){const x=f(z)+d;if(abs(x)<-z*.95)ql.push([x,5,z,s,m])}}
  for(let x=dong(G0)+6;x<tay(G0);x+=9)if(daLien(x,G0-7))ql.push([x,5,G0-7,4.4,x<song(G0)?'#ffc070':'#c8f4ff']);
  for(let i=0;i<(nhe?46:90);i++){const x=mix(dong(G0),tay(G0),R());if(daLien(x,G0-4))vet.push([x,G0+3,5+R()*26,2+R()*3,chon(.45),.55+R()*.5])}
  for(let z=G0;z>-1500;z-=nhe?34:18)for(const s of[-1,1])vet.push([song(z)+s*(nua(z)-3),z,6+R()*24,2+R()*2,chon(.5),.7]);
  for(let z=G0-20;z>-2100;z-=nhe?60:32)vet.push([tay(z)+4,z,8+R()*20,4,chon(.4),.7]);
  // ô phố: mỗi khu một hướng, đèn chạy thành hàng theo đường
  const khu=(x,z)=>{const n=fbm(floor(x/230)+3,floor(z/300)+8,2);return n*1.5-.35};
  for(let i=0,n=nhe?4200:10500;i<n;i++){const z=G0-10-pow(R(),1.35)*(G0-G1-20),x=(R()*2-1)*-z*.95,a=khu(x,z),c=cos(a),s=sin(a),o=34;let u=x*c+z*s,v=-x*s+z*c;const doc=R()<.5;if(doc){u=Math.round(u/o)*o;v=Math.round(v/8)*8}else{v=Math.round(v/(o*1.6))*o*1.6;u=Math.round(u/8)*8}
    const X=u*c-v*s,Z=u*s+v*c;if(!daLien(X,Z))continue;const xa=-Z/900;ql.push([X,3+R()*3,Z,(1.9+pow(R(),3)*4.6)*pow(xa,.72),chon(doc?.62:.34)])}
  // vài đại lộ sáng rực và sân bay
  for(const[x0,z0,x1,z1,m]of[[70,-1290,900,-1640,'#ffb055'],[60,-1060,560,-1500,'#d8f8ff'],[-190,-1302,-690,-1330,'#ffb055'],[240,-960,700,-2300,'#ffc27a'],[-150,-760,-420,-2600,'#ffd39a'],[320,-1900,1500,-2050,'#ff9c40']]){const L=hypot(x1-x0,z1-z0),n=floor(L/20);for(let i=0;i<n;i++){const k=i/n,x=mix(x0,x1,k),z=mix(z0,z1,k);if(daLien(x,z))ql.push([x,5,z,3.4*pow(-z/900,.7),m])}}
  for(let i=0;i<26;i++){const k=i/25;ql.push([mix(620,1080,k),3,-1960-k*60,3.6,'#dffcff']);if(i%2)ql.push([mix(620,1080,k),3,-2000-k*60,3.2,'#8fe6ff'])}

  /* ----- nhà cửa ----- */
  const nha=new Khoi(),cs=new Khoi(),MN=['#1c3646','#24404f','#2c4857','#213a4a','#3a4c56'],cua=[['#ffe0a4','#ffcf86','#fff2cf'],['#d8f6ff','#a9e8ff','#fff6de']];
  // nhà thấp phủ kín phố
  for(let i=0,n=nhe?700:1700;i<n;i++){const z=G0-16-pow(R(),1.5)*1500,x=(R()*2-1)*-z*.85;if(!daLien(x-9,z)||!daLien(x+9,z)||CAU.some(c=>abs(z-c)<9&&abs(x-song(z))<nua(z)+46))continue;const w=8+R()*12,h=3+R()*R()*9;nha.hop(x,2+h/2,z,w,h,w*.8,MN[floor(R()*5)],khu(x,z));if(R()<.6)cs.hop(x,2+h*.6,z+w*.5,w*.5,.9,.6,cua[R()<.6?0:1][floor(R()*3)],khu(x,z))}
  // nhà cao có cửa sổ sáng ở mặt trước và mặt quay về giữa khung hình
  const toa=(x,z,w,h,d,ty,o={})=>{if(z>-1320&&x/-z>-.21&&x/-z<-.015)h=min(h,13);// chừa lối nhìn vào Cầu Rồng và cầu Sông Hàn
    const s=x>0?-1:1,b=cua[o.b||0],tg=o.tg||3.4,nx=max(3,floor(w/3)),nz=max(2,floor(d/3.4)),ny=floor(h/tg)-1,ho=.5+z*z/14e5,Z=z+d/2+ho,X=x+s*(w/2+ho);/* nhà càng xa cửa càng phải cách tường, không thì máy lẫn trước sau, đèn chớp */nha.hop(x,2+h/2,z,w,h,d,o.m||MN[floor(R()*5)]);
    for(let j=0;j<ny;j++){const y=4.6+j*tg,e=y+tg*.55;if(R()<.08){cs.tam([x-w/2,y,Z],[x+w/2,y,Z],[x+w/2,e,Z],[x-w/2,e,Z],b[2]);continue}for(let i=0;i<nx;i++)if(R()<ty){const a=x-w/2+(i+.16)*w/nx,c=a+w/nx*.7;cs.tam([a,y,Z],[c,y,Z],[c,e,Z],[a,e,Z],b[floor(R()*3)])}
      for(let i=0;i<nz;i++)if(R()<ty*.8){const a=z-d/2+(i+.16)*d/nz,c=a+d/nz*.7;s>0?cs.tam([X,y,c],[X,y,a],[X,e,a],[X,e,c],b[floor(R()*3)]):cs.tam([X,y,a],[X,y,c],[X,e,c],[X,e,a],b[floor(R()*3)])}}
    if(o.dinh){cs.hop(x,2+h+.8,z,w+.6,1.6,d+.6,o.dinh);qs.push([x,h+5,z+d/2,w*1.7,o.dinh])}else if(h>58)qs.push([x,h+5,z,6,'#ff4a44'])};
  // khách sạn dọc biển Mỹ Khê
  for(let i=0;i<(nhe?22:40);i++){const z=G0-60-i*(nhe?62:34),x=dong(z)+30+R()*34;toa(x,z,13+R()*8,26+R()*54,12,.42,{b:R()<.5?1:0,dinh:R()<.32?['#8fe6ff','#ffd28a','#6fb0ff','#ff9a6a'][floor(R()*4)]:0})}
  // trung tâm hai bờ sông
  for(let i=0;i<(nhe?34:74);i++){const z=G0-70-pow(R(),1.15)*1050,ph=R()<.68,x=ph?song(z)+nua(z)+16+pow(R(),1.5)*420:song(z)-nua(z)-16-pow(R(),1.5)*230;if(!daLien(x+12,z)||!daLien(x-12,z)||CAU.some(c=>abs(z-c)<16&&abs(x-song(z))<nua(z)+40))continue;toa(x,z,12+R()*10,18+R()*R()*68,12+R()*6,.36,{b:R()<.45?1:0,dinh:R()<.16?['#7fd8ff','#ffcf87','#ff7a5a'][floor(R()*3)]:0})}
  // những khối cao dễ nhận ra bên bờ tây và bờ đông
  for(const[x,z,w,h,d,ty,b,dn]of[[128,-850,19,92,17,.6,1,'#9fe8ff'],[158,-866,17,74,16,.5,1,0],[116,-1150,20,112,18,.5,0,'#ff6a50'],[150,-1180,16,88,16,.42,0,'#ffd28a'],[196,-1010,18,84,17,.55,1,'#74c4ff'],[-262,-860,20,86,17,.5,0,'#ffd28a'],[-330,-960,17,72,16,.52,1,'#8fe6ff'],[-420,-1180,18,96,16,.5,0,0],[300,-1240,20,78,18,.45,1,'#8fe6ff']])toa(x,z,w,h,d,ty,{b,dinh:dn});
  // Trung tâm Hành chính: tháp tròn thuôn hình ngọn hải đăng
  {const X=122,Z=-985,H=104,rr=u=>(11.5+2.4*sin(u*PI*.9))*(1-.5*pow(u,3.4)),pr=[];for(let i=0;i<=20;i++)pr.push(new T.Vector2(rr(i/20),i/20*H));nha.them(new T.LatheGeometry(pr,24),'#24506e',M(X,2,Z));for(let j=1;j<27;j++){const u=j/28,r=rr(u)+1.2,y=2+u*H;for(let a=0;a<18;a++)if(R()<.78){const g=PI*.02+a/18*PI*.96,g2=g+.12;cs.tam([X+cos(g2)*r,y,Z+sin(g2)*r],[X+cos(g)*r,y,Z+sin(g)*r],[X+cos(g)*r,y+2,Z+sin(g)*r],[X+cos(g2)*r,y+2,Z+sin(g2)*r],R()<.75?'#8fdcff':'#eafaff')}}for(let i=0;i<10;i++){const a=i/10*6.28;cs.thanh(V(X+cos(a)*6,H,Z+sin(a)*6),V(X+cos(a)*3.4,H+12,Z+sin(a)*3.4),.5,'#a6ecff',4)}qs.push([X,H+8,Z,38,'#6fd0ff']);vet.push([X-20,Z,80,6,'#7fd4ff',1.2])}
  // vòng quay Mặt Trời ở công viên phía nam
  {const X=-60,Z=-1600,Y=42,r=36;for(let i=0;i<40;i++){const a=i/40*6.28,b=(i+1)/40*6.28;cs.thanh(V(X+cos(a)*r,Y+sin(a)*r,Z),V(X+cos(b)*r,Y+sin(b)*r,Z),.9,i%8<4?'#ff7ac8':'#7ad8ff',4);if(i%2)qs.push([X+cos(a)*r,Y+sin(a)*r,Z+1,8,i%8<4?'#ff7ac8':'#7ad8ff']);if(i%4==0)cs.thanh(V(X,Y,Z),V(X+cos(a)*r,Y+sin(a)*r,Z),.35,'#5a8ab0',3)}for(const s of[-1,1])cs.thanh(V(X+s*17,2,Z),V(X,Y,Z),1,'#ffe2b0',4);qs.push([X,Y,Z,26,'#ffd0ea'])}

  /* ----- bốn cây cầu trên sông Hàn ----- */
  const dau=i=>{const z=CAU[i],x=song(z),n=nua(z);return[x,z,n]},mat=(x,z,L,y,m)=>{nha.hop(x,y,z,L*2,1.6,8,'#30506a');for(let u=-L;u<=L;u+=7)ql.push([x+u,y+3,z+4,5,m])};
  // Thuận Phước: cầu treo dây võng nơi cửa sông
  {const[x,z,n]=dau(0),L=n+66,Y=15,t=n+4,H=50;mat(x,z,L,Y,'#ffe0a8');for(const s of[-1,1]){for(const e of[-3.4,3.4])cs.thanh(V(x+s*t,0,z+e),V(x+s*t,H,z+e),1,'#b9ccff',5);cs.hop(x+s*t,H-3,z,1.6,1.8,8,'#cfdcff');qs.push([x+s*t,H,z+4,17,'#9fb4ff'],[x+s*t,26,z+4,14,'#86a2ff']);vet.push([x+s*t,z+6,44,3,'#9fb4ff',1.2])}let p;for(let i=0;i<=36;i++){const u=mix(-L,L,i/36),y=abs(u)<=t?Y+4+(u/t)**2*(H-Y-5):H-1-(abs(u)-t)/(L-t)*(H-Y-3),a=V(x+u,y,z+3);if(p)cs.thanh(p,a,.55,'#a9bcff',4);p=a;if(i%2)cs.thanh(a,V(x+u,Y,z+3),.14,'#6f86c8',3);qs.push([x+u,y,z+3,4.6,'#a9bcff'])}for(let u=-n;u<n;u+=9)vet.push([x+u,z+5,17,2.4,'#ffdca0',.8])}
  // cầu Sông Hàn: cầu quay dây văng
  {const[x,z,n]=dau(1),L=n+44,Y=11;mat(x,z,L,Y,'#ffd08a');cs.thanh(V(x,0,z),V(x,54,z),1.5,'#cfe8ff',6,1);for(let i=1;i<11;i++)for(const s of[-1,1])cs.thanh(V(x,54-i*1.4,z+2),V(x+s*i*6.4,Y+1,z+2),.4,i%2?'#5f9cff':'#b487ff',3);qs.push([x,54,z,20,'#bfe0ff'],[x,32,z,30,'#7f8cff']);vet.push([x,z+6,50,5,'#8f9cff',1.3]);for(let u=-n;u<n;u+=9)vet.push([x+u,z+5,13,2.4,'#ffc87a',.8])}
  // Cầu Rồng: thân rồng vàng uốn năm nhịp
  {const[x,z,n]=dau(2),L=n+70,Y=12;mat(x,z,L,Y,'#ffd9a0');const ps=[[-170,2],[-163,7],[-148,8],[-128,4],[-116,-4],[-104,5],[-84,14],[-63,5],[-52,-4],[-36,9],[-2,25],[32,9],[48,-4],[59,5],[80,14],[101,5],[112,-4],[121,6],[131,14],[140,16]].map(([u,y])=>V(x-u*L/158,Y+y,z+2)),cv=new T.CatmullRomCurve3(ps,false,'centripetal');let p;for(let i=0;i<=140;i++){const a=cv.getPointAt(i/140);if(p&&(a.y>Y-1||p.y>Y-1))cs.thanh(p,a,2.5,i%3?'#ffb52a':'#ffd968',6);p=a;if(i%4==1&&a.y>Y)qs.push([a.x,a.y,z+4,13,'#ff9e2a'])}const h=ps[19];cs.them(new T.SphereGeometry(5.4,10,8),'#ffd968',M(h.x-2,h.y+1,h.z,0,0,0,1.5,1,1));for(let i=0;i<5;i++)cs.thanh(V(h.x+2,h.y+2,h.z),V(h.x+8,h.y+7-i*3.4,h.z),.9,'#ff9d1c',4,.2);qs.push([h.x,h.y,h.z+2,20,'#ffb540']);for(let u=-n;u<n;u+=7)vet.push([x+u,z+5,20,3,u%2?'#ffae34':'#ff8a2a',1.2])}
  // Trần Thị Lý: trụ nghiêng và cánh buồm dây văng
  {const[x,z,n]=dau(3),L=n+50,Y=11,D=V(x+30,96,z);mat(x,z,L,Y,'#e0f8ff');cs.thanh(V(x+6,0,z),D,1.9,'#f4fbff',6,1.1);for(let i=0;i<22;i++){const k=i/21;cs.thanh(V(x+6,0,z).lerp(D,.42+.56*k),V(x+2-(10+k*62),Y+1,z),.45,'#cfeeff',3)}for(let i=0;i<7;i++)cs.thanh(V(x+6,0,z).lerp(D,.62+.36*i/6),V(x+58+i*3,3,z+(i%2?6:-6)),.4,'#9fdcff',3);qs.push([D.x,D.y,z,24,'#e6fbff'],[x-10,44,z,46,'#6fb8d8']);for(let u=-n;u<n;u+=9)vet.push([x+u,z+5,14,2.6,'#d8f6ff',.9])}

  /* ----- núi xa: Bà Nà, Hải Vân bên phải, Ngũ Hành Sơn bên trái ----- */
  const nui=new Khoi();[[3500,430,'#0b2c3d',4,-2.05,-.25],[3150,250,'#08212f',9,-1.25,-.2]].forEach(([r,h,m,l,a0,a1])=>{let pr;const n=nhe?70:130,c=mau(m),d=mau('#17495c');for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n),p=[cos(a)*r,sin(a)*r,h*smooth(0,.28,i/n)*(.12+1.1*pow(fbm(i*9/n+l,l*3,5),1.3))];if(pr)nui.tam([pr[0],-4,pr[1]],[p[0],-4,p[1]],[p[0],p[2],p[1]],[pr[0],pr[2],pr[1]],v=>tron2(d,c,clamp(v.y/110)));pr=p}});
  for(const[x,h,w]of[[-900,62,70],[-835,44,54],[-985,50,60],[-770,34,40]])nui.them(new T.ConeGeometry(w,h,9,3),v=>tron2(mau('#17495c'),mau('#0a2634'),clamp(v.y/50)),M(x,h/2,-3080,0,x,0));
  sc.add(nui.luoi(sang({side:HAI_MAT}),{bong:false,nhan:false}),dat.luoi(mo({side:HAI_MAT,emissive:'#040b10'}),{bong:false,nhan:false}),nha.luoi(mo({emissive:'#06131b'}),{bong:false,nhan:false}),cs.luoi(sang({side:HAI_MAT},{sang:1.25}),{bong:false,nhan:false}));
  for(const p of ql)p[3]*=2.3;sc.add(quang(ql,{k:1.7}),quang(qs,{k:.55}),dv('vet',vet,{k:.75}));
  // quầng sáng của thành phố hắt lên chân trời
  // đom đóm chập chờn trong đám cỏ sát rào, thỉnh thoảng một vệt sao băng rơi về phía biển
  {const F=ngau(77),d=[];for(let i=0;i<(nhe?22:40);i++){const a=-PI/2+(F()-.5)*1.5,r=BK+.6+F()*2.6-(i%4?0:F()*5);d.push([TX+cos(a)*r,CAO+.35+F()*1.5,TZ+sin(a)*r,.26+F()*.16,i%5?'#dcff7a':'#ffe08a'])}sc.add(quang(d,{k:1.75,bay:.42}))}
  sc.add(dv('saoBang',{tam:[-100,800,-3000],rong:[1700,260,1],huong:[-620,-330,0],ky:9}));
  sc.add(dv('suong',[[-300,70,-3000,2600,330,.3],[700,80,-3050,2800,360,.34],[60,50,-2300,1700,200,.26]],{sang:'#4aa6b8',troi:.002}));
  // tàu cá đèn xanh, thuyền câu mực trong vịnh
  {const k=new Khoi();k.them(new T.SphereGeometry(1,12,7,0,PI*2,PI/2,PI/2),'#22424f',M(0,1.4,0,0,0,0,2.4,1.6,7));k.hop(0,2.6,-2,3,2.6,4,'#35606c');k.thanh(V(0,1.5,1),V(0,8,1),.16,'#4a6a74',4);k.hop(0,1.6,0,4.4,.3,12,'#4a5f60');const h=k.hinh();
   [[-250,-430,.6,'#7dffd0'],[-120,-560,2.1,'#e8fff4'],[90,-390,1.2,'#7dffd0'],[210,-540,2.6,'#fff0c4'],[330,-660,.3,'#7dffd0'],[-330,-600,1.7,'#e8fff4'],[430,-820,1,'#7dffd0']].forEach(([x,z,r,m],i)=>{const g=new T.Group();g.add(new T.Mesh(h,mo({emissive:'#0a1c20'})),quang([[0,8,1,13,m],[0,4,-1,7,'#fff0d0']],{k:.75}));g.position.set(x,0,z);g.rotation.y=r;sc.add(ten(g,'tau'+i));vet.push([x,z,9,1.6,m,1])});sc.add(dv('vet',vet.splice(-7),{k:.8}))}
  sc.add(ten(quang([[0,0,0,26,'#eafcff'],[0,0,0,13,'#ff5a4a'],[0,0,0,13,'#6dff9c']],{k:.9}),'maybay'));
  sc.add(ten(quang(Array.from({length:nhe?40:84},(_,i)=>[0,0,0,i%2?4.4:3.6,i%2?'#fff2cf':'#ff4a38']),{k:.8}),'xeq'));
  sc.add(ten(dv('phaoHoa',[[-40,170,-1240,58,'#ff5a8a','#fff0c0'],[70,205,-1270,70,'#ffb52e','#ff6a3a'],[-120,215,-1290,62,'#7ad0ff','#ffffff'],[130,165,-1240,52,'#c98bff','#ffd0f0'],[10,240,-1300,76,'#ff4a3a','#ffe08a'],[-70,150,-1230,50,'#7dffb0','#ffffff']]),'phao'));
  sc.add(nuoc({sau:'#04141f',nong:'#0a2e3e',song:.42,guong:.42,lapLanh:'#6fc4d4',nang:.12,keo:3,coSong:.7,rong:9000}));

  /* ----- khúc cua trên núi ----- */
  const DEN=-1.2,dl=[[TX+cos(DEN)*(BK-1.6),CAO+7.4,TZ+sin(DEN)*(BK-1.6),26,'#ffb45a',34]];
  const caoN=(x,z)=>{const d=hypot(x-TX,z-TZ),a=atan2(z-TZ,x-TX),n=fbm(x*.16+4,z*.16+9,3)-.45;if(d<BK-10)return CAO+(BK-10-d)*.13+n*.5*smooth(BK-10,BK-13,d);if(d<BK+1.2)return CAO-.04;const e=d-BK-1.2;return CAO-.04-e*(.62+.2*sin(a*5))-smooth(3,40,e)*8+n*min(7,e)*.9};
  const pt=(a,r,y)=>[TX+cos(a)*r,y,TZ+sin(a)*r],A0=-PI-.5,A1=.5;
  {const k=new Khoi(),NA=nhe?70:130,rs=[4,9,14,19,24,27.5,BK-9.6,BK+.6,BK+1.4,BK+2.6,BK+4.5,BK+7.5,BK+12,BK+19,BK+30,BK+48,BK+76,BK+120,BK+170],c1=mau('#1c3324'),c2=mau('#46562c'),m=v=>tron2(c1,c2,clamp(fbm(v.x*.2,v.z*.2+3,3)*1.6-.3));for(let i=0;i<NA;i++){const a=mix(A0,A1,i/NA),b=mix(A0,A1,(i+1)/NA);for(let j=0;j<rs.length-1;j++){const P=(t,r)=>{const p=pt(t,r,0);p[1]=r>BK-10&&r<BK+1.3?CAO-.06:max(-4,caoN(p[0],p[2]));return p};k.tam(P(a,rs[j]),P(b,rs[j]),P(b,rs[j+1]),P(a,rs[j+1]),m)}}
   k.nuong(dl);sc.add(k.luoi(mo({side:HAI_MAT},{c:'co',n:'co',ld:1})))}
  // mặt đường nhựa, vạch sơn, rào hộ lan có mắt phản quang
  const duong=new Khoi(),rao=new Khoi(),bao=new Khoi();
  {const N=nhe?90:160;for(let i=0;i<N;i++){const a=mix(A0,A1,i/N),b=mix(A0,A1,(i+1)/N),o=(r0,r1,y,m)=>duong.tam(pt(a,r0,y),pt(b,r0,y),pt(b,r1,y),pt(a,r1,y),m);for(let j=0;j<4;j++)o(mix(BK-9.4,BK-.9,j/4),mix(BK-9.4,BK-.9,(j+1)/4),CAO,loang('#3a4650',.09,.6));o(BK-1.35,BK-1.2,CAO+.025,'#c9d6d8');o(BK-9.1,BK-8.95,CAO+.025,'#c9d6d8');if(i%6<3)o(BK-5.2,BK-5.05,CAO+.025,'#d9b85a')}
   const n=104;for(let i=0;i<n;i++){const a=mix(A0,A1,i/n),b=mix(A0,A1,(i+1)/n);for(const[r,y0,y1,m]of[[BK-.1,.52,.62,'#8fa9b6'],[BK-.02,.62,.7,'#5e7886'],[BK-.1,.7,.8,'#9db8c4']]){const u=pt(a,r,CAO+y0),v=pt(b,r,CAO+y0),w=pt(b,r,CAO+y1),t=pt(a,r,CAO+y1);rao.tam(u,v,w,t,m)}rao.tam(pt(a,BK-.1,CAO+.8),pt(b,BK-.1,CAO+.8),pt(b,BK+.05,CAO+.76),pt(a,BK+.05,CAO+.76),'#c4d8e0');
     if(i%2==0){const p=pt(a,BK+.1,CAO+.38);rao.hop(p[0],p[1],p[2],.16,.96,.12,'#6f8794',-a);const e=pt(a,BK-.18,CAO+.66);bao.hop(e[0],e[1],e[2],.05,.1,.13,i%4?'#ff5a3c':'#ffe9b0',-a);qs.push([e[0],e[1],e[2],.5,i%4?'#ff5a3c':'#ffd9a0'])}}}
  // biển báo khúc cua: vàng sọc đen và mũi tên trắng cam, sáng lên vì sơn phản quang
  for(const[a,s]of[[-2.32,1],[-1.86,1],[-1.05,-1],[-.72,-1]]){const p=pt(a,BK+.45,CAO),g=new Khoi(),f=new Khoi();g.tru(0,-.3,0,.045,.045,3,'#8a9aa2',7);f.hop(0,2.35,.05,.42,.9,.03,'#ffd21c');for(let i=0;i<3;i++)f.tam([-.2,2.02+i*.28,.075],[.2,2.16+i*.28,.075],[.2,2.27+i*.28,.075],[-.2,2.13+i*.28,.075],'#14181a');
    f.hop(0,1.42,.05,.72,.72,.03,'#ff7a22');for(const e of[-1,1]){const y=1.42,x=-.1*s;f.tam([x,y,.08],[x+.24*s,y,.08],[x-.02*s,y+e*.28,.08],[x-.26*s,y+e*.28,.08],'#fff8ec');f.tam([x-.26*s,y+e*.28,.08],[x-.02*s,y+e*.28,.08],[x+.24*s,y,.08],[x,y,.08],'#fff8ec')}
    const m=M(p[0],p[1],p[2],0,atan2(TX-p[0],TZ-14-p[2]),0,1.12);rao.gop(g,m);bao.gop(f,m)}
  // gương cầu lồi đặc trưng ở khúc cua đèo Sơn Trà, ghế đá ngắm vịnh và cọc tiêu lề trong
  {const p=pt(-2.12,BK+.55,CAO),m=M(p[0],p[1],p[2],0,atan2(TX-p[0],TZ-10-p[2])+.18,0);
    const g=new Khoi(),f=new Khoi();g.tru(0,-.2,0,.055,.055,2.7,'#8a9aa2',8);
    g.them(new T.CylinderGeometry(.56,.56,.08,20).rotateX(PI/2),'#e04a1e',M(0,2.55,0));
    g.them(new T.SphereGeometry(.48,18,12,0,PI*2,0,PI*.38).rotateX(PI/2),'#a8d4e6',M(0,2.55,-.28));
    f.them(new T.TorusGeometry(.53,.04,8,20),'#ff7828',M(0,2.55,.04));
    rao.gop(g,m);bao.gop(f,m);
    // ghế đá ngồi ngắm Đà Nẵng bên rào hộ lan
    const bp=pt(-1.66,BK-.85,CAO);rao.hop(bp[0],CAO+.46,bp[2],1.7,.1,.52,'#a4b2b8',-1.66+PI/2);
    for(const e of[-.6,.6])rao.hop(bp[0]-sin(-1.66)*e,CAO+.22,bp[2]+cos(-1.66)*e,.14,.44,.44,'#7a8a92',-1.66+PI/2);
    // cọc tiêu trắng đỏ phía ta-luy dương
    for(const a of[-2.4,-2.05,-1.7,-1.35,-1.0,-.65]){const cp=pt(a,BK-9.7,CAO);rao.hop(cp[0],CAO+.35,cp[2],.14,.7,.14,'#d8e0e4',-a);bao.hop(cp[0],CAO+.58,cp[2],.15,.16,.15,'#ff4a38',-a)}}
  // cột điện, dây điện và ngọn đèn đường vàng
  const cot=new Khoi(),day=(a,b,v)=>{let p;for(let i=0;i<=16;i++){const k=i/16,c=a.clone().lerp(b,k);c.y-=4*v*k*(1-k);if(p)cot.thanh(p,c,.022,'#0a141a',3);p=c}};
  {const L=[[-1.99,BK+2.6,9.5],[-3.0,BK+2.2,9.5],[-.33,BK+2.4,9.5]].map(([a,r,h])=>{const p=pt(a,r,0);cot.tru(p[0],CAO-3,p[2],.17,.12,h+3,'#33454e',8);const u=V(-sin(a),0,cos(a));for(const y of[h-.5,h-1.3])cot.thanh(V(p[0],CAO+y,p[2]).addScaledVector(u,-1.1),V(p[0],CAO+y,p[2]).addScaledVector(u,1.1),.06,'#2a3a42',5);return{p,h}});for(const[i,j]of[[1,0],[0,2]])for(const y of[.5,1.3,1.32])for(const s of y==.5?[-.9,.9]:[0])day(V(L[i].p[0]+s*.4,CAO+L[i].h-y,L[i].p[2]+s*.6),V(L[j].p[0]+s*.4,CAO+L[j].h-y,L[j].p[2]+s*.6),.5+y*.3);
   const d=pt(DEN,BK+1,0),e=pt(DEN,BK-1.6,0);cot.tru(d[0],CAO-1,d[2],.1,.06,8.4,'#3a4c55',8);cot.thanh(V(d[0],CAO+7.3,d[2]),V(e[0],CAO+7.8,e[2]),.045,'#3a4c55',5);bao.hop(e[0],CAO+7.74,e[2],.34,.1,.7,'#ffe6b0');qs.push([e[0],CAO+7.6,e[2],6.5,'#ffb45a'])}
  // hai người đứng bên rào: một người giơ dù, một người chỉ tay về phía thành phố
  {const ng=new Khoi(),p=pt(-1.4,BK-.85,CAO),a=duKhach({ao:'#dfe8ee',quan:'#24303e',toc:'#151112'}),b=aoDai('#f2c4d4',false);a.thanh(V(.18,1.3,0),V(.5,1.52,.5),.05,'#dfe8ee',7,.036);a.thanh(V(.5,1.52,.5),V(.68,1.6,.78),.03,'#e3b08a',6,.02);
   b.thanh(V(-.17,1.28,.02),V(-.34,1.3,.22),.042,'#f2c4d4',7,.034);b.thanh(V(-.34,1.3,.22),V(-.36,2.35,.16),.012,'#d8dee2',5);const o=new T.SphereGeometry(.78,20,6,0,PI*2,0,PI*.36);b.them(o,v=>{const g=floor((atan2(v.z-.16,v.x+.36)+PI)/(PI/4));return mau(g%2?'#e84a5f':'#ffe3d8')},M(-.36,1.72,.16,-.16,0,.1));
   const h=PI+.02;ng.gop(a,M(p[0]+.42,CAO,p[2],0,h+.12,0,1.08));ng.gop(b,M(p[0]-.36,CAO,p[2]+.05,0,h-.1,0,1.04));ng.nuong(dl);sc.add(ten(ng.luoi(mo({side:HAI_MAT,emissive:'#17191c'},{ld:1})),'doi'))}
  // xe máy dựng bên đường
  {const k=new Khoi(),p=pt(-1.17,BK-1.6,CAO);for(const z of[-.6,.62])k.them(new T.TorusGeometry(.26,.07,7,16),'#14161a',M(0,.32,z,0,PI/2,0));k.hop(0,.62,-.3,.26,.24,.86,'#2f9fae');k.hop(0,.5,.12,.22,.14,.5,'#1c2a30');k.hop(0,.78,-.25,.24,.1,.8,'#15181c');k.thanh(V(0,.34,.64),V(0,1.02,.4),.06,'#2f9fae',6);k.hop(0,.8,.5,.26,.36,.1,'#37b2c2');k.thanh(V(-.32,1.04,.38),V(.32,1.04,.38),.022,'#2a2a30',5);for(const s of[-1,1]){k.thanh(V(s*.3,1.04,.38),V(s*.34,1.24,.36),.012,'#2a2a30',4);k.hop(s*.35,1.28,.36,.13,.09,.02,'#8fb4c0')}k.them(new T.SphereGeometry(.13,10,7),'#f4efe4',M(-.1,.98,-.1,0,0,0,1,.9,1.1));k.thanh(V(.1,.4,0),V(.3,0,.05),.02,'#6a7a80',4);const m=M(p[0],p[1],p[2],0,-1.17+PI*.5+.5,0,1.1);const g=new Khoi();g.gop(k,m);sc.add(g.luoi(bong({specular:'#9fc4d0',shininess:50})))}
  // bụi cây, cỏ lau, tảng đá sau rào; tán cây hai bên đóng khung
  {const k=new Khoi(),l=layLa(k),c=[],h=[],u=[];for(let i=0;i<(nhe?900:2300);i++){const a=mix(-PI-.1,.1,R()),r=BK+1+pow(R(),1.6)*15,p=pt(a,r,0),v=R();(v<.7?c:v<.8?h:u).push([p[0],caoN(p[0],p[2])-.1,p[2],v<.7?.5+R()*.6:v<.8?.4+R()*.4:.8+R()*.7])}
   for(let i=0;i<(nhe?400:1000);i++){const a=mix(-PI,0,R()),r=BK-10.2-pow(R(),1.3)*12,p=pt(a,r,0);c.push([p[0],caoN(p[0],p[2])-.06,p[2],.22+R()*.3])}
   bui(l,c,R,'#24452a','#6f7f3a');bui(l,h,R,'#c86a9a','#ffd8a0',O.HOA,.05);bui(l,u,R,'#5a6448','#c8c490',O.LAU,.14);
   for(const[a,r,s]of[[-2.62,1.5,1.1],[-2.1,1.8,.8],[-.92,1.4,.9],[-.5,1.6,1.2]]){const p=pt(a,BK+r,0);k.them(tangDa(s,a,3),loang('#6f7a78',.18,.8,'#3d4a38'),M(p[0],caoN(p[0],p[2])+.1,p[2],.2,a*3,0))}
   for(let i=0;i<(nhe?16:30);i++){const s=i%2?-1:1,a=-PI/2+s*(.42+R()*.95),r=BK+2.2+R()*6,p=pt(a,r,0),z=.7+R()*.9;bong_(k,p[0],caoN(p[0],p[2])+z*.5,p[2],z,{R,t1:mau('#1d3b26'),t2:mau(a>-1?'#8f8f3a':'#4f6a38'),sl:nhe?9:14,co:.7,tho:1,...(R()<.25?{hoa:'#ff6ab0',hoa2:'#ffc0dc',tyHoa:.4}:{})})}
   sc.add(k.luoi(mo({},{c:'da'}),{la:{xuyen:.5}}))}
  {const g=[[],[]];for(const[a,r,s]of[[-2.75,4.6,1.25],[-2.95,3.6,1.5],[-2.5,9,1.05],[-3.15,3.4,1.7],[-.16,3.6,1.5],[-.36,5.6,1.2],[.06,3.4,1.75],[-.62,9.5,1],[-.05,8,1.4]]){const p=pt(a,BK+r,0);g[s>1.3?1:0].push(M(p[0],caoN(p[0],p[2])-.5,p[2],0,a*7,0,s))}
   // rừng phủ sườn núi phía dưới rào
   const rg=[];for(let i=0;i<(nhe?170:420);i++){const a=mix(-PI-.2,.2,R()),r=BK+13+pow(R(),1.2)*150,p=pt(a,r,0),y=caoN(p[0],p[2]);if(y>2&&(abs(a+PI/2)>.75||r>BK+40))rg.push(M(p[0],y-1.6,p[2],0,R()*6,0,.8+R()*.8))}
   [['#1d3f2a','#7d8a3c'],['#234a2c','#a0963e']].forEach(([a,b],i)=>{const o=new Khoi();cay(o,0,0,0,5.4,3,{la:a,la2:b,R:ngau(83+i),n:6,sl:nhe?14:22,co:.95});rai(sc,o,g[i])});const o=new Khoi();cay(o,0,0,0,5,3.3,{la:'#12301f',la2:'#35562f',R:ngau(91),n:3,sl:8,co:1.3,xa:1});rai(sc,o,rg,{bong:false,lop:1})}
  duong.nuong(dl);rao.nuong(dl);sc.add(duong.luoi(mo({side:HAI_MAT,emissive:'#04080b'},{c:'da',ld:1})),rao.luoi(bong({side:HAI_MAT,specular:'#7fb0c4',shininess:40},{ld:1})),bao.luoi(sang({side:HAI_MAT},{sang:.95}),{bong:false,nhan:false}),cot.luoi(mo()),quang(qs.filter(p=>p[1]>CAO-1&&p[2]>-60),{k:.5}));
  // hoa đăng: mỗi từ đã thuộc thắp một ngọn, xếp dọc chân rào rồi lan ra lề cỏ
  const vt=[],L=ngau(6);for(let i=0;i<60;i++){const h=i%3,a=-PI/2+(i%2?1:-1)*(.05+(i>>1)/30*.98)+(L()-.5)*.02,r=h==0?BK-.5:h==1?BK-.75-L()*.3:BK-10.4-L()*1.2,p=pt(a,r,0);vt.push(V(p[0],(h<2?CAO:caoN(p[0],p[2]))+.03,p[2]))}sc.add(hoaDang(vt,.36,false));
  return{sc,mt,khung:{cam:{o:[1,CAO+6.3,20],n:[-1,CAO+.8,-60],f:38},doc:{o:[2,CAO+6.6,22],n:[6,CAO-1,-60],f:58},ga:[-.12,-.02],gd:.05,lech:.12,thap:CAO+3,gan:2.5}}}

function dongSonTra(tim){const tau=[0,1,2,3,4,5,6].map(i=>tim('tau'+i)),mb=tim('maybay'),xq=tim('xeq'),phao=tim('phao'),n=xq?xq.geometry.attributes.position.count:0,R=ngau(5);
  // xe chạy: trên bốn cầu, dọc sông và đại lộ
  const T_=[...CAU.map((z,i)=>{const x=song(z),L=nua(z)+[62,42,54,48][i];return[x-L,i?14:18,z+3,x+L,i?14:18,z+3]}),[70,5,-1290,700,5,-1560],[-190,5,-1300,-600,5,-1324],[-150,5,-760,-300,5,-1700],[240,5,-960,480,5,-1660]],xe=Array.from({length:n},(_,i)=>{const l=T_[(i>>1)%T_.length];return{l,u:R(),s:i%2?1:-1,v:(9+R()*7)/hypot(l[3]-l[0],l[5]-l[2])}});
  return{vui(){phao?.no()},chay(t,dt){tau.forEach((g,i)=>{if(!g)return;const g0=g.userData.g??=g.position.clone();g.position.y=sin(t*.7+i)*.3;g.rotation.z=sin(t*.5+i*2)*.04;g.position.x=g0.x+sin(t*.02+i)*5});
    if(mb){const[p,u]=mayBay(t),a=mb.geometry.attributes.position,b=t*1.3%1<.16;a.setXYZ(0,p.x,p.y,p.z);a.setXYZ(1,p.x+9,b?p.y:-900,p.z);a.setXYZ(2,p.x-9,b?p.y:-900,p.z);a.needsUpdate=true;mb.visible=u<.97}
    if(xq){const a=xq.geometry.attributes.position;xe.forEach((e,i)=>{e.u+=e.s*e.v*dt;if(e.u>1)e.u-=1;if(e.u<0)e.u+=1;const l=e.l;a.setXYZ(i,mix(l[0],l[3],e.u),mix(l[1],l[4],e.u),mix(l[2],l[5],e.u)+e.s*2)});a.needsUpdate=true}}}}
export const DONG={sonTra:dongSonTra};
