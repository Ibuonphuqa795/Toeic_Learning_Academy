// Vật liệu, shader và các vật thể đặc biệt. Chỉ chạy ở luồng chính, nơi có GPU.
// Mọi shader đều xuất màu sRGB vào ảnh nửa thực (có thể sáng quá 1), hau-ky.js lo phần còn lại.
import {T,PI,sin,cos,max,min,floor,hypot,V,M,MM,srgb,mau,mix,Khoi,ngau,O,tron2,clamp} from './nen3d.js';
export const U={t:{value:0},sun:{value:V(0,.2,-1).normalize()},fa:{value:V(.8,.8,.8)},fb:{value:V(1,.9,.7)},fd:{value:.002},fh:{value:0},fy:{value:0},gio:{value:1},den:{value:1}};
export const NOISE=`float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}
float fb3(vec2 p){return vn(p)*.55+vn(p*2.1+5.)*.3+vn(p*4.3+9.)*.15;}`;
const KHAI=`varying vec3 vWs;uniform vec3 uSun,uFa,uFb;uniform float uFd,uFh,uFy,uT,uDen;`;
const SUONG=`vec3 dS=vWs-cameraPosition;float lS=length(dS);vec3 vS=dS/lS;float fS=1.-exp(-pow(lS*uFd,1.35));
fS=clamp(fS+(1.-fS)*uFh*exp(-max(vWs.y-uFy,0.)*.09)*max(smoothstep(20.,160.,lS),step(uFy,-1.)),0.,1.);
vec3 cS=mix(uFa,uFb,pow(max(dot(vS,uSun),0.),3.));`;
const RAS=`vec3 kx=max(gl_FragColor.rgb,0.);gl_FragColor.rgb=mix(pow(kx,vec3(.41666))*1.055-.055,kx*12.92,vec3(lessThanEqual(kx,vec3(.0031308))));`;
/* ---------- họa tiết bề mặt, tính theo tọa độ thế giới ---------- */
const GAN='float gX=smoothstep(130.,25.,distance(vWs,cameraPosition));vec2 qU=abs(vNw.y)>.7?vWs.xz:vec2(abs(vNw.x)>.6?vWs.z:vWs.x,vWs.y);';
const HT={
  co:`${GAN}float q1=fb3(vWs.xz*.42+vWs.y*.16),q2=vn(vWs.xz*5.3+vWs.y*2.);diffuseColor.rgb*=.66+.5*q1+(.34*q2-.08)*gX;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.35,1.16,.62),smoothstep(.52,.8,fb3(vWs.xz*.13+3.))*.55);`,
  da:`${GAN}float q1=fb3(qU*.8+vWs.z*.2),q2=vn(qU*7.);diffuseColor.rgb*=.66+.5*q1+(.3*q2-.1)*gX;`,
  gach:`${GAN}vec2 bq=qU/vec2(.46,.2);float hg=floor(bq.y);bq.x+=mod(hg,2.)*.5;vec2 fb=fract(bq);float ma=smoothstep(.0,.07,min(fb.x,1.-fb.x))*smoothstep(.0,.13,min(fb.y,1.-fb.y));float rb=h21(vec2(floor(bq.x),hg));float q1=fb3(qU*.5+7.);diffuseColor.rgb*=(.74+.42*q1)*mix(1.,mix(.72,.86+.26*rb,ma),gX);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.095,.05),smoothstep(.6,.86,fb3(vec2(qU.x*.6,qU.y*.22)+1.))*.5);`,
  vua:`${GAN}float q1=fb3(vec2(qU.x*1.1,qU.y*.32)),q2=fb3(qU*2.7+4.);diffuseColor.rgb*=.7+.36*q1+.24*q2;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.42,.4,.36),smoothstep(.6,.84,fb3(vec2(qU.x*2.3,qU.y*.5)+9.))*.75);`,
  go:`${GAN}float q1=vn(vec2(qU.x*17.,qU.y*1.3)),q2=fb3(qU*.9);diffuseColor.rgb*=.68+.3*q2+.34*q1*gX;`,
  vay:`vec2 pv=vWs.xy*vec2(1.7,2.1);float hg=floor(pv.y);pv.x+=mod(hg,2.)*.5;vec2 fv=fract(pv)-vec2(.5,.08);float dv=length(fv*vec2(1.,.86));diffuseColor.rgb*=.62+.62*smoothstep(.62,.2,dv)*(.75+.25*sin(vWs.x*.2+uT*1.4));`,
  ngoi:`${GAN}float q1=fb3(vWs.xz*.8),q2=vn(vWs.xz*6.);diffuseColor.rgb*=.72+.42*q1+.18*q2*gX;`,
  lat:`${GAN}vec2 bq=vWs.xz/.62;vec2 fb=fract(bq);float ma=smoothstep(.0,.05,min(min(fb.x,1.-fb.x),min(fb.y,1.-fb.y)));float rb=h21(floor(bq));diffuseColor.rgb*=(.72+.46*fb3(vWs.xz*.35))*(abs(vNw.y)>.7?mix(1.,mix(.7,.86+.24*rb,ma),gX):1.);`};
const GO={// gồ ghề: đẩy pháp tuyến theo độ dốc của nhiễu
  co:'.9,2.6',da:'.7,3.4',vua:'.28,4.'};
