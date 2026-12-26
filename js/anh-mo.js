// Ảnh mở máy cho iPhone, iPad: thay khoảng trắng gần một giây lúc bấm biểu tượng ở Màn hình chính.
// iOS chỉ nhận ảnh đúng từng điểm ảnh của máy, mỗi đời một cỡ, nên vẽ ngay trên máy thay vì kèm sẵn vài chục tệp.
// iOS cất ảnh vào biểu tượng đúng lúc bấm "Thêm vào Màn hình chính", nên chỉ cần vẽ khi đang mở bằng Safari. Biểu tượng thêm từ trước không nhận ảnh mới.
const TAO=(navigator.maxTouchPoints>1)&&/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)&&navigator.standalone===false;
const nap=u=>new Promise((x,z)=>{const a=new Image;a.onload=()=>x(a);a.onerror=z;a.src=u});
async function ve(w,h,doc){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),a=await nap('img/nen-hoian'+(doc?'-d':'')+'.webp');
  const t=Math.max(w/a.naturalWidth,h/a.naturalHeight),W=a.naturalWidth*t,H=a.naturalHeight*t;g.drawImage(a,(w-W)/2,(h-H)/2,W,H);
  const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'rgba(42,18,64,.72)');s.addColorStop(.45,'rgba(42,18,64,.12)');s.addColorStop(1,'rgba(42,18,64,.8)');g.fillStyle=s;g.fillRect(0,0,w,h);
  const b=await new Promise(x=>c.toBlob(x,'image/jpeg',.82));c.width=c.height=0;
  return new Promise(x=>{const r=new FileReader;r.onload=()=>x(r.result);r.readAsDataURL(b)})}
export async function anhMo(){if(!TAO)return;const d=devicePixelRatio,a=Math.min(screen.width,screen.height)*d,b=Math.max(screen.width,screen.height)*d;
  for(const doc of a/d>=700?[true,false]:[true]){const l=document.createElement('link');l.rel='apple-touch-startup-image';l.media=`(orientation: ${doc?'portrait':'landscape'})`;l.href=await ve(doc?a:b,doc?b:a,doc);document.head.append(l)}}
