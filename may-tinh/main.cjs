// Vỏ ứng dụng cho macOS và Windows: mở đúng trang web đã đóng gói sẵn bên trong, không cần mạng. Có mạng thì tự lấy nội dung mới, xem cap-nhat.cjs.
const {performance}=require('perf_hooks');
const {app,BrowserWindow,Menu,protocol,shell,session,screen,net}=require('electron');
const fs=require('fs'),path=require('path');
const GOC=path.join(__dirname,'web'),TEN='Chuyến tàu của Quỳnh';
const co=n=>{const a=process.argv.find(x=>x.startsWith('--'+n+'='));return a&&a.slice(n.length+3)},CHUP=co('chup');// --chup=tệp.png: tự chụp rồi thoát, dùng khi kiểm thử
const KIEU={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',mjs:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json',webmanifest:'application/manifest+json',mp3:'audio/mpeg',m4a:'audio/mp4',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',txt:'text/plain; charset=utf-8',gz:'application/octet-stream'};
const CSP="default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; worker-src 'self' blob:; connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com; object-src 'none'; base-uri 'none'";
// --kiem=thư mục --nguon=http://127.0.0.1:...: thử tự cập nhật với trang giả, xem thu-cap-nhat.mjs
const KIEM=co('kiem'),NGUON=KIEM&&/^http:\/\/127\.0\.0\.1:\d+\/$/.test(co('nguon')||'')?co('nguon'):'https://ibuonphuqa795.github.io/Toeic_Learning_Academy/';
app.setPath('userData',KIEM||path.join(app.getPath('appData'),'ChuyenTauCuaQuynh'));
const CN=require('./cap-nhat.cjs')({goc:GOC,kho:path.join(app.getPath('userData'),'noi-dung'),tai:async u=>{const r=await net.fetch(NGUON+u,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(120000)});if(r.status!==200)throw Error(r.status+' '+u);return Buffer.from(await r.arrayBuffer())}});
// thử: --banvo= giả làm vỏ cũ hơn, để thay bằng bộ cài thật do máy thử phát ra
const BANVO=KIEM&&co('banvo')||app.getVersion(),BC=require('./bo-cai.cjs')({ban:BANVO,lay:(u,o)=>net.fetch(u,o),nguon:KIEM?NGUON+'phat-hanh.json':'https://api.github.com/repos/Ibuonphuqa795/Toeic_Learning_Academy/releases/latest',kho:path.join(app.getPath('userData'),'bo-cai'),exe:process.execPath,them:KIEM?['--kiem='+KIEM,'--nguon='+NGUON]:[]});
protocol.registerSchemesAsPrivileged([{scheme:'tau',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true,codeCache:true}}]);
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
// Bật Apple Metal + dựng ảnh trực tiếp bằng GPU cho macOS (MacBook Pro chip M và MacBook Air Intel chạy macOS 12 Monterey trở lên) để mượt và mát máy hơn
if(!CHUP&&process.platform==='darwin'&&+process.versions.electron.split('.')[0]>=30){app.commandLine.appendSwitch('use-angle','metal');app.commandLine.appendSwitch('enable-gpu-rasterization');app.commandLine.appendSwitch('enable-zero-copy')}
if(CHUP)app.commandLine.appendSwitch('enable-unsafe-swiftshader');
if(!CHUP&&!app.requestSingleInstanceLock())app.quit();

