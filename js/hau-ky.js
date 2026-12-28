// Hậu kỳ: ánh sáng nở (bloom), tia nắng, bóng tiếp xúc, làm nét, chỉnh màu, tối góc, hạt phim, và màn sương tan khi đổi cảnh.
// bac: 0 bản nhẹ, 1 bản thường, 2 bản cao nhất (chip M, card rời mạnh) có thêm bóng tiếp xúc và tia nắng mịn hơn.
import {T} from './nen3d.js';
import {U,NOISE,NET,KHUON} from './vat-lieu.js';
const DINH='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class HauKy{
  constructor(r,bac){this.r=r;const nhe=bac<1,cao=bac>1;this.ao=cao;this.tia=!nhe;this.bdai=new Float32Array(5);this.cdai=new Float32Array(4);const hf=r.extensions.has('EXT_color_buffer_float')||r.extensions.has('EXT_color_buffer_half_float')?T.HalfFloatType:T.UnsignedByteType,gon=r.extensions.has('EXT_color_buffer_float'),rt=(o={})=>new T.WebGLRenderTarget(8,8,{type:hf,depthBuffer:false,...gon&&!o.type?KHUON:{},...o});
    NET.gon=gon;// ảnh 32 bit HDR (R11G11B10F) giảm một nửa băng thông VRAM và tỏa nhiệt cho cả chip M lẫn Intel/iPad mà giữ nguyên dải sáng HDR
    this.A=rt({depthBuffer:true,samples:nhe?2:4,...(cao?{depthTexture:new T.DepthTexture(8,8,T.UnsignedIntType)}:{})});this.cu=rt({type:T.UnsignedByteType});// hai ảnh nhỏ để làm nóng: phải cùng định dạng và số mẫu với ảnh thật thì card mới dùng lại được
    this.am=rt({depthBuffer:true,samples:nhe?2:4});this.am2=rt({depthBuffer:true});this.b=[];this.c=[];for(let i=0;i<5;i++){this.b.push(rt());if(i<4)this.c.push(rt())}
    this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.sc=new T.Scene();this.tam=new T.Mesh(new T.PlaneGeometry(2,2));this.tam.frustumCulled=false;this.sc.add(this.tam);
    const sm=(uniforms,fragmentShader)=>new T.ShaderMaterial({uniforms,vertexShader:DINH,fragmentShader:'varying vec2 u;'+fragmentShader,depthTest:false,depthWrite:false});
    this.xuong=sm({t:{value:null},px:{value:new T.Vector2()},ng:{value:0}},`uniform sampler2D t;uniform vec2 px;uniform float ng;vec3 s(float x,float y){return min(texture2D(t,u+vec2(x,y)*px).rgb,vec3(6.));}
      void main(){vec3 a=s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.),b=s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.),c=s(0.,-2.)+s(0.,2.)+s(-2.,0.)+s(2.,0.);vec3 e=a*.125+b*.03125+c*.0625+s(0.,0.)*.125;
      if(ng>0.){float l=max(e.r,max(e.g,e.b));e*=smoothstep(ng,ng+.5,l)*.85+max(l-1.,0.)/max(l,.001);}gl_FragColor=vec4(e,1.);}`);
    this.len=sm({t:{value:null},t2:{value:null},px:{value:new T.Vector2()},k:{value:1}},`uniform sampler2D t,t2;uniform vec2 px;uniform float k;vec3 s(float x,float y){return texture2D(t,u+vec2(x,y)*px).rgb;}
      void main(){vec3 e=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);gl_FragColor=vec4(e/16.*k+texture2D(t2,u).rgb,1.);}`);
    this.gh=sm({tA:{value:null},tB:{value:null},tN:{value:null},tCu:{value:null},uT:U.t,kb:{value:.6},kr:{value:0},nang:{value:new T.Vector2()},mN:{value:new T.Vector3(1,1,1)},ti:{value:1.6},toi:{value:new T.Vector3()},am:{value:new T.Vector3(1,1,1)},bh:{value:1.06},tp:{value:1.05},vi:{value:.32},ch:{value:1},hu:{value:1},hat:{value:1},cuoi:{value:1},px:{value:new T.Vector2()},net:{value:0},p3:{value:0},tO:{value:null},kO:{value:0},ph:{value:0},tPhu:{value:null},daiPhu:{value:new T.Vector2()}},
      `uniform sampler2D tA,tB,tN,tCu,tPhu;uniform vec2 daiPhu;uniform float uT,kb,kr,ti,bh,tp,vi,ch,hu,hat,cuoi,net,p3,kO,ph;uniform sampler2D tO;uniform vec2 nang,px;uniform vec3 mN,toi,am;${NOISE}
      void main(){vec3 c;
      if(daiPhu.x>0.&&u.y<=daiPhu.x)c=texture2D(tPhu,u).rgb;
      else{c=texture2D(tA,u).rgb;
      if(net>.001){vec3 a=texture2D(tA,u+vec2(px.x,0.)).rgb,b=texture2D(tA,u-vec2(px.x,0.)).rgb,d=texture2D(tA,u+vec2(0.,px.y)).rgb,e=texture2D(tA,u-vec2(0.,px.y)).rgb;vec3 thap=min(c,min(min(a,b),min(d,e))),cao=max(c,max(max(a,b),max(d,e)));c=clamp(c+(c*4.-a-b-d-e)*net,thap,cao);}
      ${cao?`if(kO>0.){float o=texture2D(tO,u).r,sg=smoothstep(.75,1.25,max(c.r,max(c.g,c.b)));c*=mix(vec3(1.),mix(vec3(o),vec3(1.),vec3(.02,.05,.13)*(1.-o)),kO*(1.-sg));}`:''}
      c+=texture2D(tB,u).rgb*kb;
      ${nhe?'':`if(kr>.001){vec2 d=(nang-u)/${cao?18:15}.;vec2 p=u+d*h21(gl_FragCoord.xy+fract(uT)*31.);float s=0.,w=1.;for(int i=0;i<${cao?16:14};i++){vec3 e=texture2D(tN,p).rgb;s+=max(0.,max(e.r,max(e.g,e.b))-.02)*w;w*=${cao?.912:.898};p+=d;}c+=mN*min(s*${cao?.075:.088},1.)*kr;}`}
      if(ph>0.){vec3 x=pow(max(c,0.),vec3(2.2))*1.12;x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);c=mix(c,pow(clamp(x,0.,1.),vec3(1./2.2)),ph);}// đường cong của phim chụp: chỗ sáng dịu dần, chỗ tối có chiều sâu
      float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,bh);c+=toi*(1.-smoothstep(0.,.55,l));c*=mix(vec3(1.),am,smoothstep(.35,1.,l));c=(c-.45)*tp+.45;
      c=max(c,0.);vec3 q=max(c-.74,0.);c=min(c,.74)+.27*(1.-exp(-q/.27));
      vec2 g=(u-.5)*vec2(1.,.86);c*=1.-vi*smoothstep(.18,.86,dot(g,g)*2.);
      if(ch<1.){float n=fbm(u*vec2(ti,1.)*3.2+vec2(uT*.05,0.));float x=hu>0.?1.-u.x:u.x,m=x*.55+u.y*.1+n*.45,s=mix(ch,ch*ch*(3.-2.*ch),.6),k=s*1.68-.29;float a=smoothstep(k+.34,k-.34,m);vec2 v=.5+(u-.5)*(1.-.05*s)+vec2(hu*.024*s,0.);vec3 o=texture2D(tCu,v).rgb;float mep=a*(1.-a)*4.;c=mix(o,c,a)+mix(vec3(1.),mN,.5)*mep*.06;}
      if(daiPhu.x>0.&&u.y<daiPhu.y)c=mix(texture2D(tPhu,u).rgb,c,smoothstep(daiPhu.x,daiPhu.y,u.y));}
      if(cuoi>.5&&p3>.5){// màn hình dải màu rộng: đổi sang P3 cho đúng sắc, rồi nhích màu rực về phía biên rộng hơn (da và xám giữ nguyên)
        vec3 l=pow(max(c,0.),vec3(2.2));l=mat3(.82246,.03319,.01708,.17754,.96681,.07240,0.,0.,.91052)*l;c=mix(pow(l,vec3(1./2.2)),c,.5);}
      if(cuoi>.5)c+=(h21(gl_FragCoord.xy+fract(uT)*91.)-.5)*.022*hat;gl_FragColor=vec4(c,1.);}`)}
  co(w,h){if(this.A.width==w&&this.A.height==h)return;this.w=w;this.h=h;this.A.setSize(w,h);this.cu.setSize(w,h);this.Acat?.setSize(w,h);this.phu?.setSize(w,h);this.phuHop=false;this.daCat=false;let a=w,b=h;for(let i=0;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);this.b[i].setSize(a,b);if(i<4)this.c[i].setSize(a,b)}}
  // bóng tiếp xúc: chỗ vật chạm nhau, khe mái, gốc cây tối đi đúng như ngoài đời. Tính ở nửa độ nét rồi làm mịn theo chiều sâu
  // xa: quá khoảng cách này thì thôi, để núi xa sau lớp mây không hiện thành sọc
  veAO(cam,xa=700,A=this.A,dai=1){if(!this.mO){const v={tD:{value:this.A.depthTexture},px:{value:new T.Vector2()},P:{value:new T.Vector4()},nf:{value:new T.Vector2(.3,4000)},uFd:U.fd,xa:{value:900}},Z='uniform sampler2D tD;uniform vec2 px,nf;uniform vec4 P;uniform float uFd,xa;float zz(vec2 q){float d=texture2D(tD,q).r;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}',sm=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:DINH,fragmentShader:'precision highp float;varying vec2 u;'+Z+f,depthTest:false,depthWrite:false}),rt=()=>new T.WebGLRenderTarget(8,8,{depthBuffer:false});this.uO=v;this.o1=rt();this.o2=rt();
      this.mO=sm(v,`vec3 vt(vec2 q){float z=zz(q);return vec3((q*2.-1.+P.zw)/P.xy*z,-z);}
        void main(){vec3 p=vt(u);float z=-p.z;if(z>xa){gl_FragColor=vec4(1.);return;}
        vec3 a=vt(u+vec2(px.x,0.))-p,b=p-vt(u-vec2(px.x,0.)),c=vt(u+vec2(0.,px.y))-p,d=p-vt(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
        float R=clamp(z*.034,.3,7.),rs=R*P.y*.5/z,g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.,R2=R*R;vec2 tl=vec2(px.x/px.y,1.);
        for(int i=0;i<10;i++){float t=(float(i)+.6)/10.,q=g+float(i)*2.39996;vec3 v=vt(u+vec2(cos(q),sin(q))*tl*rs*t)-p;float vv=dot(v,v),vn=dot(v,n)-.012*z*.12-.01;float f=max(R2-vv,0.)/R2;s+=f*f*f*max(vn/(sqrt(vv)+.02),0.);}
        float o=max(0.,1.-s*.81);o=mix(1.,o*o*(1.5-.5*o),exp(-pow(z*uFd,1.35)*1.4)*(1.-smoothstep(xa*.55,xa,z)));gl_FragColor=vec4(o,0.,0.,1.);}`);
      this.mM=sm({...v,t:{value:null},h:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 h;void main(){float z=zz(u),s=texture2D(t,u).r*1.,w=1.;for(int i=1;i<4;i++)for(int j=-1;j<2;j+=2){vec2 q=u+h*float(i*j)*1.25;float k=exp(-float(i*i)*.14)*max(0.,1.-abs(zz(q)-z)/(z*.03+.05));s+=texture2D(t,q).r*k;w+=k;}gl_FragColor=vec4(s/w,0.,0.,1.);}`)}
    const scAO=Math.min(.5,960/Math.max(1,A.width,A.height)),w=Math.max(2,Math.round(A.width*scAO)),h=Math.max(2,Math.round(A.height*scAO)),v=this.uO,m=this.mM.uniforms;v.tD.value=A.depthTexture;if(this.o1.width!=w||this.o1.height!=h){this.o1.setSize(w,h);this.o2.setSize(w,h)}v.px.value.set(1/w,1/h);v.xa.value=xa;if(cam){const e=cam.projectionMatrix.elements;v.P.value.set(e[0],e[5],e[8],e[9]);v.nf.value.set(cam.near,cam.far)}
    const vien=Math.min(1,dai+6/h),cuoi=Math.min(1,dai+1/h);
    this.tamve(this.mO,this.o1,vien);m.t.value=this.o1.texture;m.h.value.set(1/w,0);this.tamve(this.mM,this.o2,vien);m.t.value=this.o2.texture;m.h.value.set(0,1/h);this.tamve(this.mM,this.o1,cuoi);this.gh.uniforms.tO.value=this.o1.texture;if(!cam)this.r.setRenderTarget(null)}
  cat(dich,ty){
    const h=Math.min(dich.height,Math.max(1,Math.ceil(ty*dich.height)));
    dich.scissorTest=h<dich.height;
    if(dich.scissorTest)dich.scissor.set(0,dich.height-h,dich.width,h);
  }
  tamve(m,dich,dai=1){
    if(dich)this.cat(dich,dai);
    this.tam.material=m;this.r.setRenderTarget(dich);this.r.render(this.sc,this.cam);
    if(dich)dich.scissorTest=false;
  }
  // các bước hậu kỳ chạy thử sẵn, để khung hình đầu tiên không phải chờ biên dịch
  nong(){const them=this.ao?[()=>this.veAO(null)]:[];const x=this.xuong.uniforms,l=this.len.uniforms,g=this.gh.uniforms,r=this.r,ve=(m,d)=>{this.tamve(m,d);r.setRenderTarget(null)};return[()=>{x.t.value=this.am2.texture;ve(this.xuong,this.b[1])},()=>{l.t.value=this.b[1].texture;l.t2.value=this.b[2].texture;ve(this.len,this.c[1])},()=>{g.tA.value=this.am2.texture;g.tB.value=this.c[1].texture;g.tN.value=this.b[1].texture;g.tCu.value=null;ve(this.gh,this.cu)},...them]}
  // chuyển sang bản nhẹ khi máy không kham nổi: bớt khử răng cưa, bỏ tia nắng
  tatAO(){this.ao=false;this.gh.uniforms.kO.value=0}
  haNhe(){this.tatAO();this.it=true;for(const a of[this.A,this.am,...this.Acat?[this.Acat]:[]]){a.samples=2;a.dispose()}}
  // sac: bảng màu của cảnh; nang: vị trí mặt trời trên màn hình 0..1 và độ thấy
  ve(sc,cam,sac,nang,ch=1,dai=0,banNho=false){
    const r=this.r,x=this.xuong.uniforms,l=this.len.uniforms,g=this.gh.uniforms;
    let A=this.A;
    if(banNho){
      if(!this.Acat){this.Acat=this.A.clone();this.phu=this.cu.clone()}
      A=this.Acat;
    }
    if(!banNho||ch<1||this.phuSc!==sc||this.daCat&&!dai)this.phuHop=false;
    this.phuSc=banNho?sc:null;
    const vien=Math.min(1,dai+Math.max(.02,32/A.height));
    const cat=banNho&&dai>0&&vien<1&&ch>=1&&this.phuHop;
    this.daCat=cat;
    let nguon=1;
    const b=this.bdai,c=this.cdai;
    if(cat){
      // Tính ngược vùng mẫu cần thiết theo toàn bộ chuỗi lọc xuống và lên.
      b.fill(0);c[0]=vien+2/this.c[0].height;
      for(let i=0;i<4;i++){
        b[i]=c[i]+1/this.b[i].height;
        const sau=i<3?this.c[i+1]:this.b[4],can=c[i]+2/sau.height;
        if(i<3)c[i+1]=can;else b[4]=can;
      }
      // Tia nắng lấy mẫu dọc đường từ pixel đến mặt trời.
      if(this.tia&&!this.it&&(sac.tia??0)*nang.z>.001)b[1]=Math.max(b[1],Math.max(vien,Math.min(1,1-nang.y))+2/this.b[1].height);
      for(let i=4;i>0;i--)b[i-1]=Math.max(b[i-1],Math.min(1,b[i])+3/this.b[i-1].height);
      nguon=Math.max(vien+2/A.height,Math.min(1,b[0])+3/A.height);
      if(this.ao){
        const h=Math.max(2,Math.round(A.height*Math.min(.5,960/Math.max(A.width,A.height))));
        const rs=Math.max(.034,.3/cam.near)*Math.abs(cam.projectionMatrix.elements[5])*.5;
        nguon=Math.max(nguon,vien+10/h+rs);
      }
      nguon=Math.min(1,nguon);
    }
    this.cat(A,nguon);r.setRenderTarget(A);r.render(sc,cam);A.scissorTest=false;
    if(this.ao)this.veAO(cam,sac.xa,A,cat?vien:1);
    let t=A;for(let i=0;i<5;i++){x.t.value=t.texture;x.px.value.set(1/t.width,1/t.height);x.ng.value=i?0:sac.nguong??.78;this.tamve(this.xuong,this.b[i],cat?b[i]:1);t=this.b[i]}
    for(let i=3;i>=0;i--){l.t.value=t.texture;l.t2.value=this.b[i].texture;l.px.value.set(1/t.width,1/t.height);l.k.value=.86;this.tamve(this.len,this.c[i],cat?c[i]:1);t=this.c[i]}
    g.tA.value=A.texture;g.tB.value=t.texture;g.tN.value=this.b[1].texture;g.tCu.value=this.cu.texture;g.kb.value=sac.no??.34;g.kr.value=this.it?0:(sac.tia??0)*nang.z;g.nang.value.set(nang.x,nang.y);g.mN.value.copy(U.fb.value);g.toi.value.set(...(sac.toi||[0,0,0]));g.am.value.set(...(sac.am||[1,1,1]));g.bh.value=sac.bh??1.06;g.tp.value=sac.tp??1.05;g.vi.value=sac.vi??.32;g.ph.value=sac.phim??0;g.ti.value=this.w/this.h;g.px.value.set(1/this.w,1/this.h);g.kO.value=this.ao?sac.ao??.9:0;g.ch.value=ch;g.cuoi.value=1;
    g.daiPhu.value.set(0,0);g.tPhu.value=null;
    if(banNho&&ch>=1&&!this.phuHop){
      // Giữ màu vùng được che để mọi pixel canvas vẫn có dữ liệu hợp lệ.
      g.cuoi.value=0;this.tamve(this.gh,this.phu);this.phuHop=true;
      g.cuoi.value=1;g.tPhu.value=this.phu.texture;g.daiPhu.value.set(1,1);
      this.tamve(this.gh,null);g.daiPhu.value.set(0,0);
    }else{
      if(cat){g.tPhu.value=this.phu.texture;g.daiPhu.value.set(1-vien,1-dai)}
      this.tamve(this.gh,null);
    }
  }
  // giữ lại khung hình cuối của cảnh cũ để tan dần sang cảnh mới
  chup(){const g=this.gh.uniforms,k=g.ch.value;g.ch.value=1;g.cuoi.value=0;g.tCu.value=null;this.tamve(this.gh,this.cu);g.ch.value=k;this.r.setRenderTarget(null)}
}