const noi=s=>{Object.assign(s.uniforms,{uSun:U.sun,uFa:U.fa,uFb:U.fb,uFd:U.fd,uFh:U.fh,uFy:U.fy,uT:U.t,uDen:U.den,uGio:U.gio})};
function va(mat,ct,loai){const la=loai=='la',nen=loai=='sang',ho=!nen;
  mat.onBeforeCompile=s=>{noi(s);if(la)s.uniforms.tLa={value:veLa()};
    let v=s.vertexShader,f=s.fragmentShader;
    v=`varying vec3 vWs;uniform float uT,uGio;${ho?'varying vec3 vNw;':''}${la?'attribute vec2 uvl;attribute vec3 g;varying vec2 vUl;':''}${ct.ld?'attribute vec4 ld;varying vec3 vLd;':''}\n`+v
      .replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb*=vColor.rgb;'+(ct.ld?'vLd=ld.rgb*ld.rgb*4.;':''))
      .replace('#include <fog_vertex>','vWs=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz+cameraPosition;'+(ho?'vNw=(vec4(transformedNormal,0.)*viewMatrix).xyz;':''));
    if(ct.v)v=v.replace('#include <begin_vertex>','#include <begin_vertex>\n'+ct.v);
    if(la)v=v.replace('#include <project_vertex>',`vUl=uvl;vec4 mvPosition=vec4(transformed,1.);float sI=1.;
      #ifdef USE_INSTANCING
      mvPosition=instanceMatrix*mvPosition;sI=length(instanceMatrix[1].xyz);
      #endif
      vec4 wP=modelMatrix*mvPosition;float gi=sin(uT*1.15+wP.x*.31+wP.z*.23)*.6+sin(uT*2.7+wP.x*.9+wP.y*1.3)*.3;wP.xz+=vec2(1.,.55)*gi*g.z*uGio*sI;
      float qx=sin(uT*1.9+wP.x*2.1+wP.y*1.7)*.1*uGio;mvPosition=viewMatrix*wP;mvPosition.xy+=(g.xy+vec2(-g.y,g.x)*qx)*sI;gl_Position=projectionMatrix*mvPosition;`);
    f=KHAI+(ho?'varying vec3 vNw;':'')+(la?'uniform sampler2D tLa;varying vec2 vUl;':'')+(ct.ld?'varying vec3 vLd;':'')+NOISE+'\n'+f;
    if(la)f=f.replace('#include <color_fragment>',`#include <color_fragment>
      vec4 tl=texture2D(tLa,vUl);vec2 dU=fwidth(vUl)*1024.;float lo=max(0.,log2(max(dU.x,dU.y)));diffuseColor.rgb*=tl.rgb/max(tl.a,.02);diffuseColor.a=tl.a*(1.+lo*.28);`)
      .replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
      .replace('#include <opaque_fragment>',`float nX=pow(max(dot(normalize(vWs-cameraPosition),uSun),0.),5.);outgoingLight+=diffuseColor.rgb*uFb*nX*${(ct.xuyen??1.1).toFixed(2)};
      #include <opaque_fragment>`);
    else if(ct.c&&HT[ct.c])f=f.replace('#include <color_fragment>','#include <color_fragment>\n'+HT[ct.c]);
    if(ct.n&&GO[ct.n]){const[k,z]=GO[ct.n].split(',');f=f.replace('#include <normal_fragment_maps>',`{vec2 pN=(abs(vNw.y)>.55?vWs.xz:vec2(vWs.x+vWs.z,vWs.y))*${z};float a0=vn(pN)+.5*vn(pN*2.3),a1=vn(pN+vec2(.12,0.))+.5*vn((pN+vec2(.12,0.))*2.3),a2=vn(pN+vec2(0.,.12))+.5*vn((pN+vec2(0.,.12))*2.3);vec2 gN=vec2(a1-a0,a2-a0)/.12*${k}*.28*smoothstep(110.,12.,distance(vWs,cameraPosition));normal=normalize(normal+(viewMatrix*vec4(abs(vNw.y)>.55?vec3(-gN.x,0.,-gN.y):vec3(-gN.x*.7,-gN.y,-gN.x*.7),0.)).xyz);}`)}
    if(ct.ld)f=f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vLd*uDen;');
    if(ct.sang)f=f.replace('#include <opaque_fragment>',`outgoingLight*=${ct.sang.toFixed(2)};\n#include <opaque_fragment>`);
    f=f.replace('#include <colorspace_fragment>',RAS).replace('#include <fog_fragment>',(ct.f||'')+SUONG+'gl_FragColor.rgb=mix(gl_FragColor.rgb,cS,fS);');
    s.vertexShader=v;s.fragmentShader=f};
  const kh=loai+JSON.stringify(ct);mat.customProgramCacheKey=()=>kh;return mat}
const khoVL=new Map();
// Vật liệu dùng chung giữa các cảnh nên shader chỉ phải biên dịch một lần
export function vatLieu([loai,o,ct],rai){const k=JSON.stringify([loai,o,ct,!!rai]);let m=khoVL.get(k);if(m)return m;
  if(loai=='mo')m=new T.MeshLambertMaterial({vertexColors:true,...o});else if(loai=='bong')m=new T.MeshPhongMaterial({vertexColors:true,shininess:60,specular:0x555555,...o});else if(loai=='la')m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,alphaTest:.42,alphaToCoverage:true,...o});else m=new T.MeshBasicMaterial({vertexColors:true,...o});
  va(m,ct,loai);khoVL.set(k,m);return m}

