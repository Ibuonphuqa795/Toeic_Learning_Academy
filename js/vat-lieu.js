// Vật liệu, shader và các vật thể đặc biệt. Chỉ chạy ở luồng chính, nơi có GPU.
// Mọi shader đều xuất màu sRGB vào ảnh nửa thực (có thể sáng quá 1), hau-ky.js lo phần còn lại.
import {T,PI,sin,cos,max,min,floor,hypot,V,M,Ms,MM,srgb,mau,mix,Khoi,ngau,O,tron2,clamp,MEO} from './nen3d.js';
export const U={t:{value:0},sun:{value:V(0,.2,-1).normalize()},fa:{value:V(.8,.8,.8)},fb:{value:V(1,.9,.7)},fd:{value:.002},fh:{value:0},fy:{value:0},gio:{value:1},den:{value:1},n3:{value:null}};
export const NOISE=`float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}
float vk(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=i.xy+i.z*vec2(37.,17.),b=a+vec2(37.,17.);vec2 e=vec2(1.,0.);return mix(mix(mix(h21(a),h21(a+e),f.x),mix(h21(a+e.yx),h21(a+e.xx),f.x),f.y),mix(mix(h21(b),h21(b+e),f.x),mix(h21(b+e.yx),h21(b+e.xx),f.x),f.y),f.z);}
float fb3(vec2 p){return vn(p)*.55+vn(p*2.1+5.)*.3+vn(p*4.3+9.)*.15;}`;
const KHAI=`varying vec3 vWs;uniform vec3 uSun,uFa,uFb;uniform float uFd,uFh,uFy,uT,uDen;`;
const SUONG=`vec3 dS=vWs-cameraPosition;float lS=length(dS);vec3 vS=dS/lS;float fS=1.-exp(-pow(lS*uFd,1.35));
fS=clamp(fS+(1.-fS)*uFh*exp(-max(vWs.y-uFy,0.)*.09)*max(smoothstep(20.,160.,lS),step(uFy,-1.)),0.,1.);
vec3 cS=mix(uFa,uFb,pow(max(dot(vS,uSun),0.),3.));`;
const RAS=`vec3 kx=max(gl_FragColor.rgb,0.);gl_FragColor.rgb=mix(pow(kx,vec3(.41666))*1.055-.055,kx*12.92,vec3(lessThanEqual(kx,vec3(.0031308))));`;
/* ---------- khối nhiễu ----------
   Một khối 64×64×64 lặp được, vẽ một lần trên card lúc mở máy, mất vài phần nghìn giây. Mọi bề mặt và mây tra từ đây thay vì tự tính nhiễu,
   vừa nhẹ hơn vừa mịn hơn, và ở xa thì tự mờ dần nên không lấm tấm.
   r: Perlin pha Worley (hình khối của mây), g: Worley nhiều lớp (múi mây, tán rừng, kẽ đá), b: hạt mịn, a: nhiễu trơn nhiều lớp */
export async function nuongNhieu(r){if(U.n3.value)return;const N=64,L=T.RepeatWrapping,rt=new T.WebGL3DRenderTarget(N,N,N,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,wrapS:L,wrapT:L,wrapR:L}),m=matNhieu(),sc=new T.Scene(),cn=new T.OrthographicCamera(-1,1,1,-1,0,1);
  sc.add(new T.Mesh(new T.PlaneGeometry(2,2),m));r.setRenderTarget(rt,0);const hd=r.compileAsync(sc,cn);r.setRenderTarget(null);await hd;const cu=r.getRenderTarget(),nu=r.shadowMap.needsUpdate;r.shadowMap.needsUpdate=false;for(let i=0;i<N;i++){m.uniforms.z.value=(i+.5)/N;rt.texture.generateMipmaps=i==N-1;r.setRenderTarget(rt,i);r.render(sc,cn)}r.setRenderTarget(cu);r.shadowMap.needsUpdate=nu;m.dispose();U.n3.value=rt.texture}
const matNhieu=()=>new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{z:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform float z;
  uvec3 bam(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
  vec3 h3(vec3 p,float n){return vec3(bam(uvec3(mod(p,n)+n*11.)))/4294967295.;}
  float pe(vec3 x,float n){x*=n;vec3 i=floor(x),f=fract(x),w=f*f*f*(f*(f*6.-15.)+10.);float s=0.;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,k>>2);vec3 q=mix(1.-w,w,o);s+=dot(h3(i+o,n)*2.-1.,f-o)*q.x*q.y*q.z;}return s;}
  float wo(vec3 x,float n){x*=n;vec3 i=floor(x),f=fract(x);float d=1.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){vec3 o=vec3(a,b,c),r=o+h3(i+o,n)-f;d=min(d,dot(r,r));}return 1.-sqrt(d);}
  float gt(vec3 x,float n){x*=n;vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);float s=0.;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,k>>2);vec3 q=mix(1.-f,f,o);s+=h3(i+o,n).x*q.x*q.y*q.z;}return s;}
  void main(){vec3 p=vec3(u,z);float a=pe(p,4.)+pe(p,8.)*.5+pe(p,16.)*.25,a2=pe(p+.37,4.)+pe(p+.37,8.)*.5+pe(p+.37,16.)*.25;float w=wo(p,4.)*.625+wo(p,8.)*.25+wo(p,16.)*.125,g=wo(p,8.)*.625+wo(p,16.)*.25+wo(p,32.)*.125;
  float pf=clamp(a*.62+.5,0.,1.);gl_FragColor=vec4(clamp(w+(1.-w)*(pf-.36)/.9,0.,1.),g,gt(p,32.)*.7+gt(p+.5,16.)*.3,clamp(a2*.62+.5,0.,1.));}`});
/* ---------- họa tiết bề mặt, tính theo tọa độ thế giới ----------
   Mỗi họa tiết tô màu, đồng thời để lại hX (độ cao bề mặt, tính bằng mét) và gB (độ bóng 0..1); hai số này cho ra kẽ gạch chìm, thớ gỗ nổi và vệt nắng trên ngói */
const KHOI=`uniform highp sampler3D tN;float hX=0.,gB=.06;float A3(vec3 p){return texture(tN,p*.25).a;}float B3(vec3 p){return texture(tN,p*.03125).b;}float W3(vec3 p){return texture(tN,p*.125).g;}`;
const GAN='float gX=smoothstep(130.,25.,distance(vWs,cameraPosition));vec2 qU=abs(vNw.y)>.7?vWs.xz:vec2(abs(vNw.x)>.6?vWs.z:vWs.x,vWs.y);';
const HT={
  co:`${GAN}float q1=A3(vWs*vec3(.42,.2,.42)),q2=B3(vWs*5.3),q3=A3(vWs*.13+3.);diffuseColor.rgb*=.66+.5*q1+(.42*q2-.12)*gX;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.3,1.14,.66),smoothstep(.5,.78,q3)*.55);hX=q2*.06;gB=.03;`,
  da:`${GAN}float q1=A3(vWs*.8),q2=B3(vWs*7.),q3=W3(vWs*.55+q1*.6),nu=smoothstep(.42,.3,q3)*gX;diffuseColor.rgb*=(.66+.5*q1+(.3*q2-.1)*gX)*(1.-.3*nu);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.84,.5),smoothstep(.52,.74,A3(vWs*.33+7.))*smoothstep(-.2,.7,vNw.y)*.5);hX=q1*.07+q2*.012-nu*.03;gB=.12+.1*q2;`,
  gach:`${GAN}vec2 bq=qU/vec2(.46,.2);float hg=floor(bq.y);bq.x+=mod(hg,2.)*.5;vec2 fb=fract(bq);vec2 wq=fwidth(qU/vec2(.46,.2));float moG=1.-smoothstep(.12,.5,max(wq.x,wq.y)),ma=mix(.8,1.-(1.-smoothstep(.0,max(.07,wq.x*1.4),min(fb.x,1.-fb.x))*smoothstep(.0,max(.13,wq.y*1.4),min(fb.y,1.-fb.y)))*mix(1.,min(1.,.09/max(wq.x,.09)),.6),moG);float rb=mix(.5,h21(vec2(floor(bq.x),hg)),moG);float q1=A3(vWs*.5+7.),q2=B3(vWs*9.);diffuseColor.rgb*=(.74+.42*q1)*mix(1.,mix(.72,.86+.26*rb,ma)*(.9+.2*q2),gX);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.095,.05),smoothstep(.55,.82,A3(vWs*vec3(.6,.22,.6)+1.))*.5);hX=(ma*.014+rb*.005)*(1.-smoothstep(.05,.16,max(wq.x,wq.y)))+q2*.006*moG;gB=.1;`,
  vua:`${GAN}float q1=A3(vWs*vec3(1.1,.32,1.1)),q2=A3(vWs*2.7+4.),q3=B3(vWs*11.);diffuseColor.rgb*=.7+.36*q1+.2*q2+(.08*q3-.04)*gX;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.42,.4,.36),smoothstep(.56,.8,A3(vWs*vec3(2.3,.5,2.3)+9.))*.75);hX=q2*.012+q3*.004;gB=.05;`,
  go:`${GAN}float q1=B3(vec3(qU.x*17.,qU.y*1.3,floor(vNw.x*3.+.5)*3.)),q2=A3(vWs*.9);diffuseColor.rgb*=.68+.3*q2+.34*q1*gX;hX=q1*.006;gB=.26;`,
  vay:`vec2 pv=vWs.xy*vec2(1.7,2.1);float hg=floor(pv.y);pv.x+=mod(hg,2.)*.5;vec2 fv=fract(pv)-vec2(.5,.08);float dv=length(fv*vec2(1.,.86));diffuseColor.rgb*=.62+.62*smoothstep(.62,.2,dv)*(.75+.25*sin(vWs.x*.2+uT*1.4));gB=.6;`,
  ngoi:`${GAN}float q1=A3(vWs*.8),q2=B3(vWs*6.);diffuseColor.rgb*=.72+.42*q1+.18*q2*gX;hX=q2*.012;gB=.42;`,
  tay:`${GAN}float a1=vk(vWs*.34+3.)*.6+vk(vWs*.83+9.)*.4,a2=vk(vWs*1.9+7.)*.6+vk(vWs*4.3)*.4,a3=B3(vWs*7.);float dm=a1*.6+a2*.34+a3*.06;float re=smoothstep(.535,.565,dm),vi=smoothstep(.49,.535,dm)*(1.-re);
    vec3 sg=mix(vec3(.55,.60,.64),vec3(.95,.94,.90),smoothstep(.28,.66,vk(vWs*.62+20.)*.6+a2*.4));vec3 rt=mix(vec3(.25,.23,.18),vec3(.42,.40,.27),vk(vWs*2.7+1.));float nu=smoothstep(.02,.0,abs(vk(vWs*.55+a2*.5+11.)-.5))*gX;
    diffuseColor.rgb*=mix(mix(sg,vec3(.60,.52,.40),vi*.6),rt,re*.8)*(1.-nu*.4)*(.9+.2*a3);hX=a2*.05+a3*.01-nu*.04+re*.02;gB=.08;`,
  lat:`${GAN}vec2 bq=vWs.xz/.62;vec2 fb=fract(bq);vec2 wq=fwidth(bq),kq=min(fb,1.-fb);float wm=max(wq.x,wq.y),moG=1.-smoothstep(.12,.5,wm);vec2 nq=(1.-smoothstep(vec2(0.),max(vec2(.05),wq*1.4),kq))*min(vec2(1.),.07/max(wq,vec2(.07)));float ma=mix(.9,1.-max(nq.x,nq.y),moG);float rb=mix(.5,h21(floor(bq)),moG),q1=A3(vWs*.35),q2=B3(vWs*8.),tr=step(.7,abs(vNw.y));diffuseColor.rgb*=(.72+.46*q1)*mix(1.,mix(1.,mix(.7,.86+.24*rb,ma)*(.92+.16*q2),gX),tr);hX=((ma*.01+rb*.004)*tr+q2*.004)*(1.-smoothstep(.02,.08,wm));gB=.2+.16*rb;`,
  // rừng nhìn từ xa: từng tán cây tròn chen nhau, chỗ trũng tối, đỉnh tán bắt nắng. Dùng cho sườn núi quá xa để trồng cây thật
  rung:`float dX=distance(vWs,cameraPosition);vec3 pr=vWs*vec3(.17,.12,.17);float q1=W3(pr),q2=W3(pr*3.1+4.),q3=A3(vWs*.021),q4=A3(vWs*.075+5.);float tX=q1*.68+q2*.32;diffuseColor.rgb*=.34+1.25*smoothstep(.28,.86,tX);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.42,1.2,.62),smoothstep(.45,.75,q4)*.6);diffuseColor.rgb*=.76+.48*q3;hX=(q1*2.6+q2*.7);gB=.02;`,
  // cát: gợn gió, vết chân lấm tấm; chỗ thấp gần mép nước thì ướt, sẫm và bóng (uFy là mực nước)
  cat:`${GAN}float q1=A3(vWs*.24),q2=B3(vWs*6.),q3=A3(vWs*1.9),gs=sin(vWs.x*3.1+vWs.z*1.2+q1*14.)*.5+.5;float uo=smoothstep(.62,.12,vWs.y-uFy+(q1-.5)*.3);diffuseColor.rgb*=(.8+.3*q1+(.16*q2-.08)*gX)*(1.-.42*uo);hX=(gs*.012+q3*.05+q2*.006)*(1.-uo);gB=mix(.03,.62,uo);`,
  // mặt đường nhựa và bê tông
  nhua:`${GAN}float q1=A3(vWs*.31),q2=B3(vWs*13.),q3=W3(vWs*.35),nu=smoothstep(.36,.28,q3)*gX;diffuseColor.rgb*=(.78+.36*q1+(.34*q2-.16)*gX)*(1.-.28*nu);hX=q2*.006-nu*.012;gB=.14+.1*q1;`,
  // tường sơn nhà phố, nhà cao tầng: vệt nước mưa chảy dọc, bụi ở chân
  son:`${GAN}float q1=A3(vWs*vec3(1.6,.12,1.6)),q2=A3(vWs*.6+3.),q3=B3(vWs*9.);diffuseColor.rgb*=(.84+.2*q1+.12*q2)*(1.+(.08*q3-.04)*gX);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.6,.56),smoothstep(.6,.86,q1)*.6);hX=q3*.003;gB=.1;`};
const GO={// gồ ghề: đẩy pháp tuyến theo độ dốc của nhiễu. Hai số: độ mạnh, số gợn mỗi mét
  co:'.8,2.2',da:'.6,2.6',vua:'.26,3.2'};
// pháp tuyến theo độ cao hX, chỉ cần so với điểm ảnh bên cạnh nên rất nhẹ
const NOI=`{vec3 sx=dFdx(vWs),sy=dFdy(vWs),Nw=normalize(vNw)*(gl_FrontFacing?1.:-1.),r1=cross(sy,Nw),r2=cross(Nw,sx);float dt=dot(sx,r1);vec3 gd=sign(dt)*(dFdx(hX)*r1+dFdy(hX)*r2);normal=normalize((viewMatrix*vec4(normalize(max(abs(dt),1e-9)*Nw-gd*KN),0.)).xyz);}`;
// Ánh nắng chiếu thẳng: thêm vệt bóng theo gB; lá thì sáng cả khi nắng xuyên từ mặt sau
const NANG=la=>T.ShaderChunk.lights_lambert_pars_fragment.replace(/float dotNL[^;]*;[\s\S]*?BRDF_Lambert\( material\.diffuseColor \);/,`float nl=dot(geometryNormal,directLight.direction);${la?'vec3 ir=clamp(nl*.8+.2,0.,1.)*directLight.color;reflectedLight.directDiffuse+=(ir+directLight.color*vec3(.9,1.05,.32)*max(-nl,0.)*.5)*BRDF_Lambert(material.diffuseColor);':'vec3 ir=saturate(nl)*directLight.color;reflectedLight.directDiffuse+=ir*BRDF_Lambert(material.diffuseColor);'}
  vec3 hv=normalize(directLight.direction+geometryViewDir);float e=exp2(gB*9.+1.);reflectedLight.directDiffuse+=saturate(nl)*directLight.color*pow(saturate(dot(geometryNormal,hv)),e)*(e+8.)*.0127*(.04+.96*pow(1.-saturate(dot(geometryViewDir,hv)),5.))*min(1.,gB*6.);`);
const noi=s=>{Object.assign(s.uniforms,{uSun:U.sun,uFa:U.fa,uFb:U.fb,uFd:U.fd,uFh:U.fh,uFy:U.fy,uT:U.t,uDen:U.den,uGio:U.gio,tN:U.n3})};
// Xương của mèo: xg = (mức theo đầu, vị trí dọc đuôi 0..1 hoặc -1 nếu là mắt, chân trước, chân sau). Tính ngay trên card nên lưới không phải nạp lại
const XUONG_MEO=`attribute vec4 xg;uniform vec4 uMa,uMb,uMc,uMk;uniform vec3 uMo,uMg,uMt;uniform mat3 uMm;uniform float uMs;
vec3 xM(vec3 v,vec3 a){float c=cos(a.z),s=sin(a.z);v.xy=mat2(c,s,-s,c)*v.xy;c=cos(a.y);s=sin(a.y);v.yz=mat2(c,s,-s,c)*v.yz;c=cos(a.x);s=sin(a.x);v.xz=mat2(c,-s,s,c)*v.xz;return v;}
void meoD(inout vec3 p,inout vec3 n){float w=xg.x;mat3 mT=transpose(uMm);
  if(w>.5){vec3 q=mT*(p-uMo)/uMs;if(xg.y<-.5)q.y=mix(q.y,-.0015,uMa.w);else{float e=smoothstep(.034,.075,q.y)*step(.010,abs(q.x)),k=q.x>0.?uMc.w:uMb.w;q.x+=sign(q.x)*e*k*.016;q.z-=e*abs(k)*.014;q.y-=e*abs(k)*.007;}p=uMo+uMm*q*uMs;}
  float cao=smoothstep(.03,.19,p.y);p.x*=1.+uMb.x*.026*(1.-w)*cao;p.y+=uMb.x*.0034*cao;
  float ch=xg.z+xg.w;if(uMc.y>.001){p.y+=uMc.y*.0045*cos(uMc.x*12.566)*cao;
    if(ch>.01){float tr=step(xg.w,xg.z),h=mix(uMk.w,uMk.z,tr),f=fract(uMc.x+(p.x>0.?0.:.5)+tr*.25),u=clamp((f-.62)/.38,0.,1.),dz=f<.62?1.-f/.31:-cos(u*3.1416),len=f<.62?0.:sin(u*3.1416),k=clamp((h-p.y)/h,0.,1.);
      p.z+=dz*.066*k*ch*uMc.y+len*sin(k*3.1416)*mix(.022,.030,tr)*uMc.y*ch;p.y+=len*.034*smoothstep(.25,.9,k)*ch*uMc.y;}}
  if(xg.y>0.){float t=clamp((xg.y-uMk.x)/(1.-uMk.x),0.,1.);
    if(uMk.y<.5){float g=uMb.y*smoothstep(0.,1.,t);vec3 d=p-uMt;float s0=sin(uMb.z-t*1.6);p=uMt+xM(d,vec3(g*.26*s0,0.,0.));p.y+=g*length(d)*(.30+.30*s0)*t;}
    else{float s0=sin(uMb.z-t*2.1),g=uMb.y*t;vec3 a=vec3(0.,g*.35*cos(uMb.z*.6-t*1.5),g*s0);p=uMt+xM(p-uMt,a);n=xM(n,a);}}
  if(w>.003){vec3 a=uMa.xyz*w;p=uMg+uMm*xM(mT*(p-uMg),a);n=uMm*xM(mT*n,a);}}
