// Bộ đồ nghề 3D dùng chung cho sáu cảnh: gom khối, bầu trời, sương, mặt nước, đèn hoa đăng.
import * as T from '../vendor/three.module.min.js';
export {T};
export const {PI,sin,cos,abs,min,max,sqrt,pow,floor,hypot,atan2,exp}=Math;
export const clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const ngau=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const h2=(x,y)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)};
export const nhieu=(x,y)=>{const i=floor(x),j=floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return mix(mix(h2(i,j),h2(i+1,j),u),mix(h2(i,j+1),h2(i+1,j+1),u),v)};
export const fbm=(x,y,n=4)=>{let s=0,a=.5;while(n--){s+=a*nhieu(x,y);x=x*2.03+7.1;y=y*2.03+3.7;a*=.5}return s};
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const mau=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]};
export const srgb=h=>{h=parseInt(h.slice(1),16);return new T.Vector3((h>>16&255)/255,(h>>8&255)/255,(h&255)/255)};
const E=new T.Euler(),Q=new T.Quaternion(),P=V(),S=V();
export const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(P.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),S.set(sx,sy,sz));
// Gom nhiều hình thành một lưới duy nhất có màu theo đỉnh: mỗi cảnh chỉ còn vài lệnh vẽ.
export class Khoi{
  constructor(){this.p=[];this.n=[];this.c=[]}
  them(g,m,mtx,o={}){
    if(g.index)g=g.toNonIndexed();if(o.phang)g.computeVertexNormals();
    const a=g.attributes.position,b=g.attributes.normal,nm=mtx?new T.Matrix3().getNormalMatrix(mtx):null,v=V(),w=V(),fn=typeof m=='function',k=fn?null:(Array.isArray(m)?m:mau(m)),flip=mtx&&mtx.determinant()<0;
    for(let t=0;t<a.count;t+=3)for(const e of flip?[0,2,1]:[0,1,2]){const i=t+e;
      v.fromBufferAttribute(a,i);w.fromBufferAttribute(b,i);if(mtx){v.applyMatrix4(mtx);w.applyMatrix3(nm).normalize()}
      this.p.push(v.x,v.y,v.z);this.n.push(w.x,w.y,w.z);const c=fn?m(v,w):k;this.c.push(c[0],c[1],c[2])}
    return this}
  hop(x,y,z,w,h,d,m,ry=0,o){return this.them(HOP,m,M(x,y,z,0,ry,0,w,h,d),o)}
  tru(x,y,z,r1,r2,h,m,n=10,o={}){return this.them(new T.CylinderGeometry(r2,r1,h,n,1,!!o.ho),m,M(x,y+h/2,z,0,o.ry||0,0),o)}
  thanh(a,b,r,m,n=5){const d=V().subVectors(b,a),L=d.length(),q=new T.Quaternion().setFromUnitVectors(UP,d.normalize());return this.them(new T.CylinderGeometry(r,r,L,n,1,true),m,new T.Matrix4().compose(V().addVectors(a,b).multiplyScalar(.5),q,V(1,1,1)))}
  tam(a,b,c,d,m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));g.computeVertexNormals();return this.them(g,m)}
  gop(k,mtx){const v=V(),w=V(),nm=new T.Matrix3().getNormalMatrix(mtx),flip=mtx.determinant()<0;for(let t=0;t<k.p.length;t+=9)for(const e of flip?[0,6,3]:[0,3,6]){const i=t+e;v.set(k.p[i],k.p[i+1],k.p[i+2]).applyMatrix4(mtx);w.set(k.n[i],k.n[i+1],k.n[i+2]).applyMatrix3(nm).normalize();this.p.push(v.x,v.y,v.z);this.n.push(w.x,w.y,w.z);this.c.push(k.c[i],k.c[i+1],k.c[i+2])}return this}
  hinh(){const g=new T.BufferGeometry();for(const[k,a]of[['position',this.p],['normal',this.n],['color',this.c]])g.setAttribute(k,new T.Float32BufferAttribute(a,3));return g}
  luoi(mat,o={}){const m=new T.Mesh(this.hinh(),mat);m.castShadow=o.bong!==false;m.receiveShadow=o.nhan!==false;this.p=this.n=this.c=null;return m}
}
const HOP=new T.BoxGeometry(1,1,1),UP=V(0,1,0);
// Đổi sắc nhẹ theo vị trí để mặt phẳng không bị "nhựa"
export const loang=(h,k=.12,s=.35,h2)=>{const a=mau(h),b=h2?mau(h2):null;return v=>{const n=fbm(v.x*s+v.y*s*.7+9,v.z*s-v.y*s*.4+5,3)-.45,q=1+n*k*4;if(b){const t=clamp(n*2.6+.35);return a.map((x,i)=>mix(x,b[i],t))}return a.map(x=>x*q)}};
export const U={t:{value:0},sun:{value:V(0,.2,-1).normalize()},fa:{value:V(.8,.8,.8)},fb:{value:V(1,.9,.7)},fd:{value:.002},fh:{value:0},fy:{value:0}};
const SUONG=`vec3 dS=vWs-cameraPosition;float lS=length(dS);vec3 vS=dS/lS;float fS=1.-exp(-pow(lS*uFd,1.35));
fS=clamp(fS+(1.-fS)*uFh*exp(-max(vWs.y-uFy,0.)*.09)*smoothstep(20.,160.,lS),0.,1.);
vec3 cS=mix(uFa,uFb,pow(max(dot(vS,uSun),0.),3.));`;
const KHAI=`varying vec3 vWs;uniform vec3 uSun,uFa,uFb;uniform float uFd,uFh,uFy,uT;`;
const noi=s=>{Object.assign(s.uniforms,{uSun:U.sun,uFa:U.fa,uFb:U.fb,uFd:U.fd,uFh:U.fh,uFy:U.fy,uT:U.t})};
export const va=(mat,them)=>{mat.onBeforeCompile=s=>{noi(s);
  s.vertexShader='varying vec3 vWs;uniform float uT;\n'+s.vertexShader.replace('#include <fog_vertex>','vWs=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz+cameraPosition;');
  if(them?.v)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+them.v);
  s.fragmentShader=KHAI+'\n'+s.fragmentShader.replace('#include <fog_fragment>',(them?.f||'')+SUONG+(them?.sang?'gl_FragColor.rgb*=1.-fS;':'gl_FragColor.rgb=mix(gl_FragColor.rgb,cS,fS);'))};
  mat.customProgramCacheKey=()=>'va'+(them?.v||'')+(them?.f||'')+(them?.sang||'');return mat};
