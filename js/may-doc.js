// Bài nghe chưa có tệp thu thì nhờ giọng đọc có sẵn của máy. MayNghe dùng y như thẻ Audio: bài nào có tệp thì phát tệp,
// bài nào chỉ có lời thì đọc từng câu theo một dòng thời gian ước tính, nên tua, dừng, chia đoạn vẫn chạy như nhau.
export const GIA=new Map();// mã bài -> các đoạn [{t: lời, v: giọng như 'W:us', a, z: bắt đầu, hết (giây)}] theo thứ tự đọc
const S=()=>window.speechSynthesis;
// tên các giọng nam nữ hay gặp trên Mac, iPhone, iPad, Windows, Android và Chrome
const NU=/^(ava|samantha|allison|susan|zoe|nicky|joelle|noelle|kate|serena|stephanie|martha|karen|catherine|matilda|moira|tessa|fiona|isha|aria|jenny|zira|michelle|ana|emma|sonia|libby|maisie|hazel|natasha|catherine|clara|heera|google us english|google uk english female)|female/i,
 NAM=/^(evan|alex|tom|nathan|aaron|daniel|oliver|jamie|arthur|lee|gordon|rishi|guy|davis|david|mark|eric|andrew|brian|christopher|roger|steffan|ryan|george|thomas|william|liam|james|richard|google uk english male)|(^|[^e])male/i;
const ten=v=>v.name.replace(/^(microsoft|com\.apple\S*)\s+/i,''),vung=v=>v.lang.replace('_','-').toLowerCase();
const hang=v=>/natural|premium|neural/i.test(v.name)?3:/enhanced|online/i.test(v.name)?2:/siri/i.test(v.name)?2:v.localService?1:0;
let nho={n:-1,m:new Map()};
// 'W:us', 'M:uk', 'W2:us': tìm đúng giới và đúng vùng; thiếu giọng thì lấy vùng khác, thiếu nữa thì chỉnh cao độ cho ra hai người
export function chonGiong(v='W:us'){const ds=(S()?.getVoices()||[]).filter(x=>/^en/i.test(x.lang));if(nho.n!=ds.length)nho={n:ds.length,m:new Map()};if(nho.m.has(v))return nho.m.get(v);
  const nu=v[0]=='W',hai=/2/.test(v),L=/uk/.test(v)?'en-gb':'en-us',gioi=x=>nu?NU.test(ten(x))&&!NAM.test(ten(x)):NAM.test(ten(x))&&!NU.test(ten(x)),gan=x=>vung(x)==L?2:L=='en-gb'&&vung(x)!='en-us'?1:0/* thiếu giọng Anh thì giọng Úc, Ireland vẫn hơn giọng Mỹ */,xep=a=>a.sort((x,y)=>gan(y)-gan(x)||hang(y)-hang(x));
  const dung=xep(ds.filter(gioi));let r;if(dung.length){// người thứ hai cùng giới phải khác cả giọng Mỹ lẫn giọng Anh đang dùng cho người thứ nhất
    const cu=hai?['us','uk'].map(k=>chonGiong(v[0]+':'+k).giong):[],moi=hai&&dung.find(x=>!cu.includes(x));r={giong:moi||dung[0],cao:hai&&!moi?(nu?1.15:.85):1}}
  else{const b=xep(ds.filter(x=>vung(x)==L&&(NU.test(ten(x))||NAM.test(ten(x)))))[0]||ds.find(x=>vung(x)==L&&x.default)||ds.find(x=>vung(x)==L)||ds[0]||null;r={giong:b,cao:nu?1.18:.78}}
  nho.m.set(v,r);return r}