`;
// Người ở bãi biển: mọi cử động tính trên card từ thời gian, không nạp lại số liệu nào mỗi khung hình.
// ik = (kiểu, lệch pha 0..1, bán kính lượn, độ sâu), bp = phần thân: 0 mình, ±1 tay, ±2 chân, 5 ngực thở, 6 bàn chân, 7 tay quạt; với giọt nước thì bp là số thứ tự 0..1
// kiểu: 1 bơi sải, 2 nhún theo sóng, 3 té nước, 4 thả phao, 5 trẻ con chạy ở mép nước, 6 đứng chơi, 7 nằm phơi nắng, 8 giọt nước
const TAM=`attribute vec4 ik;attribute float bp;
void xoay(inout vec2 v,float a){float c=cos(a),s=sin(a);v=vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
void tamBien(inout vec3 p,inout vec3 n){float k=ik.x,h=ik.y,q=h*6.2832,sd=sign(bp),b=abs(bp),dir=fract(h*7.3)<.5?-1.:1.,nh=.85+.3*fract(h*13.7);
  float ph=fract(ik.w*1.05+uT*.26+h*.12),J=pow(max(0.,cos(ph*6.2832)),4.);// sóng tới: trùng nhịp sóng vỡ của mặt nước
  if(k<.5)return;
  if(k>7.5){// giọt nước bắn lên rồi rơi
    float loai=k-8.,r1=fract(bp*37.7+h),r2=fract(bp*91.3+h*3.),t,a=r2*6.2832,co=1.;vec3 g,v;
    if(loai<1.5){float A=uT*.75*nh/ik.z*dir+q;t=fract(uT*1.9*nh+r1);g=vec3(ik.z*.45*cos(A),0.,ik.z*sin(A))-normalize(vec3(-.45*sin(A),0.,cos(A)))*dir*.95;v=vec3(cos(a)*.5,1.+r1*.9,sin(a)*.5);t*=.42;co=1.-t*2.2;}
    else if(loai<2.5){t=(ph-.17)*3.85-r1*.12;co=step(0.,t)*step(t,.75);g=vec3(0.,ik.w,0.);v=vec3(cos(a),0.,sin(a))*(.6+r1)+vec3(0.,1.4+r2*1.3,0.);}
    else{float s=fract(uT*.8*nh+h);t=(s-.14)/.8/nh-r1*.1;co=step(0.,t)*step(t,.8);float g0=(r2-.5)*.9;g=vec3(g0*.4,ik.w+.1,.5);v=vec3(g0*1.6,1.7+r1*1.5,1.5+fract(bp*17.)*1.7);}
    p=g+v*t-vec3(0.,4.9*t*t,0.)+p*max(co,0.);n=vec3(0.,1.,0.);return;}
  if(k>6.5){// nằm: ngực phập phồng, bàn chân đung đưa, tay quạt nón
    float th=sin(uT*1.25*nh+q);if(b>4.5&&b<5.5)p+=n*.011*(th*.5+.5);if(b>5.5&&b<6.5){float m=smoothstep(-.35,.5,sin(uT*.31+q*3.));p.x+=sin(uT*2.1+q)*.05*m;p.y+=sin(uT*2.1+q+1.)*.018*m;}
    if(b>6.5)p.z+=sin(uT*5.2+q)*.09*smoothstep(-.2,.4,sin(uT*.23+q));return;}
  float a=0.,ro=0.,ch=0.,yaw=0.,cui=0.,len=0.;vec3 di=vec3(0.);
  if(k<1.5){float w=uT*3.1*nh+q;a=-(w+(sd>0.?0.:3.1416));ro=.12;ch=sin(uT*9.*nh+(sd>0.?0.:3.1416))*.24;yaw=0.;float A=uT*.75*nh/ik.z*dir+q;vec2 t=vec2(-.45*sin(A),cos(A))*dir;
    di=vec3(ik.z*.45*cos(A),.05+sin(uT*1.6+q)*.05,ik.z*sin(A));cui=1.5;len=sin(w)*.38;yaw=atan(t.x,t.y);}
  else if(k<2.5){a=.35+sin(uT*2.3*nh+q+sd*.8)*.45*(1.-J);ro=mix(.45+.2*sin(uT*1.7+q),2.45,J);ch=sin(uT*2.6+q+sd*1.57)*.22;yaw=sin(uT*.33*nh+q)*.9;cui=-.1*J+.06*sin(uT*.9+q);di=vec3(sin(uT*.47+q)*.25,J*.34+.05*sin(uT*1.63+q),cos(uT*.39+q)*.3-J*.12);}
  else if(k<3.5){float s=fract(uT*.8*nh+h),v=smoothstep(0.,.2,s)*(1.-smoothstep(.35,.95,s));a=.25+1.55*v;ro=.1-.25*v;ch=sin(uT*1.1+q+sd)*.12;yaw=sin(uT*.5+q)*.3;cui=.17-.2*v;di=vec3(sin(uT*.6+q)*.15,.1*v,0.);}
  else if(k<4.5){a=.9+.5*sin(uT*1.5*nh+q+(sd>0.?0.:2.2));ro=.8;ch=sin(uT*3.+sd*1.57+q)*.3;yaw=uT*.12*dir+q;di=vec3(ik.z*cos(uT*.09*dir+q),.03+.09*sin(uT*1.63+ik.w*1.05*6.2832),ik.z*sin(uT*.09*dir+q));cui=.06*sin(uT*1.63+q);len=.07*sin(uT*1.3+q*2.);}
  else if(k<5.5){float w=uT*8.*nh+q;a=-sin(w)*sd*.95;ro=.25;ch=sin(w)*sd*.8;float A=uT*2.1*nh/ik.z*dir+q;vec2 t=vec2(-.12*sin(A),cos(A))*dir;di=vec3(ik.z*.12*cos(A),abs(cos(w))*.07,ik.z*sin(A));yaw=atan(t.x,t.y);cui=.16;}
  else{float v=smoothstep(.72,.9,sin(uT*.29*nh+q*2.))*step(0.,sd)*step(.45,fract(h*5.1));a=sin(uT*.8+q+sd)*.08;ro=.06+v*(2.45+.28*sin(uT*7.));ch=0.;yaw=sin(uT*.21*nh+q)*.55;cui=.02*sin(uT*.7+q);len=.025*sin(uT*.53+q);}
  bool pa=k>3.5&&k<4.5;if(pa)p.y+=1.02;// người trong phao đã hạ xuống sẵn
  if(b>.5&&b<1.5){vec3 o=vec3(sd*.17,1.32,0.);p-=o;p.yz=vec2(p.y*cos(a)+p.z*sin(a),-p.y*sin(a)+p.z*cos(a));xoay(p.xy,sd*ro);p+=o;n.yz=vec2(n.y*cos(a)+n.z*sin(a),-n.y*sin(a)+n.z*cos(a));xoay(n.xy,sd*ro);}
  if(b>1.5&&b<2.5){float y=p.y-.84;p.z=p.z*cos(ch)-y*sin(ch);p.y=.84+y*cos(ch);}
  if(pa)p.y-=1.02;
  if(k<1.5){xoay(p.xz,len);xoay(n.xz,len);p.y-=1.12;}else xoay(p.xy,len);
  {float c=cos(cui),s=sin(cui);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
  {float c=cos(yaw),s=sin(yaw);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);}
  p+=di;}
`;
// Xe đạp: bánh lăn đúng bằng quãng đường xe đi, chân gập theo bàn đạp. Xe rải nhiều chiếc thì lấy quãng đường từ chỗ đang đứng, xe lẻ thì từ vận tốc VAN
const XE_DAP=`attribute float xd;
void xeD(inout vec3 p,inout vec3 n){float k=floor(xd+.001);if(k<.5)return;
  #ifdef USE_INSTANCING
  float s=dot(instanceMatrix[3].xyz,normalize(instanceMatrix[2].xyz));
  #else
  float s=uT*VAN;
  #endif
  float f=s/.32,q=mod(f/2.3+fract(xd)*6.2832,6.2832);f=mod(f,6.2832);
  if(k<2.5){float z0=k<1.5?-.52:.52,c=cos(f),d=sin(f);vec2 a=vec2(p.y-.34,p.z-z0);p.yz=vec2(a.x*c-a.y*d+.34,a.y*c+a.x*d+z0);n.yz=vec2(n.y*c-n.z*d,n.z*c+n.y*d);return;}
  if(k>9.5){float m=clamp((.9-p.y)*2.,0.,1.);p.x+=sin(uT*5.3+p.z*4.+fract(xd)*9.)*.05*m;p.y+=sin(uT*4.1+p.x*6.)*.035*m;return;}
  if(k>8.5){float c=cos(q),d=sin(q);p.yz=vec2(p.y*c-p.z*d+.36,p.z*c+p.y*d);return;}
  bool ph=k==5.||k==6.||k==8.;float e=ph?-1.:1.;vec2 ban=vec2(.36,0.)+e*.15*vec2(cos(q),sin(q)),co=ban+vec2(.045,-.02);
  if(k>6.5){p.yz+=ban+vec2(.03,0.);return;}
  vec2 h=vec2(.97,-.17),v=co-h;float L=length(v);v/=L;vec2 g=vec2(v.y,-v.x);vec2 goi=h+v*L*.5+g*sqrt(max(.0,.1764-L*L*.25));
  bool dui=k==3.||k==5.;vec2 tu=dui?h:goi,x=normalize((dui?goi:co)-tu),y=vec2(-x.y,x.x);
  p.yz=tu+x*p.y+y*p.z;n.yz=x*n.y+y*n.z;}
`;
function va(mat,ct,loai){const la=loai=='la',nen=loai=='sang',ho=!nen;
  mat.onBeforeCompile=s=>{noi(s);if(la)s.uniforms.tLa={value:veLa()};
    const me=ct.meo;if(me){const k=MEO[me.i],v3=a=>({value:V(...a)});Object.assign(s.uniforms,{uMa:k.a,uMb:k.b,uMc:k.c,uMo:v3(me.o),uMg:v3(me.g),uMt:v3(me.t),uMk:{value:new T.Vector4(...me.k)},uMs:{value:me.s},uMm:{value:new T.Matrix3().fromArray(me.m)}})}
    let v=s.vertexShader,f=s.fragmentShader;
    v=`varying vec3 vWs;uniform float uT,uGio;${ho?'varying vec3 vNw;':''}${la?'attribute vec2 uvl;attribute vec3 g;varying vec2 vUl;':''}${ct.ld?'attribute vec4 ld;varying vec3 vLd;':''}\n`+v
      .replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb*=vColor.rgb;'+(ct.ld?'vLd=ld.rgb*ld.rgb*4.;':''))
      .replace('#include <fog_vertex>','vWs=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz+cameraPosition;'+(ho?'vNw=(vec4(transformedNormal,0.)*viewMatrix).xyz;':''));
    if(me)v=XUONG_MEO+v.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 pMeo=position;meoD(pMeo,objectNormal);').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=pMeo;');
    if(ct.tam)v=v.replace('void main() {',TAM+'void main() {').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 pTam=position;tamBien(pTam,objectNormal);').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=pTam;');
    // người bước đi: bc = (pha bước, mức đi 0..1). Chân và tà áo đánh ngược hai bên, tay vung đối chân; đứng yên thì chỉ thở nhẹ
    if(ct.di)v='attribute vec2 bc;\n'+v.replace('#include <begin_vertex>',`#include <begin_vertex>
      {float y0=position.y,sd=clamp(position.x*15.,-1.,1.),cn=1.-smoothstep(.5,.96,y0),nh=sin(bc.x);
      transformed.z+=nh*sd*bc.y*.36*(.98-y0)*cn;transformed.y+=max(0.,cos(bc.x)*sd)*bc.y*.09*(1.-smoothstep(.05,.5,y0));
      float tay=smoothstep(.155,.2,abs(position.x))*smoothstep(.7,.8,y0)*(1.-smoothstep(1.2,1.34,y0));transformed.z-=nh*sign(position.x)*bc.y*.42*(1.34-y0)*tay;
      transformed.y+=(abs(cos(bc.x))-.6)*.03*bc.y;transformed.x+=nh*.014*bc.y*y0;transformed.z+=.03*bc.y*y0*y0*.5+(1.-bc.y)*sin(uT*.9+bc.x*3.)*.008*y0;}`);
    if(ct.xe)v=v.replace('void main() {',XE_DAP.replace('VAN',ct.xe.toFixed(3))+'void main() {').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 pXe=position;xeD(pXe,objectNormal);').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=pXe;');
    if(ct.v)v=v.replace('#include <begin_vertex>','#include <begin_vertex>\n'+ct.v);
    if(la)v=v.replace('#include <defaultnormal_vertex>',`#include <defaultnormal_vertex>
      float cG=max(length(g.xy),1e-4);vec2 hG=g.xy/cG;if(cG>.001)transformedNormal=normalize(normalize(transformedNormal)+vec3(hG*.62,0.));vColor.rgb*=1.+hG.y*.24;`).replace('#include <project_vertex>',`vUl=uvl;vec4 mvPosition=vec4(transformed,1.);float sI=1.;
      #ifdef USE_INSTANCING
      mvPosition=instanceMatrix*mvPosition;sI=length(instanceMatrix[1].xyz);
      #endif
      vec4 wP=modelMatrix*mvPosition;float gi=sin(uT*1.15+wP.x*.31+wP.z*.23)*.6+sin(uT*2.7+wP.x*.9+wP.y*1.3)*.3;wP.xz+=vec2(1.,.55)*gi*g.z*uGio*sI;
      float qx=sin(uT*1.9+wP.x*2.1+wP.y*1.7)*.1*uGio;mvPosition=viewMatrix*wP;mvPosition.xy+=(g.xy+vec2(-g.y,g.x)*qx)*sI;gl_Position=projectionMatrix*mvPosition;`);
    f=KHAI+(ho?'varying vec3 vNw;'+KHOI:'')+(la?'uniform sampler2D tLa;varying vec2 vUl;':'')+(ct.ld?'varying vec3 vLd;':'')+NOISE+'\n'+f;
    if(la)f=f.replace('#include <color_fragment>',`#include <color_fragment>
      vec4 tl=texture2D(tLa,vUl);vec2 dU=fwidth(vUl)*${1024*NET.la}.;float lo=max(0.,log2(max(dU.x,dU.y)));vec3 tc=tl.rgb/max(tl.a,.02);diffuseColor.rgb*=tc.r*mix(vec3(1.),mix(vec3(.74,.93,1.16),vec3(1.16,1.05,.74),smoothstep(.3,.95,tc.r)),step(max(diffuseColor.r*.98,diffuseColor.b),diffuseColor.g));gB=.3;diffuseColor.a=tl.a*(1.+min(lo,3.)*.2);`)
      .replace('#include <normal_fragment_begin>',`float faceDirection=1.;vec2 dX=normalize(vec2(dFdx(vUl.x),dFdy(vUl.x))+1e-7),dY=normalize(vec2(dFdx(vUl.y),dFdy(vUl.y))+1e-7);vec2 nL=(tc.gb*2.-1.)*${(ct.lat??1).toFixed(2)};vec3 normal=normalize(normalize(vNormal)+vec3(dX*nL.x+dY*nL.y,0.)*exp(-lo*.5));vec3 nonPerturbedNormal=normal;`)
      .replace('#include <opaque_fragment>',`float nX=pow(max(dot(normalize(vWs-cameraPosition),uSun),0.),5.);outgoingLight+=diffuseColor.rgb*uFb*nX*${(ct.xuyen??1.1).toFixed(2)};
      #include <opaque_fragment>`);
    else if(ct.c&&HT[ct.c])f=f.replace('#include <color_fragment>','#include <color_fragment>\n'+HT[ct.c]);
    if(ho)f=f.replace('#include <lights_lambert_pars_fragment>',NANG(la));
    if(ho&&!la){const go=ct.n&&GO[ct.n]?GO[ct.n].split(','):null,noi_=HT[ct.c]&&ct.c!='vay';if(noi_||go||ct.b!=null)f=f.replace('#include <normal_fragment_maps>',(ct.b!=null?`gB=${ct.b.toFixed(2)};`:'')+(noi_?NOI.replace('KN',ct.c=='rung'?'1.':'gX'):'')+(go?`{float dG=distance(vWs,cameraPosition);if(dG<110.){vec3 pN=vWs*${(go[1]*.25).toFixed(3)};float a0=texture(tN,pN).a;vec3 g3=vec3(texture(tN,pN+vec3(.02,0.,0.)).a-a0,texture(tN,pN+vec3(0.,.02,0.)).a-a0,texture(tN,pN+vec3(0.,0.,.02)).a-a0)*50.;normal=normalize(normal-(viewMatrix*vec4(g3,0.)).xyz*${(go[0]*.3).toFixed(3)}*smoothstep(110.,12.,dG));}}`:''))}
    if(ct.ld)f=f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vLd*uDen;');
    if(ct.sang)f=f.replace('#include <opaque_fragment>',`outgoingLight*=${ct.sang.toFixed(2)};\n#include <opaque_fragment>`);
    f=f.replace('#include <colorspace_fragment>',RAS).replace('#include <fog_fragment>',(ct.f||'')+SUONG+'gl_FragColor.rgb=mix(gl_FragColor.rgb,cS,fS);');
    s.vertexShader=v;s.fragmentShader=f};
  const kh=loai+JSON.stringify(ct.meo?{...ct,meo:1}:ct);mat.customProgramCacheKey=()=>kh;return mat}