/* ---------- tập vẽ lá: 4 x 4 ô, vẽ bằng nét cọ ---------- */
let tapLa=null;
export function veLa(){if(tapLa)return tapLa;const c=document.createElement('canvas'),N=1024,S=256;c.width=c.height=N;const x=c.getContext('2d'),R=ngau(77),xam=(v,a=1)=>{v=floor(clamp(v)*255);return`rgba(${v},${v},${v},${a})`};
  const o=(i,f)=>{x.save();x.beginPath();x.rect(i%4*S+2,floor(i/4)*S+2,S-4,S-4);x.clip();x.translate(i%4*S+S/2,floor(i/4)*S+S/2);f();x.restore()};
  const la=(px,py,d,r,g,v)=>{x.save();x.translate(px,py);x.rotate(g);x.fillStyle=xam(v);x.beginPath();x.moveTo(-d,0);x.quadraticCurveTo(-d*.2,-r,d,0);x.quadraticCurveTo(-d*.2,r,-d,0);x.fill();x.strokeStyle=xam(v*.8,.6);x.lineWidth=1.2;x.beginPath();x.moveTo(-d*.8,0);x.lineTo(d*.7,0);x.stroke();x.restore()};
  const cum=(n,d,r,ban,dau)=>{for(let i=0;i<n;i++){const t=i/n,q=Math.sqrt(R())*ban*(1.06-t*.32),a=R()*6.28;la(cos(a)*q,sin(a)*q,d*(.75+R()*.5),r*(.8+R()*.4),a+(R()-.5)*1.7+(dau||0),.48+t*.42+R()*.12)}};
  o(O.LA,()=>cum(120,23,11,100));o(O.LA2,()=>cum(170,16,9,102));
  o(O.THONG,()=>{for(let b=0;b<30;b++){const q=Math.sqrt(R())*78,a=R()*6.28,px=cos(a)*q,py=sin(a)*q,t=b/30;for(let i=0;i<34;i++){const g=R()*6.28,d=24+R()*20;x.strokeStyle=xam(.42+t*.42+R()*.18);x.lineWidth=2.1;x.beginPath();x.moveTo(px,py);x.lineTo(px+cos(g)*d,py+sin(g)*d);x.stroke()}}});
  o(O.HOA,()=>{for(let i=0;i<78;i++){const q=Math.sqrt(R())*98,a=R()*6.28,px=cos(a)*q,py=sin(a)*q,t=i/78,r=12+R()*7,g=R()*6;for(let j=0;j<5;j++){const b=g+j*1.256;x.fillStyle=xam(.62+t*.3+R()*.1);x.beginPath();x.ellipse(px+cos(b)*r*.62,py+sin(b)*r*.62,r*.62,r*.44,b,0,7);x.fill()}x.fillStyle=xam(1);x.beginPath();x.arc(px,py,r*.17,0,7);x.fill()}});
  o(O.TRE,()=>{x.strokeStyle=xam(.55);x.lineWidth=2.4;x.beginPath();x.moveTo(-110,-70);x.quadraticCurveTo(0,-50,96,36);x.stroke();for(let i=0;i<40;i++){const t=R(),px=mix(-108,92,t),py=-70+t*t*100+(R()-.5)*16;la(px+8,py+26,34+R()*14,6.5,1.05+(R()-.5)*1.1,.55+R()*.42)}});
  o(O.DUA,()=>{for(let i=0;i<30;i++)for(const s of[-1,1]){const t=i/30,px=-122+t*240,d=112*(.55+.45*sin(Math.min(1,t*1.1)*PI))*(1-t*.5);x.fillStyle=xam(.5+.34*t+R()*.18);x.beginPath();x.moveTo(px-3.4,0);x.quadraticCurveTo(px+d*.24,s*d*.5,px+d*.62,s*d*.98);x.quadraticCurveTo(px+d*.36,s*d*.44,px+3.4,0);x.fill()}x.strokeStyle=xam(.95);x.lineWidth=5;x.beginPath();x.moveTo(-126,0);x.lineTo(122,0);x.stroke()});
  o(O.CO,()=>{for(let i=0;i<54;i++){const px=(R()-.5)*120,d=120+R()*116,l=(R()-.5)*130;x.strokeStyle=xam(.5+R()*.5);x.lineWidth=4;x.beginPath();x.moveTo(px,126);x.quadraticCurveTo(px+l*.2,126-d*.6,px+l,126-d);x.stroke()}});
  o(O.CHUOI,()=>{x.fillStyle=xam(.85);x.beginPath();x.ellipse(0,0,124,52,0,0,7);x.fill();for(let i=0;i<34;i++){const px=-116+i*7;x.strokeStyle=xam(.62+R()*.2);x.lineWidth=2;for(const s of[-1,1]){x.beginPath();x.moveTo(px,0);x.lineTo(px+16,s*56);x.stroke()}}x.globalCompositeOperation='destination-out';for(let i=0;i<9;i++)for(const s of[-1,1]){const px=-100+R()*200;x.lineWidth=2+R()*5;x.beginPath();x.moveTo(px,s*(14+R()*14));x.lineTo(px+14,s*60);x.stroke()}x.globalCompositeOperation='source-over';x.strokeStyle=xam(1);x.lineWidth=6;x.beginPath();x.moveTo(-126,0);x.lineTo(124,0);x.stroke()});
  o(O.LAU,()=>{for(let i=0;i<16;i++){const px=(R()-.5)*90,d=150+R()*70,l=(R()-.3)*90,ex=px+l,ey=126-d;x.strokeStyle=xam(.55);x.lineWidth=2.6;x.beginPath();x.moveTo(px,126);x.quadraticCurveTo(px+l*.2,126-d*.6,ex,ey);x.stroke();for(let j=0;j<26;j++){const t=j/26;x.strokeStyle=xam(.9+R()*.1,.8);x.lineWidth=2.2;x.beginPath();x.moveTo(ex-t*l*.4,ey+t*46);x.lineTo(ex-t*l*.4+(R()-.2)*22,ey+t*46-8+R()*12);x.stroke()}}});
  o(O.CANH,()=>{const g=x.createLinearGradient(-90,0,90,0);g.addColorStop(0,xam(1));g.addColorStop(1,xam(.72));x.fillStyle=g;x.beginPath();x.moveTo(-104,0);x.bezierCurveTo(-50,-84,60,-76,104,-12);x.bezierCurveTo(92,0,92,2,104,14);x.bezierCurveTo(60,76,-50,84,-104,0);x.fill()});
  o(O.LATHUA,()=>cum(52,22,11,104));
  o(O.GIAY,()=>{for(let i=0;i<96;i++){const q=Math.sqrt(R())*100,a=R()*6.28,px=cos(a)*q,py=sin(a)*q,t=i/96,r=13+R()*6,g=R()*6;for(let j=0;j<3;j++){const b=g+j*2.094;x.fillStyle=xam(.6+t*.34+R()*.08);x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+cos(b-.8)*r*1.1,py+sin(b-.8)*r*1.1,px+cos(b)*r*1.4,py+sin(b)*r*1.4);x.quadraticCurveTo(px+cos(b+.8)*r*1.1,py+sin(b+.8)*r*1.1,px,py);x.fill()}x.fillStyle=xam(1);x.fillRect(px-1.5,py-1.5,3,3)}});
  tapLa=new T.CanvasTexture(c);tapLa.premultiplyAlpha=true;tapLa.anisotropy=4;tapLa.generateMipmaps=true;tapLa.minFilter=T.LinearMipmapLinearFilter;return tapLa}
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
XUONG.troi=o=>{const tr=o.trang;const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{...chungU(),a:{value:srgb(o.dinh)},b:{value:srgb(o.giua)},m1:{value:srgb(o.may)},m2:{value:srgb(o.mayToi)},k:{value:o.doMay??.5},st:{value:o.sao||0},r:{value:o.matTroi??.0009},sc:{value:srgb(o.mauMatTroi||'#fff4d6')},uM:{value:tr?V(...tr.huong).normalize():V(0,-1,0)},rM:{value:tr?.co||0},cM:{value:srgb(tr?.mau||'#fff3d0')},cao:{value:o.mayCao??1}},
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}',
  fragmentShader:`varying vec3 d;uniform vec3 uSun,uFa,uFb,a,b,m1,m2,sc,uM,cM;uniform float uT,k,st,r,rM,cao;${NOISE}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,uSun),0.);vec3 hz=mix(uFa,uFb,pow(s,3.));
  vec3 c=mix(hz,b,smoothstep(0.,.26,y));c=mix(c,a,smoothstep(.16,.75,y));c+=(uFb-c)*pow(s,14.)*.55;
  vec2 q=v.xz/(y+.13);vec2 w=q*vec2(.55,.9)+vec2(uT*.006,0.);vec2 uo=vec2(fbm(w*.7+3.),fbm(w*.7+8.));float n=fbm(w+uo*1.1),n2=fbm(w+uSun.xz*.2+uo*1.1);
  n+=(fbm(w*3.6+uo*2.)-.48)*.2;float e=smoothstep(1.-k,1.2-k*.55,n)*smoothstep(.015,.16,y);float l=clamp(.5+(n-n2)*3.6,0.,1.);
  float ti=fbm(vec2(q.x*.35+q.y*.2,q.y*2.6)+uT*.004);ti=smoothstep(.52,.86,ti)*smoothstep(.1,.4,y)*.4*cao;
  float dM=0.;if(st>0.){vec2 g=v.xz/(y+.35)*70.;vec2 ig=floor(g);float h=h21(ig);float o=h21(ig+7.);vec2 f=fract(g)-.5-(vec2(h,o)-.5)*.6;c+=st*step(.9,h)*smoothstep(.02+.09*o,0.,length(f))*(.5+.5*sin(uT*1.6+h*90.))*smoothstep(.08,.4,y)*mix(vec3(.75,.85,1.),vec3(1.,.9,.7),o)*1.3;
    float da=smoothstep(.35,0.,abs(dot(v,normalize(vec3(.62,-.35,.5)))))*fbm(v.xz*5.+v.y*3.);c+=st*vec3(.16,.15,.26)*da*da*1.6*smoothstep(.1,.5,y);}
  if(rM>0.){float cm=dot(v,uM);float g=acos(clamp(cm,-1.,1.));dM=smoothstep(rM,rM*.955,g);vec3 tx=normalize(cross(uM,vec3(0.,1.,0.))),ty=cross(tx,uM);vec2 pm=vec2(dot(v,tx),dot(v,ty))/rM;float bien=smoothstep(.42,.7,fbm(pm*1.5+4.));vec3 mt=cM*(1.06-.24*bien)*(1.-.22*dot(pm,pm));
    c+=cM*(exp(-g*9.)*.34+exp(-max(g-rM,0.)*42.)*.5);c=mix(c,mt,dM);}
  c=mix(c,m1,ti*(1.-dM*.7));c=mix(c,mix(m2,m1,l)+uFb*pow(s,6.)*.25*(1.-e),e*.92*(1.-dM*.55));float dk=smoothstep(1.-r,1.-r*.72,s);c=mix(c,sc*1.7,dk*(1.-e*.6));
  gl_FragColor=vec4(c+(h21(gl_FragCoord.xy)-.5)/160.,1.);}`});
  const x=new T.Mesh(new T.SphereGeometry(1,48,24),m);x.frustumCulled=false;x.renderOrder=-10;return x};