export const coGiong=()=>!!S()&&S().getVoices().some(x=>/^en/i.test(x.lang));
const SO=['zero','one','two','three','four','five','six','seven','eight','nine'];
// số điện thoại đọc từng chữ số; nhãn A, B, C, D đọc rời. "Ms." có máy đọc thành từng chữ M-S nên đưa chữ viết theo âm
export const loi=t=>t.replace(/\bMs\.?(?=\s+[A-Z])/g,'Miz').replace(/\bMr\.(?=\s+[A-Z])/g,'Mister').replace(/\b(\d{3})-(\d{4})\b/g,(_,a,b)=>[...a].map(x=>SO[x]).join(' ')+', '+[...b].map(x=>SO[x]).join(' '));
export const docLen=(t,v,nhanh=1)=>{const u=new SpeechSynthesisUtterance(loi(t)),g=chonGiong(v);u.lang=g.giong?.lang||(/uk/.test(v)?'en-GB':'en-US');u.voice=g.giong;u.pitch=g.cao;u.rate=.95*nhanh;return u};
// ghi một bài chỉ có lời: doan theo thứ tự đọc {t, v, n: nghỉ sau câu, k: chỗ của câu trong bảng mốc}
export function dangKy(id,doan,MOC){let t=.1;const m=[];const L=doan.map(d=>{const a=t,z=a+Math.max(.6,d.t.length/14.5+.25);t=z+(d.n??.3);m[d.k*2]=Math.round(a*100);m[d.k*2+1]=Math.round(z*100);return{t:d.t,v:d.v,a,z,k:d.k}});GIA.set(id,Object.assign(L,{dai:t}));MOC[id]=m}
export class MayNghe extends EventTarget{
  constructor(){super();const a=this.f=new Audio();a.preload='auto';this.g=null;this.t=0;this.w=0;this.tran=0;this.dg=false;this.het=false;this.r=1;this.ma=0;for(const k of['play','playing','pause','ended','timeupdate','error','loadedmetadata'])a.addEventListener(k,()=>{if(!this.g)this.keu(k)})}
  keu(k){this.dispatchEvent(new Event(k))}
  set src(u){this.im();const id=/(?:audio|tieng)\/(.+)\.(?:mp3|m4a)$/.exec(u)?.[1];this.g=GIA.get(id)||null;this.t=0;this.het=false;if(this.g){this.f.pause();queueMicrotask(()=>this.keu('loadedmetadata'))}else this.f.src=u}
  get mayDoc(){return!!this.g}
  get src(){return this.f.src}
  get readyState(){return this.g?4:this.f.readyState}get error(){return this.g?this.hong||null:this.f.error}get duration(){return this.g?this.g.dai:this.f.duration}get paused(){return this.g?!this.dg:this.f.paused}get ended(){return this.g?this.het:this.f.ended}
  get playbackRate(){return this.g?this.r:this.f.playbackRate}set playbackRate(v){this.r=v;this.f.playbackRate=v}
  get currentTime(){return!this.g?this.f.currentTime:this.dg?Math.min(this.tran,this.t+(performance.now()-this.w)/1000*this.r):this.t}
  set currentTime(v){if(!this.g){this.f.currentTime=v;return}const dg=this.dg;this.im();this.t=Math.max(0,v);this.het=false;if(dg){this.dg=true;this.chay()}}
  load(){if(!this.g)this.f.load();this.hong=null}
  // dừng tiếng đang đọc, không báo gì ra ngoài
  im(){if(this.dg)this.t=this.currentTime;this.dg=false;this.ma++;clearTimeout(this.h);clearInterval(this.n);const s=S();if(this.g&&s&&(s.speaking||s.pending))s.cancel()}
  pause(){if(!this.g){this.f.pause();return}if(!this.dg)return;this.im();this.keu('pause')}
  play(k=null){if(!this.g)return this.f.play();if(!S())return Promise.reject(Error('không có giọng đọc'));if(k!=null&&!this.g.some(d=>d.k==k))return Promise.reject(Error('không có đoạn nghe'));this.k=k;this.im();/* đang phát dở thì đọc lại câu hiện tại */if(this.het||this.t>=this.g.dai-.05)this.t=0;this.het=false;this.hong=null;this.dg=true;
    return new Promise((x,y)=>{this.xong1={x,y};this.chay();this.keu('play')})}
  chay(){const m=++this.ma,g=this.g,moc=(t,tran)=>{this.t=t;this.w=performance.now();this.tran=tran},con=()=>m==this.ma&&this.dg;clearInterval(this.n);this.n=setInterval(()=>{if(con())this.keu('timeupdate')},200);
    const duoc=()=>{if(this.xong1){this.xong1.x();this.xong1=null;this.keu('playing')}},hu=e=>{const q=this.xong1;this.xong1=null;this.im();this.keu('pause');if(q)q.y(e);else{this.hong=e;this.keu('error')}};
    const toi=i=>{if(!con())return;const d=g[i],t=this.currentTime;
      if(!d){moc(t,g.dai);this.h=setTimeout(()=>{if(!con())return;this.im();this.t=g.dai;this.het=true;this.keu('pause');this.keu('ended')},Math.max(0,g.dai-t)*1000/this.r);return}
      if(t<d.a-.02){moc(t,d.a);if(!this.xong1){this.h=setTimeout(()=>toi(i),(d.a-t)*1000/this.r);return}}
      // câu đầu tiên phải đọc ngay trong cú chạm, vì iPhone và iPad chỉ cho phát như vậy
      moc(d.a,d.z-.02);const u=this.u=docLen(d.t,d.v,this.r),luc=performance.now();let het=false,bd=false;const ke=()=>{if(het||!con())return;het=true;clearTimeout(this.h);moc(d.z,d.z);if(this.k!=null){this.im();this.het=true;this.keu('pause');this.keu('ended')}else toi(i+1)};
      u.onstart=()=>{bd=true;if(con()){duoc();moc(d.a,d.z-.02);if(!het){clearTimeout(this.h);hen()}}};u.onend=()=>{if(!con()||het)return;/* trang bị ẩn thì trình duyệt báo xong mà chưa đọc gì: dừng lại chứ không chạy vụt qua */if(!bd&&performance.now()-luc<250){het=true;clearTimeout(this.h);return hu(Error('giọng đọc bị ngắt'))}duoc();ke()};u.onerror=e=>{if(!con()||het)return;het=true;clearTimeout(this.h);if(/interrupted|canceled/.test(e.error)&&!this.xong1){this.im();this.t=d.a;this.keu('pause');return}hu(Error(e.error||'giọng đọc hỏng'))};
      // máy im quá lâu: chưa đọc được câu nào thì báo lỗi, đang đọc dở thì đi tiếp
      const hen=()=>{this.h=setTimeout(()=>{if(!con()||het)return;if(this.xong1){het=true;hu(Error('máy chưa có giọng đọc tiếng Anh'))}else{S().cancel();ke()}},this.xong1?5000:((d.z-d.a)*2.2+4)*1000/this.r)};hen();S().speak(u)};
    let i=g.findIndex(d=>this.k!=null?d.k==this.k:d.z>this.t+.05);if(i<0)i=g.length;toi(i)}}
// iPhone và iPad chỉ cho đọc sau khi đã đọc một lần ngay trong cú chạm: chạm lần đầu thì đọc một câu rỗng để mở khóa
if(S()){const mo=ev=>{if(!ev.isTrusted)return;removeEventListener('click',mo,true);try{if(!S().speaking&&!S().pending){const u=new SpeechSynthesisUtterance(' ');u.volume=0;S().speak(u)}S().getVoices()}catch(e){}};addEventListener('click',mo,true)}