const khoVL=new Map();
// Vật liệu dùng chung giữa các cảnh nên shader chỉ phải biên dịch một lần
export function vatLieu([loai,o,ct],rai){const k=JSON.stringify([loai,o,ct,!!rai]);let m=khoVL.get(k);if(m)return m;
  if(loai=='mo')m=new T.MeshLambertMaterial({vertexColors:true,...o});else if(loai=='bong')m=new T.MeshPhongMaterial({vertexColors:true,shininess:60,specular:0x555555,...o});else if(loai=='la')m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,alphaTest:.42,alphaToCoverage:true,...o});else m=new T.MeshBasicMaterial({vertexColors:true,...o});
  va(m,ct,loai);khoVL.set(k,m);return m}

/* ---------- tập vẽ lá: 4 x 4 ô ----------
   Đỏ là độ sáng, lục và lam là hướng nghiêng của từng phiến lá (127 là phẳng). Nhờ vậy nắng bắt vào từng lá một, chỗ lóe chỗ khuất, chứ không sáng đều cả bồng. */
let tapLa=null;export const NET={la:1};export const KHUON={type:T.UnsignedInt101111Type,format:T.RGBFormat};// la: 2 thì vẽ tập lá nét gấp đôi cho màn hình Retina
export function veLa(){if(tapLa)return tapLa;const c=document.createElement('canvas'),N=1024,S=256;c.width=c.height=N*NET.la;const x=c.getContext('2d');x.scale(NET.la,NET.la);const R=ngau(77);
  // m: độ sáng 0..1; (nx, ny): lá ngả sang phải, lên trên
  const m8=v=>floor(clamp(v)*255),mn=(v,nx=0,ny=0,a=1)=>`rgba(${m8(v)},${m8(nx*.5+.5)},${m8(ny*.5+.5)},${a})`,ngd=(b=.55)=>[(R()-.5)*2*b,(R()-.5)*2*b];
  const o=(i,f)=>{x.save();x.beginPath();x.rect(i%4*S+2,floor(i/4)*S+2,S-4,S-4);x.clip();x.translate(i%4*S+S/2,floor(i/4)*S+S/2);f();x.restore()};
  // một phiến lá: hai nửa gập nhẹ theo gân giữa, mỗi nửa nghiêng một phía; cuống ở (px,py), ngọn theo góc g
  const la=(px,py,d,r,g,v,b=.6,gap=.42)=>{const[tx,ty]=ngd(b),cx=cos(g),sx=sin(g),px2=-sx,py2=cx;x.save();x.translate(px,py);x.rotate(g);for(const e of[-1,1]){x.fillStyle=mn(v*(e>0?1:.88),clamp(tx+px2*e*gap,-1,1),clamp(ty-py2*e*gap,-1,1));x.beginPath();x.moveTo(0,0);x.bezierCurveTo(d*.22,e*r*1.15,d*.72,e*r*1.05,d,0);x.lineTo(0,0);x.fill()}
    if(d>13){x.strokeStyle=mn(min(1,v*1.18),tx,ty,.55);x.lineWidth=max(.5,d*.022);x.beginPath();x.moveTo(0,0);x.lineTo(d*.94,0);x.stroke()}x.restore()};
  // nhành: cành con cong, lá mọc so le hai bên, lá ngọn nhỏ và sáng hơn. t: lớp trước sau 0..1
  const nhanh=(x0,y0,g,dai,n,d,r,t,o={})=>{let px=x0,py=y0,a=g;const c=(R()-.5)*(o.cong??.9)/n,b=dai/n;x.strokeStyle=mn(.3+t*.2);x.lineWidth=max(.8,d*.07);x.lineCap='round';x.beginPath();x.moveTo(px,py);const ds=[];for(let i=0;i<n;i++){a+=c;px+=cos(a)*b;py+=sin(a)*b;x.lineTo(px,py);ds.push([px,py,a,i/n])}x.stroke();
    for(const[qx,qy,qa,k]of ds)for(const e of[-1,1])if(R()<(o.day??.94))la(qx,qy,d*(1.06-k*.34)*(.8+R()*.4),r*(1.04-k*.3)*(.8+R()*.4),qa+e*(.95-k*.3)+(R()-.5)*.7,clamp(.4+t*.4+k*.1+(R()-.5)*.2),o.b);la(px,py,d*.85,r*.8,a,clamp(.5+t*.42),o.b)};
  // cả ô lá: lớp lá sẫm lót phía sau, rồi các nhành mọc rải rác, ngả lung tung chứ không tỏa đều như hoa thị; mép lởm chởm có kẽ hở như cành thật
  const tan=(lot,nh,n,dai,d,r,o={})=>{const meo=[0,1,2,3,4].map(()=>R()*6.28),bk=a=>78+13*sin(a*2+meo[0])+10*sin(a*3+meo[1])+7*sin(a*5+meo[2]);
    for(let i=0;i<lot;i++){const a=R()*6.28,q=Math.sqrt(R())*bk(a)*.98;la(cos(a)*q,sin(a)*q,d*(.8+R()*.4),r*(.8+R()*.4),R()*6.28,.2+R()*.24+q/bk(a)*.1,.7)}
    for(let i=0;i<nh;i++){const t=i/nh,a=R()*6.28,q=Math.sqrt(R())*bk(a)*.86,h=a+(R()-.5)*3.6;nhanh(cos(a)*q-cos(h)*dai*.3,sin(a)*q-sin(h)*dai*.3,h,dai*(.7+R()*.6),n,d,r,t,o)}};
  o(O.LA,()=>tan(190,44,5,46,17,5.4));
  o(O.LA2,()=>tan(430,96,5,30,10,3.3,{cong:1.3}));
  o(O.LATHUA,()=>tan(16,15,6,62,18,5.6,{day:.8}));
  // chùm lá kim: từng bó kim xòe quạt
  o(O.THONG,()=>{for(let b=0;b<46;b++){const t=b/46,q=Math.sqrt(R())*82*(1.05-t*.2),a=R()*6.28,px=cos(a)*q,py=sin(a)*q,h=a+(R()-.5)*1.6;for(let i=0;i<30;i++){const g=h+(R()-.5)*2.5,d=20+R()*20,[u,w]=ngd(.7);x.strokeStyle=mn(.3+t*.45+R()*.22,u,w);x.lineWidth=1.25;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+cos(g)*d*.6,py+sin(g)*d*.6-1.5,px+cos(g+.12)*d,py+sin(g+.12)*d);x.stroke()}}});
  // chùm hoa: năm cánh, mỗi cánh ngả một hướng, nhụy sáng
  const hoa=(px,py,r,canh,v,rong=.44)=>{const g=R()*6,[tx,ty]=ngd(.45);for(let j=0;j<canh;j++){const b=g+j*6.283/canh+(R()-.5)*.2,q=mn(v+(R()-.5)*.16,clamp(tx+cos(b)*.45,-1,1),clamp(ty-sin(b)*.45,-1,1));x.fillStyle=q;x.beginPath();x.ellipse(px+cos(b)*r*.6,py+sin(b)*r*.6,r*.6,r*rong,b,0,7);x.fill();x.strokeStyle=mn(v*.72,0,0,.5);x.lineWidth=.6;x.beginPath();x.moveTo(px,py);x.lineTo(px+cos(b)*r,py+sin(b)*r);x.stroke()}x.fillStyle=mn(1);x.beginPath();x.arc(px,py,r*.16,0,7);x.fill()};
  o(O.HOA,()=>{for(let i=0;i<150;i++){const t=i/150,q=Math.sqrt(R())*104*(1.04-t*.16),a=R()*6.28;hoa(cos(a)*q,sin(a)*q,8.5+R()*5,5,.5+t*.36)}});
  o(O.TRE,()=>{for(let k=0;k<3;k++){const y0=-84+k*44,cg=20+R()*30;x.strokeStyle=mn(.5);x.lineWidth=1.7;x.beginPath();x.moveTo(-112,y0);x.quadraticCurveTo(0,y0+cg*.3,100,y0+cg*1.7);x.stroke();for(let i=0;i<24;i++){const t=R(),px=mix(-106,98,t),py=y0+cg*(.6*t+1.1*t*t);la(px,py,30+R()*20,2.9+R()*1.2,1.05+(R()-.5)*1.5,.46+R()*.46,.7,.3)}}});
  o(O.DUA,()=>{for(const s of[-1,1])for(let i=0;i<46;i++){const t=i/46,px=-122+t*242,d=112*(.5+.5*sin(min(1,t*1.12)*PI))*(1-t*.5)*(.92+R()*.16),v=.44+.3*t+R()*.24,n=(R()-.5)*.7;x.fillStyle=mn(v,.25+n*.3,-s*.4+n);x.beginPath();x.moveTo(px-2.1,0);x.quadraticCurveTo(px+d*.26,s*d*.5,px+d*(.58+R()*.1),s*d*.98);x.quadraticCurveTo(px+d*.34,s*d*.46,px+2.1,0);x.fill()}x.strokeStyle=mn(.95);x.lineWidth=4;x.beginPath();x.moveTo(-126,0);x.lineTo(122,0);x.stroke()});
  o(O.CO,()=>{for(let i=0;i<120;i++){const t=i/120,px=(R()-.5)*170*(1-t*.2),d=(90+R()*146)*(1-Math.abs(px)/210),l=(R()-.5)*120,w=1.5+R()*1.5,[u,v]=ngd(.6);x.fillStyle=mn(.34+t*.4+R()*.26,u,v);x.beginPath();x.moveTo(px-w,127);x.quadraticCurveTo(px+l*.2-w,126-d*.6,px+l,126-d);x.quadraticCurveTo(px+l*.2+w,126-d*.6,px+w,127);x.fill()}});
  o(O.CHUOI,()=>{x.fillStyle=mn(.85);x.beginPath();x.ellipse(0,0,124,52,0,0,7);x.fill();for(let i=0;i<58;i++){const px=-118+i*4.1;for(const s of[-1,1]){x.strokeStyle=mn(.6+R()*.28,(R()-.5)*.5,-s*.35+(R()-.5)*.3);x.lineWidth=2.4;x.beginPath();x.moveTo(px,0);x.quadraticCurveTo(px+4,s*28,px+16,s*56);x.stroke()}}x.globalCompositeOperation='destination-out';for(let i=0;i<13;i++)for(const s of[-1,1]){const px=-100+R()*200;x.lineWidth=1.5+R()*5;x.beginPath();x.moveTo(px,s*(12+R()*16));x.lineTo(px+14,s*60);x.stroke()}x.globalCompositeOperation='source-over';x.strokeStyle=mn(1);x.lineWidth=5;x.beginPath();x.moveTo(-126,0);x.lineTo(124,0);x.stroke()});
  o(O.LAU,()=>{for(let i=0;i<22;i++){const px=(R()-.5)*96,d=140+R()*84,l=(R()-.3)*90,ex=px+l,ey=126-d;x.strokeStyle=mn(.5+R()*.12);x.lineWidth=2;x.beginPath();x.moveTo(px,126);x.quadraticCurveTo(px+l*.2,126-d*.6,ex,ey);x.stroke();for(let j=0;j<46;j++){const t=j/46,[u,v]=ngd(.6);x.strokeStyle=mn(.8+R()*.2,u,v,.75);x.lineWidth=1.3;x.beginPath();x.moveTo(ex-t*l*.4,ey+t*50);x.quadraticCurveTo(ex-t*l*.4+(R()-.2)*12,ey+t*50-8,ex-t*l*.4+(R()-.2)*24,ey+t*50-6+R()*14);x.stroke()}}});
  o(O.CANH,()=>{const g=x.createLinearGradient(-90,0,90,0);g.addColorStop(0,mn(1));g.addColorStop(1,mn(.72));x.fillStyle=g;x.beginPath();x.moveTo(-104,0);x.bezierCurveTo(-50,-84,60,-76,104,-12);x.bezierCurveTo(92,0,92,2,104,14);x.bezierCurveTo(60,76,-50,84,-104,0);x.fill()});
  o(O.GIAY,()=>{for(let i=0;i<170;i++){const t=i/170,q=Math.sqrt(R())*104*(1.04-t*.14),a=R()*6.28,px=cos(a)*q,py=sin(a)*q,r=9+R()*5,g=R()*6,[tx,ty]=ngd(.4);for(let j=0;j<3;j++){const b=g+j*2.094;x.fillStyle=mn(.5+t*.4+R()*.1,clamp(tx+cos(b)*.5,-1,1),clamp(ty-sin(b)*.5,-1,1));x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+cos(b-.8)*r*1.1,py+sin(b-.8)*r*1.1,px+cos(b)*r*1.4,py+sin(b)*r*1.4);x.quadraticCurveTo(px+cos(b+.8)*r*1.1,py+sin(b+.8)*r*1.1,px,py);x.fill()}x.fillStyle=mn(1);x.fillRect(px-1,py-1,2,2)}});
  // lá bàng: phiến to, tròn đầu, mọc thành vòng ở đầu cành, lác đác lá đỏ sẫm hơn
  o(O.BANG,()=>{for(let k=0;k<7;k++){const t=k/7,a=k*2.4,q=k?46:0,cx=cos(a)*q,cy=sin(a)*q;for(let i=0;i<9;i++){const g=i*.698+R()*.4,d=44+R()*18,[u,w]=ngd(.6);la(cx,cy,d,d*.3,g,.36+t*.42+R()*.2,.6,.3)}}});
  // dương xỉ, cành lá kép rủ hai bên
  o(O.XI,()=>{for(let k=0;k<11;k++){const h=-1.57+(k-5)*.3+(R()-.5)*.2,L=96+R()*26;let px=0,py=118,a=h;for(let i=0;i<26;i++){a+=(h>-1.57?1:-1)*.028;px+=cos(a)*L/18;py+=sin(a)*L/18;const d=(1-i/27)*24+3;for(const e of[-1,1])la(px,py,d,d*.17,a+e*1.25,.36+k*.03+i*.012+R()*.14,.5,.3)}}});
  tapLa=new T.CanvasTexture(c);tapLa.premultiplyAlpha=true;tapLa.anisotropy=NET.la>1?8:4;tapLa.generateMipmaps=true;tapLa.minFilter=T.LinearMipmapLinearFilter;return tapLa}