const VET=[];let cua=null;const nho=()=>path.join(app.getPath('userData'),'cua-so.json');
const docNho=()=>{try{const o=JSON.parse(fs.readFileSync(nho(),'utf8')),b=screen.getDisplayMatching(o).workArea;return o.width>=700&&o.height>=500&&o.x<b.x+b.width-80&&o.x+o.width>b.x+80&&o.y>=b.y-10&&o.y<b.y+b.height-80?o:null}catch(e){return null}};
const ngoai=u=>{if(/^https:\/\//.test(u))shell.openExternal(u)};
function mo(){
  const o=docNho(),v=screen.getPrimaryDisplay().workAreaSize,mac=process.platform==='darwin';
  cua=new BrowserWindow({title:TEN,width:Math.min(1600,Math.round(v.width*.95)),height:Math.min(1000,Math.round(v.height*.95)),...(o?{x:o.x,y:o.y,width:o.width,height:o.height}:{}),minWidth:420,minHeight:560,backgroundColor:'#2a1240',show:false,autoHideMenuBar:true,...(mac?{titleBarStyle:'hiddenInset',trafficLightPosition:{x:24,y:32}}:{}),webPreferences:{contextIsolation:true,sandbox:true,nodeIntegration:false,spellcheck:false,backgroundThrottling:!CHUP}});
  if(o?.max)cua.maximize();
  cua.once('ready-to-show',()=>cua.show());
  cua.on('close',()=>{try{fs.writeFileSync(nho(),JSON.stringify({...cua.getNormalBounds(),max:cua.isMaximized()}))}catch(e){}});
  // toàn màn hình thì ba nút của macOS biến mất, trả lại chỗ trống cho đầu trang
  if(mac)for(const[k,v]of[['enter-full-screen',true],['leave-full-screen',false]])cua.on(k,()=>cua?.webContents.executeJavaScript(`document.documentElement.classList.toggle('day',${v})`).catch(()=>{}));
  cua.on('closed',()=>{cua=null});
  cua.on('page-title-updated',e=>e.preventDefault());
  cua.webContents.setWindowOpenHandler(({url})=>{ngoai(url);return{action:'deny'}});
  cua.webContents.on('will-navigate',(e,u)=>{if(u==='tau://app/doi-ban'){e.preventDefault();daNhac=false;moTrang(cua);return}if(u==='tau://app/bo-cai'||u==='tau://app/bo-cai-thoi'){e.preventDefault();u.endsWith('thoi')?BC.thoi():capBoCai();return}if(!u.startsWith('tau://app/')){e.preventDefault();ngoai(u)}});
  if(CHUP){cua.loadURL('tau://app/index.html?kiem=1'+(process.argv.includes('--ve')?'&ve=1':''));return thu(cua)}
  moTrang(cua);
}
// Chạy bản nội dung đã tải. Sau 60 giây chưa lên được màn hình ga thì quay về bản có sẵn trong bộ cài.
let daNhac=false,luc=Date.now();// quay lại cửa sổ thì hỏi bản mới, cách nhau ít nhất 10 phút; để mở mãi thì nửa giờ một lần
async function moTrang(c){
  const nap=async()=>{if(CN.vuaDoi())await session.defaultSession.clearCodeCaches({}).catch(()=>{});if(!c.isDestroyed())c.loadURL('tau://app/index.html'+(KIEM?'?kiem=1':'')).catch(()=>{})};CN.chon();await nap();if(c.isDestroyed())return;
  // từng lượt một: máy chậm có thể mất vài giây mới trả lời; máy ngủ thì mỗi lượt chỉ tính tối đa 6 giây
  const ngu=ms=>new Promise(x=>setTimeout(x,ms)),len=()=>Promise.race([c.webContents.executeJavaScript(`!!document.querySelector('.tuyen')`).catch(()=>false),ngu(5000)]);let giay=0,lui=false;
  for(;;){const t=Date.now();await ngu(1000);if(c.isDestroyed())return;const roi=await len();if(c.isDestroyed())return;giay+=Math.min(6,(Date.now()-t)/1000);
    if(roi===true){CN.on();if(KIEM)kiem(c,lui);else guiBC();return}
    if(CN.dang()&&giay>=(KIEM?45:60)){lui=true;giay=0;CN.hong();await nap()}
    else if(KIEM&&giay>60){console.log('CAPNHAT '+JSON.stringify({hong:'không lên'}));return app.exit(3)}}}
// báo cho trang về bộ cài mới: có bản mới, đang tải bao nhiêu, đang cài, hỏng
let hongBC=null;const noi=d=>{if(cua&&!cua.isDestroyed())cua.webContents.executeJavaScript(`dispatchEvent(new CustomEvent('bo-cai',{detail:${JSON.stringify(d)}}))`).catch(()=>{})};
const guiBC=()=>{const b=BC.co();if(hongBC){noi({k:'hong',vi:hongBC});hongBC=null}else if(b)noi({k:'co',ban:b.ban,mb:b.mb,tu:b.tu})};
async function capBoCai(){const xong=await BC.lam(p=>noi(typeof p==='number'?{k:'tai',p}:p==='cai'?{k:'cai'}:{k:'loi',vi:p.loi}));if(xong){await session.defaultSession.flushStorageData();app.quit();setTimeout(()=>app.exit(0),8000)}return xong}
async function xemMoi(){luc=Date.now();const k=await CN.xem(),b0=BC.co()?.ban,b=await BC.xem(CN.may());if(b&&b.ban!==b0)guiBC();if((k==='moi'||k==='vo'&&!b)&&cua&&!daNhac){daNhac=true;cua.webContents.executeJavaScript(`dispatchEvent(new CustomEvent('ban-moi',{detail:'${k==='moi'?'moi-ngay':k}'}))`).catch(()=>{})}return k}
async function kiem(c,lui){const k=await CN.xem();
  // --bocai: thử thay cả ứng dụng, xem thu-bo-cai.mjs
  if(process.argv.includes('--bocai')){const b=await BC.xem(CN.may()),x=b&&await BC.lam(p=>{if(typeof p==='object')console.log('BOCAI '+JSON.stringify(p))});console.log('BOCAI '+JSON.stringify({co:b?.ban||null,tu:!!b?.tu,xong:!!x}));return x?app.quit():app.exit(0)}
  // --doi: thử nút Dùng ngay, đổi sang bản vừa tải mà không phải mở lại ứng dụng
  if(k==='moi'&&process.argv.includes('--doi')){const cu=CN.dang();c.webContents.executeJavaScript(`location.href='tau://app/doi-ban'`).catch(()=>{});for(let i=0;i<40&&CN.dang()===cu;i++)await new Promise(x=>setTimeout(x,250));return}
  console.log('CAPNHAT '+JSON.stringify({ket:k,lui,dang:CN.dang()||null,trang:await c.webContents.executeJavaScript(`document.documentElement.dataset.thu||''`)}));app.exit(0)}
// tự kiểm: chờ cảnh 3D hiện ra, đổi một ga, chụp lại và in vài số đo
async function thu(c){
  const l=[];setTimeout(()=>{console.log('KIEMTHU '+JSON.stringify({electron:process.versions.electron,hong:'quá 260 giây',vet:VET.slice(0,60),loi:l}));app.exit(3)},260000);c.webContents.on('render-process-gone',(e,d)=>l.push('render-process-gone '+d.reason));app.on('child-process-gone',(e,d)=>l.push(d.type+' '+d.reason));c.webContents.on('console-message',(e,muc,tin)=>{const k=e&&e.message!==undefined?[e.level,e.message]:[muc,tin];if(k[0]==='error'||k[0]===3)l.push(String(k[1]).slice(0,300))});
  const js=s=>Promise.race([c.webContents.executeJavaScript(s,true),new Promise((x,z)=>setTimeout(()=>z(Error('trang không trả lời: '+s.slice(0,60))),45000))]),ngu=ms=>new Promise(x=>setTimeout(x,ms));let ma=0,kq={};
  try{
    await new Promise(x=>c.webContents.once('did-finish-load',x));
    const cho=async(s,ms)=>{const t=Date.now();while(Date.now()-t<ms){if(await js(s))return Date.now()-t;await ngu(250)}return -1};
    kq.len=await cho(`!!document.querySelector('.tuyen')`,30000);if(kq.len<0)throw Error('không vào được màn hình ga');
    kq.canh=await cho(`!document.querySelector('#anhnen').classList.contains('hien')||document.querySelector('#canh').hidden`,90000);kq.tinh=await js(`document.querySelector('#canh').hidden`);
    await ngu(2500);fs.writeFileSync(CHUP,(await c.webContents.capturePage()).toPNG());
    await js(`document.querySelector('.tuyen [data-i="4"]').click()`);await ngu(300);kq.doi=await cho(`!document.body.classList.contains('dungcanh')`,90000);await ngu(3500);
    fs.writeFileSync(CHUP.replace(/\.png$/,'-2.png'),(await c.webContents.capturePage()).toPNG());
    // hỏi thẳng khung 3D đang có, không mở thêm khung thứ hai: máy ảo Mac đời cũ từng treo ở bước mở thêm và làm hỏng cả đợt phát hành
    Object.assign(kq,await js(`(async()=>{const s=window.__sk&&window.__sk(),r=s&&s.trong&&s.trong().r,g=r&&r.getContext(),d=g&&g.getExtension('WEBGL_debug_renderer_info');let n=0;const t=performance.now();await new Promise(x=>{setTimeout(x,2000);const v=()=>{n++;if(performance.now()-t<1990)requestAnimationFrame(v)};requestAnimationFrame(v)});return{gl:g?(d?g.getParameter(d.UNMASKED_RENDERER_WEBGL):'webgl2'):'ảnh tĩnh',khungGiay:Math.round(n/2),tieu:document.querySelector('.tua h1').textContent,giong:speechSynthesis.getVoices().filter(v=>/^en/.test(v.lang)).length,luu:!!localStorage}})()`));
    // --do: đo tốc độ và độ nét ở ba cảnh, dùng cho máy Mac chip M thật của GitHub
    if(process.argv.includes('--do')){kq.manHinh=await js(`innerWidth+'x'+innerHeight+'@'+devicePixelRatio+(matchMedia('(color-gamut:p3)').matches?' p3':'')`);kq.muc=[];
      for(const i of[0,2,7]){await js(`document.querySelectorAll('.tuyen button.g')[${i}].click()`);await ngu(12000);kq.muc.push(await js(`(async()=>{let n=0;const t=performance.now(),v=()=>{n++;requestAnimationFrame(v)};requestAnimationFrame(v);await new Promise(x=>setTimeout(x,4000));const s=window.__sk();return[${i},Math.round(n/(performance.now()-t)*1000)+' hình/giây',s.w+'x'+s.h,'bậc '+s.bac,'p3 '+s.p3]})()`))}}
    // bấm ga thì bao lâu thấy cảnh mới, và bao lâu có cảnh 3D: lượt đầu lúc chưa dựng, lượt sau khi đã dựng sẵn
    if(process.argv.includes('--do')){kq.chuyen=[];const bam=i=>js(`new Promise(x=>{const t=performance.now(),a=document.querySelector('#anhnen');let h=0;document.querySelectorAll('.tuyen button.g')[${i}].click();const v=()=>{const n=Math.round(performance.now()-t),d=!document.body.classList.contains('dungcanh');if(!h&&(d||a.classList.contains('hien')&&a.complete))h=n||1;d||n>30000?x([${i},h,n]):requestAnimationFrame(v)};v()})`);
      await js(`location.hash='ga'`);c.webContents.reload();await new Promise(x=>c.webContents.once('did-finish-load',x));await cho(`!!document.querySelector('.tuyen')&&!document.querySelector('#anhnen').classList.contains('hien')`,60000);for(const i of[3,6,1])kq.chuyen.push(await bam(i));await ngu(20000);kq.chuyen.push('sẵn '+await js(`window.__sk().san.length`));for(const i of[4,5,0,3]){kq.chuyen.push(await bam(i));await ngu(1500)}}
    if(process.argv.includes('--do'))for(const[i,h]of['ga','hom-nay','p7-13'].entries()){await js(`location.hash='${h}'`);await ngu(2500);fs.writeFileSync(CHUP.replace(/\.png$/,'-'+(i+3)+'.png'),(await c.webContents.capturePage()).toPNG())}
    kq.am=await js(`(async()=>{for(let i=0;i<40&&!(window.__am&&window.__am().nguon);i++)await new Promise(x=>setTimeout(x,200));return window.__am&&window.__am()})()`);
  }catch(e){kq.hong=String(e.stack||e);ma=1}
  if(kq.len<0||kq.canh<0||l.length){ma=1;try{kq.soi=await js(`(async()=>{const o={chu:document.body.innerText.slice(0,300),tai:performance.getEntriesByType('resource').map(r=>r.name.split('/').pop()+':'+Math.round(r.duration)+':'+r.decodedBodySize).join(' ')};for(const f of['data/tu.json','data/nghe.json','js/app.js','js/tho.js'])try{o[f]=await Promise.race([fetch(f).then(async r=>r.status+' '+(await r.text()).length),new Promise(x=>setTimeout(()=>x('treo'),4000))])}catch(e){o[f]=String(e)}return o})()`);kq.vet=VET.slice(0,60)}catch(e){kq.soi=String(e)}}
  console.log('KIEMTHU '+JSON.stringify({electron:process.versions.electron,chrome:process.versions.chrome,may:process.platform+'-'+process.arch,...kq,loi:l}));
  app.exit(ma)}

const thucDon=()=>{const mac=process.platform==='darwin';Menu.setApplicationMenu(Menu.buildFromTemplate([
  ...(mac?[{label:TEN,submenu:[{role:'about',label:'Giới thiệu'},{type:'separator'},{role:'hide',label:'Ẩn'},{role:'hideOthers',label:'Ẩn ứng dụng khác'},{role:'unhide',label:'Hiện tất cả'},{type:'separator'},{role:'quit',label:'Thoát'}]}]:[]),
  {label:'Sửa',submenu:[{role:'undo',label:'Hoàn tác'},{role:'redo',label:'Làm lại'},{type:'separator'},{role:'cut',label:'Cắt'},{role:'copy',label:'Chép'},{role:'paste',label:'Dán'},{role:'selectAll',label:'Chọn tất cả'}]},
  {label:'Xem',submenu:[{role:'reload',label:'Tải lại'},{type:'separator'},{role:'resetZoom',label:'Cỡ chữ thường'},{role:'zoomIn',label:'Phóng to'},{role:'zoomOut',label:'Thu nhỏ'},{type:'separator'},{role:'togglefullscreen',label:'Toàn màn hình'}]},
  {label:'Đi tới',submenu:[['Ga tàu','ga'],['Hôm nay','hom-nay'],['Từ vựng','tu'],['Nghe','nghe'],['Đọc','doc'],['Thi thử','thi'],['Sổ từ','so']].map(([label,h],i)=>({label,accelerator:'CmdOrCtrl+'+(i+1),click:()=>cua?.webContents.executeJavaScript(`document.querySelector('#nav a[href="#${h}"]')?.click()`).catch(()=>{})}))},
  {label:'Cửa sổ',submenu:[{role:'minimize',label:'Thu xuống'},{role:'close',label:'Đóng'}]}]))};

app.whenReady().then(()=>{hongBC=BC.len();
  // giọng thu sẵn không nằm trong bộ cài: lần đầu nghe thì lấy từ trang web rồi giữ trên máy, lần sau không cần mạng
  const TIENG=path.join(app.getPath('userData'),'tieng'),dangLay=new Map(),layTieng=async ten=>{const f=path.join(TIENG,ten);try{return await fs.promises.readFile(f)}catch(e){}
    if(!dangLay.has(ten))dangLay.set(ten,(async()=>{try{const r=await net.fetch(NGUON+'tieng/'+ten,{credentials:'omit',signal:AbortSignal.timeout(60000)});if(r.status!==200)throw Error(r.status);const b=Buffer.from(await r.arrayBuffer());
      try{await fs.promises.mkdir(TIENG,{recursive:true});await fs.promises.writeFile(f+'.tam',b);await fs.promises.rename(f+'.tam',f)}catch(e){}return b}finally{dangLay.delete(ten)}})());return dangLay.get(ten)};
  // trả tệp trong gói cho trang; hiểu cả yêu cầu từng đoạn để tua được bài nghe
  const lay=async(url,doan)=>{const u=new URL(url);let p=decodeURIComponent(u.pathname);if(p==='/')p='/index.html';const f=path.normalize(path.join(GOC,p));
    if(u.host!=='app'||!f.startsWith(GOC+path.sep))return{ma:403,b:Buffer.from('')};
    const t=/^\/tieng\/([a-z0-9-]+\.m4a)$/.exec(p);let b;try{b=t?await layTieng(t[1]):fs.readFileSync(CN.duong(p.slice(1)))}catch(e){return{ma:404,b:Buffer.from('')}}
    const h={'content-type':KIEU[path.extname(f).slice(1)]||'application/octet-stream','content-security-policy':CSP,'cache-control':'no-cache','accept-ranges':'bytes','x-bo-cai':BANVO},m=/bytes=(\d*)-(\d*)/.exec(doan||''),n=b.length;let ma=200;
    if(m&&(m[1]||m[2])){const a=m[1]?+m[1]:Math.max(0,n-+m[2]),z=Math.min(n-1,m[1]&&m[2]?+m[2]:n-1);if(a>z)return{ma:416,b:Buffer.from(''),h:{'content-range':'bytes */'+n}};b=b.subarray(a,z+1);ma=206;h['content-range']=`bytes ${a}-${z}/${n}`}
    h['content-length']=String(b.length);return{ma,b,h}};
  const vet=(u,k)=>{if(CHUP)VET.push([Math.round(performance.now()),k.ma,k.b.length,u.slice(10)].join(' '));return k},doanCua=h=>{for(const k in h||{})if(k.toLowerCase()==='range')return h[k]};
  // Electron đời cũ (bản cho Mac Intel) có lỗi treo với protocol.handle nên dùng cách nạp trước đây
  if(+process.versions.electron.split('.')[0]<30)protocol.registerBufferProtocol('tau',async(q,x)=>{const k=vet(q.url,await lay(q.url,doanCua(q.headers)));x({statusCode:k.ma,headers:k.h,mimeType:(k.h?.['content-type']||'text/plain').split(';')[0],charset:'utf-8',data:k.b})});
  else protocol.handle('tau',async q=>{const k=vet(q.url,await lay(q.url,q.headers.get('range')));return new Response(k.b,{status:k.ma,headers:k.h})});
  session.defaultSession.setPermissionRequestHandler((w,q,x)=>x(q==='clipboard-sanitized-write'||q==='fullscreen'));
  thucDon();mo();if(!CHUP&&!KIEM){setTimeout(xemMoi,5000);setInterval(xemMoi,18e5);app.on('browser-window-focus',()=>{if(Date.now()-luc>6e5)xemMoi()})}
  app.on('activate',()=>{if(!cua)mo()})});
app.on('second-instance',()=>{if(cua){if(cua.isMinimized())cua.restore();cua.focus()}});
app.on('before-quit',()=>CN.on());
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
