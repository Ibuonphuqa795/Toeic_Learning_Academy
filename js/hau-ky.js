// Hậu kỳ: ánh sáng nở (bloom), tia nắng, chỉnh màu, tối góc, hạt phim, và màn sương tan khi đổi cảnh.
import {T} from './nen3d.js';
import {U,NOISE} from './vat-lieu.js';
const DINH='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class HauKy{
  constructor(r,nhe){this.r=r;this.nhe=nhe;const hf=r.extensions.has('EXT_color_buffer_float')||r.extensions.has('EXT_color_buffer_half_float')?T.HalfFloatType:T.UnsignedByteType,rt=(o={})=>new T.WebGLRenderTarget(8,8,{type:hf,depthBuffer:false,...o});
    this.A=rt({depthBuffer:true,samples:nhe?2:4});this.cu=rt({type:T.UnsignedByteType});// hai ảnh nhỏ để làm nóng: phải cùng định dạng và số mẫu với ảnh thật thì card mới dùng lại được
    this.am=rt({depthBuffer:true,samples:nhe?2:4});this.am2=rt({depthBuffer:true});this.b=[];this.c=[];for(let i=0;i<5;i++){this.b.push(rt());if(i<4)this.c.push(rt())}
    this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.sc=new T.Scene();this.tam=new T.Mesh(new T.PlaneGeometry(2,2));this.tam.frustumCulled=false;this.sc.add(this.tam);
    const sm=(uniforms,fragmentShader)=>new T.ShaderMaterial({uniforms,vertexShader:DINH,fragmentShader:'varying vec2 u;'+fragmentShader,depthTest:false,depthWrite:false});
    this.xuong=sm({t:{value:null},px:{value:new T.Vector2()},ng:{value:0}},`uniform sampler2D t;uniform vec2 px;uniform float ng;vec3 s(float x,float y){return min(texture2D(t,u+vec2(x,y)*px).rgb,vec3(6.));}
      void main(){vec3 a=s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.),b=s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.),c=s(0.,-2.)+s(0.,2.)+s(-2.,0.)+s(2.,0.);vec3 e=a*.125+b*.03125+c*.0625+s(0.,0.)*.125;
      if(ng>0.){float l=max(e.r,max(e.g,e.b));e*=smoothstep(ng,ng+.5,l)*.85+max(l-1.,0.)/max(l,.001);}gl_FragColor=vec4(e,1.);}`);
    this.len=sm({t:{value:null},t2:{value:null},px:{value:new T.Vector2()},k:{value:1}},`uniform sampler2D t,t2;uniform vec2 px;uniform float k;vec3 s(float x,float y){return texture2D(t,u+vec2(x,y)*px).rgb;}
      void main(){vec3 e=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);gl_FragColor=vec4(e/16.*k+texture2D(t2,u).rgb,1.);}`);
    this.gh=sm({tA:{value:null},tB:{value:null},tN:{value:null},tCu:{value:null},uT:U.t,kb:{value:.6},kr:{value:0},nang:{value:new T.Vector2()},mN:{value:new T.Vector3(1,1,1)},ti:{value:1.6},toi:{value:new T.Vector3()},am:{value:new T.Vector3(1,1,1)},bh:{value:1.06},tp:{value:1.05},vi:{value:.32},ch:{value:1},hat:{value:1},cuoi:{value:1}},
      `uniform sampler2D tA,tB,tN,tCu;uniform float uT,kb,kr,ti,bh,tp,vi,ch,hat,cuoi;uniform vec2 nang;uniform vec3 mN,toi,am;${NOISE}
      void main(){vec3 c=texture2D(tA,u).rgb;c+=texture2D(tB,u).rgb*kb;
      ${nhe?'':`if(kr>.001){vec2 d=(nang-u)/22.;vec2 p=u+d*h21(gl_FragCoord.xy+fract(uT)*31.);float s=0.,w=1.;for(int i=0;i<20;i++){vec3 e=texture2D(tN,p).rgb;s+=max(0.,max(e.r,max(e.g,e.b))-.02)*w;w*=.93;p+=d;}c+=mN*min(s*.06,1.)*kr;}`}
      float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,bh);c+=toi*(1.-smoothstep(0.,.55,l));c*=mix(vec3(1.),am,smoothstep(.35,1.,l));c=(c-.45)*tp+.45;
      c=max(c,0.);vec3 q=max(c-.74,0.);c=min(c,.74)+.27*(1.-exp(-q/.27));
      vec2 g=(u-.5)*vec2(1.,.86);c*=1.-vi*smoothstep(.18,.86,dot(g,g)*2.);
      if(ch<1.){float n=fbm(u*vec2(ti,1.)*3.2+vec2(uT*.05,0.));float m=u.x*.35+(1.-u.y)*.12+n*.75;float k=ch*1.5-.18;float a=smoothstep(k+.16,k-.16,m);vec3 o=texture2D(tCu,u).rgb;float mep=a*(1.-a)*4.;c=mix(o,c,a)+mix(vec3(1.),mN,.5)*mep*.10;}
      if(cuoi>.5)c+=(h21(gl_FragCoord.xy+fract(uT)*91.)-.5)*.022*hat;gl_FragColor=vec4(c,1.);}`)}
  co(w,h){if(this.A.width==w&&this.A.height==h)return;this.w=w;this.h=h;this.A.setSize(w,h);this.cu.setSize(w,h);let a=w,b=h;for(let i=0;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);this.b[i].setSize(a,b);if(i<4)this.c[i].setSize(a,b)}}
  tamve(m,dich){this.tam.material=m;this.r.setRenderTarget(dich);this.r.render(this.sc,this.cam)}
  // các bước hậu kỳ chạy thử sẵn, để khung hình đầu tiên không phải chờ biên dịch
  nong(){const x=this.xuong.uniforms,l=this.len.uniforms,g=this.gh.uniforms,r=this.r,ve=(m,d)=>{this.tamve(m,d);r.setRenderTarget(null)};return[()=>{x.t.value=this.am2.texture;ve(this.xuong,this.b[1])},()=>{l.t.value=this.b[1].texture;l.t2.value=this.b[2].texture;ve(this.len,this.c[1])},()=>{g.tA.value=this.am2.texture;g.tB.value=this.c[1].texture;g.tN.value=this.b[1].texture;g.tCu.value=null;ve(this.gh,this.cu)}]}
  // chuyển sang bản nhẹ khi máy không kham nổi: bớt khử răng cưa, bỏ tia nắng
  haNhe(){this.it=true;for(const a of[this.A,this.am]){a.samples=2;a.dispose()}}
  // sac: bảng màu của cảnh; nang: vị trí mặt trời trên màn hình 0..1 và độ thấy
  ve(sc,cam,sac,nang,ch=1){const r=this.r,x=this.xuong.uniforms,l=this.len.uniforms,g=this.gh.uniforms;r.setRenderTarget(this.A);r.render(sc,cam);
    let t=this.A;for(let i=0;i<5;i++){x.t.value=t.texture;x.px.value.set(1/t.width,1/t.height);x.ng.value=i?0:sac.nguong??.78;this.tamve(this.xuong,this.b[i]);t=this.b[i]}
    for(let i=3;i>=0;i--){l.t.value=t.texture;l.t2.value=this.b[i].texture;l.px.value.set(1/t.width,1/t.height);l.k.value=.86;this.tamve(this.len,this.c[i]);t=this.c[i]}
    g.tA.value=this.A.texture;g.tB.value=t.texture;g.tN.value=this.b[1].texture;g.tCu.value=this.cu.texture;g.kb.value=sac.no??.34;g.kr.value=this.it?0:(sac.tia??0)*nang.z;g.nang.value.set(nang.x,nang.y);g.mN.value.copy(U.fb.value);g.toi.value.set(...(sac.toi||[0,0,0]));g.am.value.set(...(sac.am||[1,1,1]));g.bh.value=sac.bh??1.06;g.tp.value=sac.tp??1.05;g.vi.value=sac.vi??.32;g.ti.value=this.w/this.h;g.ch.value=ch;g.cuoi.value=1;this.tamve(this.gh,null)}
  // giữ lại khung hình cuối của cảnh cũ để tan dần sang cảnh mới
  chup(){const g=this.gh.uniforms,k=g.ch.value;g.ch.value=1;g.cuoi.value=0;g.tCu.value=null;this.tamve(this.gh,this.cu);g.ch.value=k;this.r.setRenderTarget(null)}
}