let quangMo=null;const tronMo=()=>{if(quangMo)return quangMo;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);for(const[t,a]of[[0,1],[.06,.72],[.16,.36],[.34,.13],[.6,.035],[1,0]])g.addColorStop(t,`rgba(255,255,255,${a})`);x.fillStyle=g;x.fillRect(0,0,128,128);return quangMo=new T.CanvasTexture(c)};

/* ---------- vật thể đặc biệt ---------- */
export const XUONG={};
const chungU=()=>({uT:U.t,uSun:U.sun,uFa:U.fa,uFb:U.fb,uFd:U.fd,uFh:U.fh,uFy:U.fy});
const caoAnh=(m,x)=>{x.onBeforeRender=r=>{const t=r.getRenderTarget();m.uniforms.h.value=(t?t.height:r.domElement.height)*.5};return x};
XUONG.nang=o=>{const g=new T.Group();g.add(new T.HemisphereLight(o.troi,o.dat,o.kt??1.6));const v=a=>V(...a),d=new T.DirectionalLight(o.nang,o.kn??3);d.position.copy(v(o.tu));d.target.position.copy(v(o.den||[0,0,0]));
  d.castShadow=true;const c=d.shadow.camera,k=o.bong||80;c.left=-k;c.right=k;c.top=k;c.bottom=-k;c.near=1;c.far=o.xa||600;d.shadow.mapSize.set(o.net||2048,o.net||2048);d.shadow.bias=-.0006;d.shadow.normalBias=o.nb??.25;d.shadow.radius=o.mem??3.5;
  // cảnh nào cũng đúng hai đèn hướng để mọi shader dùng lại được
  const p=o.phu||{},e=new T.DirectionalLight(p.mau||'#fff',p.k||0);e.position.copy(v(p.tu||[0,50,50]));e.target.position.copy(v(p.den||o.den||[0,0,0]));g.add(d,d.target,e,e.target);return g};