export const mo=(o={},them)=>va(new T.MeshLambertMaterial({vertexColors:true,...o}),them);
export const bong=(o={},them)=>va(new T.MeshPhongMaterial({vertexColors:true,shininess:60,specular:0x555555,...o}),them);
export const sang=(o={},them)=>va(new T.MeshBasicMaterial({vertexColors:true,...o}),them);
export const NOISE=`float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}`;
// Bầu trời: ba tầng màu, quầng nắng, mây vẽ bằng nhiễu, sao cho cảnh đêm
export function troi(o){
  const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{uT:U.t,uSun:U.sun,uFa:U.fa,uFb:U.fb,a:{value:srgb(o.dinh)},b:{value:srgb(o.giua)},m1:{value:srgb(o.may)},m2:{value:srgb(o.mayToi)},k:{value:o.doMay??.5},st:{value:o.sao||0},r:{value:o.matTroi??.0009},sc:{value:srgb(o.mauMatTroi||'#fff4d6')}},
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}',
  fragmentShader:`varying vec3 d;uniform vec3 uSun,uFa,uFb,a,b,m1,m2,sc;uniform float uT,k,st,r;${NOISE}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,uSun),0.);vec3 hz=mix(uFa,uFb,pow(s,3.));
  vec3 c=mix(hz,b,smoothstep(0.,.26,y));c=mix(c,a,smoothstep(.16,.75,y));c+=(uFb-c)*pow(s,14.)*.55;
  vec2 q=v.xz/(y+.13);vec2 w=q*vec2(.55,.9)+vec2(uT*.006,0.);float n=fbm(w+fbm(w*.7+3.)*.8),n2=fbm(w+uSun.xz*.22+fbm(w*.7+3.)*.8);
  float e=smoothstep(1.-k,1.18-k*.55,n)*smoothstep(.015,.16,y);float l=clamp(.55+(n-n2)*3.2,0.,1.);
  if(st>0.){vec2 g=v.xz/(y+.35)*70.;vec2 ig=floor(g);float h=h21(ig);float o=h21(ig+7.);vec2 f=fract(g)-.5-(vec2(h,o)-.5)*.6;c+=st*step(.93,h)*smoothstep(.09,0.,length(f))*(.55+.45*sin(uT*2.+h*90.))*smoothstep(.12,.45,y);}
  c=mix(c,mix(m2,m1,l),e*.9);float dk=smoothstep(1.-r,1.-r*.72,s);c=mix(c,sc,dk);
  gl_FragColor=vec4(c+(h21(gl_FragCoord.xy)-.5)/160.,1.);}`});
  const x=new T.Mesh(new T.SphereGeometry(1,48,24),m);x.frustumCulled=false;x.renderOrder=-10;return x}
