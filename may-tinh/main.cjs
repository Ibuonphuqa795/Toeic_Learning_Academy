// Vỏ ứng dụng cho macOS và Windows: mở đúng trang web đã đóng gói sẵn bên trong, không cần mạng.
const {app,BrowserWindow,Menu,protocol,shell,session,screen}=require('electron');
const fs=require('fs'),path=require('path');
const GOC=path.join(__dirname,'web'),TEN='Chuyến tàu của Quỳnh';
const co=n=>{const a=process.argv.find(x=>x.startsWith('--'+n+'='));return a&&a.slice(n.length+3)},CHUP=co('chup');// --chup=tệp.png: tự chụp rồi thoát, dùng khi kiểm thử
const KIEU={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json',webmanifest:'application/manifest+json',mp3:'audio/mpeg',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',txt:'text/plain; charset=utf-8'};
const CSP="default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'none'";
app.setPath('userData',path.join(app.getPath('appData'),'ChuyenTauCuaQuynh'));
protocol.registerSchemesAsPrivileged([{scheme:'tau',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true,codeCache:true}}]);
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
if(CHUP)app.commandLine.appendSwitch('enable-unsafe-swiftshader');
if(!CHUP&&!app.requestSingleInstanceLock())app.quit();

let cua=null;const nho=()=>path.join(app.getPath('userData'),'cua-so.json');
const docNho=()=>{try{const o=JSON.parse(fs.readFileSync(nho(),'utf8')),b=screen.getDisplayMatching(o).workArea;return o.width>=700&&o.height>=500&&o.x<b.x+b.width-80&&o.x+o.width>b.x+80&&o.y>=b.y-10&&o.y<b.y+b.height-80?o:null}catch(e){return null}};
const ngoai=u=>{if(/^https:\/\//.test(u))shell.openExternal(u)};
function mo(){
  const o=docNho(),v=screen.getPrimaryDisplay().workAreaSize;
  cua=new BrowserWindow({title:TEN,width:Math.min(1360,v.width),height:Math.min(860,v.height),...(o?{x:o.x,y:o.y,width:o.width,height:o.height}:{}),minWidth:420,minHeight:560,backgroundColor:'#2a1240',show:false,autoHideMenuBar:true,webPreferences:{contextIsolation:true,sandbox:true,nodeIntegration:false,spellcheck:false}});
  if(o?.max)cua.maximize();
  cua.once('ready-to-show',()=>cua.show());
  cua.on('close',()=>{try{fs.writeFileSync(nho(),JSON.stringify({...cua.getNormalBounds(),max:cua.isMaximized()}))}catch(e){}});
  cua.on('closed',()=>{cua=null});
  cua.on('page-title-updated',e=>e.preventDefault());
  cua.webContents.setWindowOpenHandler(({url})=>{ngoai(url);return{action:'deny'}});
  cua.webContents.on('will-navigate',(e,u)=>{if(!u.startsWith('tau://app/')){e.preventDefault();ngoai(u)}});
  cua.loadURL('tau://app/index.html');
  if(CHUP)thu(cua);
}
// tự kiểm: chờ cảnh 3D hiện ra, đổi một ga, chụp lại và in vài số đo
async function thu(c){
  const l=[];c.webContents.on('render-process-gone',(e,d)=>l.push('render-process-gone '+d.reason));app.on('child-process-gone',(e,d)=>l.push(d.type+' '+d.reason));c.webContents.on('console-message',(e,muc,tin)=>{const k=e&&e.message!==undefined?[e.level,e.message]:[muc,tin];if(k[0]==='error'||k[0]===3)l.push(String(k[1]).slice(0,300))});
  const js=s=>c.webContents.executeJavaScript(s,true),ngu=ms=>new Promise(x=>setTimeout(x,ms));let ma=0,kq={};
  try{
    await new Promise(x=>c.webContents.once('did-finish-load',x));
    const cho=async(s,ms)=>{const t=Date.now();while(Date.now()-t<ms){if(await js(s))return Date.now()-t;await ngu(250)}return -1};
    kq.len=await cho(`!!document.querySelector('.tuyen')`,30000);
    kq.canh=await cho(`!document.querySelector('#anhnen').classList.contains('hien')`,90000);
    await ngu(2500);fs.writeFileSync(CHUP,(await c.webContents.capturePage()).toPNG());
    await js(`document.querySelector('.tuyen [data-i="4"]').click()`);await ngu(300);kq.doi=await cho(`!document.body.classList.contains('dungcanh')`,90000);await ngu(3500);
    fs.writeFileSync(CHUP.replace(/\.png$/,'-2.png'),(await c.webContents.capturePage()).toPNG());
    Object.assign(kq,await js(`(async()=>{const g=document.createElement('canvas').getContext('webgl2'),d=g&&g.getExtension('WEBGL_debug_renderer_info');let n=0;const t=performance.now();await new Promise(x=>{const v=()=>{n++;performance.now()-t<2000?requestAnimationFrame(v):x()};requestAnimationFrame(v)});return{gl:g?(d?g.getParameter(d.UNMASKED_RENDERER_WEBGL):'webgl2'):'không có WebGL',khungGiay:Math.round(n/2),tieu:document.querySelector('.tua h1').textContent,am:window.__am?window.__am():null,giong:speechSynthesis.getVoices().filter(v=>/^en/.test(v.lang)).length,luu:!!localStorage}})()`));
  }catch(e){kq.hong=String(e.stack||e);ma=1}
  if(kq.len<0||kq.canh<0||l.length){ma=1;try{kq.soi=await js(`(async()=>{const o={chu:document.body.innerText.slice(0,300),tai:performance.getEntriesByType('resource').map(r=>r.name.split('/').pop()+':'+Math.round(r.duration)+':'+r.decodedBodySize).join(' ')};for(const f of['data/tu.json','data/nghe.json','js/app.js','js/tho.js'])try{const r=await fetch(f);o[f]=r.status+' '+(await r.text()).length}catch(e){o[f]=String(e)}return o})()`)}catch(e){kq.soi=String(e)}}
  console.log('KIEMTHU '+JSON.stringify({electron:process.versions.electron,chrome:process.versions.chrome,may:process.platform+'-'+process.arch,...kq,loi:l}));
  app.exit(ma)}

const thucDon=()=>{const mac=process.platform==='darwin';Menu.setApplicationMenu(Menu.buildFromTemplate([
  ...(mac?[{label:TEN,submenu:[{role:'about',label:'Giới thiệu'},{type:'separator'},{role:'hide',label:'Ẩn'},{role:'hideOthers',label:'Ẩn ứng dụng khác'},{role:'unhide',label:'Hiện tất cả'},{type:'separator'},{role:'quit',label:'Thoát'}]}]:[]),
  {label:'Sửa',submenu:[{role:'undo',label:'Hoàn tác'},{role:'redo',label:'Làm lại'},{type:'separator'},{role:'cut',label:'Cắt'},{role:'copy',label:'Chép'},{role:'paste',label:'Dán'},{role:'selectAll',label:'Chọn tất cả'}]},
  {label:'Xem',submenu:[{role:'reload',label:'Tải lại'},{type:'separator'},{role:'resetZoom',label:'Cỡ chữ thường'},{role:'zoomIn',label:'Phóng to'},{role:'zoomOut',label:'Thu nhỏ'},{type:'separator'},{role:'togglefullscreen',label:'Toàn màn hình'}]},
  {label:'Cửa sổ',submenu:[{role:'minimize',label:'Thu xuống'},{role:'close',label:'Đóng'}]}]))};

app.whenReady().then(()=>{
  protocol.handle('tau',async rq=>{const u=new URL(rq.url);let p=decodeURIComponent(u.pathname);if(p==='/')p='/index.html';const f=path.normalize(path.join(GOC,p));
    if(u.host!=='app'||!f.startsWith(GOC+path.sep))return new Response('Không được phép',{status:403});
    try{const b=await fs.promises.readFile(f);return new Response(b,{headers:{'content-type':KIEU[path.extname(f).slice(1)]||'application/octet-stream','content-length':String(b.length),'content-security-policy':CSP,'cache-control':'no-cache'}})}catch(e){return new Response('Không có tệp',{status:404})}});
  session.defaultSession.setPermissionRequestHandler((w,q,x)=>x(q==='clipboard-sanitized-write'||q==='fullscreen'));
  thucDon();mo();
  app.on('activate',()=>{if(!cua)mo()})});
app.on('second-instance',()=>{if(cua){if(cua.isMinimized())cua.restore();cua.focus()}});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