// Bầu trời: ba tầng màu, quầng nắng, mây hai lớp, sao và trăng
// Trời tốn công nhất trong cả khung hình mà mây lại trôi rất chậm, nên vẽ sẵn vào một tấm nền rồi mỗi khung chỉ vẽ lại một dải (1/24 tấm).
// Tấm nền là mặt phẳng đứng trước hướng nhìn, đủ rộng cho ảnh chính lẫn ảnh phản chiếu dưới nước; sao nhấp nháy thì vẫn tính thẳng từng khung.
// Mây trôi mượt: vẽ dần từng dải cho nhẹ máy, nhưng mỗi tấm nền là mây ở đúng MỘT thời điểm; lúc hiện thì đẩy hai tấm liền nhau
// theo hướng gió tới đúng vị trí của khung hình đang xem rồi hòa vào nhau, nên mây dời từng chút một ở mỗi khung hình
XUONG.troi=o=>{const tr=o.trang,mk=()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false}),rts=[mk(),mk(),mk()],GIO=o.tich?.006/(1+.4*(o.tich.cao??1)):.007,uTm={value:0},uF={value:new T.Vector2(0,-1)},uR={value:new T.Vector4(-1,0,2,1)};const m=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{uF,uR,...{...chungU(),uT:uTm,a:{value:srgb(o.dinh)},b:{value:srgb(o.giua)},m1:{value:srgb(o.may)},m2:{value:srgb(o.mayToi)},k:{value:o.doMay??.5},st:{value:o.sao||0},r:{value:o.matTroi??.0009},sc:{value:srgb(o.mauMatTroi||'#fff4d6')},uM:{value:tr?V(...tr.huong).normalize():V(0,-1,0)},rM:{value:tr?.co||0},cM:{value:srgb(tr?.mau||'#fff3d0')},cao:{value:o.mayCao??1},tK:{value:o.tich?.k??0},tH:{value:o.tich?.cao??1},tS:{value:srgb(o.tich?.mau||'#fffaf0')},tT:{value:srgb(o.tich?.toi||'#a9b8d8')},tL:{value:o.tich?.lech??0},tP:{value:o.tich?.phu??.62},tD:{value:(o.tich?.cao??1)*1.15},tN:U.n3}},
  vertexShader:'varying vec3 d;uniform vec2 uF;uniform vec4 uR;void main(){vec2 p=uR.xy+uv*uR.zw;d=vec3(uF.x-uF.y*p.x,p.y,uF.y+uF.x*p.x);gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec3 d;uniform vec3 uSun,uFa,uFb,a,b,m1,m2,sc,uM,cM;uniform float uT,k,st,r,rM,cao,tK,tH,tL;uniform vec3 tS,tT;${NOISE}
  uniform highp sampler3D tN;float f2(vec2 p){return .18+.62*(texture(tN,vec3(p*.25,.13)).a*.74+texture(tN,vec3(p*1.07,.57)).a*.26);}
  ${o.tich?`/* mây khối: đi dọc tia nhìn xuyên qua một tầng dày, đơn vị km. Hình khối lấy từ khối nhiễu, mép được khoét bằng nhiễu nhỏ hơn, nắng tới đâu thì đi thử vài bước về phía mặt trời để biết */
  uniform float tP,tD;const float H0=1.;
  float day(vec3 p,bool ky){float hf=(p.y-H0)/tD;if(hf<=0.||hf>=1.)return 0.;vec3 q=vec3(p.x+tL*3.1+uT*.006,p.y,p.z);float xa=length(p.xz);
    float cv=clamp((textureLod(tN,vec3(q.xz*.052,.41),0.).a-.5)*1.7+tP-.45*smoothstep(7.,2.5,xa),0.,1.);if(cv<=.05)return 0.;
    float n=textureLod(tN,q*vec3(.17,.2,.17),0.).r,hd=smoothstep(0.,.07,hf)*(1.-smoothstep(cv*.2,cv*1.05,hf)*.75);float b=n*hd-(1.-cv*.72);if(b<=0.)return 0.;
    float k=textureLod(tN,q*.68+vec3(0.,uT*-.002,0.),0.).g*.56+(ky?textureLod(tN,q*2.3,0.).g*.44:.22);return clamp((b*2.9-(1.-k)*.86)*1.6,0.,1.);}`:''}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,uSun),0.);vec3 hz=mix(uFa,uFb,pow(s,3.));
  vec3 c=mix(hz,b,smoothstep(0.,.26,y));c=mix(c,a,smoothstep(.16,.75,y));c+=(uFb-c)*pow(s,14.)*.55;
  vec2 q=v.xz/(y+.13)+vec2(uT*${GIO.toFixed(5)},0.);vec2 w=q*vec2(.55,.9);vec2 uo=vec2(f2(w*.7+3.),f2(w*.7+8.));float n=f2(w+uo*1.1),n2=f2(w+uSun.xz*.2+uo*1.1);
  n+=(f2(w*3.6+uo*2.)-.5)*.22;float e=smoothstep(1.-k,1.2-k*.55,n)*smoothstep(.015,.16,y);float l=clamp(.62+(n-n2)*3.6-smoothstep(.0,.42,n-1.12+k)*.5,0.,1.);
  float ti=f2(vec2(q.x*.35+q.y*.2,q.y*2.6));ti=smoothstep(.52,.86,ti)*smoothstep(.1,.4,y)*.4*cao;
  float dM=0.,lot=1.;if(st>0.){
    float da=smoothstep(.35,0.,abs(dot(v,normalize(vec3(.62,-.35,.5)))))*fbm(v.xz*5.+v.y*3.);c+=st*vec3(.16,.15,.26)*da*da*1.6*smoothstep(.1,.5,y);}
  if(rM>0.){float cm=dot(v,uM);float g=acos(clamp(cm,-1.,1.));dM=smoothstep(rM,rM*.955,g);vec3 tx=normalize(cross(uM,vec3(0.,1.,0.))),ty=cross(tx,uM);vec2 pm=vec2(dot(v,tx),dot(v,ty))/rM;float bien=smoothstep(.42,.7,fbm(pm*1.5+4.));vec3 mt=cM*(1.06-.24*bien)*(1.-.22*dot(pm,pm));
    c+=cM*(exp(-g*9.)*.34+exp(-max(g-rM,0.)*42.)*.5);c=mix(c,mt,dM);lot*=1.-dM;}
  ${o.tich?`if(v.y>.03){float a=H0/v.y,b=min((H0+tD)/v.y,${NET.la>1?'30.':'24.'});if(a<b){const int BUOC=${o.tich.oc>4?(NET.la>1?72:48):30};float ds=(b-a)/float(BUOC),t=a+ds*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),Tr=1.,tb=0.,wt=0.;vec3 L=vec3(0.);
    float cs=dot(v,uSun),ph=.55+.9*pow(max(cs,0.),6.)+2.2*pow(max(cs,0.),40.);
    float nh=ds*.32;int tr=0;for(int i=0;i<BUOC*2;i++){if(Tr<.02||t>b)break;vec3 p=v*t;float dn=day(p,true);if(dn>.003){if(tr==0){tr=4;t-=ds*.75;continue;}tr=4;float od=0.,h=.05;vec3 q=p;for(int j=0;j<${o.tich.oc>4?5:3};j++){q+=uSun*h;od+=day(q,false)*h;h*=1.75;}
        float hf=clamp((p.y-H0)/tD,0.,1.),li=max(exp(-od*11.),.46*exp(-od*2.4))*(1.-.3*exp(-dn*9.)*(1.-max(cs,0.)));
        vec3 cl=mix(tT*(.72+.5*hf),tS,clamp(li*1.12,0.,1.))+uFb*ph*li*.28;float al=1.-exp(-dn*nh*42.);cl=mix(cl,hz,1.-exp(-t*.042));L+=Tr*al*cl;Tr*=1.-al;t+=nh;}else if(tr>0){tr--;t+=nh;}else t+=ds;}
    float al=(1.-Tr)*tK*smoothstep(.03,.075,v.y);if(rM>0.)al*=smoothstep(rM*1.05,rM*3.6,acos(clamp(dot(v,uM),-1.,1.)));if(al>0.){c=mix(c,L/max(1.-Tr,.001),al);lot*=1.-clamp(al,0.,1.);}}}`:''}
  c=mix(c,m1,ti*(1.-dM*.7));c=mix(c,mix(m2,m1,l)+uFb*pow(s,6.)*.25*(1.-e),e*.92*(1.-dM*.55));float dk=smoothstep(1.-r,1.-r*.72,s);c=mix(c,sc*1.7,dk*(1.-e*.6));lot*=(1.-ti*(1.-dM*.7))*(1.-e*.92*(1.-dM*.55))*(1.-dk*(1.-e*.6));
  gl_FragColor=vec4(c,max(lot,0.));}`});
  const m2=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{uT:U.t,uSun:U.sun,tx:{value:rts[0].texture},ty:{value:rts[1].texture},uK:{value:new T.Vector3()},uM:m.uniforms.uM,rM:m.uniforms.rM,uF,uR,st:{value:o.sao||0}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}',
  fragmentShader:`varying vec3 d;uniform sampler2D tx,ty;uniform vec2 uF;uniform vec4 uR;uniform float uT,st,rM;uniform vec3 uK,uM,uSun;${NOISE}
  vec2 cho(vec2 h,float y){return clamp((vec2(dot(h,vec2(-uF.y,uF.x)),y)/max(dot(h,uF),.05)-uR.xy)/uR.zw,.001,.999);}
  // lọc mềm bậc ba (bốn lần tra): dời nửa điểm ảnh hay một điểm ảnh thì độ nét vẫn như nhau, mây không phập phồng
  vec4 mem(sampler2D t,vec2 u){vec2 n=vec2(textureSize(t,0)),p=u*n-.5,i=floor(p),f=p-i,f2=f*f,f3=f2*f,a=(1.-f)*(1.-f)*(1.-f)/6.,b=(3.*f3-6.*f2+4.)/6.,d=f3/6.,c=1.-a-b-d,g=a+b,h=c+d,x=i-.5+b/g,y=i+1.5+d/h;x/=n;y/=n;return(texture2D(t,x)*g.x+texture2D(t,vec2(y.x,x.y))*h.x)*g.y+(texture2D(t,vec2(x.x,y.y))*g.x+texture2D(t,y)*h.x)*h.y;}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);
  // trăng và mặt trời đứng yên, chỉ mây dời
  float dy=${GIO.toFixed(5)}*(y+${o.tich?'.02':'.13'})*smoothstep(rM*1.05,rM*2.+.12,length(v-uM))*smoothstep(.05,.2,length(v-uSun));
  vec2 ux=cho(v.xz+vec2(dy*uK.x,0.),y),uy=cho(v.xz+vec2(dy*uK.y,0.),y);vec4 t=mix(mem(tx,ux),mem(ty,uy),uK.z);
  // đang hòa giữa chừng hai tấm thì chi tiết nhỏ bị nhạt bớt: thêm nét đúng lúc đó cho đều
  t.rgb+=(mix(texture2D(tx,ux),texture2D(ty,uy),uK.z).rgb-t.rgb)*4.*uK.z*(1.-uK.z)*.55;vec3 c=t.rgb;
  if(st>0.&&t.a>.01&&y>${(o.saoThap??.08).toFixed(3)}){vec2 g=v.xz/(y+.35)*70.;vec2 ig=floor(g);float h=h21(ig);if(h>=.9){float o=h21(ig+7.);vec2 f=fract(g)-.5-(vec2(h,o)-.5)*.6;c+=t.a*st*smoothstep(.02+.09*o,0.,length(f))*(.5+.5*sin(uT*1.6+h*90.))*smoothstep(${(o.saoThap??.08).toFixed(3)},${o.saoThap?'.2':'.4'},y)*mix(vec3(.75,.85,1.),vec3(1.,.9,.7),o)*1.3;}}
  gl_FragColor=vec4(c+(h21(gl_FragCoord.xy)-.5)/160.,1.);}`});
  const x=new T.Mesh(new T.SphereGeometry(1,48,24),m2);x.frustumCulled=false;x.renderOrder=-10;x.name='troi';
  const tam=new T.Mesh(new T.PlaneGeometry(2,2),m),cn=new T.OrthographicCamera(-1,1,1,-1,0,1),p=V(),DAI=64,NHIP=40,CK=DAI*NHIP/1000;let doi=0,don2=true;const luc3=[0,0,0];tam.frustumCulled=false;x.canh=new T.Scene();x.canh.add(tam);let co=false,dai=0,lanCu=-1e9,w0=0,h0=0;
  x.nong=r=>r.compileAsync(x.canh,cn);
  x.ve=(r,cam,W,H,luc)=>{const F=uF.value,R=uR.value;let a=1e9,b=-1e9,c=0;if(!co){cam.getWorldDirection(p);const l=hypot(p.x,p.z)||1;F.set(p.x/l,p.z/l)}
    for(const i of[-1,1])for(const j of[-1,1]){p.set(i,j,.5).unproject(cam);p.x-=cam.position.x;p.y-=cam.position.y;p.z-=cam.position.z;const k=max((p.x*F.x+p.z*F.y)/p.length(),.12)*p.length(),u=(p.z*F.x-p.x*F.y)/k;a=min(a,u);b=max(b,u);c=max(c,Math.abs(p.y)/k)}
    const ppu=H*cam.projectionMatrix.elements[5]/2,tl=NET.la>1?.6:.55,tran=NET.la>1?1600:1152;let het=!co||W!=w0||H!=h0;if(het||a<R.x||b>R.x+R.z||c>R.w){const n=het?[a,b,c]:[min(a,R.x),max(b,R.x+R.z),max(c,R.w)],l=(n[1]-n[0])*.08;R.set(n[0]-l,0,n[1]-n[0]+2*l,n[2]*1.12);het=true;w0=W;h0=H;co=true;const w=min(tran,max(256,Math.ceil(R.z*ppu*tl))),h=min(tran,max(192,Math.ceil(R.w*ppu*tl)));for(const rt of rts)if(rt.width!=w||rt.height!=h)rt.setSize(w,h)}
    const t=U.t.value,K=m2.uniforms.uK.value,ve1=(rt,y0,y1)=>{const cu=r.getRenderTarget(),nu=r.shadowMap.needsUpdate;rt.scissor.set(0,y0,rt.width,y1-y0);rt.scissorTest=true;r.shadowMap.needsUpdate=false;r.setRenderTarget(rt);r.render(x.canh,cn);r.setRenderTarget(cu);r.shadowMap.needsUpdate=nu},
      gan=()=>{const n=m2.uniforms;n.tx.value=rts[0].texture;n.ty.value=rts[1].texture};
    if(het){uTm.value=luc3[0]=luc3[1]=t+CK*.5;ve1(rts[0],0,rts[0].height);don2=true;dai=0;doi=t}
    else if(luc==null||luc-lanCu>=NHIP){if(luc!=null)lanCu=luc;
      if(dai<DAI){if(!dai)luc3[2]=t+CK*2;uTm.value=luc3[2];const h=rts[2].height;ve1(rts[2],floor(h*dai/DAI),floor(h*(dai+1)/DAI));dai++}
      // tấm mới xong và tấm cũ đã hòa hết: chuyển sang cặp kế tiếp
      else if(don2||t-doi>=CK){don2?rts.splice(1,2,rts[2],rts[1]):rts.push(rts.shift());don2?luc3[1]=luc3[2]:(luc3[0]=luc3[1],luc3[1]=luc3[2]);don2=false;dai=0;doi=t}}
    gan();K.set(t-luc3[0],t-luc3[1],don2?0:clamp((t-doi)/CK,0,1))};
  x.don=()=>{rts.forEach(q=>q.dispose());m.dispose();tam.geometry.dispose();co=false};return x};
// Mặt nước phản chiếu thật: vẽ cảnh lật ngược vào ảnh phụ, kéo dài vệt sáng theo gợn sóng.
// o.bo: bản đồ độ sâu gần bờ {x,z,rong,dai,nx,nz,sau,d}: hình chữ nhật từ (x,z) dài rong × dai mét, d là Uint8Array nx*nz, 0 là mép nước, 255 là sâu "sau" mét.
// Có bản đồ này thì nước nông trong thấy đáy, chuyển dần từ ngọc sang xanh thẫm, sóng bạc đầu cuộn vào bờ rồi rút để lại viền bọt
XUONG.nuoc=o=>{const rt=new T.WebGLRenderTarget(512,512,{samples:0,...NET.gon?KHUON:{type:T.HalfFloatType},generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),tm=new T.Matrix4(),B=o.bo;let tB=null;
  if(B){tB=new T.DataTexture(B.d,B.nx,B.nz,T.RedFormat);tB.minFilter=tB.magFilter=T.LinearFilter;tB.needsUpdate=true}
  const m=new T.ShaderMaterial({transparent:!!B,uniforms:{...chungU(),tN:U.n3,tR:{value:rt.texture},tm:{value:tm},c1:{value:srgb(o.sau)},c2:{value:srgb(o.nong||o.sau)},gs:{value:srgb(o.lapLanh||'#ffffff')},s:{value:o.song??1},f0:{value:o.guong??.35},sp:{value:o.nang??1},cs:{value:o.coSong??1},keo:{value:o.keo??1},...(B?{tB:{value:tB},rB:{value:new T.Vector4(B.x,B.z,1/B.rong,1/B.dai)},dB:{value:B.sau||8},c0:{value:srgb(o.can||'#bfe3d2')},bot:{value:o.bot??1},cSo:{value:o.nhipSong??1}}:{})},
    vertexShader:'uniform mat4 tm;varying vec4 q;varying vec3 vWs;void main(){vec4 w=modelMatrix*vec4(position,1.);vWs=w.xyz;q=tm*w;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:`varying vec4 q;varying vec3 vWs;uniform vec3 uSun,uFa,uFb,c1,c2,gs;uniform float uFd,uFh,uFy,uT,s,f0,sp,cs,keo;uniform sampler2D tR;uniform highp sampler3D tN;${NOISE}
    ${B?'uniform sampler2D tB;uniform vec4 rB;uniform float dB,bot,cSo;uniform vec3 c0;':''}
    // độ dốc mặt sóng: tra khối nhiễu theo chiều thời gian nên sóng nhô lên lặn xuống tại chỗ, không trôi cả tấm; ở xa tự phẳng dần
    vec2 gr(vec2 p,float z){float a=texture(tN,vec3(p,z)).a;return vec2(texture(tN,vec3(p+vec2(.018,0.),z)).a-a,texture(tN,vec3(p+vec2(0.,.018),z)).a-a)*14.;}
    void main(){vec2 p=vWs.xz*cs;vec3 dv=vWs-cameraPosition;float L=length(dv);vec3 v=dv/L;float al=1.;
    // sóng nhỏ hơn một điểm ảnh thì cho lặng dần, không thì mặt nước xa nhấp nháy
    vec2 fw=fwidth(p);float mo1=1.-.7*smoothstep(.02,.12,max(fw.x*.062,fw.y*.1)),mo2=1.-.85*smoothstep(.02,.12,max(fw.x*.21,fw.y*.33));
    vec2 g=gr(p*vec2(.062,.1)+uT*vec2(.012,.006),uT*.021)*.62*mo1+gr(p*vec2(.21,.33)-uT*vec2(.02,.032),uT*.045+.3)*.42*mo2;if(L<220.)g+=gr(p*vec2(.74,1.02)+uT*vec2(.05,-.07),uT*.09+.6)*.2*smoothstep(220.,30.,L);if(L<70.)g+=gr(p*vec2(2.3,2.9)-uT*vec2(.12,.08),uT*.16)*.1*smoothstep(70.,6.,L);
    ${B?`vec2 ub=(vWs.xz-rB.xy)*rB.zw;float dep=dB,trong=step(0.,min(min(ub.x,ub.y),min(1.-ub.x,1.-ub.y)));if(trong>.5)dep=texture2D(tB,ub).r*dB;
    float w0=texture(tN,vec3(p*.018,uT*.008)).a,kk=dep*1.05*cSo+(w0-.5)*1.1,ph=kk+uT*.26,sl=fract(ph),bd=smoothstep(4.4,1.5,dep),sL=sin(uT*.52+w0*9.)*.11,khuc=smoothstep(.4,.58,texture(tN,vec3(p*.0125,floor(ph)*.31+uT*.004)).a);
    float dau=smoothstep(.0,.035,sl)*smoothstep(.42,.05,sl)*khuc;vec2 hB=vec2(dFdx(dep),dFdy(dep));g*=mix(1.,.55,bd);
    float ren=texture(tN,vec3(p*.13,uT*.03)).g,ren2=texture(tN,vec3(p*.42+uT*.01,uT*.05)).g,lo=ren*.42+ren2*.33+mix(texture(tN,vec3(p*1.5,uT*.06)).g,.5,smoothstep(30.,140.,L))*.25;`:''}
    g*=s;float far=1./(1.+L*.012);vec3 n=normalize(vec3(-g.x*far,1.,-g.y*far));
    vec2 uv=q.xy/q.w+g*vec2(.012,.04)*(.35+.65*far);vec3 r=vec3(0.);float tw=0.;
    // bóng nước nhòe theo chiều dọc: các mẫu cách đều, mẫu cách xa nhau bao nhiêu thì lấy tấm thu nhỏ bấy nhiêu, nên mịn mà không cần rải nhiễu
    float kd=.024*keo*(.35+min(s,1.5)),lo_=log2(max(1.,kd/${NET.la>1?'3.5':'2.5'}*float(textureSize(tR,0).y)*.9))+(1.-mo2)*.8;
    for(int i=0;i<${NET.la>1?8:6};i++){float k=(float(i)-${NET.la>1?'3.5)/3.5':'2.5)/2.5'};float w=exp(-k*k*1.4);r+=textureLod(tR,clamp(uv+vec2(k*g.x*.006,k*kd),.002,.998),lo_).rgb*w;tw+=w;}r/=tw;
    float fr=f0+(1.-f0)*pow(1.-clamp(dot(-v,n),0.,1.),3.6);vec3 deep=mix(c2,c1,smoothstep(.32,.62,texture(tN,vec3(p*.0075+g*.02,.2)).a));deep+=c2*max(0.,g.x+g.y)*.12;
    ${B?`deep=mix(c0,mix(c2,deep,smoothstep(1.2,dB*.9,dep)),1.-exp(-dep*.75));fr*=smoothstep(.0,1.1,dep)*.75+.25;`:''}
    vec3 c=mix(deep,r,clamp(fr,0.,.96));vec3 h=normalize(uSun-v);float gl=pow(max(dot(n,h),0.),420.)+pow(max(dot(normalize(vec3(-g.x*.5,1.,-g.y*.5)),h),0.),90.)*.22;
    c+=gs*gl*sp*1.6;
    ${B?`// lưng sóng tối, ngực sóng trong hơn, ngọn sóng vỡ ra thành ren bọt trắng rồi tan dần phía sau
    float luoi=smoothstep(.44,.66,lo+dau*.42-.06),mL=dep+sL,mep=smoothstep(.2,.02,mL)*smoothstep(.47,.64,lo+smoothstep(.09,.0,mL)*.2),fo=clamp(dau*luoi*bd*1.3+mep*.9+smoothstep(.6,.78,lo)*bd*smoothstep(.1,.6,dep)*.3,0.,1.)*bot*trong;
    c*=1.-.26*bd*smoothstep(.8,.99,sl)*khuc*trong;c+=c0*.14*bd*smoothstep(.2,.02,sl)*khuc*trong;c=mix(c,vec3(.98,.99,1.)*(.86+.2*max(dot(n,uSun),0.))*mix(vec3(1.),uFb*1.1,.25),fo);al=mix(1.,clamp(smoothstep(-.02,.75,dep+sL)*.94+fo,0.,1.),trong);`:''}
    float fS=1.-exp(-pow(L*uFd,1.35));fS=clamp(fS+(1.-fS)*uFh*smoothstep(20.,160.,L),0.,1.);
    c=mix(c,mix(uFa,uFb,pow(max(dot(v,uSun),0.),3.)),fS);gl_FragColor=vec4(c,al);}`});
  const w=new T.Mesh(new T.PlaneGeometry(o.rong||3000,o.rong||3000,1,1).rotateX(-PI/2),m);w.position.y=o.y||0;w.rt=rt;w.frustumCulled=false;w.name='nuoc';
  const vc=new T.PerspectiveCamera(),pl=new T.Plane(),n=V(0,1,0),cp=new T.Vector4(),qv=new T.Vector4(),tg=V(),cw=V(),rm=new T.Matrix4();
  w.ve=(r,sc,cam,rw,rh)=>{const y=w.position.y;cw.setFromMatrixPosition(cam.matrixWorld);if(cw.y<y)return;if(rt.width!=rw||rt.height!=rh)rt.setSize(rw,rh);
    vc.position.set(cw.x,2*y-cw.y,cw.z);rm.extractRotation(cam.matrixWorld);tg.set(0,0,-1).applyMatrix4(rm).add(cw);tg.y=2*y-tg.y;
    vc.up.set(0,1,0).applyMatrix4(rm).reflect(n);vc.lookAt(tg);vc.near=cam.near;vc.far=cam.far;vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);vc.projectionMatrix.elements[8]*=-1;// ảnh soi ngược trái phải nên khung hình lệch bên nào thì ở đây lệch bên kia, không thì mép nước bị kéo loang
    tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    pl.setFromNormalAndCoplanarPoint(n,tg.set(0,y-.05,0)).applyMatrix4(vc.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);
    const e=vc.projectionMatrix.elements;qv.set((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(qv));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;
    w.visible=false;const cu=r.getRenderTarget(),nu=r.shadowMap.needsUpdate;r.shadowMap.needsUpdate=false;r.setRenderTarget(rt);r.render(sc,vc);r.setRenderTarget(cu);r.shadowMap.needsUpdate=nu;w.visible=true};
  w.don=()=>{rt.dispose();tB?.dispose()};if(B)w.renderOrder=-1;return w};
// Quầng sáng: các điểm phát sáng cộng màu, kích thước tính theo mét
XUONG.quang=(ds,o={})=>{const g=new T.BufferGeometry(),p=[],c=[],s=[];for(const[x,y,z,r,h]of ds){p.push(x,y,z);const k=srgb(h);c.push(k.x,k.y,k.z);s.push(r)}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('c',new T.Float32BufferAttribute(c,3));g.setAttribute('s',new T.Float32BufferAttribute(s,1));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:U.t,tx:{value:tronMo()},h:{value:800},k:{value:o.k??1},bay:{value:o.bay||0},uFd:U.fd},vertexShader:`attribute vec3 c;attribute float s;varying vec3 vc;uniform float h,uT,uFd,bay;void main(){vec3 q=position;float ph=q.x*3.+q.z*1.7;if(bay>0.)q+=vec3(sin(uT*.31+ph)*1.7+sin(uT*.83+ph*2.)*.6,sin(uT*.47+ph*1.3)*.9,cos(uT*.37+ph*.7)*1.6)*bay;vec4 w=modelViewMatrix*vec4(q,1.);float nh=bay>0.?pow(.5+.5*sin(uT*1.3+ph*5.),2.5):.88+.12*sin(uT*2.+ph);vc=c*exp(-pow(-w.z*uFd*.8,1.35))*nh;gl_Position=projectionMatrix*w;gl_PointSize=clamp(s*1.5*h*projectionMatrix[1][1]/-w.z,0.,700.);}`,fragmentShader:'uniform sampler2D tx;uniform float k;varying vec3 vc;void main(){gl_FragColor=vec4(vc*texture2D(tx,gl_PointCoord).a*k,1.);}'});
  const x=new T.Points(g,m);x.frustumCulled=false;x.renderOrder=5;return caoAnh(m,x)};
// Hoa đăng: mỗi từ đã thuộc là một chiếc đèn sen sáng lên trong cảnh
XUONG.hoaDang=(vt,co=1,noi=true)=>{const k=new Khoi(),n=9,nong=mau('#fff0b8'),hong=mau('#ff5fa0'),nhat=mau('#ffc2dc');for(let v=0;v<3;v++)for(let i=0;i<n;i++){const g=new T.SphereGeometry(1,5,5,PI*.25,PI*.5,.12,PI-.24),a=(i+v*.5)/n*2*PI,L=.6-v*.09;k.them(g,p=>{const t=clamp(hypot(p.x,p.z)*1.5+p.y*.5);return tron2(tron2(nong,nhat,clamp(t*1.5)),hong,clamp(t*1.7-.7))},MM(M(0,.02,0,0,a,0),M(0,0,.07,1.02-v*.36,0,0),M(0,L/2,0,0,0,0,.18,L/2,.12),M(0,0,-.7)))}
  k.them(new T.CylinderGeometry(.06,.07,.26,8),'#fffbe0',M(0,.18,0));k.them(new T.CylinderGeometry(.42,.36,.05,14),'#1f6b45',M(0,.02,0));
  const im=new T.InstancedMesh(k.hinh(),vatLieu(['sang',{},{sang:1.12}],1),vt.length);im.frustumCulled=false;const q=XUONG.quang(vt.map(p=>[p[0],p[1]+.35*co,p[2],2.6*co,'#ff9a5c']),{k:.4}),sz=q.geometry.attributes.s,ps=q.geometry.attributes.position,cur=new Float32Array(vt.length),g=new T.Group();g.add(im,q);let so=0,doi=true;
  g.dat=n=>{if(n!=so){so=n;doi=true}};g.ngay=()=>{for(let i=0;i<cur.length;i++)cur[i]=i<so?1:0;doi=true};
  g.chay=(t,dt)=>{if(!doi&&(!so||!noi))return;let co_=0,chua=false;for(let i=0;i<vt.length;i++){const d=i<so?1:0;if(Math.abs(d-cur[i])>.001){cur[i]+=(d-cur[i])*min(1,dt*2.2);if(Math.abs(d-cur[i])<=.001)cur[i]=d;else chua=true}if(cur[i]>.002)co_=i+1;if(!co_&&!chua)continue;const p=vt[i],b=noi?sin(t*1.1+i*1.7)*.05*co:0,x=p[0]+(noi?sin(t*.13+i)*.5*co:0),e=cur[i]*(1+.25*sin(cur[i]*PI));im.setMatrixAt(i,Ms(x,p[1]+b,p[2],noi?sin(t*.9+i)*.05:0,i+t*.05,noi?cos(t*.8+i*2)*.05:0,max(.0001,e*co)));ps.setXYZ(i,x,p[1]+b+.35*co,p[2]);sz.setX(i,2.6*co*cur[i])}im.count=co_;im.instanceMatrix.needsUpdate=true;ps.needsUpdate=true;sz.needsUpdate=true;doi=chua};g.name='den';g.chay(0,0);im.count=vt.length;return g};
// Biển mây nhìn từ trên cao
XUONG.bienMay=o=>{const HAM=`uniform float uT,s,p;${NOISE}
  // độ cao bông mây 0..1: các búi tròn |2n-1| lớn nhỏ chen nhau, khe giữa các búi thì sâu
  float bui(vec2 w,float ct){vec2 q=w*s+p+vec2(uT*.012,uT*.005);float u=fbm(q*.8)*.7;vec2 r=q*1.25+u;float h=0.,a=.5;for(int i=0;i<4;i++){float b=abs(vn(r)*2.-1.);h+=a*sqrt(b)*(i<1?1.:ct);r=mat2(.8,.6,-.6,.8)*r*2.05+vec2(uT*.01*float(i),3.7);a*=.46;}return h*.72+fbm(q*.45+3.)*.42;}`;
  const m=new T.Mesh(new T.PlaneGeometry(o.rong||1500,o.rong||1500,150,150).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,uniforms:{...chungU(),o:{value:o.dam},s:{value:o.co},p:{value:o.lech||0},cao:{value:o.cao??20},c1:{value:srgb(o.sang||'#fffbf2')},c2:{value:srgb(o.toi||'#b8bde6')}},vertexShader:`varying vec3 w;varying float vh;uniform float cao;${HAM}void main(){vec4 a=modelMatrix*vec4(position,1.);vh=bui(a.xz,1.);a.y+=(vh-.7)*cao;w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,
  fragmentShader:`varying vec3 w;varying float vh;uniform vec3 uSun,uFa,uFb,c1,c2;uniform float o,cao;${HAM}
  void main(){vec3 d=w-cameraPosition;float L=length(d);vec3 v=d/L;float ct=1.-smoothstep(220.,700.,L),e=2.6+L*.012;
    float n=bui(w.xz,ct),nx=bui(w.xz+vec2(e,0.),ct),nz=bui(w.xz+vec2(0.,e),ct);vec3 N=normalize(vec3((n-nx)*cao*1.5,e,(n-nz)*cao*1.5));
    float l=smoothstep(-.25,.95,dot(N,normalize(uSun+vec3(0.,.22,0.)))),day=smoothstep(.42,.95,n);
    vec3 hz=mix(uFa,uFb,pow(max(dot(v,uSun),0.),3.));vec3 c=mix(c2,c1,l*.72+day*.28);c=mix(c,c2*.94,(1.-day)*.35);c+=uFb*pow(max(dot(v,uSun),0.),5.)*.35*l;
    c=mix(c,hz,(1.-exp(-L*.0021))*.94);gl_FragColor=vec4(c,o*smoothstep(8.,40.,L));}`}));m.position.y=o.y;m.renderOrder=2;return m};