// Mặt nước phản chiếu thật (vẽ cảnh lật ngược vào ảnh phụ), gợn sóng và vệt nắng
export class Nuoc extends T.Mesh{
  constructor(o){
    const rt=new T.WebGLRenderTarget(512,512,{samples:0}),tm=new T.Matrix4();
    const g=o.hinh||new T.PlaneGeometry(o.rong||3000,o.rong||3000,1,1).rotateX(-PI/2);
    super(g,new T.ShaderMaterial({transparent:!!o.trong,uniforms:{uT:U.t,uSun:U.sun,uFa:U.fa,uFb:U.fb,uFd:U.fd,uFh:U.fh,uFy:U.fy,tR:{value:rt.texture},tm:{value:tm},c1:{value:srgb(o.sau)},c2:{value:srgb(o.nong||o.sau)},gs:{value:srgb(o.lapLanh||'#ffffff')},s:{value:o.song??1},f0:{value:o.guong??.35},sp:{value:o.nang??1},cs:{value:o.coSong??1}},
    vertexShader:'uniform mat4 tm;varying vec4 q;varying vec3 vWs;void main(){vec4 w=modelMatrix*vec4(position,1.);vWs=w.xyz;q=tm*w;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:`varying vec4 q;varying vec3 vWs;uniform vec3 uSun,uFa,uFb,c1,c2,gs;uniform float uFd,uFh,uFy,uT,s,f0,sp,cs;uniform sampler2D tR;${NOISE}
    vec2 gr(vec2 p){float e=.07;float a=vn(p),b=vn(p+vec2(e,0.)),c=vn(p+vec2(0.,e));return vec2(b-a,c-a)/e;}
    void main(){vec2 p=vWs.xz*cs;vec3 dv=vWs-cameraPosition;float L=length(dv);vec3 v=dv/L;
    vec2 g=gr(p*vec2(.28,.42)+uT*vec2(.25,.12))*.55+gr(p*vec2(.9,1.25)-uT*vec2(.3,.42))*.3+gr(p*vec2(2.6,3.1)+uT*vec2(.5,-.7))*.13*smoothstep(160.,20.,L);
    g*=s;float far=1./(1.+L*.012);vec3 n=normalize(vec3(-g.x*far,1.,-g.y*far));
    vec2 uv=q.xy/q.w+g*vec2(.018,.05)*(.35+.65*far);vec3 r=texture2D(tR,clamp(uv,.002,.998)).rgb;
    float fr=f0+(1.-f0)*pow(1.-clamp(-v.y,0.,1.),3.2);vec3 deep=mix(c2,c1,smoothstep(.1,.55,fbm(p*.03+g*.2)));
    vec3 c=mix(deep,r,clamp(fr,0.,.96));vec3 h=normalize(uSun-v);float gl=pow(max(dot(n,h),0.),420.)+pow(max(dot(normalize(vec3(-g.x*.5,1.,-g.y*.5)),h),0.),90.)*.22;
    c+=gs*gl*sp;float fS=1.-exp(-pow(L*uFd,1.35));fS=clamp(fS+(1.-fS)*uFh*smoothstep(20.,160.,L),0.,1.);
    c=mix(c,mix(uFa,uFb,pow(max(dot(v,uSun),0.),3.)),fS);gl_FragColor=vec4(c,1.);}`}));
    this.position.y=o.y||0;this.rt=rt;this.cam=new T.PerspectiveCamera();this.tm=tm;this.frustumCulled=false;
    const pl=new T.Plane(),n=V(0,1,0),cp=new T.Vector4(),qv=new T.Vector4(),tg=V(),cw=V(),rm=new T.Matrix4();
    this.ve=(r,sc,cam,big)=>{const y=this.position.y,vc=this.cam;cw.setFromMatrixPosition(cam.matrixWorld);if(cw.y<y)return;
      const sz=big?1024:512;if(rt.width!=sz)rt.setSize(sz,sz);
      vc.position.set(cw.x,2*y-cw.y,cw.z);rm.extractRotation(cam.matrixWorld);tg.set(0,0,-1).applyMatrix4(rm).add(cw);tg.y=2*y-tg.y;
      vc.up.set(0,1,0).applyMatrix4(rm).reflect(n);vc.lookAt(tg);vc.near=cam.near;vc.far=cam.far;vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);
      tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
      pl.setFromNormalAndCoplanarPoint(n,tg.set(0,y-.05,0)).applyMatrix4(vc.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);
      const m=vc.projectionMatrix,e=m.elements;qv.set((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(qv));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;
      this.visible=false;const au=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;r.setRenderTarget(rt);r.clear();r.render(sc,vc);r.setRenderTarget(null);r.shadowMap.autoUpdate=au;this.visible=true}}
}
const tronMo=(()=>{const c=typeof document!='undefined'&&document.createElement('canvas');if(!c)return null;c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(.6,'rgba(255,255,255,.13)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
// Quầng sáng: các điểm phát sáng cộng màu, kích thước tính theo mét
export function quang(ds,o={}){const g=new T.BufferGeometry(),p=[],c=[],s=[];for(const[x,y,z,r,h]of ds){p.push(x,y,z);const k=srgb(h);c.push(k.x,k.y,k.z);s.push(r)}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('c',new T.Float32BufferAttribute(c,3));g.setAttribute('s',new T.Float32BufferAttribute(s,1));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:U.t,tx:{value:tronMo},h:{value:800},k:{value:o.k??1},uFd:U.fd},vertexShader:`attribute vec3 c;attribute float s;varying vec3 vc;uniform float h,uT,uFd;void main(){vec4 w=modelViewMatrix*vec4(position,1.);vc=c*exp(-pow(-w.z*uFd*.8,1.35))*(.88+.12*sin(uT*2.+position.x*3.+position.z));gl_Position=projectionMatrix*w;gl_PointSize=clamp(s*h*projectionMatrix[1][1]/-w.z,0.,600.);}`,fragmentShader:'uniform sampler2D tx;uniform float k;varying vec3 vc;void main(){gl_FragColor=vec4(vc*texture2D(tx,gl_PointCoord).a*k,1.);}'});
  const x=new T.Points(g,m);x.frustumCulled=false;x.onBeforeRender=(r)=>{const t=r.getRenderTarget();m.uniforms.h.value=(t?t.height:r.domElement.height)*.5};return x}
export function nangChieu(sc,o){sc.add(new T.HemisphereLight(o.troi,o.dat,o.kt??1.6));const d=new T.DirectionalLight(o.nang,o.kn??3);d.position.copy(o.tu);d.target.position.copy(o.den||V());sc.add(d,d.target);
  if(o.bong){d.castShadow=true;const c=d.shadow.camera,k=o.bong;c.left=-k;c.right=k;c.top=k;c.bottom=-k;c.near=1;c.far=o.xa||600;d.shadow.mapSize.set(o.net||2048,o.net||2048);d.shadow.bias=-.0006;d.shadow.normalBias=o.nb??.25;d.shadow.radius=3}return d}
// Đèn hoa đăng: mỗi từ đã thuộc là một chiếc đèn sáng lên trong cảnh
export function hoaDang(vt,co=1,troiNoi=true){const k=new Khoi(),n=8;for(let v=0;v<2;v++)for(let i=0;i<n;i++){const a=(i+v*.5)/n*2*PI,g=new T.ConeGeometry(.17,.55-v*.08,4,1);g.translate(0,.27,0);k.them(g,v?'#ffd1e6':'#ff8fc0',new T.Matrix4().multiplyMatrices(M(0,0,0,0,a,0),M(0,.02,.2-v*.06,.85-v*.42,0,0,1,1,.35)))}
  k.them(new T.CylinderGeometry(.07,.07,.3,6),'#fff3b0',M(0,.24,0));k.them(new T.CylinderGeometry(.34,.3,.05,10),'#8b2f63',M(0,.02,0));
  const im=new T.InstancedMesh(k.hinh(),sang({}),vt.length);im.frustumCulled=false;const q=quang(vt.map(p=>[p.x,p.y+.35*co,p.z,2.6*co,'#ff9a5c']),{k:.85}),sz=q.geometry.attributes.s,ps=q.geometry.attributes.position,cur=new Float32Array(vt.length),g=new T.Group();g.add(im,q);let so=0;
  g.dat=n=>{so=n};g.ngay=()=>{for(let i=0;i<cur.length;i++)cur[i]=i<so?1:0};
  g.chay=(t,dt)=>{for(let i=0;i<vt.length;i++){const d=i<so?1:0;cur[i]+=(d-cur[i])*min(1,dt*2.2);const p=vt[i],b=troiNoi?sin(t*1.1+i*1.7)*.05*co:0,x=p.x+(troiNoi?sin(t*.13+i)*.5*co:0),e=cur[i]*(1+.25*sin(cur[i]*PI));im.setMatrixAt(i,M(x,p.y+b,p.z,0,i+t*.05,0,max(.0001,e*co)));ps.setXYZ(i,x,p.y+b+.35*co,p.z);sz.setX(i,2.6*co*cur[i])}im.instanceMatrix.needsUpdate=true;ps.needsUpdate=true;sz.needsUpdate=true};g.chay(0,0);return g}
// Người mặc áo dài đội nón lá
export function aoDai(m1='#7a3fa0',non=true){const k=new Khoi(),da='#e8b48f',S=[[0,1.36],[.075,1.36],[.17,1.3],[.185,1.2],[.165,1.05],[.135,.93],[.175,.78],[.2,.62],[.235,.35],[.27,.14]].map(([r,y])=>new T.Vector2(r,y)).reverse();
  k.them(new T.LatheGeometry(S,14),loang(m1,.06,3),M(0,0,0,0,0,0,1,1,.72));k.them(new T.CylinderGeometry(.13,.17,.5,10),'#f4eef4',M(0,.27,0,0,0,0,1,1,.8));
  k.them(new T.CylinderGeometry(.045,.055,.14,8),da,M(0,1.41,0));k.them(new T.SphereGeometry(.105,12,9),da,M(0,1.55,.01,0,0,0,1,1.18,1.02));
  k.them(new T.SphereGeometry(.118,12,9),'#1d1418',M(0,1.575,-.025,0,0,0,1,1.12,1));k.them(new T.CapsuleGeometry(.07,.42,3,8),'#1d1418',M(0,1.3,-.12,.12,0,0,1.15,1,.5));
  for(const s of[-1,1]){k.thanh(V(s*.17,1.28,0),V(s*.235,1.0,.03),.043,m1,7);k.thanh(V(s*.235,1.0,.03),V(s*.2,.8,.12),.036,m1,7);k.them(new T.SphereGeometry(.036,7,5),da,M(s*.195,.77,.135));k.hop(s*.07,.03,.05,.08,.06,.22,'#5b2a4a')}
  if(non){k.them(new T.ConeGeometry(.31,.22,22,1,true),loang('#f0ddb0',.1,5),M(0,1.74,0));k.them(new T.ConeGeometry(.3,.2,22,1,true),'#b99a63',M(0,1.735,0,0,0,0,.98,-.02,.98))}return k}
export const TAN=new T.IcosahedronGeometry(1,1);
export function tanLa(r,s=1,ct=2){const g=new T.IcosahedronGeometry(1,ct),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),n=.78+.42*nhieu(x*2.2+s*9+5,z*2.2+y*1.7+s*3);a.setXYZ(i,x*n*r,y*n*r*.82,z*n*r)}g.computeVertexNormals();return g}
// Cây: thân và vài cụm tán, sáng ở ngọn, tối ở gốc tán
export function cay(k,x,y,z,h,r,o={}){const R=o.R||ngau(floor(x*31+z*17)),t1=mau(o.la||'#3f7a3a'),t2=mau(o.la2||'#8fb54a');k.thanh(V(x,y-.5,z),V(x+(R()-.5)*h*.1,y+h*.75,z+(R()-.5)*h*.1),r*.09+.06,o.than||'#5a4030',6);
  const n=o.n||5;for(let i=0;i<n;i++){const a=i/n*6.28+R(),d=i?r*.55:0,cy=y+h*(i?.72+R()*.2:.98),rr=r*(i?.55+R()*.2:.72);k.them(tanLa(rr,R(),o.ct??2),(v,w)=>{const q=clamp((v.y-cy)/rr*.5+.5)*.75+nhieu(v.x*1.7,v.z*1.7+v.y)*.35;return t1.map((c,j)=>mix(c,t2[j],q))},M(x+cos(a)*d,cy,z+sin(a)*d),{phang:o.phang!==false})}return k}
// Mái ngói cong kiểu cung đình Huế: bốn mái, góc hếch, sống mái, đường gân ngói
export function mai(k,x,y,z,w,d,h,o){const ri=o.ri??max(w-d,w*.3),up=o.up??h*.22,rv=o.rv??.5,m=mau(o.mau),m2=mau(o.toi||'#1f4a36'),N=o.net||7;
  const pt=(sd,u,v)=>{ // sd 0 trước 1 sau 2 trái 3 phải; u -1..1 dọc mép; v 0 nóc..1 diềm
    const c=v*v*rv+v*(1-rv),lift=up*pow(abs(u),3.2)*pow(v,2.4);let X,Z;if(sd<2){X=u*mix(ri/2,w/2,v);Z=(sd?-1:1)*d/2*v}else{Z=u*d/2*v;X=(sd==2?-1:1)*mix(ri/2,w/2,v)}return V(x+X,y+h*(1-(v*(1-rv)+(2*v-v*v)*rv))+lift,z+Z)};
  for(let sd=0;sd<4;sd++){const L=sd<2?w:d,n=max(4,floor(L/(o.gan||.55)));for(let i=0;i<n;i++)for(let j=0;j<N;j++){const u0=i/n*2-1,u1=(i+1)/n*2-1,um=(u0+u1)/2,v0=j/N,v1=(j+1)/N,a=pt(sd,u0,v0),b=pt(sd,um,v0),c=pt(sd,u1,v0),a1=pt(sd,u0,v1),b1=pt(sd,um,v1),c1=pt(sd,u1,v1),e=(o.go??.09)*(j||sd>1?1:1);b.y+=e;b1.y+=e;const q=.88+.24*h2(i+sd*50,j),k1=m.map((t,r)=>mix(t,m2[r],.12)*q),k2=m.map((t,r)=>mix(t,m2[r],.5)*q);
    const fl=sd==1||sd==2,A=[[a,a1,b1,b,k1],[b,b1,c1,c,k2]];for(const[p,r,s,t,cl]of A)fl^(sd==2)?k.tam(t.toArray(),s.toArray(),r.toArray(),p.toArray(),cl):k.tam(p.toArray(),r.toArray(),s.toArray(),t.toArray(),cl)}}
  const sv=o.song||'#e8d9b0',rr=o.rs||.16;k.hop(x,y+h+rr*.9,z,ri+.5,rr*2.6,rr*1.9,sv);
  for(const sx of[-1,1])for(const sz of[0,1]){let p=pt(sz,sx,0);for(let j=1;j<=N;j++){const q=pt(sz,sx,j/N);p.y+=j==1?rr*.6:0;const q2=q.clone();q2.y+=rr*.6;k.thanh(p,q2,rr*.8,sv,5);p=q2}k.them(new T.ConeGeometry(rr*.95,rr*3.6,5),sv,M(p.x,p.y+rr*.9,p.z,0,0,sx*-.8))}
  if(o.rong!==false)for(const s of[-1,1]){const c=new T.CatmullRomCurve3([V(0,0,0),V(.5,.35,0),V(.9,.1,0),V(1.3,.55,0),V(1.15,1.05,0),V(.75,1.0,0)].map(p=>p.multiplyScalar(rr*4.2)));k.them(new T.TubeGeometry(c,12,rr*.55,5),sv,M(x+s*(ri/2-rr*3.5),y+h+rr*1.8,z,0,s>0?0:PI,0))}
  // mặt dưới mái
  k.hop(x,y+.02,z,w*.9,.06,d*.9,o.duoi||'#6b2a1c');return k}