// Mặt nước phản chiếu thật: vẽ cảnh lật ngược vào ảnh phụ, kéo dài vệt sáng theo gợn sóng
XUONG.nuoc=o=>{const rt=new T.WebGLRenderTarget(512,512,{samples:0,type:T.HalfFloatType}),tm=new T.Matrix4();
  const m=new T.ShaderMaterial({uniforms:{...chungU(),tR:{value:rt.texture},tm:{value:tm},c1:{value:srgb(o.sau)},c2:{value:srgb(o.nong||o.sau)},gs:{value:srgb(o.lapLanh||'#ffffff')},s:{value:o.song??1},f0:{value:o.guong??.35},sp:{value:o.nang??1},cs:{value:o.coSong??1},keo:{value:o.keo??1}},
    vertexShader:'uniform mat4 tm;varying vec4 q;varying vec3 vWs;void main(){vec4 w=modelMatrix*vec4(position,1.);vWs=w.xyz;q=tm*w;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:`varying vec4 q;varying vec3 vWs;uniform vec3 uSun,uFa,uFb,c1,c2,gs;uniform float uFd,uFh,uFy,uT,s,f0,sp,cs,keo;uniform sampler2D tR;${NOISE}
    vec2 gr(vec2 p){float e=.07;float a=vn(p),b=vn(p+vec2(e,0.)),c=vn(p+vec2(0.,e));return vec2(b-a,c-a)/e;}
    void main(){vec2 p=vWs.xz*cs;vec3 dv=vWs-cameraPosition;float L=length(dv);vec3 v=dv/L;
    vec2 g=gr(p*vec2(.28,.42)+uT*vec2(.25,.12))*.55+gr(p*vec2(.9,1.25)-uT*vec2(.3,.42))*.3+gr(p*vec2(2.6,3.1)+uT*vec2(.5,-.7))*.13*smoothstep(160.,20.,L)+gr(p*vec2(6.1,7.3)-uT*vec2(.9,.6))*.05*smoothstep(60.,6.,L);
    g*=s;float far=1./(1.+L*.012);vec3 n=normalize(vec3(-g.x*far,1.,-g.y*far));
    vec2 uv=q.xy/q.w+g*vec2(.018,.05)*(.35+.65*far);float gt=h21(gl_FragCoord.xy+fract(uT)*17.)-.5;vec3 r=vec3(0.);float tw=0.;
    for(int i=0;i<6;i++){float k=(float(i)-2.5+gt)/2.5;float w=exp(-k*k*1.4);r+=texture2D(tR,clamp(uv+vec2(k*g.x*.006,k*.024*keo*(.35+min(s,1.5))),.002,.998)).rgb*w;tw+=w;}r/=tw;
    float fr=f0+(1.-f0)*pow(1.-clamp(-v.y,0.,1.),3.2);vec3 deep=mix(c2,c1,smoothstep(.1,.55,fbm(p*.03+g*.2)));deep+=c2*max(0.,g.x+g.y)*.1;
    vec3 c=mix(deep,r,clamp(fr,0.,.96));vec3 h=normalize(uSun-v);float gl=pow(max(dot(n,h),0.),420.)+pow(max(dot(normalize(vec3(-g.x*.5,1.,-g.y*.5)),h),0.),90.)*.22;
    c+=gs*gl*sp*1.6;float fS=1.-exp(-pow(L*uFd,1.35));fS=clamp(fS+(1.-fS)*uFh*smoothstep(20.,160.,L),0.,1.);
    c=mix(c,mix(uFa,uFb,pow(max(dot(v,uSun),0.),3.)),fS);gl_FragColor=vec4(c,1.);}`});
  const w=new T.Mesh(new T.PlaneGeometry(o.rong||3000,o.rong||3000,1,1).rotateX(-PI/2),m);w.position.y=o.y||0;w.rt=rt;w.frustumCulled=false;w.name='nuoc';
  const vc=new T.PerspectiveCamera(),pl=new T.Plane(),n=V(0,1,0),cp=new T.Vector4(),qv=new T.Vector4(),tg=V(),cw=V(),rm=new T.Matrix4();
  w.ve=(r,sc,cam,rw,rh)=>{const y=w.position.y;cw.setFromMatrixPosition(cam.matrixWorld);if(cw.y<y)return;if(rt.width!=rw||rt.height!=rh)rt.setSize(rw,rh);
    vc.position.set(cw.x,2*y-cw.y,cw.z);rm.extractRotation(cam.matrixWorld);tg.set(0,0,-1).applyMatrix4(rm).add(cw);tg.y=2*y-tg.y;
    vc.up.set(0,1,0).applyMatrix4(rm).reflect(n);vc.lookAt(tg);vc.near=cam.near;vc.far=cam.far;vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);
    tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    pl.setFromNormalAndCoplanarPoint(n,tg.set(0,y-.05,0)).applyMatrix4(vc.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);
    const e=vc.projectionMatrix.elements;qv.set((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(qv));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;
    w.visible=false;const cu=r.getRenderTarget(),nu=r.shadowMap.needsUpdate;r.shadowMap.needsUpdate=false;r.setRenderTarget(rt);r.render(sc,vc);r.setRenderTarget(cu);r.shadowMap.needsUpdate=nu;w.visible=true};
  w.don=()=>rt.dispose();return w};
// Quầng sáng: các điểm phát sáng cộng màu, kích thước tính theo mét
XUONG.quang=(ds,o={})=>{const g=new T.BufferGeometry(),p=[],c=[],s=[];for(const[x,y,z,r,h]of ds){p.push(x,y,z);const k=srgb(h);c.push(k.x,k.y,k.z);s.push(r)}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('c',new T.Float32BufferAttribute(c,3));g.setAttribute('s',new T.Float32BufferAttribute(s,1));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:U.t,tx:{value:tronMo()},h:{value:800},k:{value:o.k??1},bay:{value:o.bay||0},uFd:U.fd},vertexShader:`attribute vec3 c;attribute float s;varying vec3 vc;uniform float h,uT,uFd,bay;void main(){vec3 q=position;float ph=q.x*3.+q.z*1.7;if(bay>0.)q+=vec3(sin(uT*.31+ph)*1.7+sin(uT*.83+ph*2.)*.6,sin(uT*.47+ph*1.3)*.9,cos(uT*.37+ph*.7)*1.6)*bay;vec4 w=modelViewMatrix*vec4(q,1.);float nh=bay>0.?pow(.5+.5*sin(uT*1.3+ph*5.),2.5):.88+.12*sin(uT*2.+ph);vc=c*exp(-pow(-w.z*uFd*.8,1.35))*nh;gl_Position=projectionMatrix*w;gl_PointSize=clamp(s*1.5*h*projectionMatrix[1][1]/-w.z,0.,700.);}`,fragmentShader:'uniform sampler2D tx;uniform float k;varying vec3 vc;void main(){gl_FragColor=vec4(vc*texture2D(tx,gl_PointCoord).a*k,1.);}'});
  const x=new T.Points(g,m);x.frustumCulled=false;x.renderOrder=5;return caoAnh(m,x)};
// Hoa đăng: mỗi từ đã thuộc là một chiếc đèn sen sáng lên trong cảnh
XUONG.hoaDang=(vt,co=1,noi=true)=>{const k=new Khoi(),n=9,nong=mau('#fff0b8'),hong=mau('#ff5fa0'),nhat=mau('#ffc2dc');for(let v=0;v<3;v++)for(let i=0;i<n;i++){const g=new T.SphereGeometry(1,5,5,PI*.25,PI*.5,.12,PI-.24),a=(i+v*.5)/n*2*PI,L=.6-v*.09;k.them(g,p=>{const t=clamp(hypot(p.x,p.z)*1.5+p.y*.5);return tron2(tron2(nong,nhat,clamp(t*1.5)),hong,clamp(t*1.7-.7))},MM(M(0,.02,0,0,a,0),M(0,0,.07,1.02-v*.36,0,0),M(0,L/2,0,0,0,0,.18,L/2,.12),M(0,0,-.7)))}
  k.them(new T.CylinderGeometry(.06,.07,.26,8),'#fffbe0',M(0,.18,0));k.them(new T.CylinderGeometry(.42,.36,.05,14),'#1f6b45',M(0,.02,0));
  const im=new T.InstancedMesh(k.hinh(),vatLieu(['sang',{},{sang:1.12}],1),vt.length);im.frustumCulled=false;const q=XUONG.quang(vt.map(p=>[p[0],p[1]+.35*co,p[2],2.6*co,'#ff9a5c']),{k:.4}),sz=q.geometry.attributes.s,ps=q.geometry.attributes.position,cur=new Float32Array(vt.length),g=new T.Group();g.add(im,q);let so=0;
  g.dat=n=>{so=n};g.ngay=()=>{for(let i=0;i<cur.length;i++)cur[i]=i<so?1:0};
  g.chay=(t,dt)=>{let co_=0;for(let i=0;i<vt.length;i++){const d=i<so?1:0;cur[i]+=(d-cur[i])*min(1,dt*2.2);if(cur[i]>.002)co_=i+1;const p=vt[i],b=noi?sin(t*1.1+i*1.7)*.05*co:0,x=p[0]+(noi?sin(t*.13+i)*.5*co:0),e=cur[i]*(1+.25*sin(cur[i]*PI));im.setMatrixAt(i,M(x,p[1]+b,p[2],noi?sin(t*.9+i)*.05:0,i+t*.05,noi?cos(t*.8+i*2)*.05:0,max(.0001,e*co)));ps.setXYZ(i,x,p[1]+b+.35*co,p[2]);sz.setX(i,2.6*co*cur[i])}im.count=co_;im.instanceMatrix.needsUpdate=true;ps.needsUpdate=true;sz.needsUpdate=true};g.name='den';g.chay(0,0);im.count=vt.length;return g};
// Biển mây nhìn từ trên cao
XUONG.bienMay=o=>{const m=new T.Mesh(new T.PlaneGeometry(o.rong||1500,o.rong||1500).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...chungU(),o:{value:o.dam},s:{value:o.co},p:{value:o.lech||0},c1:{value:srgb(o.sang||'#fffbf2')},c2:{value:srgb(o.toi||'#b8bde6')}},vertexShader:'varying vec3 w;void main(){vec4 a=modelMatrix*vec4(position,1.);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}',
  fragmentShader:`varying vec3 w;uniform vec3 uSun,uFa,uFb,c1,c2;uniform float uT,o,s,p;${NOISE}void main(){vec2 q=w.xz*s+p+vec2(uT*.022,uT*.008);float u=fbm(q*.8)*.9;float n=fbm(q+u)+(fbm(q*4.+u*2.)-.48)*.18,n2=fbm(q+uSun.xz*.3+u);float a=smoothstep(.32,.6,n);float l=clamp(.55+(n-n2)*3.,0.,1.);vec3 v=normalize(w-cameraPosition);vec3 hz=mix(uFa,uFb,pow(max(dot(v,uSun),0.),3.));vec3 c=mix(c2,c1,l);c+=uFb*pow(max(dot(v,uSun),0.),8.)*.35*l;float L=length(w-cameraPosition);c=mix(c,hz,1.-exp(-L*.0024));a=mix(a,1.,smoothstep(120.,600.,L));gl_FragColor=vec4(c,a*o*smoothstep(8.,40.,L));}`}));m.position.y=o.y;m.renderOrder=2;return m};
// Dải sương, mây lưng chừng núi: các tấm đứng quay về máy quay, tan ở mép. ds = [[x,y,z,rộng,cao,độ đậm]]
XUONG.suong=(ds,o={})=>{const p=[],g=[],a=[],ix=[];ds.forEach(([x,y,z,w,h,d],i)=>{for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);g.push(u,v,w/2,h/2);a.push(d,i*7.3)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(p,3));h.setAttribute('g',new T.Float32BufferAttribute(g,4));h.setAttribute('a',new T.Float32BufferAttribute(a,2));h.setIndex(ix);
  const m=new T.Mesh(h,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{...chungU(),c1:{value:srgb(o.sang||'#ffffff')},v:{value:o.troi??.02}},vertexShader:'attribute vec4 g;attribute vec2 a;varying vec2 u,k;varying vec3 w;varying float gn;void main(){vec4 b=modelViewMatrix*vec4(position,1.);gn=smoothstep(4.,26.,-b.z);b.xy+=g.xy*g.zw;u=g.xy;k=a;w=position;gl_Position=projectionMatrix*b;}',
  fragmentShader:`varying vec2 u,k;varying vec3 w;varying float gn;uniform vec3 uSun,uFa,uFb,c1;uniform float uT,v;${NOISE}void main(){vec2 q=u*vec2(1.7,.75)+k.y+vec2(uT*v,0.);float n=fbm(q+fbm(q*1.6+uT*v*.6)*.9);float m=(1.-smoothstep(.35,1.,length(u*vec2(1.,1.05))));float a=smoothstep(.28,.72,n*(.55+.65*m))*m;vec3 d=normalize(w-cameraPosition);vec3 c=mix(mix(uFa,c1,.55),uFb,pow(max(dot(d,uSun),0.),3.)*.8)*(.93+.14*n);gl_FragColor=vec4(c,a*k.x*gn);}`}));m.frustumCulled=false;m.renderOrder=4;m.layers.set(1);return m};
// Cánh hoa bay trong một khoảng không: tam = tâm, rong = kích thước hộp
XUONG.canhRoi=o=>{const n=o.n||120,R=ngau(o.hat||3),b=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,.72);b.index=q.index;b.setAttribute('position',q.attributes.position);b.setAttribute('uv',q.attributes.uv);const a=new Float32Array(n*4),c=new Float32Array(n*3);for(let i=0;i<n;i++){a.set([R(),R(),R(),R()],i*4);const h=srgb(o.mau[floor(R()*o.mau.length)]);c.set([h.x,h.y,h.z],i*3)}b.setAttribute('r',new T.InstancedBufferAttribute(a,4));b.setAttribute('c',new T.InstancedBufferAttribute(c,3));b.instanceCount=n;
  const m=new T.Mesh(b,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...chungU(),t0:{value:V(...o.tam)},kt:{value:V(...o.rong)},co:{value:o.co||.12},tLa:{value:veLa()},g:{value:V(...(o.gio||[.5,-.45,.15]))}},vertexShader:`attribute vec4 r;attribute vec3 c;varying vec2 u;varying vec3 vc;varying vec3 vN;varying float mo;uniform float uT,co;uniform vec3 t0,kt,g;mat3 xo(vec3 a,float t){a=normalize(a);float s=sin(t),c=cos(t),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+c,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+c);}
    void main(){vec3 f=fract(r.xyz+g*uT*(.7+r.w*.6)/kt);vec3 p=t0+(f-.5)*kt+vec3(sin(uT*1.1+r.w*40.),0.,cos(uT*.9+r.x*40.))*.35;mat3 X=xo(vec3(r.x-.5,r.y-.3,r.z-.5),uT*(1.+r.w*2.)+r.w*30.);vec3 q=position*co*(.7+r.w*.7);q.z+=position.x*position.x*co*.9;vN=X*vec3(0.,0.,1.);mo=smoothstep(3.,11.,distance(p,cameraPosition))*smoothstep(0.,.08,f.y)*smoothstep(1.,.92,f.y)*smoothstep(0.,.05,f.x)*smoothstep(1.,.95,f.x);u=uv;vc=c;gl_Position=projectionMatrix*viewMatrix*vec4(p+X*q*mo,1.);}`,
    fragmentShader:`varying vec2 u;varying vec3 vc,vN;varying float mo;uniform vec3 uSun,uFb;uniform sampler2D tLa;void main(){vec4 t=texture2D(tLa,vec2(.252+u.x*.246,.252+u.y*.246));if(t.a<.5)discard;gl_FragColor=vec4(vc*(t.rgb/t.a)*(.72+.38*abs(dot(normalize(vN),uSun)))+uFb*.06,1.);}`}));m.frustumCulled=false;m.layers.set(1);return m};
// Đàn chim lượn vòng, vỗ cánh rồi liệng. ds = [[tâm x,y,z, bán kính, tốc độ, cỡ]]
XUONG.chim=(ds,o={})=>{const b=new T.InstancedBufferGeometry(),c=1,d=[];const t=(...v)=>d.push(...v.flat()),sx=[-1,1];for(const s of sx){const A=[0,0,.22],B=[0,0,-.18],C=[s*.55*c,.03,.16],D=[s*.5*c,.03,-.1],E=[s*1.15*c,0,-.12];s>0?t(A,C,B,C,D,B,C,E,D):t(A,B,C,C,B,D,C,D,E)}t([-.07,-.02,-.1],[0,.03,.5],[.07,-.02,-.1],[-.07,0,-.1],[.07,0,-.1],[0,0,-.42]);b.setAttribute('position',new T.Float32BufferAttribute(d,3));const n=ds.length,R=ngau(9);b.setAttribute('a',new T.InstancedBufferAttribute(new Float32Array(ds.flatMap(x=>x.slice(0,4))),4));b.setAttribute('r',new T.InstancedBufferAttribute(new Float32Array(ds.flatMap(x=>[x[4],x[5],R()*6.28])),3));b.instanceCount=n;
  const m=new T.Mesh(b,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...chungU(),c1:{value:srgb(o.mau||'#fdfaf2')}},vertexShader:`attribute vec4 a;attribute vec3 r;uniform float uT;varying vec3 vWs;varying float l;void main(){float g=uT*r.x+r.z;vec3 p=position*r.y;float vo=sin(uT*(5.+r.z*.3)+r.z*7.)*smoothstep(-.3,.6,sin(uT*.5+r.z*3.));float x=abs(position.x);p.y+=(vo*.55*x*x+.12*x-.06)*r.y;float h=-g;p.xz=mat2(cos(h),sin(h),-sin(h),cos(h))*p.xz;if(r.x<0.)p.xz=-p.xz;l=.7+.3*vo*sign(position.x)+.1;vec4 w=vec4(a.xyz+vec3(cos(g)*a.w,sin(g*2.+r.z)*a.w*.07,sin(g)*a.w*.6)+p,1.);vWs=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vWs;varying float l;uniform vec3 uSun,uFa,uFb,c1;uniform float uFd,uFh,uFy;void main(){${SUONG}gl_FragColor=vec4(mix(c1*l,cS,fS),1.);}`}));m.frustumCulled=false;return m};
// Lửa phun từ miệng rồng
XUONG.lua=o=>{const n=520,g=new T.BufferGeometry(),a=new Float32Array(n*4),R=ngau(5);for(let i=0;i<n;i++)a.set([R(),R(),R(),R()],i*4);g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('r',new T.BufferAttribute(a,4));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:U.t,o:{value:V(...o)},k:{value:0},h:{value:800}},vertexShader:`attribute vec4 r;uniform float uT,k,h;uniform vec3 o;varying float l;varying float q;void main(){l=fract(uT*(.55+r.x*.35)+r.y);q=r.z;float d=l*(20.+r.x*12.)*k;vec3 p=o+vec3(d,sin(l*3.)*1.2+l*l*7.*r.w,0.)+(vec3(r.y,r.z,r.w)-.5)*(1.+l*11.)+vec3(0.,sin(uT*9.+r.x*40.)*l*.8,0.);vec4 w=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*w;gl_PointSize=(1.6+l*8.5*(1.-l*.35))*k*h*projectionMatrix[1][1]/-w.z;}`,
  fragmentShader:'uniform float k;varying float l,q;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);vec3 c=mix(vec3(1.6,1.4,.9),vec3(1.3,.6,.1),smoothstep(0.,.3,l));c=mix(c,vec3(.75,.1,.03),smoothstep(.3,.85,l));gl_FragColor=vec4(c*a*a*(1.-smoothstep(.55,1.,l))*k*.12,1.);}'});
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

/* ---------- mở gói: dữ liệu từ luồng dựng thành vật thể three.js ---------- */
export function moGoi({goc,hinh}){const hh=hinh.map(h=>{const g=new T.BufferGeometry();for(const[k,[a,n,c]]of Object.entries(h.at))g.setAttribute(k,new T.BufferAttribute(a,n,c));if(h.ix)g.setIndex(new T.BufferAttribute(h.ix,1));g.boundingSphere=new T.Sphere(V(...h.cau.slice(0,3)),h.cau[3]);return g});
  const n=r=>{let o;if(r.tao)o=XUONG[r.tao[0]](...r.tao[1]);else if(r.vl){const v=vatLieu(r.vl,r.im);if(r.im){o=new T.InstancedMesh(hh[r.g],v,0);o.instanceMatrix=new T.InstancedBufferAttribute(r.im,16);o.count=r.im.length/16;o.frustumCulled=false}else{o=new T.Mesh(hh[r.g],v);o.frustumCulled=r.fc}o.castShadow=r.b;o.receiveShadow=r.nh}else o=new T.Group();
    if(r.n)o.name=r.n;if(r.tao){o.position.add(V(...r.p))}else o.position.set(...r.p);o.rotation.set(...r.q);o.scale.set(...r.s);o.visible=r.h;if(r.ro)o.renderOrder=r.ro;if(r.lop!=null)o.layers.set(r.lop);for(const c of r.c||[])o.add(n(c));return o};
  const sc=new T.Scene();for(const r of goc)sc.add(n(r));return sc}