// Sao băng: chốc chốc một vệt sáng kẻ ngang trời rồi tắt. tam, rong = vùng trời; huong = hướng rơi; ky = mấy giây một lần
XUONG.saoBang=o=>{const g=new T.BufferGeometry(),n=o.n||1,p=[],ix=[];for(let i=0;i<n;i++){for(const[a,b]of[[0,-1],[0,1],[1,-1],[1,1]])p.push(a,b,i);ix.push(i*4,i*4+2,i*4+1,i*4+1,i*4+2,i*4+3)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{uT:U.t,t0:{value:V(...o.tam)},kt:{value:V(...o.rong)},hg:{value:V(...o.huong)},ky:{value:o.ky||11},c:{value:srgb(o.mau||'#dff3ff')}},vertexShader:`uniform float uT,ky;uniform vec3 t0,kt,hg;varying vec2 u;varying float k;float r1(float x){return fract(sin(x*127.1)*43758.5453);}void main(){float T=uT/ky+position.z*.37,v=floor(T),f=fract(T)*ky/1.15;vec3 s=t0+kt*(vec3(r1(v+position.z*7.),r1(v*1.7+3.+position.z),r1(v*2.3+9.))-.5);k=f<1.?sin(f*3.14159)*(.55+.45*r1(v*3.1)):0.;float dau=f,duoi=max(0.,f-.42);vec4 A=projectionMatrix*modelViewMatrix*vec4(s+hg*dau,1.),B=projectionMatrix*modelViewMatrix*vec4(s+hg*duoi,1.);vec2 d=normalize(A.xy/A.w-B.xy/B.w+1e-6);vec4 P=position.x<.5?B:A;P.xy+=vec2(-d.y,d.x)*position.y*.0032*P.w*(position.x<.5?.25:1.);u=position.xy;gl_Position=k>0.?P:vec4(2.,2.,2.,1.);}`,fragmentShader:'uniform vec3 c;varying vec2 u;varying float k;void main(){float a=pow(u.x,2.2)*(1.-u.y*u.y);gl_FragColor=vec4(c*a*k*1.6,1.);}'}));m.frustumCulled=false;m.renderOrder=1;return m};
// Dải sương, mây lưng chừng núi: các tấm đứng quay về máy quay, tan ở mép. ds = [[x,y,z,rộng,cao,độ đậm]]
XUONG.suong=(ds,o={})=>{const p=[],g=[],a=[],ix=[];ds.forEach(([x,y,z,w,h,d],i)=>{for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);g.push(u,v,w/2,h/2);a.push(d,i*7.3)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(p,3));h.setAttribute('g',new T.Float32BufferAttribute(g,4));h.setAttribute('a',new T.Float32BufferAttribute(a,2));h.setIndex(ix);
  const m=new T.Mesh(h,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{...chungU(),c1:{value:srgb(o.sang||'#ffffff')},v:{value:o.troi??.02}},vertexShader:'attribute vec4 g;attribute vec2 a;varying vec2 u,k;varying vec3 w;varying float gn;void main(){vec4 b=modelViewMatrix*vec4(position,1.);gn=smoothstep(4.,26.,-b.z);b.xy+=g.xy*g.zw;u=g.xy;k=a;w=position;gl_Position=projectionMatrix*b;}',
  fragmentShader:`varying vec2 u,k;varying vec3 w;varying float gn;uniform vec3 uSun,uFa,uFb,c1;uniform float uT,v;${NOISE}void main(){vec2 q=u*vec2(1.7,.75)+k.y+vec2(uT*v,0.);float n=fbm(q+fbm(q*1.6+uT*v*.6)*.9);float m=(1.-smoothstep(.35,1.,length(u*vec2(1.,1.05))));float a=smoothstep(.28,.72,n*(.55+.65*m))*m;vec3 d=normalize(w-cameraPosition);vec3 c=mix(mix(uFa,c1,.55),uFb,pow(max(dot(d,uSun),0.),3.)*.8)*(.93+.14*n);gl_FragColor=vec4(c,a*k.x*gn);}`}));m.frustumCulled=false;m.renderOrder=4;m.layers.set(1);return m};
// Cánh hoa bay trong một khoảng không: tam = tâm, rong = kích thước hộp
XUONG.canhRoi=o=>{const n=o.n||120,R=ngau(o.hat||3),b=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,.72);b.index=q.index;b.setAttribute('position',q.attributes.position);b.setAttribute('uv',q.attributes.uv);const a=new Float32Array(n*4),c=new Float32Array(n*3);for(let i=0;i<n;i++){a.set([R(),R(),R(),R()],i*4);const h=srgb(o.mau[floor(R()*o.mau.length)]);c.set([h.x,h.y,h.z],i*3)}b.setAttribute('r',new T.InstancedBufferAttribute(a,4));b.setAttribute('c',new T.InstancedBufferAttribute(c,3));b.instanceCount=n;
  const m=new T.Mesh(b,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...chungU(),t0:{value:V(...o.tam)},kt:{value:V(...o.rong)},co:{value:o.co||.12},tLa:{value:veLa()},g:{value:V(...(o.gio||[.5,-.45,.15]))}},vertexShader:`attribute vec4 r;attribute vec3 c;varying vec2 u;varying vec3 vc;varying vec3 vN;varying float mo;uniform float uT,co;uniform vec3 t0,kt,g;mat3 xo(vec3 a,float t){a=normalize(a);float s=sin(t),c=cos(t),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+c,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+c);}
    void main(){vec3 f=fract(r.xyz+g*uT*(.7+r.w*.6)/kt);vec3 p=t0+(f-.5)*kt+vec3(sin(uT*1.1+r.w*40.),0.,cos(uT*.9+r.x*40.))*.35;mat3 X=xo(vec3(r.x-.5,r.y-.3,r.z-.5),uT*(1.+r.w*2.)+r.w*30.);vec3 q=position*co*(.7+r.w*.7);q.z+=position.x*position.x*co*.9;vN=X*vec3(0.,0.,1.);mo=smoothstep(3.,11.,distance(p,cameraPosition))*smoothstep(0.,.08,f.y)*smoothstep(1.,.92,f.y)*smoothstep(0.,.05,f.x)*smoothstep(1.,.95,f.x);u=uv;vc=c;gl_Position=projectionMatrix*viewMatrix*vec4(p+X*q*mo,1.);}`,
    fragmentShader:`varying vec2 u;varying vec3 vc,vN;varying float mo;uniform vec3 uSun,uFb;uniform sampler2D tLa;void main(){vec4 t=texture2D(tLa,vec2(.252+u.x*.246,.252+u.y*.246));if(t.a<.5)discard;gl_FragColor=vec4(vc*(t.r/t.a)*(.72+.38*abs(dot(normalize(vN),uSun)))+uFb*.06,1.);}`}));m.frustumCulled=false;m.layers.set(1);return m};
// Đàn chim lượn vòng, vỗ cánh rồi liệng. ds = [[tâm x,y,z, bán kính, tốc độ, cỡ]]
XUONG.chim=(ds,o={})=>{const b=new T.InstancedBufferGeometry(),c=1,d=[];const t=(...v)=>d.push(...v.flat()),sx=[-1,1];for(const s of sx){const A=[0,0,.22],B=[0,0,-.18],C=[s*.55*c,.03,.16],D=[s*.5*c,.03,-.1],E=[s*1.15*c,0,-.12];s>0?t(A,C,B,C,D,B,C,E,D):t(A,B,C,C,B,D,C,D,E)}t([-.07,-.02,-.1],[0,.03,.5],[.07,-.02,-.1],[-.07,0,-.1],[.07,0,-.1],[0,0,-.42]);b.setAttribute('position',new T.Float32BufferAttribute(d,3));const n=ds.length,R=ngau(9);b.setAttribute('a',new T.InstancedBufferAttribute(new Float32Array(ds.flatMap(x=>x.slice(0,4))),4));b.setAttribute('r',new T.InstancedBufferAttribute(new Float32Array(ds.flatMap(x=>[x[4],x[5],R()*6.28])),3));b.instanceCount=n;
  const m=new T.Mesh(b,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...chungU(),c1:{value:srgb(o.mau||'#fdfaf2')}},vertexShader:`attribute vec4 a;attribute vec3 r;uniform float uT;varying vec3 vWs;varying float l;void main(){float g=uT*r.x+r.z;vec3 p=position*r.y;float vo=sin(uT*(5.+r.z*.3)+r.z*7.)*smoothstep(-.3,.6,sin(uT*.5+r.z*3.));float x=abs(position.x);p.y+=(vo*.55*x*x+.12*x-.06)*r.y;float h=-g;p.xz=mat2(cos(h),sin(h),-sin(h),cos(h))*p.xz;if(r.x<0.)p.xz=-p.xz;l=.7+.3*vo*sign(position.x)+.1;vec4 w=vec4(a.xyz+vec3(cos(g)*a.w,sin(g*2.+r.z)*a.w*.07,sin(g)*a.w*.6)+p,1.);vWs=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vWs;varying float l;uniform vec3 uSun,uFa,uFb,c1;uniform float uFd,uFh,uFy;void main(){${SUONG}gl_FragColor=vec4(mix(c1*l,cS,fS),1.);}`}));m.frustumCulled=false;return m};
// Lửa phun từ miệng rồng
XUONG.lua=o=>{const n=520,g=new T.BufferGeometry(),a=new Float32Array(n*4),R=ngau(5);for(let i=0;i<n;i++)a.set([R(),R(),R(),R()],i*4);g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('r',new T.BufferAttribute(a,4));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uT:U.t,o:{value:V(...o)},k:{value:0},h:{value:800}},vertexShader:`attribute vec4 r;uniform float uT,k,h;uniform vec3 o;varying float l;varying float q;void main(){l=fract(uT*(.55+r.x*.35)+r.y);q=r.z;float d=l*(20.+r.x*12.)*k;vec3 p=o+vec3(d,sin(l*3.)*1.2+l*l*7.*r.w,0.)+(vec3(r.y,r.z,r.w)-.5)*(1.+l*11.)+vec3(0.,sin(uT*9.+r.x*40.)*l*.8,0.);vec4 w=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*w;gl_PointSize=(1.3+l*6.4*(1.-l*.35))*k*h*projectionMatrix[1][1]/-w.z;}`,
  fragmentShader:'uniform float k;varying float l,q;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);vec3 c=mix(vec3(1.6,.86,.3),vec3(1.25,.38,.045),smoothstep(0.,.3,l));c=mix(c,vec3(.55,.06,.015),smoothstep(.3,.85,l+q*.15));float w=a*(1.-smoothstep(.5,1.,l))*k*(.16+.2*q);gl_FragColor=vec4(c*w,w*.8);}'});
  const p=new T.Points(g,m);p.frustumCulled=false;p.renderOrder=6;return caoAnh(m,p)};
// Pháo hoa: các chùm nổ lệch nhau; uniform k bật tắt cả màn
XUONG.phaoHoa=ds=>{const N=130,p=[],c=[],b=[];const R=ngau(12);ds.forEach(([x,y,z,r,h,h_],i)=>{const a=srgb(h),e=srgb(h_||'#fff3c0');for(let j=0;j<N;j++){const u=R()*2-1,f=R()*6.28,s=Math.sqrt(1-u*u),q=r*(.82+R()*.18);p.push(cos(f)*s*q,u*q,sin(f)*s*q);const k=R()<.25?e:a;c.push(k.x,k.y,k.z);b.push(x,y,z,i)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('c',new T.Float32BufferAttribute(c,3));g.setAttribute('b',new T.Float32BufferAttribute(b,4));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{k:{value:0},bd:{value:-99},uT:U.t,h:{value:800}},vertexShader:`attribute vec3 c;attribute vec4 b;uniform float uT,bd,h,k;varying vec3 vc;void main(){float t=uT-bd-b.w*.62;float l=t/2.6;float n=1.-exp(-t*2.4);vec3 q=b.xyz+position*n+vec3(0.,-2.2*t*t,0.);if(t<0.){float u=clamp(1.+t/1.1,0.,1.);q=vec3(b.x,mix(4.,b.y,u*(2.-u)),b.z)+position*.012;}vec4 w=modelViewMatrix*vec4(q,1.);float a=t<0.?step(-1.1,t)*.3:step(l,1.)*pow(1.-clamp(l,0.,1.),1.6)*(.6+.4*sin(uT*24.+position.x*9.));vc=c*a*k*1.5;gl_Position=projectionMatrix*w;gl_PointSize=clamp((a>.001?1.:0.)*(1.5+1.6*(1.-l))*h*projectionMatrix[1][1]/-w.z,0.,60.);}`,fragmentShader:'varying vec3 vc;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vc*(smoothstep(1.,0.,d)*.5+smoothstep(.4,0.,d)),1.);}'});
  const x=new T.Points(g,m);x.frustumCulled=false;x.renderOrder=6;x.no=()=>{m.uniforms.bd.value=U.t.value+1.1;m.uniforms.k.value=1};return caoAnh(m,x)};
// Bọt sóng vỗ bờ: dải theo đường bờ. ds = [[x ngoài, x trong, z]]
XUONG.botSong=ds=>{const g=new T.BufferGeometry(),p=[],uv=[],ix=[];ds.forEach(([a,b,z],n)=>{p.push(a,.12,z,b,.12,z);uv.push(0,z,1,z);if(n)ix.push(n*2-2,n*2-1,n*2,n*2,n*2-1,n*2+1)});g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uT:U.t},vertexShader:'varying vec2 u;varying float L;void main(){u=uv;vec4 w=modelViewMatrix*vec4(position,1.);L=-w.z;gl_Position=projectionMatrix*w;}',fragmentShader:`varying vec2 u;varying float L;uniform float uT;${NOISE}void main(){float n=fbm(vec2(u.x*5.,u.y*.35)+vec2(-uT*.12,0.)),n1=fbm(vec2(u.x*16.,u.y*1.6)+vec2(-uT*.2,uT*.05)),w=0.;for(int i=0;i<3;i++){float c=fract(uT*.07+float(i)/3.+vn(vec2(u.y*.05,float(i)))*.35);float d=u.x-c*.86;w+=smoothstep(.05+.05*n,0.,abs(d))*sin(c*3.14)*1.2;w+=smoothstep(-.34,0.,d)*step(d,0.)*sin(c*3.14)*.5;}w+=smoothstep(.62,.95,u.x)*.9;w*=smoothstep(.36,.6,mix(n,n1,.5)+w*.14);gl_FragColor=vec4(vec3(1.02),clamp(w,0.,1.)*.85*exp(-L*.004));}`}));m.renderOrder=3;return m};
// Vệt trăng, hơi khói bếp, khói hương: cột khói mỏng bay lên
XUONG.khoi=(ds,o={})=>{const g=new T.BufferGeometry(),p=[],r=[],n=26,R=ngau(4);for(const[x,y,z,s]of ds)for(let i=0;i<n;i++){p.push(x,y,z);r.push(i/n,R(),R(),s)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('r',new T.Float32BufferAttribute(r,4));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:U.t,h:{value:800},tx:{value:tronMo()},c:{value:srgb(o.mau||'#ffffff')},k:{value:o.k??.16}},vertexShader:'attribute vec4 r;uniform float uT,h;varying float a;void main(){float l=fract(r.x+uT*.05);vec3 p=position+vec3(sin(l*6.+r.y*3.)*.5*l+l*l*2.4,l*7.,(r.z-.5)*l)*r.w;vec4 w=modelViewMatrix*vec4(p,1.);a=smoothstep(0.,.12,l)*(1.-l);gl_Position=projectionMatrix*w;gl_PointSize=(.5+l*3.4)*r.w*1.6*h*projectionMatrix[1][1]/-w.z;}',fragmentShader:'uniform sampler2D tx;uniform vec3 c;uniform float k;varying float a;void main(){gl_FragColor=vec4(c,texture2D(tx,gl_PointCoord).a*a*k);}'});const x=new T.Points(g,m);x.frustumCulled=false;x.renderOrder=5;x.layers.set(1);return caoAnh(m,x)};

// Vệt đèn loang dài trên mặt nước, chạy từ chân đèn về phía người xem đúng như ảnh gương của ngọn đèn. ds = [[x,z,độ cao đèn,rộng,màu,độ sáng]]
// Độ sâu lấy ở điểm gần máy hơn 1%: vệt nằm sát mặt nước, để đúng chỗ thì nhìn xa vài trăm mét là hai lớp tranh nhau và cả mảng vệt chớp tắt
XUONG.vet=(ds,o={})=>{const p=[],g=[],c=[],ix=[];ds.forEach(([x,z,h,r,m_,k=1],i)=>{const m=srgb(m_);for(const[u,v]of[[-1,0],[1,0],[1,1],[-1,1]]){p.push(x,o.y??.06,z);g.push(u,v,h*1.35,r);c.push(m.x*k,m.y*k,m.z*k)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(p,3));h.setAttribute('g',new T.Float32BufferAttribute(g,4));h.setAttribute('c',new T.Float32BufferAttribute(c,3));h.setIndex(ix);
  const m=new T.Mesh(h,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{uT:U.t,uFd:U.fd,k:{value:o.k??.5}},vertexShader:`attribute vec4 g;attribute vec3 c;varying vec2 w,b,q;varying vec3 vc;uniform float uFd;void main(){vec2 d=cameraPosition.xz-position.xz;float D=length(d),hc=max(cameraPosition.y,1.);d/=D;float s=mix(D,D*hc/(hc+g.z),g.y);w=position.xz+d*(D-s)+vec2(-d.y,d.x)*g.x*g.w*1.8*s/D;b=position.xz;q=g.zw;vc=c*exp(-pow(D*uFd,1.35));vec3 P=vec3(w.x,position.y,w.y);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);vec4 e=projectionMatrix*viewMatrix*vec4(mix(P,cameraPosition,.01),1.);gl_Position.z=e.z/e.w*gl_Position.w;}`,
  fragmentShader:`varying vec2 w,b,q;varying vec3 vc;uniform float uT,k;${NOISE}void main(){vec2 d=cameraPosition.xz-b;float D=length(d),hc=max(cameraPosition.y,1.);d/=D;vec2 r=cameraPosition.xz-w;float s=length(r),v=(hc*D/s-hc)/q.x,a=hc/s*230.,x=dot(w-b,vec2(-d.y,d.x))*D/(s*q.y);
  x+=(vn(vec2(a*.55,uT*.8+b.x))-.5)*1.1*v;float n=vn(vec2(x*.7+b.x,a*1.1-uT*1.3))*.6+vn(vec2(x*1.6+b.y,a*2.6+uT*1.1))*.4;float l=exp(-x*x*2.2)*smoothstep(0.,.05,v)*smoothstep(1.,.35,v)*(.22+1.2*smoothstep(.36,.7,n));gl_FragColor=vec4(vc*l*k,1.);}`}));m.frustumCulled=false;m.renderOrder=1;m.layers.set(1);return m};
// Bóng mềm dưới chân người, kéo dài về phía khuất nắng. o.huong: [x,z] hướng bóng ngả, o.dai: độ dài, o.k: độ đậm
XUONG.bongChan=(n,o={})=>{const g=new T.PlaneGeometry(2,2),h=o.huong||[0,0],l=hypot(...h)||1,m=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{d:{value:new T.Vector2(h[0]/l,h[1]/l)},L:{value:hypot(...h)?o.dai??1.1:.0},k:{value:o.k??.42},c:{value:srgb(o.mau||'#1a1428')}},
  vertexShader:'uniform vec2 d;uniform float L;varying vec2 u;void main(){u=position.xy;vec4 w=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);vec2 e=vec2(-d.y,d.x);vec2 q=d*(position.y*.5+.5)*(L*1.7+.16)-d*.16+e*position.x*mix(.2,.34,uv.y);if(L<.01)q=position.xy*.34;w.xz+=q*s;w.y+=.025*s;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'varying vec2 u;uniform float k,L;uniform vec3 c;void main(){float a=smoothstep(1.,.1,length(u));a*=a;if(L>.01){float v=u.y*.5+.5;a=(smoothstep(1.,.25,abs(u.x))*smoothstep(0.,.07,v)*smoothstep(1.,.72,v)*mix(1.,.5,v));}gl_FragColor=vec4(c,a*k);}'});const x=new T.InstancedMesh(g,m,n);x.frustumCulled=false;x.renderOrder=1;x.layers.set(1);return x};
/* ---------- mở gói: dữ liệu từ luồng dựng thành vật thể three.js ---------- */
export function moGoi({goc,hinh}){const hh=hinh.map(h=>{const g=new T.BufferGeometry();for(const[k,[a,n,c,rieng]]of Object.entries(h.at))g.setAttribute(k,rieng?new T.InstancedBufferAttribute(a,n,c):new T.BufferAttribute(a,n,c));if(h.ix)g.setIndex(new T.BufferAttribute(h.ix,1));g.boundingSphere=new T.Sphere(V(...h.cau.slice(0,3)),h.cau[3]);return g});
  const n=r=>{let o;if(r.tao)o=XUONG[r.tao[0]](...r.tao[1]);else if(r.vl){const v=vatLieu(r.vl,r.im);if(r.im){o=new T.InstancedMesh(hh[r.g],v,0);o.instanceMatrix=new T.InstancedBufferAttribute(r.im,16);o.count=r.im.length/16;o.frustumCulled=false;o.userData.tinh=!r.n}else{o=new T.Mesh(hh[r.g],v);o.frustumCulled=r.fc}o.castShadow=r.b;o.receiveShadow=r.nh}else o=new T.Group();
    if(r.n)o.name=r.n;if(r.tao){o.position.add(V(...r.p))}else o.position.set(...r.p);o.rotation.set(...r.q);o.scale.set(...r.s);o.visible=r.h;if(r.ro)o.renderOrder=r.ro;if(r.lop!=null)o.layers.set(r.lop);for(const c of r.c||[])o.add(n(c));return o};
  const sc=new T.Scene();for(const r of goc)sc.add(n(r));return sc}
